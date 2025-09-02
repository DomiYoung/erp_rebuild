/**
 * 座位标记API
 */

// 获取楼层列表

import request from '@/utils/request'

// 工位列表
export function seatmarkWorkstationList(data) {
  return request({
    url: 'erp/Query/GetPageList ',
    method: 'post',
    data
  })
}

// 保存工位
export function seatmarkSaveWorkstations(data) {
  return request({
    url: 'erp/AmsWorkstation/saveWorkstations',
    method: 'post',
    data
  })
}

// 获取楼层列表
export function getAmsFloorsDownList(data) {
  return request({
    url: 'SearchTool/EexcuteDataSource',
    method: 'get',
    params: data
  })
}
