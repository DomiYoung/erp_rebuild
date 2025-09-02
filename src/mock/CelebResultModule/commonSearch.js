/*
 * @Descripttion: 推广验收列表
 * @Author: wangqi
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-31 13:23:08
 */
import { getOneYearAgoToday } from '@/utils/kolModular/defaultDate'
const searchData = {
  'DocModel': 'CelebResultModule',
  'isShowMore': true, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'accept_no',
      'placeholder': '验收单号'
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
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '单据状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'celeb_work_result_status',
      sort: 0
    },
    {
      'type': 'select',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '单据类型',
      'class': 'filter-item',
      'key': 'doc_type',
      'dataSourceCode': 'celeb_work_result_type',
      sort: 0
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'work_no',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'nick',
      'placeholder': '红人平台昵称'
    },
    {
      'type': 'input',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'platform_id',
      'placeholder': '红人平台id'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '采购方式',
      'width': '120px',
      'class': 'filter-item',
      'key': 'purchase_type_value',
      'dataSourceCode': 'celeb_work_purchase_type',
      sort: 0
    },
   
    {
      'type': 'input',
      'width': '120px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetCelebResultList'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'number',
        'span': '12',
        'class': 'filter-item',
        'label': '验收金额(元)起',
        'subtype': 'text',
        'key': 'result_amount_begin',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },
      {
        'type': 'number',
        'span': '12',
        'class': 'filter-item',
        'label': '验收金额(元)止',
        'subtype': 'text',
        'key': 'result_amount_end',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': getOneYearAgoToday(),
        'width': '100%',
        'format': 'yyyy-MM-dd 00:00:00',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_begin'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'value': '',
        'label': '创建时间止',
        'format': 'yyyy-MM-dd 23:59:59',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'width': '100%',
        'key': 'create_time_end'
      },
     
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '平台',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'cele_plateform_code',
        'placeholder': '请选择',
        'dataSourceCode': 'cele_plateform_code'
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
        'key': 'push_status',
        'placeholder': '请选择',
        'dataSourceCode': 'celeb_plateform_push_status'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '业务类型',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'placeholder': '业务类型',
        'key': 'work_type',
        'dataSourceCode': 'celeb_promote_work_type',
      },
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
    ]
  }

}

export default searchData
