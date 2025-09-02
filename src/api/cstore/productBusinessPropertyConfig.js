/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-03-26 13:59:10
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-03-26 14:12:10
 * @FilePath: \oak\src\api\cstore\productBusinessPropertyConfig.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 类目目标配置-类目下拉列表
export function GetproductBusinessProperty(data) {
  return request({
    url: 'erp/ShopProfit/GetSecond',
    method: 'get',
    params: data
  })
}
