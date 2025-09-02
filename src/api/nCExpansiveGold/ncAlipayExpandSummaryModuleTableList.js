/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-08 10:22:08
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-07-08 11:23:14
 * @FilePath: \oak\src\api\nCExpansiveGold\ncAlipayExpandSummaryModuleTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 生成单据
export function Create(data) {
  return request({
    url: 'NcAlipayExpandSummary/Create',
    method: 'post',
    data
  })
}

// 推送NC
export function Push(data) {
  return request({
    url: 'NcAlipayExpandSummary/Push',
    method: 'post',
    data
  })
}

// 删除
export function Delete(data) {
  return request({
    url: 'NcAlipayExpandSummary/Delete',
    method: 'post',
    data
  })
}

