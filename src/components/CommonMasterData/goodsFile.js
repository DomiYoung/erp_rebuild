/*
 * @Author: etong
 * @Date: 2023-06-15 13:43:14
 * @LastEditTime: 2023-06-15 13:46:40
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\utils\goodsFile\goodsFile.js
 * Think first, Program later
 */

import {
  GetChangeApplyCurrentFiled,
  GetChangeApplyEditFiled
} from '@/api/product'
import { GetBaseData } from '@/api/common'
// 鼠标移入
export function mouseoverType(str) {
  if (
    Object.keys(this.changeObj).includes(str)
  ) {
    this.$set(this.visible, str, true)
  }
}
// 鼠标离开
export function mouseleaveType(str) {
  this.$set(this.visible, str, false)
}
// 去除当前变更单字段
export function filterObjKeys(obj, keys) {
  return Object.keys(obj).reduce((newData, key) => {
    if (!keys.includes(key)) {
      newData[key] = obj[key]
    }
    return newData
  }, {})
}
// 获取变更字段
export function getChangeApplyCurrentFiled(applyId) {
  return new Promise((resolve, reject) => {
    GetChangeApplyCurrentFiled({
      id: applyId
    }).then(res => {
      if (res.data.res_status_code === '0') {
        if (res.data) {
          resolve(res)
        }
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    }).catch(err => {
      reject(err)
    })
  })
}

// 获取锁定字段
export function getLockInfo(business_id, business_type) {
  return new Promise((resolve, reject) => {
    GetChangeApplyEditFiled({
      business_id,
      business_type
    }).then(res => {
      if (res.data.res_status_code === '0') {
        if (res.data) {
          resolve(res)
        }
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    }).catch(err => {
      reject(err)
    })
  })
}
// 初始化数据，请求接口
export function getMasterBaseData(codetypes) {
  GetBaseData({
    codetypes
  }).then(response => {
    if (response.data.res_status_code === '0') {
      this.baseInfo = { ...this.baseInfo, ... response.data.res_content }
    } else {
      this.$message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}
// 转换数组
