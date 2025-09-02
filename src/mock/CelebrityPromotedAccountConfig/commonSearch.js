/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-09-20 13:34:58
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\CelebrityPromotedAccountConfig\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'CelebrityPromotedAccountConfig',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '推广渠道',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'placeholder': '请选择推广渠道',
      'clearable': true, // 只对单选下拉起效果
      'key': 'platform_code',
      'dataSourceCode': 'promoted_channel_id',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'nick_name',
      'clearable': true,
      'placeholder': '输入红人昵称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'promoted_nick_name',
      'clearable': true,
      'placeholder': '输入推广昵称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'promoted_id',
      'clearable': true,
      'placeholder': '输入推广ID'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'create_user_name',
      'clearable': true,
      'placeholder': '输入创建人'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'celebrity_time_start',
      'value-format': 'yyyy-MM-dd',
      'clearable': true,
      'placeholder': '创建时间始'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'celebrity_time_end',
      'value-format': 'yyyy-MM-dd',
      'clearable': true,
      'placeholder': '创建时间止'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/crm/commonForm/hrtgAccount/CelebrityPromotedAccountConfig?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }

  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
