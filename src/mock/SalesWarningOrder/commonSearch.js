/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
// to_deliver_time_start  一个月前的日期
import { getDateprocessing } from '@/utils/index'
const searchData = {
  'DocModel': 'RetailPriceWarningRecord',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '120px',
      'label': '预警类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '预警类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'warning_type',
      'dataSourreId': '25',
      'dataSourceCode': 'warning_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '预警级别',
      'class': 'filter-item',
      'key': 'warning_level',
      'dataSourreId': '39',
      'dataSourceCode': 'warning_level',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺渠道',
      'class': 'filter-item',
      'key': 'sales_channel',
      'dataSourreId': '39',
      'dataSourceCode': 'GetSalesChannelList',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'remote': true,
      'clearable': true,
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetAllShopListMaple',
      'sort': 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '130px',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'collapse-tags': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListAndSort'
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
      'placeholder': '货品名称'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_goods_no',
      'placeholder': '货品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'suite_no',
      'placeholder': '组合装编码'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'width': '150px',
      'value': `${getDateprocessing(3)} 00:00:00`,
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '发货日期起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'to_deliver_time_start'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '发货日期止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'to_deliver_time_end'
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
        'label': '订单编号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'trade_no',
        'placeholder': '订单编号'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '原始订单编号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'src_tid',
        'placeholder': '原始订单编号'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '主播UID',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'width': '100%',
        'clearable': true,
        'key': 'streamer_uid',
        'placeholder': '主播UID'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'width': '100%',
        'label': '红人平台昵称',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'nick',
        'placeholder': '红人平台昵称'
      },
      {
        'type': 'select',
        'span': '12',
        'label': '币种',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择',
        'class': 'filter-item',
        'key': 'currency_code',
        'dataSourceCode': 'currency'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '付款时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'pay_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '付款时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'pay_time_end',
        sort: 0
      }
    ]
  },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'SalesWarningOrderDetailPageList'
    }
  }
}

export default searchData
