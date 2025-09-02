import request from '@/utils/request'

export const getGeneralEmail = (data) => {
  return request({
    url: '/celeb/Documents/SaveDocument',
    method: 'post',
    data
  })
}
