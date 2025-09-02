import request from '@/utils/request'

// 商品列表
const GetPromoteProductList = function(data) {
  return request({
    url: 'CelebPromote/GetPromoteProductList',
    method: 'get',
    params: data
  })
}

// 查询商品信息
const QueryGoods = function(data) {
  return request({
    url: 'CelebPromote/QueryGoods',
    method: 'get',
    params: data
  })
}
// 新增商品
const SaveProduct = function(data) {
  return request({
    url: 'CelebPromote/SaveProduct',
    method: 'post',
    data: data
  })
}
//刷新简称
const GetGoodsMessage = function(data) {
  return request({
    url: 'CelebPromote/GetGoodsMessage',
    method: 'get',
    params: data
  })
}
//删除商品
const DeleteProduct = function(data) {
  return request({
    url: 'CelebPromote/DeleteProduct',
    method: 'post',
    data: data
  })
}
// 停启用
const UpdateProduct = function(data) {
  return request({
    url: 'CelebPromote/UpdateProduct',
    method: 'post',
    data: data
  })
}
export default {
  QueryGoods,
  SaveProduct,
  GetPromoteProductList,
  GetGoodsMessage,
  DeleteProduct,
  UpdateProduct
}