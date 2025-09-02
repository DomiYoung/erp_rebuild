import request from '@/utils/request'

export function SendSrmOrNcStorage(data) {
  return request({
    url: '/celeb/KolPurchase/SendSrmOrNcStorage',
    method: 'get',
    params: data
  })
}
