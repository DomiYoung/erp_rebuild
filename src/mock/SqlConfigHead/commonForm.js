/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-05-31 10:59:49
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\SqlConfigHead\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'SqlConfigHead',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '140px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '8',
      'label': '单据名称',
      'subtype': 'text',
      'value': '',
      'placeholder': '单据名称',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'query_model_id',
      'remote': true,
      options: [],
      keyName: 'doc_name',
      'filterable': true,
      'dataSourceCode': 'GetDocModel',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择单据名称'
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '查询别名',
      'value': '',
      'subtype': 'text',
      'key': 'query_name',
      'class': 'filter-item',
      'placeholder': '查询别名',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '8',
      'label': '查询唯一码',
      'value': '',
      'subtype': 'text',
      'key': 'query_code',
      'class': 'filter-item',
      'placeholder': '查询唯一码',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入查询唯一码'
        }
      ]
    },
    {
      'type': 'input',
      'span': '24',
      'label': '查询SQL',
      'value': '',
      'subtype': 'textarea',
      'rows': 5,
      'autoSize': true,
      'key': 'query_sql',
      'class': 'filter-item',
      'placeholder': '查询SQL',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入查询唯一码'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '列表主键列',
      'value': '',
      'subtype': 'text',
      'key': 'query_key_field',
      'class': 'filter-item',
      'placeholder': '列表主键列',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '详情页对应列表id',
      'value': '',
      'subtype': 'text',
      'key': 'list_sql_id',
      'class': 'filter-item',
      'placeholder': '详情页对应列表id',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '列表动态表头',
      'value': '',
      'subtype': 'text',
      'key': 'dynamic_table_header',
      'class': 'filter-item',
      'placeholder': '列表动态表头',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入列表动态表头'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '导出动态表头',
      'value': '',
      'subtype': 'text',
      'key': 'export_table_header',
      'class': 'filter-item',
      'placeholder': '导出动态表头',
      'clearable': true
    }
  ]
}
export default formdata
