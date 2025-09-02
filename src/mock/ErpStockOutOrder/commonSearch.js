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
  'DocModel': 'ErpStockOutOrder',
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
      'key': 'order_no',
      'placeholder': '单据编号'
    },
    {
      'type': 'select',
      'span': '8',
      width: '180px',
      'label': '单据类型',
      'value': '',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'placeholder': '单据类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'order_type',
      'dataSourreId': '25',
      'dataSourceCode': 'qtstockout_order_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '200px',
      'label': '出库仓库',
      'value': '',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'placeholder': '出库仓库',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'warehouse_no',
      'dataSourreId': '25',
      'dataSourceCode': 'GetStockIoWarehouse',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '同步状态',
      'class': 'filter-item',
      'key': 'push_status',
      'dataSourreId': '39',
      'dataSourceCode': 'qtstock_push_status',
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
      'key': 'src_order_no',
      'placeholder': '源单单号'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': '制单人',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'operator_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '审批人',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'approval_user_name',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'label': '制单时间起',
        'span': '12',
        'value': '',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'stockin_time_start'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'label': '制单时间止',
        'span': '12',
        'value': '',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'stockin_time_end'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审批时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'approve_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审批时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'approve_time_end',
        sort: 0
      }
    ] },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'ErpStockOutOrderGetList'
    }
  }
}

export default searchData
