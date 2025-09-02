/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-09-28 10:29:39
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-24 10:30:39
 */
const searchData = {
  'DocModel': 'PurchaseSupplierGoods',
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '供应商',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'provider_no',
      'placeholder': '供应商',
      'dataSourceCode': 'GetLogisticsCompanyByCondition'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_no',
      'placeholder': '公司主体',
      'dataSourreId': '94',
      'dataSourceCode': 'paid_account'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '所属部门',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'dept_id',
      'placeholder': '所属部门',
      'dataSourreId': '129',
      'dataSourceCode': 'purchase_department_code'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      remote: true,
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_name',
      'placeholder': '商品名称'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  },
  searchList: {}

}

export default searchData
