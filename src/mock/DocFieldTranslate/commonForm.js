/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-05-27 14:50:28
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocFieldTranslate\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'DocFieldTranslate',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '12',
      'label': '动态表头',
      'subtype': 'text',
      'value': '',
      'placeholder': '动态表头',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'master_id',
      'options': [],
      'keyName': 'function_name',
      'remote': true,
      'filterable': true,
      'dataSourceCode': 'GetFieldConfByFunc',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择动态表头'
        }
      ]
    },
    {
      'type': 'select',
      'span': '12',
      'label': '转换方法服务',
      'value': '',
      'subtype': 'text',
      'key': 'transform_service',
      'class': 'filter-item',
      'placeholder': '转换方法服务',
      'dataSourceCode': 'transform_service_type',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择转换方法服务'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '转换列源字段',
      'value': '',
      'subtype': 'text',
      'key': 'source_field',
      'class': 'filter-item',
      'placeholder': '转换列源字段',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入转换列源字段'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '转换目标字段',
      'value': '',
      'subtype': 'text',
      'key': 'target_field',
      'class': 'filter-item',
      'placeholder': '转换目标字段',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请输入转换目标字段'
        }
      ]
    },

    {
      'type': 'input',
      'span': '6',
      'label': '转换列源分类1',
      'value': '',
      'subtype': 'text',
      'key': 'source_field_type_one',
      'class': 'filter-item',
      'placeholder': '转换列源分类1',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '6',
      'label': '转换列源分类2',
      'value': '',
      'subtype': 'text',
      'key': 'source_field_type_two',
      'class': 'filter-item',
      'placeholder': '转换列源分类2',
      'clearable': true
    }
  ]
}
export default formdata
