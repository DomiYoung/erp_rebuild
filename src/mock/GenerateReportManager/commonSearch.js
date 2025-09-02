/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-26 13:23:29
 * @LastEditors: your name
 * @LastEditTime: 2022-10-25 17:26:30
 * @FilePath: \oak\src\mock\GenerateReportManager\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const currentMonth = new Date().getMonth()
const currentYear = new Date().getFullYear()
const searchData = {
  // 生成报表
  'DocModel': 'GenerateReportManager',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth),
      'key': 'generate_month',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '月份'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'report_name',
      'clearable': true,
      'placeholder': '生成报表名称'
    },

    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'status',
      'placeholder': '请选择状态',
      'dataSourreId': '165',
      'dataSourceCode': 'NCReportGenerateStatus'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'report_created_by',
      'clearable': true,
      'placeholder': '更新人'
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
