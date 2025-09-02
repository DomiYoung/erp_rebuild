// 推广方案

import request from '@/utils/request'
// 状态
const GetCelebPromoteStatus = function (data) {
  return request({
    url: 'CelebPromote/GetCelebPromoteStatus',
    method: 'get',
    params: data
  })
}
// 推广方案列表
const GetProjectList = function (data) {
  return request({
    url: 'CelebPromote/GetProjectList',
    method: 'get',
    params: data
  })
}

// 推广方案详情
const GetProjectSummaryInfo = function (data) {
  return request({
    url: 'CelebPromote/GetProjectSummaryInfo',
    method: 'get',
    params: data
  })
}

// 推广评论查询
const GetPromoteComment = function (data) {
  return request({
    url: 'CelebPromote/GetPromoteComment',
    method: 'get',
    params: data
  })
}

// 添加评论
const AddPromoteComment = function (data) {
  return request({
    url: 'CelebPromote/AddPromoteComment',
    method: 'post',
    data: data
  })
}

// 获取方案过程信息
const GetProcessDataList = function (data) {
  return request({
    url: 'CelebPromote/GetProcessDataList',
    method: 'get',
    params: data
  })
}
// 红人审核列表查询
const GetApproveListByCeleb = function (data) {
  return request({
    url: 'CelebPromote/GetApproveListByCeleb',
    method: 'get',
    params: data
  })
}
// 获取方案下的红人审核
const GetApproveListByProject = function (data) {
  return request({
    url: 'CelebPromote/GetApproveListByProject',
    method: 'get',
    params: data
  })
}
// 红人审核列表的审核
const OperatePackageForApprove = function (data) {
  return request({
    url: 'CelebPromote/OperatePackageForApprove',
    method: 'post',
    data: data
  })
}
// 红人统计审核条数
const GetApproveCount = function (data) {
  return request({
    url: 'CelebPromote/GetApproveCount',
    method: 'get',
    params: data
  })
}
// 合作效果
const GetCelebWorkList = function (data) {
  return request({
    url: 'CelebPromote/GetCelebWorkList',
    method: 'get',
    params: data
  })
}
// 方案驳回的接口
const RejectProject = function (data) {
  return request({
    url: 'CelebPromote/RejectProject',
    method: 'get',
    params: data
  })
}
// 获取直播间信息
const GetLiveRoomInfo = function (data) {
  return request({
    url: 'CelebPromote/GetLiveRoomInfo',
    method: 'get',
    params: data
  })
}
// 方案作废
const ProjectCancel = function (data) {
  return request({
    url: 'CelebPromote/ProjectCancel',
    method: 'get',
    params: data
  })
}
// 合作作废
const PackageCancel = function (data) {
  return request({
    url: 'CelebPromote/PackageCancel',
    method: 'get',
    params: data
  })
}
// 老板评论
const AddCommentToApprove = function (data) {
  return request({
    url: 'CelebPromote/AddCommentToApprove',
    method: 'post',
    data
  })
}
// 获取方案下商品列表
const GetProductListOfProject = function (data) {
  return request({
    url: 'CelebPromote/GetProductListOfProject',
    method: 'get',
    params: data
  })
}
// 编辑获取一般推广
const GetCommonPromote = function (data) {
  return request({
    url: 'CelebPromote/GetCommonPromote',
    method: 'get',
    params: data
  })
}
// 编辑一般推广保存接口
const CommonPromoteEdit = function (data) {
  return request({
    url: 'CelebPromote/CommonPromoteEdit',
    method: 'post',
    data
  })
}
// 编辑获取直播推广
const GetLivePromote = function (data) {
  return request({
    url: 'CelebPromote/GetLivePromote',
    method: 'get',
    params: data
  })
}
// 编辑直播推广保存接口
const LivePromoteEdit = function (data) {
  return request({
    url: 'CelebPromote/LivePromoteEdit',
    method: 'post',
    data
  })
}

// 修改预计预计推广/直播日期
const EditPublishTime = function (data) {
  return request({
    url: 'CelebPromote/EditPublishTime',
    method: 'post',
    data
  })
}

// 判断当前登陆人是否是主管或者老板角色
const GetCurrentUserMediaRole = function (data) {
  return request({
    url: 'CelebPromote/GetCurrentUserMediaRole',
    method: 'get',
    params: data
  })
}
// 未发起需发起审批
const SinglePackageStart = function (data) {
  return request({
    url: 'CelebPromote/SinglePackageStart',
    method: 'post',
    data
  })
}

// 查询头像
function GetCelebInfoById(data) {
  return request({
    url: 'CelebPromote/GetCelebInfoById',
    method: 'get',
    params: data
  })
}

// 撤回复审
function ReviewCancel(data) {
  return request({
    url: 'CelebPromote/ReviewCancel',
    method: 'post',
    data
  })
}

// 获取复审记录
function GetBeforeReviewWorkLog(data) {
  return request({
    url: 'CelebPromote/GetBeforeReviewWorkLog',
    method: 'get',
    params: data
  })
}

// 根据用户来获取存在确认发布异常的推广
function GetPublishExceptByUserId(data) {
  return request({
    url: 'CelebPromote/GetPublishExceptByUserId',
    method: 'get',
    params: data
  })
}
// 根据角色获取审批通过文案
function GetCelebThroughTextList(data) {
  return request({
    url: 'CelebPromote/GetCelebThroughTextList',
    method: 'get',
    params: data
  })
}
// 根据当前登录人获取推广预算base
function GetCelebBudgetBase(data) {
  return request({
    url: '/CelebBrandBudget/GetCelebBudgetBase',
    method: 'get',
    params: data
  })
}
// 获取登录人可查看预算
function GetCelebBudgetByUser(data) {
  return request({
    url: '/CelebBrandBudget/GetCelebBudgetByUser',
    method: 'get',
    params: data
  })
}
export default {
  ReviewCancel,
  GetProjectList,
  GetProjectSummaryInfo,
  GetPromoteComment,
  AddPromoteComment,
  GetProcessDataList,
  GetApproveListByCeleb,
  GetApproveListByProject,
  OperatePackageForApprove, // 红人审核
  GetApproveCount, // 统计条数
  GetCelebPromoteStatus, // 状态
  GetCelebWorkList, // 合作效果
  RejectProject, // 方案驳回
  GetLiveRoomInfo, // 直播间信息
  ProjectCancel, // 方案作废
  PackageCancel, // 合作作废
  AddCommentToApprove, // 老板评论
  GetProductListOfProject, // 获取方案下商品列表
  GetCommonPromote,
  CommonPromoteEdit,
  GetLivePromote,
  LivePromoteEdit,
  EditPublishTime,
  GetCurrentUserMediaRole,
  SinglePackageStart,
  GetCelebInfoById,
  GetBeforeReviewWorkLog,
  GetPublishExceptByUserId,
  GetCelebThroughTextList,
  GetCelebBudgetBase,
  GetCelebBudgetByUser
}
