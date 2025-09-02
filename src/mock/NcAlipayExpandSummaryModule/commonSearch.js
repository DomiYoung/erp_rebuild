/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-07 15:47:24
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-11 13:58:49
 * @FilePath: \oak\src\mock\NcAlipayExpandSummaryModule\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  // nc膨胀金
  'DocModel': 'NcAlipayExpandSummaryModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': new Date().getFullYear() + '-' + (new Date().getMonth() < 10 ? ('0' + (new Date().getMonth() + 1)) : (new Date().getMonth() + 1)),
      'key': 'process_month',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '月份'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'remote': true,
      'key': 'shop_no',
      'keyName': 'shop_name',
      'dataSourceCode': 'GetShopListForRemote'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '220px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'postdata_sourcecode',
      'clearable': true,
      'placeholder': '推送单号'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '推送状态',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'postdata_status',
      'placeholder': '推送状态',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_alipay_expand_summary_push_status'
    }

  ],
  searchButton: {
    isShowExport: false,
    exportOptions: {
      label: '导出',
      queryName: ''
    }
  }

}

export default searchData
