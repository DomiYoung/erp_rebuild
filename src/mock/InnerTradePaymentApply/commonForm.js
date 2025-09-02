// NC处理进度
const formdata = {
  'DocModel': 'InnerTradePaymentApply',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '8',
      'label': '申请单号',
      'class': 'filter-item',
      'value': '',
      'disabled': true,
      'subtype': 'text',
      'clearable': true,
      'key': 'apply_no',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '公司主体',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true,
      'key': 'company_name',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '内部供应商',
      'class': 'filter-item',
      'value': '',
      'disabled': true,
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '应付总金额',
      'class': 'filter-item',
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'amount',
      'placeholder': '请输入'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '8',
      'label': '期望支付时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '期望支付时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'expected_payment_data',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择期望支付时间'
        }
      ]
    },
    {
      'type': 'select',
      'span': '8',
      'label': '收款账号',
      'class': 'filter-item',
      'value': '',
      'clearable': true,
      'filterable': true,
      'remote': true,
      'key': 'account_no',
      'keyName': 'account_no_name',
      'placeholder': '请选择收款账号',
      'dataSourceCode': 'GetCompanyBankAccount',
      'options': [],
      'rules': [
        {
          'required': 'true',
          'message': '请选择收款账号'
        }
      ]
    },
    {
      'type': 'input-number',
      'span': '8',
      'label': '已预付金额(元)',
      'class': 'filter-item',
      'disabled': false,
      'value': 0,
      'subtype': 'number',
      'clearable': true,
      'precision': 2,
      'min': 0,
      'key': 'amount_prepaid',
      'placeholder': '请输入已预付金额'
    },
    {
      'type': 'input-number',
      'span': '8',
      'label': '本次申请金额(元)',
      'class': 'filter-item',
      'disabled': false,
      'value': 0,
      'subtype': 'number',
      'clearable': true,
      'precision': 2,
      'min': 0,
      'key': 'amount_application',
      'placeholder': '自动计算或手动输入',
      'rules': [
        {
          'required': 'true',
          'message': '请输入本次申请金额'
        }
      ]
    },
    {
      'type': 'input',
      'span': '24',
      'label': '结算单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true,
      'key': 'settlement_no_list',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '应付期间',
      'disabled': true,
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'period_list',
      'placeholder': '请输入'
    },
    {
      'type': 'file',
      'span': '24',
      'label': '附件',
      'value': '',
      'placeholder': '附件',
      'key': 'file_list',
      'maxFiles': 10,
      'acceptedFiles': '.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx',
      'files': '',
      sort: 0
    }
  ]
}
export default formdata
