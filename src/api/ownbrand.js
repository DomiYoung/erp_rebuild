import request from '@/utils/request'

// 查询原料列表
export function GetMaterialGoodsByCondition(data) {
  return request({
    url: 'OwnBrand/GetMaterialGoodsByCondition',
    method: 'get',
    params: data
  })
}

// 下拉框-原料编号、原料名
export function GetAllMaterialGoods(data) {
  return request({
    url: 'OwnBrand/GetAllMaterialGoods',
    method: 'get',
    params: data
  })
}

// 下拉框-INCI名
export function GetAllINCI(data) {
  return request({
    url: 'OwnBrand/GetAllINCI',
    method: 'get',
    params: data
  })
}

// 远程搜索 inci名
export function GetINCIByName(data) {
  return request({
    url: 'OwnBrand/GetINCIByName',
    method: 'get',
    params: data
  })
}

// 远程搜索 inci名
export function GetINCIById(data) {
  return request({
    url: 'OwnBrand/GetINCIById',
    method: 'get',
    params: data
  })
}

// 下拉框-品牌名
export function GetAllMaterialBrand(data) {
  return request({
    url: 'OwnBrand/GetAllMaterialBrand',
    method: 'get',
    params: data
  })
}

// 原料属性
export function GetAllMaterialNature(data) {
  return request({
    url: 'OwnBrand/GetAllMaterialNature',
    method: 'get',
    params: data
  })
}

// 同步原料
export function SyncMaterialGoods(data) {
  return request({
    url: 'OwnBrand/SyncMaterialGoods',
    method: 'get',
    params: data
  })
}

// 编辑原料
export function EditMaterialGoodsById(data) {
  return request({
    url: 'OwnBrand/EditMaterialGoodsById',
    method: 'post',
    data: data
  })
}

// 新增属性
export function AddNature(data) {
  return request({
    url: 'OwnBrand/AddNature',
    method: 'post',
    data: data
  })
}

// 编辑属性
export function UpdateNature(data) {
  return request({
    url: 'OwnBrand/UpdateNature',
    method: 'post',
    data: data
  })
}

// 删除属性
export function DelNatureById(data) {
  return request({
    url: 'OwnBrand/DelNatureById',
    method: 'post',
    data: data
  })
}

// 查询/导出inci表
export function GetINCIByCondition(data) {
  return request({
    url: 'OwnBrand/GetINCIByCondition',
    method: 'get',
    params: data
  })
}

// 新增inci表
export function AddINCIInfo(data) {
  return request({
    url: 'OwnBrand/AddINCIInfo',
    method: 'post',
    data: data
  })
}

// 编辑inci表
export function UpdateINCIRecord(data) {
  return request({
    url: 'OwnBrand/UpdateINCIRecord',
    method: 'post',
    data: data
  })
}

// 删除inci表
export function DeleteINCIRecord(data) {
  return request({
    url: 'OwnBrand/DeleteINCIRecord',
    method: 'post',
    data: data
  })
}

// 导入inci表
export function ImportINCI(data) {
  return request({
    url: 'OwnBrand/ImportINCI',
    method: 'post',
    data: data
  })
}

// 产品开发组查询/导出打样表
export function GetDrawDesignByCondition(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignByCondition',
    method: 'get',
    params: data
  })
}

// 新增打样单
export function AddDrawDesign(data) {
  return request({
    url: 'OwnBrand/AddDrawDesign',
    method: 'post',
    data: data
  })
}

// 编辑打样单
export function EditDrawDesign(data) {
  return request({
    url: 'OwnBrand/EditDrawDesign',
    method: 'post',
    data: data
  })
}

// 查询项目编号
export function GetProjectNo(data) {
  return request({
    url: 'OwnBrand/GetProjectNo',
    method: 'get',
    params: data
  })
}

// 查询商品名称
export function GetGoodsName(data) {
  return request({
    url: 'OwnBrand/GetGoodsName',
    method: 'get',
    params: data
  })
}

// 提交审核
export function SubmitAudit(data) {
  return request({
    url: 'OwnBrand/SubmitAudit',
    method: 'post',
    data: data
  })
}

// 审核
export function AuditDrawDesignByBusiness(data) {
  return request({
    url: 'OwnBrand/AuditDrawDesignByBusiness',
    method: 'post',
    data: data
  })
}

// 样品反馈
export function SampleFeedback(data) {
  return request({
    url: 'OwnBrand/SampleFeedback',
    method: 'post',
    data: data
  })
}

// 样品确认
export function SampleConfirmation(data) {
  return request({
    url: 'OwnBrand/SampleConfirmation',
    method: 'post',
    data: data
  })
}

// 查看流转详情
export function GetDrawDesignStatus(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignStatus',
    method: 'get',
    params: data
  })
}

// 产品开发组主管审核配方
export function AuditRecipeByBusiness(data) {
  return request({
    url: 'OwnBrand/AuditRecipeByBusiness',
    method: 'post',
    data: data
  })
}

// 产品开发组 Xarky审核配方
export function AuditRecipeByXarky(data) {
  return request({
    url: 'OwnBrand/AuditRecipeByXarky',
    method: 'post',
    data: data
  })
}

// 研发组 查询或者导出打样表
export function GetDrawDesignByConditionByDevelop(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignByConditionByDevelop',
    method: 'get',
    params: data
  })
}

// 保存/提交配方
export function SaveRecipe(data) {
  return request({
    url: 'OwnBrand/SaveRecipe',
    method: 'post',
    data: data
  })
}

// 审核配方
export function AuditRecipeByDevelop(data) {
  return request({
    url: 'OwnBrand/AuditRecipeByDevelop',
    method: 'post',
    data: data
  })
}

// 接受打样单
export function ReceiveDrawDesign(data) {
  return request({
    url: 'OwnBrand/ReceiveDrawDesign',
    method: 'post',
    data: data
  })
}

// 申请人
export function GetDrawDesignCreater(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignCreater',
    method: 'get',
    params: data
  })
}

// 审核人
export function GetDrawDesignAuditor(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignAuditor',
    method: 'get',
    params: data
  })
}

// 打样单研发人员
export function GetDrawDesignDeveloper(data) {
  return request({
    url: 'OwnBrand/GetDrawDesignDeveloper',
    method: 'get',
    params: data
  })
}

// 提交配方审核
export function SubmitRecipeAudit(data) {
  return request({
    url: 'OwnBrand/SubmitRecipeAudit',
    method: 'post',
    data: data
  })
}

// 交付样品
export function DeliverySamples(data) {
  return request({
    url: 'OwnBrand/DeliverySamples',
    method: 'post',
    data: data
  })
}

// 关联商品
export function RelatedGoodsForRecipe(data) {
  return request({
    url: 'OwnBrand/RelatedGoodsForRecipe',
    method: 'post',
    data: data
  })
}

// 查询所关联的商品recipe_id=id
export function GetAllBatchByRecipeId(data) { 
  return request({
    url: 'OwnBrand/GetAllBatchByRecipeId',
    method: 'get',
    params: data
  })
}

// 编辑配方回显
export function GetRecipeByDesignId(data) {
  return request({
    url: 'OwnBrand/GetRecipeByDesignId',
    method: 'get',
    params: data
  })
}

export function GetRecipeByRecipeId(data) {
  return request({
    url: 'OwnBrand/GetRecipeByRecipeId',
    method: 'get',
    params: data
  })
}

// 选择原料回显
export function GetMaterialDetailBySpecNo(data) {
  return request({
    url: 'OwnBrand/GetMaterialDetailBySpecNo',
    method: 'post',
    data: data
  })
}

// 导入配方原料
export function ImportRecipeMaterial(data) {
  return request({
    url: 'OwnBrand/ImportRecipeMaterial',
    method: 'post',
    data: data
  })
}

// 配方列表
export function GetRecipeByCondition(data) {
  return request({
    url: 'OwnBrand/GetRecipeByCondition',
    method: 'get',
    params: data
  })
}

// 配方名
export function GetAllRepice(data) {
  return request({
    url: 'OwnBrand/GetAllRepice',
    method: 'get',
    params: data
  })
}

// 查询关联商品
export function GetRelateGoodsByCondition(data) {
  return request({
    url: 'OwnBrand/GetRelateGoodsByCondition',
    method: 'get',
    params: data
  })
}

// 查询操作工艺
export function GetProcessByCondition(data) {
  return request({
    url: 'OwnBrand/GetProcessByCondition',
    method: 'get',
    params: data
  })
}

// 查询测试项目
export function GetItemByCondition(data) {
  return request({
    url: 'OwnBrand/GetItemByCondition',
    method: 'get',
    params: data
  })
}

// 商品列表
export function GetGoodsByCondition(data) {
  return request({
    url: 'OwnBrand/GetGoodsByCondition',
    method: 'get',
    params: data
  })
}

// 查询批次详情
export function GetBatchByCondition(data) {
  return request({
    url: 'OwnBrand/GetBatchByCondition',
    method: 'get',
    params: data
  })
}

// 查询所有批次
export function GetAllBatch(data) {
  return request({
    url: 'OwnBrand/GetAllBatch',
    method: 'get',
    params: data
  })
}

// 添加批次
export function AddSampleBatchInfo(data) {
  return request({
    url: 'OwnBrand/AddSampleBatchInfo',
    method: 'post',
    data: data
  })
}

// 配方审核人
export function GetRecipeAuditor(data) {
  return request({
    url: 'OwnBrand/GetRecipeAuditor',
    method: 'get',
    params: data
  })
}

// 删除打样表
export function DelDrawDesign(data) {
  return request({
    url: 'OwnBrand/DelDrawDesign',
    method: 'post',
    data: data
  })
}
