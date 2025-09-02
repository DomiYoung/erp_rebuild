import request from '@/utils/request'


// 获取黑名单管理列表
export function GetBlackList(data) {
  return request({
    url: '/BlackList/GetList',
    method: 'get',
    params: data
  })
}

// 搜索店铺信息
export function GetshopInfo(data) {
  return request({
    url: '/BlackList/SearchFx/',
    method: 'get',
    params: data
  })
}

// 搜索品牌信息
export function initBrand(data) {
  return request({
    url: '/BlacklistManagement/GetBrandListByName',
    method: 'get',
    params: data
  })
}

// 搜索商品信息
export function GetGoods(data) {
  return request({
    url: '/BlacklistManagement/GetGoods',
    method: 'get',
    params: data
  })
}

// 根据传入的字段判断是否有关联信息
export function GetRelatedInfo(data) {
  return request({
    url: '/BlacklistManagement/SearchFxSeller',
    method: 'get',
    params: data
  })
}

// 增加黑名单
export function AddBlackList(data) {
  return request({
    url: '/BlacklistManagement/AddBlackList',
    method: "post",
    data
  })
}

// 编辑黑名单
export function EditBlack(data) {
  return request({
    url: '/BlackList/EditBlack',
    method: "post",
    data
  })
}



// 查看全部设置
export function GetALLSet(data) {
  return request({
    url: '/BlackList/GetALLSet',
    method: 'get',
    params: data
  })
}

// 从草稿状态到待审核
export function CreateBlackListJJFlow(data) {
  return request({
    url: '/BlacklistManagement/CreateBlackListJJFlow',
    method: "post",
    data
  })
}

// 待审核状态的通过审批
export function ApprovalBlackList(data) {
  return request({
    url: '/BlacklistManagement/ApprovalBlackList',
    method: "post",
    data
  })
}

// 待审核状态驳回审批
export function RejectBlackList(data) {
  return request({
    url: '/BlacklistManagement/RejectBlackList',
    method: "post",
    data
  })
}

// 已审核状态停用操作
export function ReCall(data) {
  return request({
    url: '/BlackList/ReCall',
    method: "post",
    data
  })
}



// 通过店铺，客户主体，或者客户网名查询关联的信息
export function SearchFxByShop(data) {
  return request({
    url: '/Blacklist/SearchFxByShop',
    method: "post",
    data
  })
}

// 导出表格
export function exportExcel(data) {
  return request({
    url: '/BlackList/BlackListInfoList',
    method: "post",
    data
  })
}

// 查看日志
export function see_log(data) {
  return request({
    url: '/BlacklistManagement/SearchInterceptionLog',
    method: 'get',
    params: data
  })
}

// 黑名单明细列表点击设置状态查询
export function get_blackCodelist(data) {
  return request({
    url: '/BlackList/GetListById',
    method: 'get',
    params: data
  })
}








