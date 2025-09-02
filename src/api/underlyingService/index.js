// 文件管理

import request from '@/utils/request'

// 获取文件
export function file(data) {
  return request({
    url: `file/FileSYS/file`,
    method: 'get',
    params: data
  })
}

// 获取分享文件
export function fileshare(data) {
  return request({
    // url: `file/FileSYS/fileshare/${data}`,
    url: `file/FileSYS/fileshare`,
    method: 'get',
    params: data
  })
}

// 文件存储管理list
export function GetFiles(data) {
  return request({
    url: `file/FileSYS/GetFiles`,
    method: 'get',
    params: data
  })
}

// 文件访问限制
export function vistlimit(data) {
  return request({
    url: `file/FileSYS/vistlimit`,
    method: 'post',
    data
  })
}

// 文件访问日志list
export function GetFileLog(data) {
  return request({
    url: `file/FileSYS/GetFileLog`,
    method: 'get',
    params: data
  })
}

// 文件分享日志list
export function GetFileShareLog(data) {
  return request({
    url: `file/FileSYS/GetFileShareLog`,
    method: 'get',
    params: data
  })
}

// 文件权限管理list
export function GetFileAccessPermission(data) {
  return request({
    url: `file/FileSYS/GetFileAccessPermission`,
    method: 'get',
    params: data
  })
}

// 文件目录
export function GetFileClassDirtory(data) {
  return request({
    url: `file/FileSYS/GetFileClassDirtory`,
    method: 'get',
    params: data
  })
}

// 修改目录权限
export function fileclasspower(data) {
  return request({
    url: `file/FileSYS/fileclasspower`,
    method: 'post',
    data
  })
}

/**
     * @description: 死信队列api
     * @time  2022/05/12
     * @return {type}
     */

//  获取服务器RabbitMQ配置
export function ServerConfigs(data) {
  return request({
    url: 'ibs/RabbitMQManager/ServerEnvironment',
    method: 'get',
    params: data
  })
}

// 获取某个环境下的所有队列信息
export function QueueInfos(data) {
  return request({
    url: 'ibs/RabbitMQManager/ServerVhost',
    method: 'get',
    params: data
  })
}

// 获取源队列可以转发的队列列表
export function serverQueueInfos(data) {
  return request({
    url: 'ibs/RabbitMQManager/serverQueueInfos',
    method: 'get',
    params: data
  })
}

// 获取服务器目标队列信息
export function ServerQueueMapping(data) {
  return request({
    url: 'ibs/RabbitMQManager/ServerQueueForwardMappingInfos',
    method: 'get',
    params: data
  })
}

// 添加或者修改源队列的绑定信息
export function QueueMapping(data) {
  return request({
    url: 'ibs/RabbitMQManager/QueueMapping',
    method: 'post',
    data
  })
}

// 查询配置列表
export function ServerQueueMappingList(data) {
  return request({
    url: 'ibs/RabbitMQManager/ServerQueueMappingList',
    method: 'get',
    params: data
  })
}

// 查询队列的可推送消息
export function QueueMessages(data) {
  return request({
    url: 'ibs/RabbitMQManager/QueueMessages',
    method: 'get',
    params: data
  })
}

// 修改消息队列
export function editQueueMessages(data) {
  return request({
    url: 'ibs/RabbitMQManager/QueueMessages',
    method: 'post',
    data
  })
}

// 推送队列信息
export function PushQueueMessages(data) {
  return request({
    url: 'ibs/RabbitMQManager/PushQueueMessages',
    method: 'post',
    data
  })
}

// 批量删除
export function DeleteMessages(data) {
  return request({
    url: 'ibs/RabbitMQManager/DeleteMessages',
    method: 'post',
    data
  })
}

// 一键推送所有未成功数据
export function PushAllMessages(data) {
  return request({
    url: 'ibs/RabbitMQManager/PushAllMessages',
    method: 'post',
    data
  })
}

