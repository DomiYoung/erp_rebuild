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
  'DocModel': 'CelebTempInvoiceSettlementModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'settlement_no',
      'placeholder': '结算单号'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '单据状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'collapseTags': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '单据状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'celeb_platform_settlement_status',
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
      'key': 'payment_company_id',
      'placeholder': '付款公司',
      'dataSourreId': '104',
      'dataSourceCode': 'GetCompanyList'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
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
      'placeholder': '创建人'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '130px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'begin_create_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '130px',
      'value':'',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_create_time',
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
        'label': '币种',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'currency',
        'dataSourceCode': 'currency',
        sort: 0
      },
      {
        'type': 'select',
        'label': '推送核销状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'rpa_pay_status',
        'dataSourceCode': 'celeb_platform_rpa_status',
        sort: 0
      },
      {
        'type': 'date',
        'label': '审核日期起',
        'subtype': 'date',
        'span': '12',
        'width': '130px',
        'value':'',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_check_time',
        sort: 0
      },
      {
        'type': 'date',
        'label': '审核日期止',
        'subtype': 'date',
        'span': '12',
        'width': '130px',
        'value':'',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_check_time',
        sort: 0
      },
      {
        'type': 'select',
        'label': '推送SRM状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'rpa_invoice_status',
        'dataSourceCode': 'celeb_platform_rpa_status',
        sort: 0
      },
      {
        'type': 'input',
        'label': 'SRM发票单号',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'srm_invoice_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '入库单号-行号',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'temp_detail_no',
        'placeholder': '请填写'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/celeb/commonForm/platformRecharge/CelebTempInvoiceSettlementModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetCelebSettlementPageList'
    }
  }
}

export default searchData
