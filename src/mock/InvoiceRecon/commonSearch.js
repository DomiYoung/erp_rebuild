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
      'key': 'invoice_no',
      'placeholder': '发票号码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sourcecode',
      'placeholder': '订单号/申请单号'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '发票类型',
      'value': '',
      'disabled': false,
      'placeholder': '发票类型',
      'clearable': true,
      'class': 'filter-item',
      'key': 'is_red',
      'dataSourceCode': 'is_red',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '税端对账状态',
      'value': '',
      'disabled': false,
      'placeholder': '税端对账状态',
      'clearable': true,
      'class': 'filter-item',
      'key': 'is_match',
      'dataSourceCode': 'tobc_is_match',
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
    'labelWidth': '140px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': 'NC应收单号',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'nc_pack_srcs',
        'placeholder': 'NC应收单号'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '是否超额',
        'value': '',
        'disabled': false,
        'placeholder': '是否超额',
        'clearable': true,
        'class': 'filter-item',
        'key': 'is_excess',
        'dataSourceCode': 'common_bool'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'span': '12',
        'label': '源单类型',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'invoice_from',
        'placeholder': '源单类型',
        'dataSourceCode': 'tobc_invoice_source_type'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'span': '12',
        'label': '对账类型',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'order_type',
        'placeholder': '对账类型',
        'dataSourceCode': 'tobc_invoice_order_type'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'span': '12',
        'label': '发票类型',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'invoice_type',
        'placeholder': '发票类型',
        'dataSourceCode': 'tobc_invoice_type'
      },
      {
        'type': 'input',
        'class': 'filter-item',
        'span': '12',
        'label': '发票客户',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'nc_customer_name',
        'placeholder': '发票客户'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'span': '12',
        'label': '发票是否关联业务',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'is_related_business',
        'placeholder': '发票是否关联业务',
        'dataSourceCode': 'tobc_related_business'
      },
      {
        'type': 'select',
        'class': 'filter-item',
        'span': '12',
        'label': '关联方式',
        'value': '',
        'width': '100%',
        'subtype': 'text',
        'clearable': true,
        'key': 'related_type',
        'placeholder': '关联方式',
        'dataSourceCode': 'tobc_invoice_related_type'
      },
      // 发票日期起
      {
        'type': 'date',
        'span': '12',
        'class': 'filter-item',
        'label': '发票日期起',
        'value': (() => {
          const date = new Date()
          date.setDate(1) // 设置为当月1号
          date.setMonth(date.getMonth() - 1) // 设置为上月
          return date.toISOString().split('T')[0] // 格式化为 YYYY-MM-DD
        })(),
        'subtype': 'date',
        'clearable': true,
        'key': 'start_time',
        'placeholder': '发票日期起',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd'
      },
      // 发票日期止
      {
        'type': 'date',
        'span': '12',
        'class': 'filter-item',
        'label': '发票日期止',
        'value': new Date().toISOString().split('T')[0], // 当天日期
        'subtype': 'date',
        'clearable': true,
        'key': 'end_time',
        'placeholder': '发票日期止',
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
