/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-09-20 13:28:33
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\CelebrityPromotedAccountConfig\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'CelebrityPromotedAccountConfig',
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
      'class': 'filter-item',
      'label': '红人ID',
      'value': '',
      'subtype': 'text',
      'key': 'celebrity_info_id',
      'placeholder': '请输入',
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        },
        {
          'pattern': /^\d{1,}$/,
          'message': '请输入数字类型正确的红人ID'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '红人昵称',
      'value': '',
      'subtype': 'text',
      'key': 'nick_name',
      'placeholder': '请输入',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '推广渠道',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'placeholder': '请选择推广渠道',
      'clearable': true, // 只对单选下拉起效果
      'key': 'platform_code',
      'dataSourceCode': 'promoted_channel_id',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '推广昵称',
      'value': '',
      'subtype': 'text',
      'key': 'promoted_nick_name',
      'clearable': true,
      'placeholder': '请输入',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '推广ID',
      'value': '',
      'subtype': 'text',
      'key': 'promoted_id',
      'clearable': true,
      'placeholder': '请输入',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'textarea',
      'key': 'remarks',
      'clearable': true,
      'placeholder': '请输入'
    }

  ]
}
export default formdata
