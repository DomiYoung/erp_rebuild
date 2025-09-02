/*
 * @Descripttion: PB店铺开票申请
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-07-05 10:56:51
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [{
    'type': 'input',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'label': '对账单号',
    'subtype': 'text',
    'clearable': true,
    'key': 'recon_apply_no',
    'placeholder': '对账单号'
  },
  {
    'type': 'select',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'label': '平台名称',
    'multiple': false,
    'clearable': true,
    'filterable': true,
    'placeholder': '平台名称',
    'key': 'platform_code',
    'dataSourceCode': 'pbshop_platform_type',
    sort: 0
  },
  {
    'type': 'date',
    'subtype': 'month',
    'span': '6',
    'label': '账期',
    'width': '140px',
    'value': '',
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '账期',
    'clearable': true, // 只对单选下拉起效果
    'class': 'filter-item',
    'key': 'settlement_time',
    sort: 0
  }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetPBShopReconApplyList',
      label: '导出'
    }
  },
  searchList: {

  }
}

export default searchData
