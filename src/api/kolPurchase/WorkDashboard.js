import request from '@/utils/request'

// 获取核心品牌 (Auth)
export function GetCoreBrands(data) {
  return request({
    url: 'celeb/CelebPromoteDashBoard/GetCoreBrands',
    method: 'get',
    params: data
  })
}

// 获取品牌对应产品 (Auth)
export function GetProductsByWdtBrandIds(data) {
  return request({
    url: 'celeb/CelebPromoteDashBoard/GetProductsByWdtBrandIds',
    method: 'post',
    data
  })
}


// 获取工作仪表盘数据 (Auth)
export function GetPromoteWorkDashBoardInfo(data) {
  return request({
    url: 'celeb/CelebPromoteDashBoard/GetPromoteWorkDashBoardInfo',
    method: 'post',
    data
  })
}