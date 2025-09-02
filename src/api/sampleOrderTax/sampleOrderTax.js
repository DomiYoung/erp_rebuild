/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-13 14:00:20
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-06-06 18:22:16
 */
import request from '@/utils/request'
// 推送NC
export function SendSampleNcPostDataVoucherMessageMQ(data) {
  return request({
    url: 'nc/PackageNcPostData/SendSampleNcPostDataVoucherMessageMQ',
    method: 'post',
    data
  })
}
// 生成明细
export function SendCreateSampleNcPostdataVoucherMessageMQ(data) {
  return request({
    url: 'nc/PackageNcPostData/SendCreateSampleNcPostdataVoucherMessageMQ',
    method: 'post',
    data
  })
}
// 生成凭证
export function SendPackageSampleMessageMQ(data) {
  return request({
    url: 'nc/PackageNcPostData/SendPackageSampleMessageMQ',
    method: 'post',
    data
  })
}
// 数据生成
export function CreateSampleNcPostdataAll(data) {
  return request({
    url: 'nc/PackageNcPostData/CreateSampleNcPostdataAll',
    method: 'post',
    data
  })
}
// 打包
export function PackageSampleNcPostdataVoucher(data) {
  return request({
    url: 'nc/PackageNcPostData/PackageSampleNcPostdataVoucher',
    method: 'post',
    data
  })
}

