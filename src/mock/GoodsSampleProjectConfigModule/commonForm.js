/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-20 15:26:39
 */
const formdata = {
  'DocModel': 'GoodsSampleProjectConfigModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '130px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '产品编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'product_no',
      'rules': [
        { required: true, message: '产品编码不能为空', trigger: 'change' }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '产品名称',
      'disabled': true,
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'product_name'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '项目编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'project_no',
      'rules': [
        { required: true, message: '项目编码不能为空', trigger: 'change' }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': 'NC项目编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'project_nc_no',
      'rules': [
        { required: true, message: 'NC项目编码不能为空', trigger: 'change' }
      ]
    }
  ]

}

export default formdata
