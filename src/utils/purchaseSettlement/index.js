/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-02 14:44:19
 * @LastEditors: WangQi
 * @LastEditTime: 2021-11-29 10:50:11
 */

import { Message } from 'element-ui'
import Api from '@/api/purchaseSettlement/purchaseRefundOrder'
import { GetCurrencyRateByCode, GetBaseData, GetBaseDataInt } from '@/api/common' // 请求公共base数据
import { GetStrikePrice, GetValueAddedTax, GetCreatePaymentOrgList, GetJumpInfo } from '@/api/purchaseSettlement/purchaseOrderList'

// 仓库下拉列表
export function getWarehouseList(param) {
  return Api.GetWarehouseList(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}
// 根据币种获取汇率
export function getCurrencyRateByCode(param) {
  return GetCurrencyRateByCode(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}
// 根据公司id获取税率
export function getValueAddedTax(param) {
  return GetValueAddedTax(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}
// 根据仓库编码和商品编码获取执行价格
export function getStrikePrice(param) {
  return GetStrikePrice(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}
// 订单状态下拉列表
export function getBaseData() {
  return GetBaseData({
    codetypes:
    'paid_account,provider_credit_approval_status,provider_credit_matter_type,check_receipts_type,bpm_approval_status,check_order_status,purchase_check_payment_type,celeb_promote_check_status,purchase_order_status,purchase_order_status_zt,check_order_detail_status,purchase_settle_invoice_detail_status,currency,purchase_pay_type,purchase_stockin_zt_status,wdt_stockin_type,purchase_prepay_apply_status,provider_credit_status,purchase_order_push_status' })
    .then(response => {
      if (response.data.res_status_code == 0) {
        return response.data.res_content
      } else {
        Message({
          type: 'error',
          message: response.data.res_message
        })
      }
    })
}// 订单状态下拉列表
export function getBaseDataInt() {
  return GetBaseDataInt({
    codetypes: 'purchase_department_code,purchase_pay_type,purchase_src_order_type,oak_purchase_order_status,wdt_purchase_order_status'
  }).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

// 本位币
export function getCreatePaymentOrgList(param) {
  return GetCreatePaymentOrgList(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

// 右上角跳转信息list
export function getJumpInfoList(param) {
  return GetJumpInfo(param).then(response => {
    if (response.data.res_status_code == 0) {
      return response.data.res_content
    } else {
      Message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

export function pickerOption() {
  const date = {
    shortcuts: [
      {
        text: '最近30天',
        onClick(picker) {
          const end = new Date()
          const start = new Date()
          start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '上月',
        onClick(picker) {
          const oDate = new Date()
          var year = oDate.getFullYear()
          var month = oDate.getMonth()
          var start, end
          if (month == 0) {
            year--
            start = new Date(year, 11, 1)
            end = new Date(year, 11, 31)
          } else {
            start = new Date(year, month - 1, 1)
            end = new Date(year, month, 0)
          }
          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '本月',
        onClick(picker) {
          const oDate = new Date()
          var year = oDate.getFullYear()
          var month = oDate.getMonth()
          const end = new Date(year, month + 1, 0)
          const start = new Date()
          start.setDate(1)
          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '上一个季度',
        onClick(picker) {
          var oDate = new Date()
          var thisYear = oDate.getFullYear()
          var thisMonth = oDate.getMonth() + 1
          var n = Math.ceil(thisMonth / 3) // 季度，上一个季度则-1
          var prevN = n - 1
          if (n == 1) {
            thisYear--
            prevN = 4
          }
          var Month = prevN * 3 // 月份
          var start = new Date(thisYear, Month - 3, 1)
          var end = new Date(thisYear, Month, 0)

          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '本季度',
        onClick(picker) {
          var oDate = new Date()
          var thisYear = oDate.getFullYear()
          var thisMonth = oDate.getMonth() + 1
          var n = Math.ceil(thisMonth / 3) // 季度
          var Month = n * 3 - 1
          var start = new Date(thisYear, Month - 2, 1)
          var end = new Date(thisYear, Month, 0)
          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '上一年',
        onClick(picker) {
          var oDate = new Date()
          var prevYear = oDate.getFullYear() - 1
          const end = new Date()
          const start = new Date()
          start.setFullYear(prevYear)
          start.setMonth(0)
          start.setDate(1)
          end.setFullYear(prevYear)
          end.setMonth(11)
          end.setDate(31)
          picker.$emit('pick', [start, end])
        }
      },
      {
        text: '今年',
        onClick(picker) {
          const end = new Date()
          const start = new Date()
          start.setMonth(0)
          start.setDate(1)
          end.setMonth(11)
          end.setDate(31)
          picker.$emit('pick', [start, end])
        }
      }
    ]
  }
  return date
}

