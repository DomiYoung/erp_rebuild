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
  'DocModel': 'ExpenseApplicationModule',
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
      'key': 'expense_no',
      'placeholder': '申请单号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_name',
      'placeholder': '项目名称'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'label': '状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '状态',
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
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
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
      'key': 'department_name',
      'placeholder': '部门'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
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
        'label': '付款状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '付款状态',
        'key': 'pay_status',
        'dataSourceCode': 'celeb_plateform_application_payment_status',
        sort: 0
      },
      {
        'type': 'select',
        'label': '作废状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '作废状态',
        'key': 'void_status',
        'dataSourceCode': 'celeb_plateform_application_void_status',
        sort: 0
      },
      {
        'type': 'select',
        'label': '关闭状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '关闭状态',
        'key': 'close_status',
        'dataSourceCode': 'celeb_plateform_application_close_status',
        sort: 0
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
        'type': 'select',
        'label': '推送状态',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'multiple': false,
        'clearable': true,
        'placeholder': '请选择',
        'key': 'push_status',
        'dataSourceCode': 'celeb_settlement_send_status',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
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
        'span': '12',
        'label': '费用金额起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'amount_begin',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '费用金额止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'amount_end',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '供应商',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'provider_name',
        'placeholder': '请输入'
      },
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建费用申请单',
      url: '/celeb/commonForm/platformRecharge/ExpenseApplicationModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetExpenseApplicationList'
    }
  }
}

export default searchData
