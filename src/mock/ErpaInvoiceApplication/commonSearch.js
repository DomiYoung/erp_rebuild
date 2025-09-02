/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */

const searchData = {
  // 账单模板配置
  'DocModel': 'ErpaInvoiceApplication',
  'isShowMore': false, // 是否展示筛选条件插槽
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
      'placeholder': '源单类型',
      'class': 'filter-item',
      'key': 'invoice_from',
      'dataSourceCode': 'online_source_order_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'remote': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '开票主体',
      'class': 'filter-item',
      'key': 'provider_company_code',
      'dataSourceCode': 'provider_company_tbl',
      sort: 0
    },
    {
      'type': 'date',
      'span': '4',
      width: '150px',
      'class': 'filter-item',
      'value': (() => {
        const date = new Date()
        date.setDate(date.getDate() - 30)
        return date.toISOString().slice(0, 10) + ' 00:00:00'
      })(),
      'subtype': 'date',
      'placeholder': '创建日期开始',
      'key': 'create_time_start',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      sort: 0
    },
    {
      'type': 'date',
      'span': '4',
      width: '150px',
      'class': 'filter-item',
      'value': (() => {
        const date = new Date()
        return date.toISOString().slice(0, 10) + ' 23:59:59'
      })(),
      'subtype': 'date',
      'placeholder': '创建日期结束',
      'key': 'create_time_end',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '130px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '开票状态',
      'class': 'filter-item',
      'key': 'invoice_status',
      'dataSourceCode': 'blue_operation_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '150px',
      'label': '发票类型',
      'value': '',
      'disabled': false,
      'placeholder': '发票类型',
      'clearable': true,
      'class': 'filter-item',
      'key': 'invoice_type',
      'dataSourceCode': 'erpa_customer_invoice_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      width: '150px',
      'label': '业务类型',
      'value': '',
      'disabled': false,
      'placeholder': '业务类型',
      'clearable': true,
      'class': 'filter-item',
      'key': 'business_type_code',
      'dataSourceCode': 'NoSrcOrderBusinessType',
      sort: 0
    },
    {
      'type': 'select',
      'width': '150px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '41',
      'dataSourceCode': 'shop_tbl_bill'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'head_name',
      'placeholder': '发票抬头'
    },
    {
      'type': 'input',
      'span': '4',
      width: '100px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '申请人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/toolBox/BillUploadRuleDetail?type=1' // 将要前往的路径
    }
  }

}

export default searchData
