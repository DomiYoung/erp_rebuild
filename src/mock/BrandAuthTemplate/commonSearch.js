/*
 * @Author: etong
 * @Date: 2021-09-27 17:40:25
 * @LastEditTime: 2023-06-20 18:11:49
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\BrandAuthTemplate\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  // 品牌授权模板
  'DocModel': 'BrandAuthTemplate',
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '模板类型',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'template_type',
      'placeholder': '模板类型',
      'dataSourreId': '33',
      'dataSourceCode': 'BaseDataIntDocAuthType1'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'brand_name',
      'placeholder': '品牌'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'creator',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/brdms/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
