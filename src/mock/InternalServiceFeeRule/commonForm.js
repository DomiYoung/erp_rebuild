// NC处理进度
const formdata = {
  'DocModel': 'InternalServiceFeeRule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '8',
      'label': '交易类型',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '交易类型',
      'class': 'filter-item',
      'key': 'accrual_type',
      'dataSourceCode': 'InternalServiceFeeRule_NoSrcOrderBusinessType',
      sort: 0
    },
    {
      'type': 'select',
      'span': '8',
      'label': '计提周期',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '计提周期',
      'class': 'filter-item',
      'key': 'accrual_cycle',
      'dataSourceCode': 'InternalServiceFeeRule_AccrualCyced',
      sort: 0
    }
  ]
}
export default formdata
