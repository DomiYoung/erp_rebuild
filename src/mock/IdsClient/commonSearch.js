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
  'DocModel': 'IdsClient',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/system/IdsClientDetail?type=1' // 将要前往的路径
    }
  },
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '客户端名称',
      'subtype': 'text',
      'key': 'ClientName',
      'class': 'filter-item',
      'placeholder': '客户端名称',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '客户端ID',
      'subtype': 'text',
      'key': 'ClientId',
      'class': 'filter-item',
      'placeholder': '客户端ID',
      'clearable': true
    }, {
      'type': 'input',
      'span': '12',
      'value': '',
      'label': '创建人',
      'subtype': 'text',
      'key': 'CreateUserName',
      'class': 'filter-item',
      'placeholder': '创建人',
      'clearable': true
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
