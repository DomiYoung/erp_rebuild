/*
 * @Author: etong
 * @Date: 2021-09-27 17:40:25
 * @LastEditTime: 2021-09-29 15:26:02
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DimissionHandoverOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'DimissionHandoverOrder',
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
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '离职人',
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
      'key': 'dimission_user_id',
      'placeholder': '离职人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '交接人',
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
      'key': 'handover_user_id',
      'placeholder': '交接人',
      'dataSourreId': '41',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'remark',
      'placeholder': '备注'
    },
    {
      'type': 'hidden',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': 'dimission_user_id',
      'subtype': 'text',
      'disabled': true,
      'clearable': true, // 只对单选下拉起效果
      'key': 'department_code',
      'placeholder': ''
    }
  ]
}
export default formdata
