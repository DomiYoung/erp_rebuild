/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-22 17:08:54
 */
import request from '@/utils/request';

// 获取渠道
const  GetBcstBrandSalesStatistic = function(data) {
    return request({
        url: 'BcstSalesStatistic/GetBcstBrandSalesStatistic',
        method: 'get',
        params: data
    });
}



// 导出
const  BcstBrandSalesStatisticExport = function(data) {
    return request({
        url: 'BcstSalesStatistic/BcstBrandSalesStatisticExport',
        method: 'get',
        params: data
    });
}
  export default {
    
    GetBcstBrandSalesStatistic,
    BcstBrandSalesStatisticExport
}