import request from '@/utils/request'

// 获取品牌列表
export function GetBrand(data) {
  return request({
    url: 'BlackList/GetBrand/',
    method: 'get',
    params: data
  })
}

// 选择商品弹框的品牌下拉列表
export function GetGoods_Brand(data) {
  return request({
    url: '/BlacklistManagement/GetAllBrandList',
    method: 'get',
    params: data
  })
}



// 获取黑名单详情列表
export function GetDetail(data) {
  return request({
    url: '/BlackList/GetDetail',
    method: 'get',
    params: data
  })
}

// 导出表格
export function exportExcel(data) {
  return request({
    url: '/BlackList/DetailInfoList',
    method: "post",
    data
  })
}