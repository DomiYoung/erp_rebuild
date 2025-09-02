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
  'DocModel': 'FcstApplication',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'application_no',
      'placeholder': '审批单号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },

    {
      'type': 'select',
      'span': '6',
      'label': '审批单状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'CommonApprovalStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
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
      'key': 'start_time',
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
      'key': 'end_time',
      sort: 0
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'FcstList'
    }
  }
}

export default searchData
