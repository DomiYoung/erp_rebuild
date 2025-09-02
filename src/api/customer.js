//客户管理

import request from '@/utils/request'
// 获取我的代发账户信息
export function GetIdInfoList(data) {
    return request({
        url: 'AskForID/GetIdInfoList',
        method: 'get',
        params: data
    })
}
// 保存身份证信息
export function SaveIdInfo(data) {
    return request({
        url: 'AskForID/SaveIdInfo',
        method: 'post',
        data: data
    })
}
// 改变方式
export function ChangeWay(data) {
    return request({
        url: 'AskForID/ChangeWay',
        method: 'post',
        data: data
    })
}
// 获取身份信息
export function QueryCustomerList(data) {
    return request({
        url: 'AskForID/QueryCustomerList',
        method: 'get',
        params: data
    })
}
// 获取身份信息
export function AddCustomer(data) {
    return request({
        url: 'AskForID/AddCustomer',
        method: 'post',
        data: data
    })
}

// 身份id有效性

export function ValidCustomerRelation(data) {
    return request({
        url: 'AskForID/ValidCustomerRelation',
        method: 'post',
        data: data
    })
}

// 上传身份证

export function ProcessUploadSummaryData(data) {
    return request({
        url: 'AskForID/ProcessUploadSummaryData',
        method: 'post',
        data: data
    })
}

// 查询姓氏列表
export function GetSurnameFullList(data) {
    return request({
        url: 'Customer/GetSurnameFullList',
        method: 'get',
        params: data
    })
}
// 新增姓氏
export function AddSurname(data) {
    return request({
        url: 'Customer/AddSurname',
        method: 'post',
        data: data
    })
}
// 获取身份证的验证记录
export function GetIdVerifyLog(data) {
    return request({
        url: 'Customer/GetIdVerifyLog',
        method: 'get',
        params: data
    })
}
// 根据手机号获取身份证的验证记录
export function GetOrderListByMobileNo(data) {
    return request({
        url: 'OrderManager/GetOrderListByMobileNo',
        method: 'get',
        params: data
    })
}
// 获取身份证总数
export function GetTotalNumberOfId(data) {
    return request({
        url: 'Customer/GetTotalNumberOfId',
        method: 'get',
        params: data
    })
}
// CustomerCrm CRM客户标签
// 获取客户详情
export function GetCrmCustomerInfo(data) {
    return request({
        url: 'CustomerCrm/GetCustomerInfo',
        method: 'get',
        params: data
    })
}
// 新增接口
export function AddCrmCustomerInfo(data) {
    return request({
        url: 'CustomerCrm/AddCustomerInfo',
        method: 'post',
        data: data
    })
}
// 编辑回显列表
export function GetCrmCustomerEditId(data) {
    return request({
        url: 'CustomerCrm/GetCustomerInfoById',
        method: 'get',
        params: data
    })
}

// 编辑确定列表按钮
export function CrmCustomerEdit(data) {
    return request({
        url: 'CustomerCrm/UpdateCustomerInfo',
        method: 'post',
        data: data
    })
}

// 详情模态框的接口
export function CrmCustomerDetailTab(data) {
    return request({
        url: 'CustomerCrm/GetTradesByCondition',
        method: 'post',
        data: data
    })
}
// 获取所有标签的接口
export function CrmAllLabel(data) {
    return request({
        url: 'CustomerCrm/GetAllLabels',
        method: 'get',
        params: data
    })
}
// 根据旺旺获取标签
export function CrmLabelsByBuyerNick(data) {
    return request({
        url: 'CustomerCrm/GetCustomerLabelsByBuyerNick',
        method: 'get',
        params: data
    })
}
// 增加客户标签
export function GetCrmAddCustomerLabels(data) {
    return request({
        url: 'CustomerCrm/AddCustomerLabels',
        method: 'post',
        data: data
    })
}
// 删除客户标签
export function CrmDeleteCustomerCrm(data) {
    return request({
        url: 'CustomerCrm/DeleteCustomerLabel',
        method: 'post',
        data: data
    })
}
// 获取备注
export function GetCrmRemarkByCondition(data) {
    return request({
        url: 'CustomerCrm/GetCustomerRemarkByBuyerNick',
        method: 'get',
        params: data
    })
}
// 获取备注
export function GetShopLabelCountByCondition(data) {
    return request({
        url: 'CustomerCrm/GetShopLabelCountByCondition',
        method: 'get',
        params: data
    })
}
// 增加备注
export function GetCrmAddCustomerRemark(data) {
    return request({
        url: 'CustomerCrm/AddCustomerRemark',
        method: 'post',
        data: data
    })
}
// 获取旺店通订单
export function GetOrderListBySearchCondition(data) {
    return request({
        url: 'Order/GetOrderListBySearchCondition',
        method: 'get',
        params: data
    })
}
// 获取旺店通订单详情
export function GetOrderDetailList(data) {
    return request({
        url: 'Order/GetOrderDetailList',
        method: 'get',
        params: data
    })
}
// 标签管理获取大类与标签的信息
export function CusLabelBigAndLabel(data) {
    return request({
        url: 'CustomerLabel/GetLabelList',
        method: 'get',
        params: data
    })
}
// 新增大类的接口
export function CusLabelCreateGroup(data) {
    return request({
        url: 'CustomerLabel/CreateGroup',
        method: 'post',
        data: data
    })
}
// 新增标签的接口
export function CusLabelAddLabel(data) {
    return request({
        url: 'CustomerLabel/AddLabel',
        method: 'post',
        data: data
    })
}
// 只获取所有大类的接口
export function CusLabelGetGroupList(data) {
    return request({
        url: 'CustomerLabel/GetGroupList',
        method: 'get',
        params: data
    })
}
// 编辑回显
export function CusLabelGetSingleLabelById(data) {
    return request({
        url: 'CustomerLabel/GetSingleLabelById',
        method: 'get',
        params: data
    })
}
// 标签管理编辑确定的按钮
export function CusLabelEditLabel(data) {
    return request({
        url: 'CustomerLabel/EditLabel',
        method: 'post',
        data: data
    })
}
// 删除标签
export function CusLabelDeleteLabel(data) {
    return request({
        url: 'CustomerLabel/DeleteLabel',
        method: 'post',
        data: data
    })
}
// 设置通过
export function SetCustomerIdToVerifiedStatus(data) {
    return request({
        url: 'Customer/SetCustomerIdToVerifiedStatus',
        method: 'post',
        data: data
    })
}
// 设为质疑
export function SetCustomerIdToQuestionStatus(data) {
    return request({
        url: 'Customer/SetCustomerIdToQuestionStatus',
        method: 'post',
        data: data
    })
}
// 设置超额
export function SetCustomerIdToExceedAnuualPurchaseLimit(data) {
    return request({
        url: 'Customer/SetCustomerIdToExceedAnuualPurchaseLimit',
        method: 'post',
        data: data
    })
}
// crm 红包客户信息
export function GetRecordList(data) {
    return request({
        url: 'wechatdraw/GetRecordList',
        method: 'get',
        params: data
    })
}
// crm 填写订单号
export function SaveRecord(data) {
    return request({
        url: 'wechatdraw/SaveRecord',
        method: 'post',
        data: data
    })
}
// 微信号list
export function GetServiceWechatList(data){
    return request({
        url: 'wechatdraw/GetServiceWechatList',
        method: 'get',
        params: data
    })
}
// 根据订单号查询 解析备注
export function GetCustomerByTradeNo(data){
    return request({
        url: 'AskForID/GetCustomerByTradeNo',
        method: 'get',
        params: data
    })
}
// 网名获取
export function GetCustomerByNick(data){
    return request({
        url: 'AskForID/GetCustomerByNick',
        method: 'get',
        params: data
    })
}
