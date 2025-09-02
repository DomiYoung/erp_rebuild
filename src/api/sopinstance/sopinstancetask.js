/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-12-31 16:14:12
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-09 12:41:37
 */
import request from '@/utils/request'

// 获取sop实例任务列表
export function GetInstanceTask(data) {
  return request({
    url: 'sop/SOP/GetSOPInstanceTaskList',
    method: 'get',
    params: data
  })
}

// 设置任务状态
export function SetInstanceTaskStatus(data) {
  return request({
    url: 'sop/SOP/SetInstanceTaskStatus',
    method: 'post',
    params: data
  })
}

// 设置子任务任务状态
export function SetInstanceTaskDetailStatus(data) {
  return request({
    url: 'sop/SOP/SetInstanceTaskDetailStatus',
    method: 'post',
    params: data
  })
}

// 获取period下拉列表
export function GetInstancePeriod() {
  return request({
    url: 'sop/SOP/GetInstancePeriod',
    method: 'get'
  })
}

export default{
  GetInstanceTask,
  GetInstancePeriod,
  SetInstanceTaskStatus,
  SetInstanceTaskDetailStatus
}
