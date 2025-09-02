/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-21 10:48:09
 */
const formdata = {
  'DocModel': 'GoodsSampleNcDeptConfigModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '130px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'label': 'NC部门编码',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'key': 'enter_dept_code',
      'class': 'filter-item',
      'placeholder': 'NC部门编码',
      'rules': [
        { required: true, message: 'NC部门编码不能为空', trigger: 'change' }
      ]
    },
    {
      'type': 'input',
      'label': 'NC部门名称',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'key': 'enter_dept_name',
      'class': 'filter-item',
      'placeholder': 'NC部门名称',
      'rules': [
        { required: true, message: 'NC部门名称不能为空', trigger: 'change' }
      ]
    },
    {
      'type': 'select',
      'label': '是否销售部门',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_sales',
      'placeholder': '是否销售部门',
      'dataSourceCode': 'nc_dept_config_sales_type',
      'rules': [
        { required: true, message: '是否销售部门不能为空', trigger: 'change' }
      ]
    }
  ]

}

export default formdata
