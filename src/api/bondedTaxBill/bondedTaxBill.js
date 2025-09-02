import request from '@/utils/request'

// 发起对账
export function StartRecon(data) {
  return request({
    url: '/recon/TaxBillRecon/StartRecon',
    method: 'post',
    data
  })
}

// 导出明细
export function ExportList(data) {
  return request({
    url: '/recon/Query/ExportList',
    method: 'post',
    data
  })
}
