/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
// 分析地址栏的数据，判断是否存在row，如果存在，拿到row中的数据
const searchData = {
  'DocModel': 'OrderShippedGoodsDetailModule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'select',
    'span': '6',
    'class': 'filter-item',
    'label': '主体公司',
    'width': '200px',
    'value': '001',
    'subtype': 'text',
    'clearable': false,
    'filterable': true,
    'key': 'orgcode',
    'placeholder': '请选择主体公司',
    'dataSourceCode': 'nc_org'
  },
  {
    'type': 'input',
    'span': '6',
    'width': '200px',
    'class': 'filter-item',
    'label': 'SKU编码',
    'value':  '',
    'subtype': 'text',
    'clearable': true,
    'key': 'goods_no',
    'placeholder': 'SKU编码'
  },
  {
    'type': 'date',
    'span': '6',
    'width': '200px',
    'subtype': 'month',
    'value':  new Date().getFullYear() + '-' + ((new Date().getMonth() + 1) < 10 ? ('0' + (new Date().getMonth() + 1)) : (new Date().getMonth() + 1)),
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM',
    'placeholder': '期间',
    'clearable': false,
    'class': 'filter-item',
    'key': 'period'
  },{
    'type': 'input',
    'span': '6',
    'width': '200px',
    'class': 'filter-item',
    'label': '原始单号',
    'value': '',
    'subtype': 'text',
    'clearable': true,
    'key': 'src_tid',
    'placeholder': '原始单号'
  },{
    'type': 'select',
    'span': '6',
    'label': '店铺',
    'value': '',
    'width': '200px',
    'subtype': 'text',
    'clearable': true, // 只对单选下拉起效果
    'filterable': true,
    'placeholder': '店铺',
    'class': 'filter-item',
    'key': 'nc_shop_no',
    'dataSourceCode': 'tms_shop_tbl',
    'sort': 0
  },
  {
    'type': 'switch',
    'appearance': 'checkbox',
    'span': '6',
    'class': 'filter-item',
    'label': '是否包含在途为0',
    'true-label': 1,
    'false-label': 0,
    'value': 0,
    'multiple': false,
    'clearable': true,
    'key': 'contain_zero',
    sort: 0
  },],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': ''
    }
  }
}

export default searchData
