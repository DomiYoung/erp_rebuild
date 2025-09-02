/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */
const searchData = {
  // 账单模板配置
  'DocModel': 'OnlineInvoiceOrder',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'order_no',
      'placeholder': '销售订单号',
      'width': '140px',
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'src_tids',
      'placeholder': '原始单号',
      'width': '140px',
    },
    {
      'type': 'select',
      'span': '5',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'remote': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '开票主体',
      'class': 'filter-item',
      'key': 'company_code',
      'dataSourceCode': 'invoiceApplication_GetProviders',
      'width': '240px',
      sort: 0,
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'remote': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '客户网名',
      'class': 'filter-item',
      'key': 'buyer_nick',
      'dataSourceCode': 'customer_nick_name',
      sort: 0,
      'width': '160px',
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'collapse-tags': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'shop_tbl',
      sort: 0,
    },
    {
      'type': 'date',
      'span': '4',
      'value': (() => {
        const date = new Date()
        date.setDate(date.getDate() - 7)
        return date.toISOString().split('T')[0]
      })(),
      'subtype': 'date',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '下单日期始',
      'class': 'filter-item',
      'key': 'trade_time_start',
      'width': '130px',
    },
    {
      'type': 'date',
      'span': '4',
      'value': new Date().toISOString().split('T')[0],
      'subtype': 'date',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '下单日期止',
      'class': 'filter-item',
      'key': 'trade_time_end',
      'width': '130px',
    }
  ],
  searchButton: {

  },

}

export default searchData
