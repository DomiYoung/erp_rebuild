/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-10-26 13:29:33
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-10-27 10:29:46
 * @FilePath: \oak\src\api\ncAgencyBalanceDiffTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import request from '@/utils/request'

//  实时调整
export function BeginAdjust(data) {
  return request({
    url: 'recon/DF/BeginAdjust',
    method: 'post',
    data: data
  })
}

//  余额差异详情
export function GetDFDiffDetail(data) {
  return request({
    url: 'recon/DF/GetDFDiffDetail',
    method: 'post',
    data: data
  })
}

