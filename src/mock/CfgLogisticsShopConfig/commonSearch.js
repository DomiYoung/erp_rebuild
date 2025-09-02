/*
 * @Author: etong
 * @Date: 2022-12-16 10:14:37
 * @LastEditTime: 2022-12-16 10:27:42
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\CfgLogisticsShopConfig\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  // 仓库&物流关系
  'DocModel': 'CfgLogisticsShopConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺名称',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllShops'
    },

    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '物流信息',
      'value': '',
      'remote': 'true',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'logistics_code',
      'placeholder': '物流信息',
      'dataSourreId': '53',
      'dataSourceCode': 'GetAllLogistics'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {

  }

}

export default searchData
