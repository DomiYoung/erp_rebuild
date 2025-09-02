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
  'DocModel': 'ErpDisassemblyOrder',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '8',
      'width': '200px',
      'value': '',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'placeholder': '单据类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'order_type',
      'dataSourreId': '25',
      'dataSourceCode': 'GetErpDisassemblyOrder',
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
      'key': 'order_no',
      'placeholder': '拆卸单号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '拆卸商品编码'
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
      'placeholder': '拆卸商品名称'
    },
    {
      'type': 'select',
      'span': '8',
      'width': '200px',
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
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'multiple': true,
      'collapse-tags': true,
      'disabled': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '单据状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'CommonApprovalStatus2',
      sort: 0
    },
    {
      'type': 'select',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourceCode': 'bpm_approval_status',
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
        'span': '12',
        'label': '拆卸模板',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'template_no',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '拆卸状态',
        'value': '',
        'disabled': false,
        'multiple': true,
        'collapse-tags': true,
        'placeholder': '请选择',
        'clearable': true,
        'filterable': true,
        'class': 'filter-item',
        'key': 'disassembly_status',
        'dataSourceCode': 'ErpDisassemblyStatus',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '行内商品编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'line_wdt_spec_no',
        'placeholder': '请填写'
      },

      {
        'type': 'input',
        'span': '12',
        'label': '行内商品名称',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'line_goods_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '制单人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'create_user_name',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '审批人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'approve_user_name',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '制单日期起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_from'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '制单日期止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'create_time_to'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审批日期起',
        'value': '',
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'approve_time_from'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '审批日期止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'approve_time_to'
      }
    ]
  },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/supplyChain/ErpDisassemblyOrder?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'ExportErpDisassemblyOrder'
    }
  }
}

export default searchData
