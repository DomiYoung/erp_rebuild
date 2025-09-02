/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'SalesCanSellerGoodRecord',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '变更类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '变更类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'change_type',
      'dataSourreId': '25',
      'dataSourceCode': 'sell_change_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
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
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_goods_no',
      'placeholder': '货品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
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
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'customer_code',
      'placeholder': '客户编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'seller_nickname',
      'placeholder': '客户名称'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '申请人'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '更新时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'update_time_start'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '更新时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'update_time_end'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': '调整单号',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'apply_no',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'label': '客户分类',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择',
        'key': 'customer_category_no',
        'dataSourceCode': 'GetSalesCustomerCategory',
        sort: 0
      },
      {
        'type': 'input',
        'label': '调整标题',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'title',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '客户等级',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'customer_level_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '行备注',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'remark',
        'placeholder': '请填写'
      }
    ] },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetSalesCanSellerGoodRecordPageList'
    }
  }
}

export default searchData
