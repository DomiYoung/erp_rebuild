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
  'DocModel': 'FxSellerModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '客户状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '客户状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'BasicDataStatus',
      sort: 0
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
      'key': 'customer_name',
      'placeholder': '客户网名'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'company_name',
      'placeholder': '客户主体'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'shop_name',
      'placeholder': '店铺名称'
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
      'placeholder': '客户分类',
      'key': 'customer_category_no',
      'dataSourceCode': 'GetSalesCustomerCategory',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': '客户主体NC编码',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'nc_customer_no',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'label': '客户类型',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'customer_type',
        'dataSourceCode': 'customer_type',
        sort: 0
      },
      {
        'type': 'select',
        'label': '销售渠道',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'sales_channel',
        'dataSourceCode': 'GetSalesChannelList',
        sort: 0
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
        'type': 'select',
        'label': '业务模式',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'purchase_mode',
        'dataSourceCode': 'purchase_mode',
        sort: 0
      },
      {
        'type': 'select',
        'label': '是否录入黑名单',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'is_blacklist',
        'dataSourceCode': 'common_bool',
        sort: 0
      },
      {
        'type': 'select',
        'label': '合作状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'business_type',
        'dataSourceCode': 'sell_price_type',
        sort: 0
      },
      {
        'type': 'input',
        'label': '更新人',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'update_user_name',
        'placeholder': '请选择'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_start'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '创建时间止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_end'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_end',
        sort: 0
      },
      {
        'type': 'input',
        'label': '备注',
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
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/sales/commonForm/priceSystem/FxSellerModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetSellerList'
    }
  }
}

export default searchData
