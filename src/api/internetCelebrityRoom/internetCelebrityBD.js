import request from '@/utils/request'

// 查询红人bd列表
export function GetCelebrityBdList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityBdList',
    method: 'get',
    params: data
  })
}

// 保存红人bd任务
export function SaveCelebrityBdTask(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityBdTask',
    method: 'post',
    data
  })
}

// 删除红人bd任务
export function DeleteCelebrityBdTask(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityBdTask',
    method: 'post',
    data
  })
}

// 保存红人bd跟进记录
export function SaveCelebrityBdFollowRecords(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityBdFollowRecords',
    method: 'post',
    data
  })
}

// 删除红人bd跟进记录
export function DeleteCelebrityBdFollowRecords(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityBdFollowRecords',
    method: 'post',
    data
  })
}

// 查询跟进任务
export function GetCelebrityBdRecordsListByBdId(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityBdRecordsListByBdId',
    method: 'get',
    params: data
  })
}

// 获取负责人;
export function GetResponsibleList(data) {
  return request({
    url: 'CelebrityLibrary/GetResponsibleList',
    method: 'get',
    params: data
  })
}
// 查询所有负责人;
export function GetAllResponsibleList(data) {
  return request({
    url: 'CelebrityLibrary/GetAllResponsibleList',
    method: 'get',
    params: data
  })
}
// 获取创建人
export function GetCreateUserList(data) {
  return request({
    url: 'CelebrityLibrary/GetCreateUserList',
    method: 'get',
    params: data
  })
}

// 红人联系人list
export function GetCelebrityContactsList(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityContactsList',
    method: 'get',
    params: data
  })
}

// 红人联系人明细
export function GetCelebrityContactsInfo(data) {
  return request({
    url: 'CelebrityLibrary/GetCelebrityContactsInfo',
    method: 'get',
    params: data
  })
}

// 保存红人联系人
export function SaveCelebrityContacts(data) {
  return request({
    url: 'CelebrityLibrary/SaveCelebrityContacts',
    method: 'post',
    data
  })
}

// 删除红人联系人
export function DeleteCelebrityContacts(data) {
  return request({
    url: 'CelebrityLibrary/DeleteCelebrityContacts',
    method: 'post',
    data
  })
}

