import request from '@/utils/request'

// 查询投放工具
const GetAllTool = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetAllTool',
    method: 'get',
    params: data
  })
}

// 启禁用
const EditPlateBaseDate = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/EditPlateBaseDate',
    method: 'post',
    data: data
  })
}

// 查询单价类型
const GetAllDocmentsType = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetAllDocmentsType',
    method: 'get',
    params: data
  })
}

// 作废/关闭
const EditExpenseApplication = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/EditExpenseApplication',
    method: 'post',
    data: data
  })
}

// 查询部门信息
const GetCurrentUserDeptList = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetCurrentUserDeptList',
    method: 'get',
    params: data
  })
}

// 查询公司信息
const GetCompanyListByUser = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetCompanyListByUser',
    method: 'get',
    params: data
  })
}

// 费用申请单发起审批
const CreateApprove = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/CreateApprove',
    method: 'post',
    data: data
  })
}
// 费用申请单发起并保存
const SaveAndCreateApprove = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/SaveAndCreateApprove',
    method: 'post',
    data: data
  })
}

// 调整单编辑接口 删除：delete 作废：void
const EditBalanceAdjustment = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/EditBalanceAdjustment',
    method: 'post',
    data: data
  })
}

// 查询税率
const GetTaxList = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/GetTaxList',
    method: 'get',
    params: data
  })
}

// 推送
const PushTempConsumToSrm = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/PushTempConsumToSrm',
    method: 'get',
    params: data
  })
}

// 暂估单--删除
const DeleteTempConsum = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/DeleteTempConsum',
    method: 'post',
    data: data
  })
}

const ReDisposeFlow = function(data) {
  return request({
    url: 'celeb/CelebPlatformCommonFlow/ReDisposeFlow',
    method: 'post',
    data: data
  })
}

// 生成对账单
const CreateBalanceCheck = function(data) {
  return request({
    url: 'celeb/CelebPlatformBalanceCheck/CreateBalanceCheck',
    method: 'post',
    data: data
  })
}

// 生成对账单
const ReCreateTempConsum = function(data) {
  return request({
    url: 'celeb/CelebPlatformBalanceCheck/ReCreateTempConsum',
    method: 'post',
    data: data
  })
}

// 更新对账单
const UpdateBalanceCheck = function(data) {
  return request({
    url: 'celeb/CelebPlatformBalanceCheck/UpdateBalanceCheck',
    method: 'post',
    data: data
  })
}

// 删除对账单
const DeleteBalanceCheckData = function(data) {
  return request({
    url: 'celeb/CelebPlatformBalanceCheck/DeleteBalanceCheckData',
    method: 'post',
    data: data
  })
}

// 判断当前的对账单是否有流水需要更新
const CheckBalanceFlowStatus = function(data) {
  return request({
    url: 'celeb/CelebPlatformBalanceCheck/CheckBalanceFlowStatus',
    method: 'post',
    data: data
  })
}

// 推送
const PushOrderToSrm = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/PushOrderToSrm',
    method: 'get',
    params: data
  })
}

// 系统账户是否可以编辑
const IsCanEdit = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/IsCanEdit',
    method: 'get',
    params: data
  })
}

const InvoiceOcr = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/InvoiceOcr',
    method: 'post',
    data: data
  })
}


const AutoAllocationInvoice = function(data) {
  return request({
    url: 'celeb/PlateformRecharge/AutoAllocationInvoice',
    method: 'post',
    data: data
  })
}

const RejectSettlement = function(data) {
  return request({
    url: 'celeb/CelebPlatformSettlement/RejectSettlement',
    method: 'post',
    data: data
  })
}
export default {
  GetAllTool,
  EditPlateBaseDate,
  GetAllDocmentsType,
  EditExpenseApplication,
  GetCurrentUserDeptList,
  GetCompanyListByUser,
  CreateApprove,
  SaveAndCreateApprove,
  GetTaxList,
  PushTempConsumToSrm,
  EditBalanceAdjustment,
  DeleteTempConsum,
  ReDisposeFlow,
  CreateBalanceCheck,
  ReCreateTempConsum,
  UpdateBalanceCheck,
  DeleteBalanceCheckData,
  GetTaxList,
  PushTempConsumToSrm,
  DeleteTempConsum,
  ReDisposeFlow,
  CheckBalanceFlowStatus,
  PushOrderToSrm,
  IsCanEdit,
  InvoiceOcr,
  AutoAllocationInvoice,
  RejectSettlement
}

