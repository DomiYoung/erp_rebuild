/*
 * @Descripttion: 红人广告发布
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-05-24 16:21:16
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'publish_no',
      'placeholder': '发布单号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'promote_no',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'span': '4',
      'label': '认领状态',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'placeholder': '广告id',
      'key': 'promote_id',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_name',
      'placeholder': '广告名称'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '红人',
      'class': 'filter-item',
      'key': 'celebrity_id',
      'keyName': 'celebrity_name',
      'dataSourceCode': 'GetCelebrityByConditionForRemote',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '投放平台',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择投放平台',
      'key': 'cele_plateform_code_value',
      'dataSourceCode': 'cele_plateform_code',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '合作形式',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择合作形式',
      'key': 'cele_work_type_value',
      'dataSourceCode': 'cele_work_type',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'width': '150px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '实际投放时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'actual_publish_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'width': '150px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '实际投放时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'actual_publish_time_end',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'remark',
      'placeholder': '备注'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetAdPaymentRecordList'
    }
  }
}

export default searchData
