/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */
const searchData = {
  // 账单模板配置
  'DocModel': 'InternalServiceFeeRule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '交易类型',
      'class': 'filter-item',
      'key': 'accrual_type',
      'dataSourceCode': 'NoSrcOrderBusinessType_内部转移定价',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'label': '状态',
      'value': '',
      'disabled': false,
      'placeholder': '请选择状态',
      'clearable': true,
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'action_flag_all',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/InternalServiceFeeRuleDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetList'
    }
  }

}

export default searchData
