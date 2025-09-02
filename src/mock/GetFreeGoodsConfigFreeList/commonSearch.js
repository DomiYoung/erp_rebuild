/*
 * @Descripttion: 主赠品配置清单查询接口（含主品必为赠品）
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-13 13:38:18
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '产品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '产品名称'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      queryName: 'GetFreeGoodsConfigFreeList'
    }
  }
}

export default searchData
