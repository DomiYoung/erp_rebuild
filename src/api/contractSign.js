// 合同签署
import request from '@/utils/request'

//! 获取模板类型
export function GetTemplateType(data) {
  return request({
    url: 'ESign/GetTemplateType',
    method: 'get',
    params: data
  })
}
// 标签得option接口
export function GetTemplateTag(data) {
  return request({
    url: 'ESign/GetTemplateTag',
    method: 'get',
    params: data
  })
}
// 获取合同模板列表
export function GetTemplateList(data) {
  return request({
    url: 'ESign/GetTemplateList',
    method: 'get',
    params: data
  })
}
// 新增合同模板
export function AddTemplate(data) {
  return request({
    url: 'ESign/AddTemplate',
    method: 'post',
    data: data
  })
}
// 评论接口
export function GetDingTalkComment(data) {
  return request({
    url: 'ESign/GetDingTalkComment',
    method: 'get',
    params: data
  })
}
//! 合同一览列表接口
export function GetContractList(data) {
  return request({
    url: 'ESign/GetContractList',
    method: 'get',
    params: data
  })
}
// 合同状态option 列表
export function GetSignStatus(data) {
  return request({
    url: 'ESign/GetSignStatus',
    method: 'get',
    params: data
  })
}
export function GetExpireInList(data) {
  return request({
    url: 'ESign/GetExpireInList',
    method: 'get',
    params: data
  })
}
// todo导出excel
export function ExportContractList(data) {
  return request({
    url: 'ESign/ExportContractList',
    method: 'get',
    params: data
  })
}
// todo导出PDF
export function ExportFlowPdf(data) {
  return request({
    url: 'ESign/ExportFlowPdf',
    method: 'post',
    data: data
  })
}
// 撤销
export function CancelFlow(data) {
  return request({
    url: 'ESign/CancelFlow',
    method: 'get',
    params: data
  })
}
// 废除
export function DeleteFlow(data) {
  return request({
    url: 'ESign/DeleteFlow',
    method: 'get',
    params: data
  })
}
// 废除
export function ForceDeleteFlow(data) {
  return request({
    url: 'ESign/ForceDeleteFlow',
    method: 'get',
    params: data
  })
}
// 查看签署人列表GetFlowSignerStatus
export function GetFlowSignerStatus(data) {
  return request({
    url: 'ESign/GetFlowSignerStatus',
    method: 'get',
    params: data
  })
}
// 归档审核
export function CheckOfflineFlow(data) {
  return request({
    url: 'ESign/CheckOfflineFlow',
    method: 'post',
    data: data
  })
}
// 点击列表中查看签署的文件
export function GetContractFilesByNo(data) {
  return request({
    url: 'ESign/GetContractFilesByNo',
    method: 'get',
    params: data
  })
}
// 发起流程POST
export function ToStartFlow(data) {
  return request({
    url: 'ESign/ToStartFlow',
    method: 'post',
    data: data
  })
}
//! 子组件新增签署方确定按钮
export function AddSignatory(data) {
  return request({
    url: 'ESign/AddSignatory',
    method: 'post',
    data: data
  })
}
// 签署方姓名远程模糊搜索
export function SearchSignatoryByName(data) {
  return request({
    url: 'ESign/SearchSignatoryByName',
    method: 'get',
    params: data
  })
}
// 机构的远程模糊搜索
export function SearchOrg(data) {
  return request({
    url: 'ESign/SearchOrg',
    method: 'get',
    params: data
  })
}
// 联系人列表查询SearchSignator
export function SearchSignator(data) {
  return request({
    url: 'ESign/SearchSignator',
    method: 'get',
    params: data
  })
}
// todo抄送方确定按钮
export function AddCopyer(data) {
  return request({
    url: 'ESign/AddCopyer',
    method: 'post',
    data: data
  })
}
// 抄送方姓名远程模糊搜索
export function SearchCopyByName(data) {
  return request({
    url: 'ESign/SearchCopyByName',
    method: 'get',
    params: data
  })
}
// 搜索抄送人信息联系人列表
export function SearchCopy(data) {
  return request({
    url: 'ESign/SearchCopy',
    method: 'get',
    params: data
  })
}

//! 保存和发起签署按钮
export function SaveFlow(data) {
  return request({
    url: 'ESign/SaveFlow',
    method: 'post',
    data: data
  })
}
// 根据流程id和签署状态回显数据（编辑）
export function GetFlowInfo(data) {
  return request({
    url: 'ESign/GetFlowInfo',
    method: 'get',
    params: data
  })
}
// 签署二级页面模板option
export function GetTemplateCheckList(data) {
  return request({
    url: 'ESign/GetTemplateCheckList',
    method: 'get',
    params: data
  })
}
// 模糊查询精确搜索
export function GetSignatoryDetail(data) {
  return request({
    url: 'ESign/GetSignatoryDetail',
    method: 'get',
    params: data
  })
}
export function GetOrgDetail(data) {
  return request({
    url: 'ESign/GetOrgDetail',
    method: 'get',
    params: data
  })
}
export function GetCopyDetail(data) {
  return request({
    url: 'ESign/GetCopyDetail',
    method: 'get',
    params: data
  })
}
// 上传新附件接口
export function UploadContractAttachList(data) {
  return request({
    url: 'ESign/UploadContractAttachList',
    method: 'post',
    data: data
  })
}
//! 删除模板
export function RemoveTemplate(data) {
  return request({
    url: 'ESign/RemoveTemplate',
    method: 'get',
    params: data
  })
}
//! 填充模板
export function GetTemplateFillList(data) {
  return request({
    url: 'ESign/GetTemplateFillList',
    method: 'get',
    params: data
  })
}
//! 填充点击确定
export function FillTemplateArea(data) {
  return request({
    url: 'ESign/FillTemplateArea',
    method: 'post',
    data: data
  })
}
// 重新发起签署
export function ReStartFlow(data) {
  return request({
    url: 'ESign/ReStartFlow',
    method: 'get',
    params: data
  })
}
// 设置签署区回显
export function GetTemplateSignArea(data) {
  return request({
    url: 'ESign/GetTemplateSignArea',
    method: 'get',
    params: data
  })
}
// 根据xyz请求预览的接口
export function previewSignArea(data) {
  return request({
    url: 'ESign/previewSignArea',
    method: 'post',
    data: data
  })
}
// 根据关键字定位当前的xyz轴
export function getKeyWordPos(data) {
  return request({
    url: 'ESign/getKeyWordPos',
    method: 'get',
    params: data
  })
}
// 确定接口
export function saveSignArea(data) {
  return request({
    url: 'ESign/saveSignArea',
    method: 'post',
    data: data
  })
}
// 编辑备注
export function SetContractRemark(data) {
  return request({
    url: 'ESign/SetContractRemark',
    method: 'post',
    data: data
  })
}
// 新增接口 设置可填充
export function ModifyData(data) {
  return request({
    url: 'ESign/ModifyData',
    method: 'post',
    data: data
  })
}
// 加载/查看详情接口
export function GetTemplateRelationList(data) {
  return request({
    url: 'ESign/GetTemplateRelationList',
    method: 'get',
    params: data
  })
}
// 保存关系
export function SaveTemplateRelation(data) {
  return request({
    url: 'ESign/SaveTemplateRelation',
    method: 'post',
    data: data
  })
}
// 保存关联主合同
export function SaveContractRelation(data) {
  return request({
    url: 'ESign/SaveContractRelation',
    method: 'post',
    data: data
  })
}
// 删除关联主合同
export function DelMasterContractRelationByid(data) {
  return request({
    url: 'ESign/DelMasterContractRelationByid',
    method: 'post',
    data: data
  })
}
// 关联主合同列表
export function GetMasterContractRelationlist(data) {
  return request({
    url: 'ESign/GetMasterContractRelationlist',
    method: 'get',
    params: data
  })
}

