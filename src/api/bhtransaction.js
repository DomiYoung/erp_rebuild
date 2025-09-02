// 保宏事务

import request from '@/utils/request'

// 获取保宏核销列表
export function GetBHTaxListByCondition(data) {
    return request({
        url: 'BHTax/GetBHTaxListByCondition',
        method: 'get',
        params: data
    })
}

export function ProcessUploadSummaryData(data) {
    return request({
        url: 'BHTax/ProcessUploadSummaryData',
        method: 'post',
        data: data
    })
}