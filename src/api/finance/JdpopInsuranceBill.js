import request from '@/utils/request'

// 生成收支项
export const JdpopInsuranceBillConvert = (params) => {
  return request({
    url: '/recon/JdpopInsuranceBill/Convert',
    method: 'post',
    data: params
  })
}
