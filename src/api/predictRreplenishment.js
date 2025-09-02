import request from '@/utils/request'

// 导入 erp/JdReplenish/ImportTemplateData
export function ImportTemplateData(data) {
  return request({
    url: 'erp/JdReplenish/ImportTemplateData',
    method: 'post',
    data: data
  })
}

// 创建补货单 erp/JdReplenish/CreateReplenishOrder
export function CreateReplenishOrder(data) {
  return request({
    url: 'erp/JdReplenish/CreateReplenishOrder',
    method: 'post',
    data: data
  })
}

// 取消erp/JdReplenish/CancelReplenishOrder
export function CancelReplenishOrder(data) {
  return request({
    url: 'erp/JdReplenish/CancelReplenishOrder',
    method: 'post',
    data: data
  })
}
