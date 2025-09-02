/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */

const searchData = {
  // 账单模板配置
  'DocModel': 'InvoiceRecon',
  'isShowMore': true, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '开票主体',
      'class': 'filter-item',
      'key': 'orgcode',
      'dataSourceCode': 'GetNCCompany',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'remote': true,
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'shop_tbl',
      'options': [{
        'strKey': 'TM|kimtrue天猫旗舰店',
        'strValue': '576'
      }],
      sort: 0
    },

    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'org_sourcecode',
      'placeholder': '原应收单据号'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '退货是否入库',
      'value': '',
      'disabled': false,
      'placeholder': '退货是否入库',
      'clearable': true,
      'class': 'filter-item',
      'key': 'is_finish',
      'dataSourceCode': 'tob_is_finish',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '发票客户',
      'value': '',
      'disabled': false,
      'placeholder': '发票客户',
      'clearable': true,
      'remote': true,
      'class': 'filter-item',
      'filterable': true,
      'key': 'invoice_custcode',
      'dataSourceCode': 'GetNCCust',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '推送NC',
      'value': '',
      'disabled': false,
      'placeholder': '推送NC',
      'clearable': true,
      'class': 'filter-item',
      'key': 'nc_status',
      'dataSourceCode': 'tobc_invoice_nc_status',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
    // 发票日期起
      {
        'type': 'date',
        'class': 'filter-item',
        'span': '12',
        'label': '原账期起',
        'value': '',
        'width': '100%',
        'subtype': 'date',
        'clearable': true,
        'key': 'org_start_date',
        'placeholder': '原账期起',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd'
      },
      // 发票日期止
      {
        'type': 'date',
        'class': 'filter-item',
        'span': '12',
        'label': '原账期止',
        'value': '',
        'width': '100%',
        'subtype': 'date',
        'clearable': true,
        'key': 'org_end_date',
        'placeholder': '原账期止',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd'
      },
      // 发票日期起
      {
        'type': 'date',
        'class': 'filter-item',
        'span': '12',
        'label': '新账期起',
        'value': '',
        'width': '100%',
        'subtype': 'date',
        'clearable': true,
        'key': 'start_date',
        'placeholder': '新账期起',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd'
      },
      // 发票日期止
      {
        'type': 'date',
        'class': 'filter-item',
        'span': '12',
        'label': '新账期止',
        'value': '',
        'width': '100%',
        'subtype': 'date',
        'clearable': true,
        'key': 'end_date',
        'placeholder': '新账期止',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/toolBox/BillUploadRuleDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  }

}

export default searchData
