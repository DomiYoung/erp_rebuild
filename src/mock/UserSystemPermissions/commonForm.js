/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-01-06 15:53:14
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\IdsClientList\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'UserSystemPermissions',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': true, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '用户',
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
      'key': 'LoginId',
      'placeholder': '系统用户',
      'dataSourreId': '32',
      'dataSourceCode': 'GetUserLoginIdListByRemote',
      'remote': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '系统',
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
      'key': 'ClientId',
      'placeholder': '系统',
      'dataSourreId': '32',
      'dataSourceCode': 'Client'
    }
  ]
}
export default formdata
