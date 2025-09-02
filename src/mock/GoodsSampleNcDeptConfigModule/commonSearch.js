/*
 * @Descripttion: 样品下单税费凭证
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-20 15:33:24
 */
const searchData = {
  'DocModel': 'GoodsSampleProjectConfigModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'key': 'dept_name',
      'class': 'filter-item',
      'placeholder': 'NC部门名称',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'width': '180px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_sales',
      'placeholder': '是否销售部门',
      'dataSourceCode': 'nc_dept_config_sales_type'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/finance/GoodsSampleNcDeptConfigModule?type=1' // 将要前往的路径
    },
    isShowExport: false
  },
  searchList: {}

}

export default searchData
