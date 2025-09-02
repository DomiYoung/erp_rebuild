const formdata = {
  // 自贸达入库列表
  'DocModel': 'AmsWorkBuildingsModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '地址',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'address',
      'placeholder': '地址'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '楼建筑',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'name',
      'placeholder': '楼建筑'
    }

  ]

}

export default formdata
