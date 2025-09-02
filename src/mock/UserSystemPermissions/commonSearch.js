/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-03-08 19:25:15
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'UserSystemPermissions',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/sso/commonForm/system/UserSystemPermissions?type=1' // 将要前往的路径
    }
  },
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '用户名',
      'subtype': 'text',
      'key': 'LoginId',
      'class': 'filter-item',
      'placeholder': '用户名',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '系统',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择系统',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'ClientId',
      'dataSourreId': '25',
      'dataSourceCode': 'Client',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'Status',
      'dataSourreId': '25',
      'dataSourceCode': 'action_flag',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
