const formdata = {
  // 账单导入页面
  'DocModel': 'DFBillReconApplyOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  isShowRevokeBtnGroup: false, // 是否显示撤回按钮
  isShowApproveBtnGroup: false, // 是否显示审核按钮
  'formItemList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandInfo'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '负责人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'leader_id',
      'placeholder': '负责人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    }
  ]
}
export default formdata
