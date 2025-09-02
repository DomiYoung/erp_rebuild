

import request from '@/utils/request'

// 统计
const GetReviewDataSummary = function (data) {
    return request({
        url: 'CelebPromote/GetReviewDataSummary',
        method: 'get',
        params: data
    })
}

// 按方案统计
const GetReviewDataList = function (data) {
    return request({
        url: 'CelebPromote/GetReviewDataList',
        method: 'get',
        params: data
    })
}

export default {
    GetReviewDataSummary, 
    GetReviewDataList
}