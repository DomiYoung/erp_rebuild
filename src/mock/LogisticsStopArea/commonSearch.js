/*
 * @Author: etong
 * @Date: 2022-07-06 15:00:02
 * @LastEditTime: 2022-07-11 11:33:11
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\LogisticsStopArea\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  // 物流停运列表
  'DocModel': 'LogisticsStopArea',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'width': '150px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '仓库',
      'key': 'warehouse_no',
      'class': 'filter-item',
      'dataSourceCode': 'logisticsStopWarehouseList',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'width': '200px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'city_name',
      'placeholder': '省市区（批量查询以","分隔）'
    },
    {
      'type': 'select',
      'span': '6',
      'value': '0',
      'width': '150px',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '状态',
      'key': 'stop_status',
      'class': 'filter-item',
      'dataSourceCode': 'logisticsStopStatus',
      sort: 0
    },
    {
      'type': 'date',
      'span': '6',
      'value': '',
      'width': '150px',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '停运开始时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'span': '6',
      'value': '',
      'width': '150px',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '停运结束时间',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {

  }

}

export default searchData
