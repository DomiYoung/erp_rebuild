/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2021-09-29 15:24:40
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\NcReportSkuExpirationDateTbl\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'NcReportSkuExpirationDateTbl',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品旺店通编码',
      'value': '',
      'subtype': 'text',
      'key': 'goods_no',
      'clearable': true,
      'placeholder': '商品旺店通编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'NC编码',
      'value': '',
      'subtype': 'text',
      'key': 'mater_code',
      'clearable': true,
      'placeholder': 'NC编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'key': 'goods_name',
      'clearable': true,
      'placeholder': '商品名称'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/doc/commonForm/skuExpireList/NcReportSkuExpirationDateTbl?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
