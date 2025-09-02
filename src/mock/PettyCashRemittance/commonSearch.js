/*
 * @Descripttion: // 备用金打款
 * @Author: etong
 * @Date: 2022-08-03 13:43:44
 * @LastEditors: your name
 * @LastEditTime: 2023-01-09 13:34:14
 */
const currentMonth = new Date().getMonth() + 1
const currentYear = new Date().getFullYear()
import { parseTime } from '@/utils/index'

const searchData = {
  'DocModel': 'PettyCashRemittance',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'trade_no',
      'placeholder': '请输入订单编号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'src_tid',
      'placeholder': '请输入原始单号'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '请选择店铺',
      'dataSourceCode': 'pettyCashGetShopList'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '请选择仓库',
      'dataSourceCode': 'pettyCashWarehouseList'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'paid_company',
      'placeholder': '请选择付款公司',
      'dataSourceCode': 'petty_cash_remittance_company'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_paid',
      'placeholder': '打款确认',
      'dataSourceCode': 'petty_cash_paid_status'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'special_receivable_status',
      'placeholder': '推送应收特殊处理',
      'dataSourceCode': 'special_receivable_status'
    },

    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间起',
      'width': '140px',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth) + '-01',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_start_date',
      sort: 0
    },
    {
      'type': 'date',
      'width': '140px',
      'span': '6',
      'label': '创建时间止',
      'value': parseTime(new Date(new Date().getTime()), '{y}-{m}-{d} 23:59:59'), // 默认当天
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_end_date',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '/finance/PettyCashRemittanceDetail'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'PettyCashRemittanceExport'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '160px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '支付宝订单号/交易号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'wangwang_id',
        'placeholder': '请输入支付宝订单号/交易号'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '支付宝账号',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'alipay_no',
        'placeholder': '请输入支付宝账号'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '打款时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '打款时间起',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'start_date',
        sort: 0
      },
      {
        'type': 'date',
        'span': '12',
        'label': '打款时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '打款时间止',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'end_date',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'label': '是否手动确认打款',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'is_manual_confirm',
        'placeholder': '是否手动确认打款',
        'dataSourceCode': 'petty_cash_is_batch_status'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'label': '是否使用其他账号付款',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'is_other_alipay',
        'placeholder': '是否使用其他账号付款',
        'dataSourceCode': 'petty_cash_is_batch_status'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '创建人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'user_name',
        'placeholder': '请输入创建人'
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'remittance_mode',
        'placeholder': '请选择打款方式',
        'dataSourceCode': 'petty_cash_remittance_base_status'
      },
    ]
  }

}

export default searchData
