import request from '@/utils/request'
// 推广执行状态下拉列表
const GetCelebPromoteStatus = function(data) {
  return request({
    url: 'CelebPromote/GetCelebPromoteStatus',
    method: 'get',
    params: data
  })
}
// 推广执行列表查询
const GetExecuteList = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteList',
    method: 'get',
    params: data
  })
}
// 推广执行列表V2查询
const GetExecuteListV2 = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteListV2',
    method: 'get',
    params: data
  })
}
// 取消合作
const CancelExecute = function(data) {
  return request({
    url: 'CelebPromote/CancelExecute',
    method: 'post',
    data: data
  })
}
// 修改内容POST 确认合作
const ModifyExecute = function(data) {
  return request({
    url: 'CelebPromote/ModifyExecute',
    method: 'post',
    data: data
  })
}
// 设置包合同号
const SetPackageContractNo = function(data) {
  return request({
    url: 'CelebPromote/SetPackageContractNo',
    method: 'post',
    data: data
  })
}
// 获取评价数据
const GetWorkComment = function(data) {
  return request({
    url: 'CelebPromote/GetWorkComment',
    method: 'get',
    params: data
  })
}
// 评价确定POST
const WorkComment = function(data) {
  return request({
    url: 'CelebPromote/WorkComment',
    method: 'post',
    data: data
  })
}
// 验收POST
const CheckWork = function(data) {
  return request({
    url: 'CelebPromote/CheckWork',
    method: 'post',
    data: data
  })
}
// 包审批操作记录
const GetApproveRecord = function(data) {
  return request({
    url: 'CelebPromote/GetApproveRecord',
    method: 'get',
    params: data
  })
}
// 撤销操作
const CancelOperate = function(data) {
  return request({
    url: 'CelebPromote/CancelOperate',
    method: 'post',
    data: data
  })
}
// 优惠券下拉接口
const GetCouponList = function(data) {
  return request({
    url: 'CelebPromote/GetCouponList',
    method: 'get',
    params: data
  })
}
// 一般推广验收的保存接口
const CheckCommentWork = function(data) {
  return request({
    url: 'CelebPromote/CheckCommentWork',
    method: 'post',
    data: data
  })
}
// 直播推广回显接口
const GetLiveCheckCommentWork = function(data) {
  return request({
    url: 'CelebPromote/GetLiveCheckCommentWork',
    method: 'get',
    params: data
  })
}
// 直播推广保存接口
const LiveCheckCommentWork = function(data) {
  return request({
    url: 'CelebPromote/LiveCheckCommentWork',
    method: 'post',
    data: data
  })
}
// 导入保存接口
const ImportGoodsFilesInfo = function(data) {
  return request({
    url: 'CelebPromote/ImportGoodsFilesInfo',
    method: 'post',
    data: data
  })
}
// 批量验收确认接口
const BatchCheck = function(data) {
  return request({
    url: 'CelebPromote/BatchCheck',
    method: 'post',
    data: data
  })
}
// 一般推广验收确认
const TwoRoleCheck = function(data) {
  return request({
    url: 'CelebPromote/TwoRoleCheck',
    method: 'post',
    data: data
  })
}
// 关联合同时校验是否有相同得结算公司
const GetCelebArchiveCompany = function(data) {
  return request({
    url: 'CelebPromote/GetCelebArchiveCompany',
    method: 'get',
    params: data
  })
}
// 导出商品花费接口
const ExportCelebData = function(data) {
  return request({
    url: 'celeb/PromoteFinanceReport/ExportBusinessList',
    method: 'post',
    data
  })
}
// 推广方案得推广执行
const GetExecuteListV2ForProject = function(data) {
  return request({
    url: 'CelebPromote/GetExecuteListV2ForProject',
    method: 'get',
    params: data
  })
}
// 获取合同号设置合作内容
const GetWillSetContractWorkList = function(data) {
  return request({
    url: 'CelebPromote/GetWillSetContractWorkList',
    method: 'get',
    params: data
  })
}
// 获取结算公司下拉接口
const GetArchiveCompany = function(data) {
  return request({
    url: 'CelebPromote/GetArchiveCompany',
    method: 'get',
    params: data
  })
}
// 获取当前登录角色来默认当前创建人
const GetCurrentUserWithRole = function(data) {
  return request({
    url: 'CelebPromote/GetCurrentUserWithRole',
    method: 'get',
    params: data
  })
}

// 验收时校验发布链接
function CheckUrlHasData(data) {
  return request({
    url: 'CelebPromote/CheckUrlHasData',
    method: 'get',
    params: data
  })
}
// 发布时校验发布链接格式
function CheckUrlIsCorrect(data) {
  return request({
    url: 'CelebPromote/CheckUrlIsCorrect',
    method: 'get',
    params: data
  })
}
// 撤回
function RevokeElectronContract(data) {
  return request({
    url: 'CelebPromote/RevokeElectronContract',
    method: 'post',
    data
  })
}
// 驳回
function WorkCancleFinanceDismiss(data) {
  return request({
    url: 'CelebPromote/WorkCancleFinanceDismiss',
    method: 'post',
    data
  })
}
// 发起合同详List
function GetContractApplyList(data) {
  return request({
    url: 'CelebPromote/GetContractApplyList',
    method: 'get',
    params: data
  })
}

// 发起合同详情
function GetContractApplyDetail(data) {
  return request({
    url: 'CelebPromote/GetContractApplyDetail',
    method: 'get',
    params: data
  })
}

// 取消合作申请弹窗 list
function GetCancelContractWorkList(data) {
  return request({
    url: 'CelebPromote/GetCancelContractWorkList',
    method: 'get',
    params: data
  })
}

// 取消合作详情
function GetWorkCancleInfo(data) {
  return request({
    url: 'CelebPromote/GetWorkCancleInfo',
    method: 'get',
    params: data
  })
}

// 发起合同
function StartContract(data) {
  return request({
    url: 'CelebPromote/StartContract',
    method: 'post',
    data
  })
}

// 取消合作
function WorkCancle(data) {
  return request({
    url: 'CelebPromote/WorkCancle',
    method: 'post',
    data
  })
}

// 取消合作 财务确认
function WorkCancleFinanceConfirm(data) {
  return request({
    url: 'CelebPromote/WorkCancleFinanceConfirm',
    method: 'post',
    data
  })
}

// 从原合同取消
function CancelEsignContract(data) {
  return request({
    url: 'CelebPromote/CancelEsignContract',
    method: 'post',
    data
  })
}

// 取消关联合同
function CancelRelContract(data) {
  return request({
    url: 'CelebPromote/CancelRelContract',
    method: 'post',
    data
  })
}

// 撤回取消
function UndoCancelContract(data) {
  return request({
    url: 'CelebPromote/UndoCancelContract',
    method: 'post',
    data
  })
}

// 导出品牌花费接口
function ExportBrandCostData(data) {
  return request({
    url: 'CelebPromote/ExportBrandCostData',
    method: 'get',
    params: data
  })
}

// 财务报表导出
function ExportList(data) {
  return request({
    url: 'celeb/PromoteFinanceReport/ExportList',
    method: 'post',
    responseType: 'blob',
    data
  })
}

// 推广执行 撤回
function ReBack(data) {
  return request({
    url: 'CelebPromote/ReBack',
    method: 'get',
    params: data
  })
}
// 推广执行 根据红人查询 已关联的 带货平台数据
function GetCeleb_Promote_DHInfo(data) {
  return request({
    url: 'CelebPromote/GetCeleb_Promote_DHInfo',
    method: 'get',
    params: data
  })
}
// 店铺平台商品链接校验返回商品ID
function CheckItemUrlIsCorrect(data) {
  return request({
    url: 'CelebPromote/CheckItemUrlIsCorrect',
    method: 'get',
    params: data
  })
}
// 带货平台数据
function GetTg_Alimama_Media_Promotion(data) {
  return request({
    url: 'CelebPromote/GetTg_Alimama_Media_Promotion',
    method: 'get',
    params: data
  })
}
// 根据launch_id获取投后数据
function GetLaunchHistoryByLanunchId(data) {
  return request({
    url: 'CelebPromote/GetLaunchHistoryByLanunchId',
    method: 'get',
    params: data
  })
}
// 手动更新或者新建投后数据
function EditLaunchInfo(data) {
  return request({
    url: 'CelebPromote/EditLaunchInfo',
    method: 'post',
    data
  })
}

// 获取工作移交人员列表
function GetMediaCrewByLeader(data) {
  return request({
    url: 'CelebPromote/GetMediaCrewByLeader',
    method: 'get',
    params: data
  })
}

// 工作移交
function HandoverWork(data) {
  return request({
    url: 'HandoverWork/HandoverWork',
    method: 'post',
    data
  })
}

// 驳回
function DismissAcceptance(data) {
  return request({
    url: 'CelebPromote/DismissAcceptance',
    method: 'post',
    data
  })
}

// 是否待我处理
function GetCurrentUserDispose(data) {
  return request({
    url: 'CelebPromote/GetCurrentUserDispose',
    method: 'get',
    params: data
  })
}

// 变更合同号
function ChangeContractNo(data) {
  return request({
    url: 'CelebPromote/ChangeContractNo',
    method: 'post',
    data
  })
}

// 拆分取消
function SplitWorkToNewPackage(data) {
  return request({
    url: 'CelebPromote/SplitWorkToNewPackage',
    method: 'post',
    data
  })
}
export default {
  ReBack,
  ExportBrandCostData,
  GetExecuteList,
  GetExecuteListV2,
  CancelExecute,
  ModifyExecute,
  SetPackageContractNo,
  GetWorkComment,
  WorkComment,
  CheckWork,
  GetCelebPromoteStatus,
  GetApproveRecord,
  CancelOperate,
  GetCouponList,
  CheckCommentWork,
  GetLiveCheckCommentWork,
  LiveCheckCommentWork,
  ImportGoodsFilesInfo,
  BatchCheck,
  TwoRoleCheck,
  GetCelebArchiveCompany,
  ExportCelebData,
  GetExecuteListV2ForProject,
  GetWillSetContractWorkList,
  GetArchiveCompany,
  GetCurrentUserWithRole,
  CheckUrlHasData,
  CheckUrlIsCorrect,
  RevokeElectronContract,
  WorkCancleFinanceDismiss,
  GetContractApplyList,
  GetContractApplyDetail,
  GetCancelContractWorkList,
  GetWorkCancleInfo,
  StartContract,
  WorkCancle,
  WorkCancleFinanceConfirm,
  CancelEsignContract,
  CancelRelContract,
  UndoCancelContract,
  GetCeleb_Promote_DHInfo,
  CheckItemUrlIsCorrect,
  GetTg_Alimama_Media_Promotion,
  GetLaunchHistoryByLanunchId,
  EditLaunchInfo,
  GetMediaCrewByLeader,
  HandoverWork,
  DismissAcceptance,
  GetCurrentUserDispose,
  ChangeContractNo,
  SplitWorkToNewPackage,
  ExportList
}
