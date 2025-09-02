import request from '@/utils/request'

// 获取七牛云上传token
export function getToken() {
  return request({
    url: '/qiniu/upload/token',
    method: 'get'
  })
}

// 删除七牛云文件
export function deleteFile(key) {
  return request({
    url: '/qiniu/delete',
    method: 'post',
    data: { key }
  })
}
