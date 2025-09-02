import request from '@/utils/request'

// 生成单据
export function RedSave(data) {
  return request({
    url: 'celeb/CelebKolPickpool/Save',
    method: 'post',
    data
  })
}

// 操作
export function Operate(data) {
  return request({
    url: 'celeb/CelebKolPickpool/Operate',
    method: 'post',
    data
  })
}

// 导入
export function ReImport(data) {
  return request({
    url: 'celeb/CelebKolPickpool/Import',
    method: 'post',
    data
  })
}

// 获取红人平台
export function GetCelebrityPlatform(data) {
  return request({
    url: 'celeb/CelebKolPickpool/GetCelebrityPlatform',
    method: 'get',
    params: data
  })
}

// 批量采纳
export function BatchAdopts(data) {
  return request({
    url: 'celeb/CelebKolPickpool/BatchAdopts',
    method: 'post',
    data
  })
}

// 批量删除 /api/CelebKolPickpool/BatchAdoptsOperate
export function BatchAdoptsOperate(data) {
  return request({
    url: 'celeb/CelebKolPickpool/BatchAdoptsOperate',
    method: 'post',
    data
  })
}
