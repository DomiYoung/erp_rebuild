import request from '@/utils/request'

// 审批矩阵分页列表 (Auth)
export function GetFlowMatrixPageList(data) {
  return request({
    url: 'approve/JJFlowMatrix/GetFlowMatrixPageList',
    method: 'post',
    data
  })
}

// 审批矩阵字段分页列表 (Auth)
export function GetFlowMatrixFieldList(data) {
  return request({
    url: 'approve/JJFlowMatrix/GetFlowMatrixFieldList',
    method: 'post',
    data
  })
}

// 审批矩阵规则分页列表 (Auth)
export function GetFlowMatrixRuleList(data) {
  return request({
    url: 'approve/JJFlowMatrix/GetFlowMatrixRuleList',
    method: 'post',
    data
  })
}

// 审批矩阵下拉列表 (Auth) /api/approve/JJFlowMatrix/GetFlowMatrixDrowList  get
export function GetFlowMatrixDrowList(data) {
  return request({
    url: 'approve/JJFlowMatrix/GetFlowMatrixDrowList',
    method: 'get',
    params: data
  })
}

// 审批矩阵字段下拉列表 (Auth)  /api/approve/JJFlowMatrix/GetFlowMatrixFieldDrowList
export function GetFlowMatrixFieldDrowList(data) {
  return request({
    url: 'approve/JJFlowMatrix/GetFlowMatrixFieldDrowList',
    method: 'get',
    params: data
  })
}

// 保存审批矩阵 (Auth) /api/JJFlowMatrix/SaveMatrix
export function SaveMatrix(data) {
  return request({
    url: 'approve/JJFlowMatrix/SaveMatrix',
    method: 'post',
    data
  })
}

// 保存审批矩阵规则 (Auth) (Auth) /api/JJFlowMatrix/SaveMatrixRules
export function SaveMatrixRules(data) {
  return request({
    url: 'approve/JJFlowMatrix/SaveMatrixRules',
    method: 'post',
    data
  })
}
