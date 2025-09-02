/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-05-26 10:15:21
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocModelDefinition\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'DocModelDefinition',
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
      'label': '单据名称',
      'value': '',
      'subtype': 'text',
      'placeholder': '单据名称',
      'clearable': true, // 只对单选下拉起效果
      'key': 'doc_name',
      'rules': [
        {
          'required': 'true',
          'message': '请输入单据名称'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '单据编码',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'doc_model',
      'placeholder': '单据编码',
      'rules': [
        {
          'required': 'true',
          'message': '请输入单据名称'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '头表',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'head_tbl',
      'placeholder': '头表',
      'rules': [
        {
          'required': 'true',
          'message': '请输入头表'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '头表关联字段',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'head_field',
      'placeholder': '头表关联字段',
      'rules': [
        {
          'required': 'true',
          'message': '请输入头表关联字段'
        }
      ]
    },
    {
      'type': 'radio',
      'span': '6',
      'label': '查询假删的数据',
      'value': 0,
      'placeholder': '查询假删的数据',
      'clearable': true, // 只对单选下拉起效果
      'key': 'is_select_deleted',
      sort: 0,
      options: [
        {
          label: '是',
          value: 1
        },
        {
          label: '否',
          value: 0
        }
      ],
      'rules': [
        {
          'required': 'true',
          'message': '请选择'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '明细表',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'detail_tbl',
      'placeholder': '明细表'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '明细表关联字段',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'detail_field',
      'placeholder': '明细表关联字段'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '业务单号字段',
      'value': '',
      'subtype': 'text',
      'key': 'order_no_field',
      'placeholder': '业务单号字段'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '单号前缀',
      'value': '',
      'subtype': 'text',
      'key': 'prefix',
      'placeholder': '单号前缀'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '单号位数',
      'value': '',
      'subtype': 'text',
      'key': 'digit',
      'placeholder': '单号位数'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '检查唯一字段',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'check_unique_field',
      'placeholder': '检查唯一字段'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '非唯一错误提示',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'check_unique_msg',
      'placeholder': '非唯一错误提示'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '页面路由',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'page_route',
      'placeholder': '页面路由'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '明细汇总字段',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'summary_fileds',
      'placeholder': '明细汇总字段'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '文件上传字段',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'url_field',
      'placeholder': '文件上传字段'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '通用状态字段',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'status_field',
      'placeholder': '通用状态字段'
    }
  ]
}
export default formdata
