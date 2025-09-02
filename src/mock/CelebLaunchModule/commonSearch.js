/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
import { getOneYearAgoToday } from '@/utils/kolModular/defaultDate'
const searchData = {
  'DocModel': 'CelebLaunchModule',
  'isShowMore': true, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'input',
    'span': '4',
    'width': '150px',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'launch_no',
    'placeholder': '发布单号'
  },
  {
    'type': 'date',
    'subtype': 'date',
    'label': '发布时间起',
    'value': getOneYearAgoToday(),
    'width': '150px',
    'format': 'yyyy-MM-dd 00:00:00',
    'value-format': 'yyyy-MM-dd 00:00:00',
    'placeholder': '发布时间起',
    'clearable': true,
    'class': 'filter-item',
    'key': 'launch_date_actual_begin'
  },
  {
    'type': 'date',
    'subtype': 'date',
    'value': '',
    'label': '发布时间止',
    'format': 'yyyy-MM-dd 23:59:59',
    'value-format': 'yyyy-MM-dd 23:59:59',
    'placeholder': '发布时间止',
    'clearable': true,
    'class': 'filter-item',
    'width': '150px',
    'key': 'launch_date_actual_end'
  },
  {
    'type': 'input',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'width': '130px',
    'key': 'work_no',
    'placeholder': '推广号'
  },
  {
    'type': 'input',
    'span': '4',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'nick',
    'placeholder': '红人平台昵称'
  },
  {
    'type': 'select',
    'span': '4',
    'value': ['5','7'],
    'subtype': 'text',
    'disabled': false,
    'clearable': true,
    'filterable': true,
    'multiple': true,
    'collapse-tags': true,
    'placeholder': '单据状态',
    'class': 'filter-item',
    'key': 'status',
    'width': '155px',
    'dataSourceCode': 'celeb_work_launch_status',
    sort: 0
  },
  {
    'type': 'input',
    'width': '150px',
    'class': 'filter-item',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'create_user_name',
    'placeholder': '创建人'
  },
  {
    'type': 'select',
    'span': '4',
    'value': '',
    'subtype': 'text',
    'disabled': false,
    'clearable': true,
    'filterable': true,
    'placeholder': '平台',
    'class': 'filter-item',
    'width': '100px',
    'key': 'cele_plateform_code',
    'dataSourceCode': 'cele_plateform_code',
    sort: 0
  }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetCelebLaunchList'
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
        'label': '发布金额(元)起',
        'value': undefined,
        'subtype': 'text',
        'key': 'launch_amount_begin',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },
      {
        'type': 'number',
        'span': '12',
        'class': 'filter-item',
        'label': '发布金额(元)止',
        'value': undefined,
        'subtype': 'text',
        'key': 'launch_amount_end',
        'precision': 2,
        'min': 0,
        'placeholder': '请输入',
        'clearable': true
      },

      {
        'type': 'input',
        'span': '12',
        'label': '红人平台id',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'platform_id',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '业务类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'work_type',
        'placeholder': '请选择',
        'dataSourceCode': 'celeb_promote_work_type'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '单据类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'doc_type',
        'placeholder': '请选择',
        'dataSourceCode': 'celeb_work_launch_type'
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
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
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
        'class': 'filter-item',
        'label': '投放类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'put_demand',
        'placeholder': '请选择',
        'dataSourceCode': 'Put_DemandType'
      },
    ]
  }

}

export default searchData
