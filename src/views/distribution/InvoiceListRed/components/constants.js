/**
 * 发票类型常量
 */
export const INVOICE_TYPES = {
  SPECIAL: [1, 4, 7], // 专票类型
  NORMAL: [2, 3, 5, 6] // 普票类型
}

/**
 * 操作配置
 */
export const OPERATION_CONFIGS = {
  '1': {
    selection: 'multipleRedSelection',
    listKey: 'LinkedTkDetails',
    message: '红冲明细'
  },
  '2': {
    selection: 'multipleReturnSelection',
    listKey: 'return_order_list',
    message: '退货订单'
  }
}

/**
 * 表单校验规则
 */
export const FORM_RULES = {
  red_rush_remark: [
    { required: true, message: '请选择红冲原因', trigger: 'change' }
  ],
  is_deduction: [
    { required: true, message: '请选择是否抵扣', trigger: 'change' }
  ]
}

/**
 * 表格校验规则
 */
export const TABLE_RULES = {
  goods_name: [
    { required: true, message: '请填写开票内容' }
  ],
  tax_classification_code: [
    { required: true, message: '填写商品税收类编码' }
  ],
  tax_rate: [
    { required: true, message: '请填写税率' }
  ],
  tax: [
    { required: true, message: '请填写税额' }
  ],
  notax_amount: [
    { required: true, message: '请填写不含税金额' }
  ],
  paid: [
    { required: true, message: '请填写价税合计' }
  ]
}

/**
 * API 配置
 */
export const API_CONFIG = {
  CREATE: 'Create',
  SAVE_DOCUMENT: 'SaveDocument',
  SAVE_AND_SUBMIT: 'SaveDocumentAndSubmitApproval'
}

/**
 * 业务常量
 */
export const BUSINESS_CONSTANTS = {
  INVOICE_FROM: 'HP',
  DOC_MODEL: 'ErpaInvoiceApplication',
  MODULE: 'invoice'
} 