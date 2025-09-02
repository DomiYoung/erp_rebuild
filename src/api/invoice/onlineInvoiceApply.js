
import request from '@/utils/request'

// 获取开票数据
export function GetCreateDataFromCache(data) {
  return request({
    url: 'invoice/OnlineInvoiceApplication/GetCreateDataFromCache',
    method: 'get',
    params: data
  })
}

// 保存开票数据
export function InputInvoiceAdd(data) {
  return request({
    url: 'invoice/InputInvoice/Add',
    method: 'post',
    data
  })
}

// 保存开票数据
export function InputInvoiceUpdate(data) {
  return request({
    url: 'invoice/InputInvoice/Update',
    method: 'post',
    data
  })
}
