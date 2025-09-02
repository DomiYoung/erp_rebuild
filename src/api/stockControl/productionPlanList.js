/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-10-10 15:20:18
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-11-10 15:52:17
 */
import request from '@/utils/request'

// 查询生产计划列表
export function GetProcessPlanList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetProcessPlanList',
    method: 'get',
    params: data
  })
}

// 查询生产计划动态表头
export function GetProcessPlanTrendsTitleByDateList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetProcessPlanTrendsTitleByDateList',
    method: 'get',
    params: data
  })
}

// 查询生产单的计划产能
export function GetProcessPlanCapcityList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetProcessPlanCapcityList',
    method: 'get',
    params: data
  })
}

// 查询生产单的计划产能
export function SavePlanNum(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/SavePlanNum',
    method: 'post',
    data
  })
}

// 保存生产计划
export function SaveMapleProcessPlan(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/SaveMapleProcessPlan',
    method: 'post',
    data
  })
}

// 维护单班产能
export function UpdateMapleProcessControllerCapacity(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/UpdateMapleProcessControllerCapacity',
    method: 'post',
    data
  })
}

// 查询生产单半成品库存
export function GetProcessStockList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetProcessStockList',
    method: 'get',
    params: data
  })
}

// 导出生产计划表
export function ExportProcessPlanList(data) {
  return request({
    url: 'ProductionOrder/ExportProcessPlanList',
    method: 'get',
    params: data
  })
}

// 导出生产计划
export function ExportProcessPlan(data) {
  return request({
    url: 'ProductionOrder/ExportProcessPlan',
    method: 'get',
    params: data
  })
}

export function ImportProcessPlanCapacity(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/ImportProcessPlanCapacity',
    method: 'post',
    data
  })
}

export function GetProcessPlanByDateList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetProcessPlanByDateList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 保存达成计划
 * @param {*} data
 * @return {*}
 */
export function SaveMapleProcessPlanAchieved(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/SaveMapleProcessPlanAchieved',
    method: 'post',
    data
  })
}

/**
 * @description: 生产计划汇总表头和查询一起
 * @param {*} data
 * @return {*}
 */
export function GetMapleProcessPlanCapacitySumList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/GetMapleProcessPlanCapacitySumList',
    method: 'get',
    params: data
  })
}

/**
 * @description: 导出
 * @param {*} data
 * @return {*}
 */
export function ExportMapleProcessPlanCapacitySumList(data) {
  return request({
    url: 'maple/MapleProcessPlanCapacity/ExportMapleProcessPlanCapacitySumList',
    method: 'get',
    params: data
  })
}


