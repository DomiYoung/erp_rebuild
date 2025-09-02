import { parseTime } from '@/utils/index'
var yetDate = new Date()
yetDate.setDate(yetDate.getDate() - 1)

const searchData = {
  'DocModel': '',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '开始日期',
      'value': parseTime(new Date(yetDate.getFullYear(), 0), '{y}-{m}'),
      'subtype': 'month',
      'clearable': false, // 只对单选下拉起效果
      'key': 'fromDate',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '开始日期'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '结束日期',
      'value': parseTime(new Date(yetDate.getFullYear(), yetDate.getMonth()), '{y}-{m}'),
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': false, // 只对单选下拉起效果
      'key': 'endDate',
      'placeholder': '结束日期'
    },
    {
      'type': 'select',
      'span': '6',
      'value': '439',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '店铺',
      'width': '180px',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetProfitShopList',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '平台货品ID',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'api_goods_id',
      'placeholder': '平台货品ID'
    },

    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '平台货品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'api_goods_name',
      'placeholder': '平台货品名称'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'remote': true,
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetNormalBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '一级类目',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'first_category',
      'placeholder': '一级类目',
      'dataSourceCode': 'GetBusinessProperty_first'
    },
    {
      'type': 'switch',
      'appearance': 'checkbox',
      'span': '12',
      'class': 'filter-item',
      'label': '是否汇总',
      'true-label': 'true',
      'false-label': 'false',
      'value': 'false',
      'multiple': false,
      'clearable': true,
      'placeholder': '是否汇总',
      'key': 'is_sum',
      sort: 0
    }

  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'GetProductPlatformGoodsByMonth'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '160px',
    'inline': false,
    'formItemList': [

      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '二级类目',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'second_category',
        'placeholder': '二级类目',
        'dataSourceCode': 'GetBusinessProperty_second'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '三级类目',
        'width': '180px',
        'value': '',
        'subtype': 'select',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'third_category',
        'placeholder': '三级类目',
        'dataSourceCode': 'GetBusinessProperty_third'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '负责人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'responsible_user',
        'placeholder': '负责人'
      },
      {
        'type': 'input',
        'span': '12',
        'class': 'filter-item',
        'label': '负责主管',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'responsible_super',
        'placeholder': '负责主管'
      }
    ]
  }

}

export default searchData
