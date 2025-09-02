// mysql

import request from '@/utils/request'

// 获取任务列表
export function GetTaskHistoryByUser(data) {
    return request({
        url: 'Cainiao/GetTaskHistoryByUser',
        method: 'get',
        params: data
    })
}
