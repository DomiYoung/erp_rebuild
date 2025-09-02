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
  'DocModel': 'TempConsumeModule',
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
      'key': 'temp_no',
      'placeholder': '暂估单号'
    },
    {
      'type': 'date',
      'subtype': 'month',
      'span': '4',
      'label': '',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '暂估消耗月份',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'temp_month',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'celeb_plateform_application_status',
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
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'label': '单据类型',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '单据类型',
        'key': 'doc_type',
        'dataSourceCode': 'celeb_plateform_temp_consum_type',
        sort: 0
      },
      {
        'type': 'select',
        'label': '创建方式',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '创建方式',
        'key': 'create_type',
        'dataSourceCode': 'celeb_plateform_temp_consum_create_type',
        sort: 0
      },
      {
        'type': 'input',
        'label': '系统账户编号',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'system_account_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '系统账户名称',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'system_account_name',
        'placeholder': '请填写'
      },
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
        'label': '推送状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'push_status',
        'dataSourceCode': 'celeb_plateform_push_status',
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
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建暂估消耗单',
      url: '/celeb/commonForm/platformRecharge/TempConsumeModuleDetail?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetTempConsumeList'
    }
  }
}

export default searchData
