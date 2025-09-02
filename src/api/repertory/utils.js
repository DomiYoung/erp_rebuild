/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-06-29 12:00:32
 * @LastEditors: WangQi
 * @LastEditTime: 2021-07-06 14:20:02
 */
import { GetBaseDataByCodetype } from '@/api/common'
import Api from '@/api/repertory/settlementParameter'

// 发货仓库
export function getWarehouseList() {
  return GetBaseDataByCodetype({ codetype: 'BillWarehouse' }).then(response => {
    if (response.data.res_status_code === '0') {
      return response.data.res_content
    } else {
      this.$message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

// 结算承运商
export function getLogisticList() {
  return Api.GetAllLogisticsInfo().then(response => {
    if (response.data.res_status_code === '0') {
      return response.data.res_content
    } else {
      this.$message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

// 状态
export function getStatusList() {
  return GetBaseDataByCodetype({ codetype: 'BillLogisticsStaus' }).then(response => {
    if (response.data.res_status_code === '0') {
      return response.data.res_content
    } else {
      this.$message({
        type: 'error',
        message: response.data.res_message
      })
    }
  })
}

