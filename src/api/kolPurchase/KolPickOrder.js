import request from '@/utils/request'

// 生成单据
export function EditPickOrder(data) {
  return request({
    url: 'celeb/KolPurchase/EditPickOrder',
    method: 'post',
    data
  })
}

// 单据转交列表
export function GetHandoverList(data) {
  return request({
    url: 'celeb/CelebDocumentHandover/GetList',
    method: 'post',
    data
  })
}

// 单据转交操作
export function Handover(data) {
  return request({
    url: 'celeb/CelebDocumentHandover/Handover',
    method: 'post',
    data
  })
}

export function GetUserList(data) {
  return request({
    url: 'celeb/CelebDocumentHandover/GetUserList',
    method: 'get',
    params: data
  })
}

// 变更记录
export function GetPickOrderChangeList(data) {
  return request({
    url: 'celeb/KolPurchase/GetPickOrderChangeList',
    method: 'get',
    params: data
  })
}

// 变更记录
export function GetPickOrderChanges(data) {
  return request({
    url: 'celeb/KolPurchase/GetPickOrderChanges',
    method: 'get',
    params: data
  })
}

