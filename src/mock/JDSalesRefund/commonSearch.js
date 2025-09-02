/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-03-31 14:29:48
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-05-26 18:03:09
 * @FilePath: /oak/src/mock/JDSalesRefund/commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  'DocModel': 'JDShopSettlement',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '230px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'src_tid',
      'placeholder': '京东采购单号'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '41',
      'dataSourceCode': 'jd_shop_bill'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '200px',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListAndSort'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '200px',
      'class': 'filter-item',
      'label': '结算',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'settlement_status',
      'placeholder': '结算',
      'dataSourreId': '104',
      'dataSourceCode': 'jd_settlement_status'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '是否有差异',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '是否有差异',
      'class': 'filter-item',
      'key': 'is_exception',
      'dataSourreId': '39',
      'dataSourceCode': 'commonBool',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'MapleStatusEnum',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/TobSalesSettlement/tobSalesSettlementEdit?type=1'
    },
    isShowExport: false,
    exportOptions: {
      label: '导出',
      queryName: 'GetJdSalesRefundPageList'
    }
  }
}

export default searchData
