/*
 * @Author: etong
 * @Date: 2023-12-01 14:58:13
 * @LastEditTime: 2023-12-01 15:29:33
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\utils\versionCheck.js
 * Think first, Program later
 */
import { MessageBox } from 'element-ui'

const versionCheck = async(to, from, callback) => {
  if (to.path.includes('redirect') || to.path === '/callback' || to.path === '/fscallback') {
    return callback()
  }
  const whiteList = ['development']
  // if (!process.env.NODE_ENV) return
  if (whiteList.includes(process.env.NODE_ENV)) {
    return callback()
  }
  await fetch(`../static/version.json`, {
    method: 'GET',
    mode: 'cors', // 允许发送跨域请求
    // credentials: 'include',
    headers: {
      'Cache-Control': 'no-cache'// 不缓存
    }
  }).then(res => { return res.json() }).then(response => {
    if (process.env.VERSION !== response.version) {
      MessageBox.confirm('系统已更新，请刷新页面，若有工作未完成可先取消，但请尽快刷新避免对使用造成影响!', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        window.location.reload(true)
        callback()
      }).catch(() => {
        callback()
      })
    } else {
      callback()
    }
  })
}

export default versionCheck

