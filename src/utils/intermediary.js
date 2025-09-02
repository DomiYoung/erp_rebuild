import {
  MessageBox
} from 'element-ui'
import Api from '@/api/mediaPromotion/promotionSchemeList'
/*
   逻辑处理:
    1.其他非相干页面进入，立马弹框异常提示
    2.相关页面点击按照 轮询时间(setIntervalTime) 弹框显示
    3.开始时间：10:00  开始轮询   结束时间：18:30  结束轮询
    4.接口调用，无异常数据 结束轮询(因为异常数据是昨天的数据，如果当天调用接口无异常，默认当天再无异常，可以直接停止轮询)
    5.刷新页面后，需要按照上次剩余时间开始轮询
*/

let timer = null // 定时器
const DATELIST = ['10:00:00', '18:30:00']
const STARTTIME = hoursHandle(DATELIST[0])
const ENDTIME = hoursHandle(DATELIST[1])
const setIntervalTime = 60 // 轮询时间(以分钟为单位) 备注：发布异常提示时间间隔25分钟调整至间隔1小时
// 轮询前的处理
export function pollingBeforeHook(to, from) {
  const ROUTERPATH = ['/media/', '/popularizationHeating/']
  const PATH = to.path
  const STATUS = ROUTERPATH.filter(v => PATH.includes(v)).length > 0
  if (STATUS) {
    if (ROUTERPATH.filter(v => PATH.indexOf(v) === 0).length > 0) {
      // 因为可能存在用户一直存在登陆态，所有需要根据日期判断
      const createdTime = getItemHandle('createdTime')
      const CURRENTDATE = new Date().toISOString().substr(0, 10)
      if (createdTime && CURRENTDATE !== createdTime) {
        // 清除昨天的存储数据
        removeHandle()
        // 初始化存储数据
        setItemHandle('status', 'refresh')
      }
      const STATUSROUTER = getItemHandle('status') !== 'confirm'
      if (STATUSROUTER) {
        // 从其他页面进入，直接调用弹框
        setIntervalHandle(0)
      } else {
        // 手动刷新当前页面进入，判断上一次弹框时间，计算剩余时间
        if (getItemHandle('time') && !timer) {
          const timeRemaining = getItemHandle('time') - (new Date().getTime())
          if (timeRemaining > 0) {
            const time = timeRemaining / (1000 * 60)
            setIntervalHandle(time)
          } else {
            setItemHandle('time', new Date().getTime() + setIntervalTime * 60 * 1000)
            setIntervalHandle(setIntervalTime)
          }
        }
      }
    }
  } else {
    // 去除媒介和广告的其他页面
    setItemHandle('status', 'refresh')
    timer && clearInterval(timer)
  }
}

export async function setIntervalHandle(timeHour) {
  // 定时器时间
  const timeHours = timeHour * 60 * 1000
  // 接口调用判断
  let count = 0
  // 定时器
  timer = setInterval(() => {
    const NOWTIME = new Date().getTime()
    // 当前时间大于开始时间；当没有首次的时候，直接调用，首次弹出后，按照分钟调用
    if (NOWTIME >= STARTTIME && NOWTIME < ENDTIME) {
      if (count) return
      count = 1
      // 存储定时器开启状态
      setItemHandle('status', 'confirm')
      // 存储事件执行时间
      setItemHandle('time', NOWTIME + setIntervalTime * 60 * 1000)
      // 调用异常判断接口
      Api.GetPublishExceptByUserId().then(res => {
        if (res.data && res.data.res_content.length > 0) {
          // 存在异常，开始判断是否首次提醒
          const firstStatus = getItemHandle('firstComfirm')
          // 记录轮询事假
          firstStatus ? onceMoreComfirm() : firstComfirm()
          // 清除定时器
          timer && clearInterval(timer)
        } else {
          clearIntervalHandle()
        }
      }).finally(() => {
        count = 0
      })
    }
    // 当前时间大于结束时间  ||  当前时间小于开始时间
    if (NOWTIME >= ENDTIME || NOWTIME < STARTTIME) {
      clearIntervalHandle()
    }
  }, timeHours)
}
// 开始和结束时间转化
function hoursHandle(time) {
  const timePoints = time.split(':').map((i) => parseInt(i))
  const recent = new Date().setHours(...timePoints)
  return recent
}
// 首次弹框
function firstComfirm() {
  // 存储标识符
  setItemHandle('firstComfirm', 1)
  // 存储当前日期
  setItemHandle('createdTime', new Date().toISOString().substr(0, 10))
  // 弹框
  MessageBox.confirm('你有推广待确认发布, 请及时处理!取消后系统将于1小时后再次提醒!', '提示', {
    confirmButtonText: '立即处理',
    cancelButtonText: '稍后再说',
    closeOnPressEscape: false,
    type: 'warning'
  }).then((done) => {
    routerHandle()
    done()
  }).catch(() => {
    setIntervalHandle(setIntervalTime)
  })
}
// 非首次弹框
function onceMoreComfirm() {
  MessageBox.confirm('你有推广待确认发布, 请及时前往处理!', '提示', {
    confirmButtonText: '立即处理',
    type: 'warning',
    cancelButtonText: '稍后再说'
    /*  showClose: false, // 是否显示右上角的x
    closeOnClickModal: false, // 是否可以点击空白处关闭弹窗
    closeOnPressEscape: false */
  }).then((done) => {
    routerHandle()
    done()
  }).catch(() => {})
}
// 清除定时器并修改状态值
export function clearIntervalHandle() {
  removeHandle()
  setItemHandle('status', 'confirm')
  setItemHandle('createdTime', new Date().toISOString().substr(0, 10))
  timer && clearInterval(timer)
}
// 跳转操作
function routerHandle() {
  setIntervalHandle(setIntervalTime)
  window.location.href = `${window.location.origin}/#/media/promoteImplementation?t=${+new Date()}`
}

// 输出localStorage中的数据
function getItemHandle(key) {
  const mediaObj = JSON.parse(localStorage.getItem('mediaObj'))
  return (mediaObj && mediaObj[key]) || null
}
// 存储数据进入localStorage中
function setItemHandle(key, value) {
  const mediaObj = JSON.parse(localStorage.getItem('mediaObj')) || {}
  mediaObj[key] = value
  localStorage.setItem('mediaObj', JSON.stringify(mediaObj))
}
// 删除localStorage中的数据
function removeHandle() {
  getItemHandle('createdTime') && localStorage.removeItem('mediaObj')
}
