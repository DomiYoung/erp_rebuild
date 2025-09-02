/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */
const searchData = {
  // 账单模板配置
  'DocModel': 'jdpop_insurance_bill',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择店铺',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'class': 'filter-item',
      'key': 'shop_name',
      'dataSourceCode': 'GetShopByUser',
      sort: 0
    },
    // 开始日期
    {
      'type': 'date',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'key': 'date_time',
      'placeholder': '月份'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '/finance/InternalServiceFeeRuleDetail?type=1' // 将要前往的路径
    },
    isShowExport: false,
    exportOptions: {
      'queryName': 'GetList'
    }
  }

}

export default searchData
