import axios from 'axios'
import {
  Message
} from 'element-ui'
import qs from 'qs'
import store from '@/store'
import {
  getToken,
  getTokenRequest
} from '@/utils/auth'
import router from '@/router'
import { refreshToken } from '@/api/identityApi'
import { getUTCTime } from '@/utils/date.js'
import jwt from 'jsonwebtoken' // 使用 jsonwebtoken 库
import jwt_decode from 'jwt-decode'
import { logoutFn } from '@/utils/logout'
import { mgr } from '@/utils/oidc'
import { objChangeOrderMap } from "@/utils/goodsFile/goodsFile.js";

let iframeData = {}
// token刷新的处理
let isRefreshing = false
// // 重试队列
let requests = []
const oidcStatus = process.env.NODE_ENV === 'development'

function isValidJwt(token, secret) {
  try {
    const decoded = jwt.decode(token, { complete: true })
    return !!decoded && Object.keys(decoded).includes('header') && Object.keys(decoded).includes('payload')
  } catch (e) {
    return false
  }
}

window.addEventListener('message', getVueMsg)

function getVueMsg(event) {
  const res = event.data
  if (res.cmd === 'myIframe') {
    iframeData = res.params
  }
}

// 处理报错问题
function errorFn(response) {
  if (response.data.res_status_code == '2000') {
    Message({
      message: response.data.res_message,
      type: 'error',
      duration: 5 * 1000
    })
    const token = localStorage.getItem('access_token')
    if (token) {
      logoutFn()
    } else {
      location.reload()
    }
  }
  if (response.data.res_status_code == '2001') {
    window.location.href = process.env.ERROE_HTML_URL
  }
}
// 获取到token
function getTokenRefHandle() {
  const token = localStorage.getItem('access_token')
  return token
}
// create an axios instance
const service = axios.create({
  baseURL: process.env.ENV_CONFIG == 'dev' || process.env.ENV_CONFIG == 'sit'
    ? JSON.parse(localStorage.getItem('baseApiData'))
      ? JSON.parse(localStorage.getItem('baseApiData')).api_address
      : process.env.BASE_API
    : process.env.BASE_API // api 的 base_url
  // timeout: 5000 // request timeout
})
const pending = []
const CancelToken = axios.CancelToken
const cancelPending = config => {
  pending.forEach((item, index) => {
    if (config) {
      if (item.UrlPath === config.url) {
        item.Cancel() // 取消请求
        pending.splice(index, 1) // 移除当前请求记录
      }
    } else {
      item.Cancel() // 取消请求
      pending.splice(index, 1) // 移除当前请求记录
    }
  })
}

// request interceptor
service.interceptors.request.use(
  config => {
    if (localStorage.getItem('J-Session-ID')) {
      const J_Session_ID = localStorage.getItem('J-Session-ID')
      config.headers['J-Session-ID'] = `${J_Session_ID}`
    }

    if (oidcStatus) {
      if (store.getters.token) {
        // 让每个请求携带token-- ['X-Token']为自定义key 请根据实际情况自行修改
        config.headers['token'] = getToken()
      }
     
    } else {
      // 判断token是否过期
      /*
          1.过期
          2.刷新标识
        */
      // 是否刷新中
      const tokenObj = JSON.parse(localStorage.getItem('tokenObj') || '0')
      const currentTime = getUTCTime() / 1000
      if (getTokenRefHandle() && !isRefreshing && Number(tokenObj.expires_at) < (Number(currentTime) + 600)) {
        // 设置刷新状态
        isRefreshing = true
        const client_secret = process.env.BASE_OIDC_WEB_CLIENT_SECRET
        const client_id = process.env.NODE_ENV === 'sit' ? 'js_oak_vue_uat' : 'js_oak_vue'
        // 调用刷新接口
        const loginParams = {
          client_id: client_id,
          grant_type: 'refresh_token',
          client_secret: client_secret,
          refresh_token: tokenObj.refresh_token,
          scope: 'api openid profile offline_access'
        }
        refreshToken(loginParams).then(res => {
          // 已经刷新token了，将所有队列中的请求进行重试
          const jwtToken = jwt_decode(res.data.access_token)
          const tokenObj = {
            expires_at: jwtToken.exp,
            refresh_token: res.data.refresh_token,
            loginIn: jwtToken.lid
          }
          localStorage.setItem('access_token', res.data.access_token)
          localStorage.setItem('tokenObj', JSON.stringify(tokenObj))
          // 更新刷新的token缓存数据
          isRefreshing = false
          requests.forEach(cb => cb(res.data.access_token))
          requests = []
        }).catch(() => {
          localStorage.clear()
          mgr.signinRedirect({ state: window.location.href })
        })
      }
      if (isRefreshing && config.url !== 'connect/token') {
        const res = new Promise((resolve) => {
          requests.push((token) => {
            config.headers['Authorization'] = `Bearer ${token}`
            resolve(config)
          })
        })
        return res
      }
      // Do something before request is sent
      const token = localStorage.getItem('access_token')
      if (token && !iframeData.token) {
        config.headers['Authorization'] = `Bearer ${token}`
      }
    }
    const header_route = encodeURI(router.app._route.meta.title)
    if (getTokenRequest()) {
      config.headers['request_token'] = getTokenRequest()
    }
    if (iframeData.token) {
      config.headers['token'] = iframeData.token // 授权人token
      // config.headers['debugtoken'] = getToken() // 兼容调试人token
      config.headers['authorizationcode'] = iframeData.authorizationCode // 调试码
      if (isValidJwt(getToken())) {
        config.headers['Authorization'] = `Bearer ${getToken()}`
      } else {
        config.headers['debugtoken'] = getToken()
      }
    } else if (store.getters.token) {
      // 让每个请求携带token-- ['X-Token']为自定义key 请根据实际情况自行修改
      // config.headers['token'] = getToken()
    }
    config.headers['router'] = header_route
   
    getPageUrl(config,router)
    // 新增后端使用文件流返回文件
    if (
      config.url === 'doc/Documents/ExportDocumentList' ||
      config.url.indexOf('ExportDocumentList') > -1 ||
      config.url.indexOf('exportDocumentList') > -1 ||
      config.url.indexOf('/Query/ExportList') > -1 ||
      config.url.indexOf('/Query/exportList') > -1 ||
      config.url.indexOf('/MouldOrder/GetMouldExportList') > -1 ||
      config.url.indexOf('maple/MapleStatement/ExportStatementsList') > -1 ||
      config.url.indexOf('celeb/PromoteFinanceReport/ExportBusinessList') > -1
    ) {
      config['responseType'] = 'blob' // 服务请求类型
    }

    if (config.params) {
      // isCancelRequest : 1：需要取消上次请求
      if (config.params.hasOwnProperty('isCancelRequest')) {
        if (config.params.isCancelRequest == 1) {
          cancelPending(config)
          config.cancelToken = new CancelToken(res => {
            pending.push({
              UrlPath: config.url,
              Cancel: res
            })
          })
        }
      }
      if (config.isStringfy && config.method.toLocaleLowerCase() === 'get') {
        config.paramsSerializer = function (params) {
          return qs.stringify(params, {
            arrayFormat: 'repeat'
          })
        }
      }
    }

    return config
  },
  error => {
    // Do something with request error
    Promise.reject(error)
  }
)

// response interceptor
service.interceptors.response.use(
  response => {
    cancelPending(response.config)
    const arr = ['2000', '2001']
    if (arr.includes(response.data.res_status_code)) {
      errorFn(response)
    } else {
      return response
    }
  },
  /**
   * 下面的注释为通过在response里，自定义code来标示请求状态
   * 当code返回如下情况则说明权限有问题，登出并返回到登录页
   * 如想通过 xmlhttprequest 来状态码标识 逻辑可写在下面error中
   * 以下代码均为样例，请结合自生需求加以修改，若不需要，则可删除
   */
  // response => {
  //   const res = response.data
  //   if (res.code !== 20000) {
  //     Message({
  //       message: res.message,
  //       type: 'error',
  //       duration: 5 * 1000
  //     })
  //     // 50008:非法的token; 50012:其他客户端登录了;  50014:Token 过期了;
  //     if (res.code === 50008 || res.code === 50012 || res.code === 50014) {
  //       // 请自行在引入 MessageBox
  //       // import { Message, MessageBox } from 'element-ui'
  //       MessageBox.confirm('你已被登出，可以取消继续留在该页面，或者重新登录', '确定登出', {
  //         confirmButtonText: '重新登录',
  //         cancelButtonText: '取消',
  //         type: 'warning'
  //       }).then(() => {
  //         store.dispatch('FedLogOut').then(() => {
  //           location.reload() // 为了重新实例化vue-router对象 避免bug
  //         })
  //       })
  //     }
  //     return Promise.reject('error')
  //   } else {
  //     return response.data
  //   }
  // },
  error => {
    if (error.response && !error.response.config.isError && error.response.data.res_message) {
      Message({
        message: error.response.data.res_message,
        type: 'error',
        duration: 5 * 1000
      })
      const arr = ['2000', '2001']
      if (arr.includes(error.response.data.res_status_code)) {
        errorFn(error.response)
      }
    }
    return Promise.reject(error)
  }
)

export default service


// 主数据权限处理方法
export function getPageUrl (config,router) {
  /* 特殊判断sr
       1. 如果没有routerPermissionName，取当前路由的name
       2. 如果有routerPermissionName，判断是否是changeOrderDetail，
                如果是，判断url是否是GetSingleById接口，如果是，判断是否data中包含NewSKU,
                      包含则取routerPermissionName，否则取name
    */
   
    const docModelList = Object.values(objChangeOrderMap.objDocModel);
    config.headers['page_url'] = router.app._route.name
    if(router.app._route.query && router.app._route.name  === 'changeOrderDetail' && router.app._route.query.routerPermissionName){
      if (config.url.includes('Query/GetSingleById')) {
        config.headers['page_url'] = ( config.data &&  docModelList.includes(config.data.docModel))? router.app._route.query.routerPermissionName : router.app._route.name
      } else{
        config.headers['page_url'] = router.app._route.query.routerPermissionName
      }
    }
}