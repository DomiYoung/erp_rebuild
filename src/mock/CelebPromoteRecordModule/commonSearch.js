/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
// begin_create_time,end_create_time显示最近2个月的结算明细数据; 结束时间为本日, 开始时间为本日往前推60天
import { getDateprocessing } from '@/utils/index'
const searchData = {
  'DocModel': 'CelebPromoteRecordModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'order_no',
      'placeholder': '结算明细行号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'work_no',
      'placeholder': '推广号'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '90px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_promote_work_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'label': '红人昵称',
      'width': '100px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'celebrity_platform_name',
      'placeholder': '红人昵称'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '100px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '业务状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'order_status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_promote_work_order_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'service_content_name',
      'placeholder': '服务内容'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'pay_company_name',
      'placeholder': '付款主体'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
    },
   
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '130px',
      'value': getDateprocessing(60),
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'begin_create_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '130px',
      'value': `${getDateprocessing(0)} 23:59:59`,
      'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_create_time',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        'multiple': true,
        'collapse-tags': true,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'brand_code',
        'placeholder': '请填写',
        'dataSourreId': '104',
        'dataSourceCode': 'GetBrandListAndSort'
      },
      {
        'type': 'select',
        'span': '12',
        'value': '',
        'subtype': 'text',
        'label': '平台',
        'disabled': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '请填写',
        'class': 'filter-item',
        'key': 'platform_code',
        'dataSourreId': '39',
        'dataSourceCode': 'cele_plateform_code',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '服务内容编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'goods_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '创建人',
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
        'label': '红人到手价起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'begin_celebrity_amount',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '红人到手价止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'end_celebrity_amount',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '明细行金额起',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'begin_work_amount',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'span': '12',
        'label': '明细行金额止',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'end_work_amount',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        label: '发布时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '请填写',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_publish_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        label: '发布时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请填写',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_publish_time',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        label: '付款时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd',
        'placeholder': '请填写',
        'clearable': true,
        'class': 'filter-item',
        'key': 'begin_pay_date',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        label: '付款时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请填写',
        'clearable': true,
        'class': 'filter-item',
        'key': 'end_pay_date',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '推送状态',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'send_status',
        'placeholder': '推送状态',
        'dataSourreId': '104',
        'dataSourceCode': 'celeb_settlement_send_status'
      },
    ] },
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'CelebPromoteSettlementPageList'
    }
  }
}

export default searchData
