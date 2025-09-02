// 税率管理

import request from '@/utils/request'
// 获取税率
export function QueryTaxRateConfig(data) {
    return request({
        url: 'TaxRate/QueryTaxRateConfig',
        method: 'get',
        params: data
    })
}
// 修改税率
export function UpdateTaxRateConfig(data) {
    return request({
        url: 'TaxRate/UpdateTaxRateConfig',
        method: 'post',
        data: data
    })
}