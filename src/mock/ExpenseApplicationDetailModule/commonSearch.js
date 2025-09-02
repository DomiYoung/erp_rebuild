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
  'DocModel': 'GetExpenseApplicationDetailList',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'expense_no',
      'placeholder': '申请单号'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '申请单状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '申请单状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_plateform_application_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '付款状态',
      'value': '',
      'disabled': false,
      'multiple': true,
      'placeholder': '付款状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'pay_status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_plateform_application_payment_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '付款公司',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'payment_company_no',
      'placeholder': '付款公司',
      'dataSourreId': '104',
      'dataSourceCode': 'GetCompanyList'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '推荐供应商'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '单据类型',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '单据类型',
      'class': 'filter-item',
      'key': 'document_id',
      'dataSourreId': '39',
      'dataSourceCode': 'GetAllDocmentsType',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'create_time_begin',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'label': '创建时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'create_time_end',
      sort: 0
    }

  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'span': '12',
        'width': '100%',
        'class': 'filter-item',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        remote: true,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'brand_code',
        'placeholder': '请选择',
        'dataSourreId': '104',
        'dataSourceCode': 'GetBrandListForRemote'
      },
      {
        'type': 'select',
        'span': '12',
        'width': '100%',
        'class': 'filter-item',
        'label': '店铺',
        'value': '',
        'subtype': 'text',
        remote: true,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'shop_no',
        'placeholder': '请选择',
        'dataSourreId': '104',
        'dataSourceCode': 'GetShopListForRemote'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': 'SPU名称',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'spu_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '备注',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'remark',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '系统账户编号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'system_account_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '系统账户名',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'system_account_name',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'label': '结算方式',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'settlement_type',
        'dataSourceCode': 'celeb_plateform_invoice_type',
        sort: 0
      },
    ] },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetExpenseApplicationDetailList'
    }
  }
}

export default searchData
