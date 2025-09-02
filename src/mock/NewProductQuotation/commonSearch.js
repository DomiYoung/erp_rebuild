/*
 * @Descripttion: 商品成本报价
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-14 10:38:34
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '货品品牌',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true,
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '货品品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '货品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '货品名称'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'bom_code',
      'placeholder': 'BOM编号'
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '审批状态',
      'key': 'bpm_approval_status',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'key': 'status',
      'dataSourceCode': 'NewProductStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '核价阶段',
      'key': 'product_step',
      'dataSourceCode': 'product_step',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '数据来源',
      'key': 'product_source_data',
      'dataSourceCode': 'product_source_data',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/purchaseSettlement/CreateNewProductQuotation?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      'queryName': 'ExportNewProductPricePageList'
    }
  }
}

export default searchData
