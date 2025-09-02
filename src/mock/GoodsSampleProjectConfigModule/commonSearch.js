/*
 * @Descripttion: 样品下单税费凭证
 * @Author: etong
 * @Date: 2022-07-12 15:01:18
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-13 17:55:59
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
      'key': 'product_no',
      'class': 'filter-item',
      'placeholder': '产品编码',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'key': 'product_name',
      'class': 'filter-item',
      'placeholder': '产品名称',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'key': 'project_no',
      'class': 'filter-item',
      'placeholder': '项目编码',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'key': 'project_nc_no',
      'class': 'filter-item',
      'placeholder': 'NC项目编码',
      'clearable': true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/finance/GoodsSampleProjectConfigModule?type=1' // 将要前往的路径
    },
    isShowExport: false
  },
  searchList: {}

}

export default searchData
