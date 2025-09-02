import request from '@/utils/request'

// 生成单据
export function ChangeStatus(data) {
  return request({
    url: 'celeb/CelebPromoteServiceContentConfig/ChangeStatus',
    method: 'post',
    data
  })
}