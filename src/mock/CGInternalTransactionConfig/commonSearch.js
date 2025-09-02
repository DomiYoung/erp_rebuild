/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: your name
 * @LastEditTime: 2022-07-05 14:24:01
 */
const searchData = {
  // 内部交易配置列表
  'DocModel': 'CGInternalTransactionConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_from',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_to',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '销售店铺',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '销售店铺',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourreId': '76',
      'dataSourceCode': 'GetCGInternalTransactionConfigShopList',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '销售出库仓',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '销售出库仓',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'class': 'filter-item',
      'key': 'warehouse_no',
      'dataSourreId': '75',
      'dataSourceCode': 'GetCGInternalTransactionConfigWarehouseList',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '供应商',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/purchaseSettlement/CGInternalTransactionConfig?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
