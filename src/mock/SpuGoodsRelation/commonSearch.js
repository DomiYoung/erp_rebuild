/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-22 15:10:53
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-22 16:34:07
 * @FilePath: \oak\src\mock\SpuGoodsRelation\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  // 商品spu关系配置
  'DocModel': 'SpuGoodsRelation',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'spu名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'spu_name',
      'placeholder': 'spu名称'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '旺店通商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'wdt_spec_no',
      'placeholder': '旺店通商品编码'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_name',
      'placeholder': '商品名称'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/SpuGoods/SpuGoodsRelation?type=1' // 将要前往的路径
    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
