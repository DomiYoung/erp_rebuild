const formdata = {
  // 运费对账明细
  'DocModel': 'NcReconProcessingMappingOrder',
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
      'label': '物流供应商',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'provider_name',
      'placeholder': '物流供应商',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '请选择店铺',
      'dataSourreId': '79',
      'dataSourceCode': 'freightGetShopList',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '账期',
      'value': '',
      'key': 'settlement_time',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '调整总额',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'adj_amount',
      'placeholder': '调整总额',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    }

  ]
}
export default formdata
