/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-04 15:21:39
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-08-04 15:58:46
 * @FilePath: \oak\src\api\ChannelReleaseReportData\channelLaunchROI.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 获取抖音渠道ROI/收入数据列表
export function GetDyRoiIncomeList(data) {
  return request({
    url: 'CelebPromote/GetDyRoiIncomeList',
    method: 'get',
    params: data
  })
}

// 自有品牌下拉数据
export function GetOwnBrand(data) {
  return request({
    url: 'CoreData/GetOwnBrand',
    method: 'get',
    params: data
  })
}

// 导出抖音渠道ROI/收入数据列表
export function ExportDyRoiIncomeList(data) {
  return request({
    url: 'CelebPromote/ExportDyRoiIncomeList',
    method: 'get',
    params: data
  })
}
