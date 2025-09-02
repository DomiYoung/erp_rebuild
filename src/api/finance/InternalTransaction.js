import request from '@/utils/request'

// 匹配
export function SettlementMappingTrade(data) {
  return request({
    url: 'nc/InnerTrade/SettlementMappingTrade',
    method: 'post',
    data
  })
}

export function PushNcCrmInvoiceBill(data) {
  return request({
    url: 'nc/InnerTrade/PushNcCrmInvoiceBill',
    method: 'post',
    data
  })
}

export function PushNcPaymentBill(data) {
  return request({
    url: 'nc/InnerTrade/PushNcPaymentBill',
    method: 'post',
    data
  })
}

// 获取公司银行账户列表（用于内部交易付款申请）
export function GetCompanyBankAccountList(data) {
  return request({
    url: '/erp/Query/GetPageList',
    method: 'post',
    data: {
      DocModel: 'CompanyBankAccount',
      queryName: 'GetCompanyBankAccount',
      Query: {
        account_status: '0', // 正常状态
        ...data
      },
      page_size: 50,
      page_no: 1
    }
  })
}

// 获取内部交易付款申请详情
export function GetInnerTradePaymentApplyDetail(data) {
  return request({
    url: 'nc/InnerTrade/GetInnerTradePaymentApplyDetail',
    method: 'get',
    params: data
  })
}

// 保存内部交易付款申请
export function SaveInnerTradePaymentApply(data) {
  return request({
    url: 'nc/InnerTrade/SaveInnerTradePaymentApply',
    method: 'post',
    data
  })
}
