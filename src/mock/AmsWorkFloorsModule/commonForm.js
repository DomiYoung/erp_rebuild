const formdata = {
  // 自贸达入库列表
  'DocModel': 'AmsWorkFloorsModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '楼建筑',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'building_id',
      'placeholder': '请选择',
      'dataSourreId': '41',
      'dataSourceCode': 'AmsWorkBuildingsModule'
    },
    {
      'type': 'number',
      'span': '6',
      'label': '楼层',
      'class': 'filter-item',
      'value': undefined,
      'subtype': 'number',
      'key': 'number',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '描述',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'description',
      'placeholder': '请输入'
    }

  ]

}

export default formdata
