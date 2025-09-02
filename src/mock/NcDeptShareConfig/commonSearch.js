/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-21 10:05:09
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-30 17:44:33
 * @FilePath: \oak\src\mock\NcDeptShareConfig\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const searchData = {
  // 业财一体化配置
  'DocModel': 'NcDeptShareConfig',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '项目归属',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'report_item_code',
      'placeholder': '项目归属',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_dept_share_affiliation'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '分摊类型',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'share_type',
      'placeholder': '分摊类型',
      'dataSourreId': '165',
      'dataSourceCode': 'nc_dept_share_type'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '渠道范围',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'channel_name',
      'placeholder': '渠道范围',
      'dataSourreId': '165',
      'dataSourceCode': 'GetChannelRange'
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
