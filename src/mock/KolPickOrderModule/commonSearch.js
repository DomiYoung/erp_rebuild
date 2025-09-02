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
  'DocModel': 'KolPickOrderModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'width': '120px',
      'label': '单据状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '单据状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_kol_pick_order_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '100px',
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
      'key': 'pick_order',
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
      'key': 'pick_name',
      'placeholder': '申请名称'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'customer_company_name',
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
      'key': 'project_name',
      'placeholder': '所属推广方案'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'charge_user_name',
      'placeholder': '申请人'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '预算金额起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'budget_amount_begin',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '预算金额止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'budget_amount_end',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '目标合作数起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'plan_work_count_begin',
        'placeholder': '请输入'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '目标合作数止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'plan_work_count_end',
        'placeholder': '请输入'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '申请开始时间',
        'width': '140px',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '申请开始时间',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'start_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '申请结束时间',
        'width': '140px',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '申请结束时间',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'end_time',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '备注',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'remark',
        'placeholder': '请填写'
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
        'key': 'payment_company_id',
        'placeholder': '付款公司',
        'dataSourreId': '104',
        'dataSourceCode': 'GetCompanyListByUser'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '推广方案编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'project_no',
        'placeholder': '请输入'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建提号申请单',
      url: '/celeb/commonForm/kolPurchase/KolPickOrderModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetKolPickOrderList'
    }
  }
}

export default searchData
