import request from '@/utils/request'

// 获取tab页模板配置
export function GetMultiFileInfoList(data) {
  return request({
    url: '/GeneralUpload/GetMultiFileInfoList',
    method: 'get',
    params: data
  })
}

// 上传文件明细列表
export function GetFileInfoDetailPageList(data) {
  return request({
    url: '/GeneralUpload/GetFileInfoDetailPageList',
    method: 'get',
    params: data
  })
}

// 保存表格修改
export function UpdateRowInfo(data) {
  return request({
    url: '/GeneralUpload/UpdateRowInfo',
    method: 'post',
    data
  })
}

// 删除数据
export function DeleteRowInfo(data) {
  return request({
    url: '/GeneralUpload/DeleteRowInfo',
    method: 'post',
    data
  })
}

// 修改文件处理状态
export function changeStatus(data) {
  return request({
    url: '/GeneralUpload/ProcessFile',
    method: 'post',
    data
  })
}
