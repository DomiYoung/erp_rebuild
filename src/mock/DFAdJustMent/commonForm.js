const formdata = {
  'DocModel': 'DFAdJustMent',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  isShowRevokeBtnGroup: true, // 是否显示撤回按钮
  isShowApproveBtnGroup: true, // 是否显示审核按钮
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '对象',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'account_name',
      disabled: true
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '结算周期',
      'value': '',
      disabled: true,
      'key': 'settlement_time',
      'value-format': 'yyyy-MM',
      // 'subtype': 'month',
      'clearable': true
    }

  ]
}
export default formdata
