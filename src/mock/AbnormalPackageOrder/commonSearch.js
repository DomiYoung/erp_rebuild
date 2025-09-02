/*
 * @Author: etong
 * @Date: 2022-03-17 13:38:23
 * @LastEditTime: 2022-07-05 14:09:37
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\AbnormalPackageOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'AbnormalPackageOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'create_time_start',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'clearable': true,
      'placeholder': '创建时间开始'
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'key': 'create_time_end',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'clearable': true,
      'placeholder': '创建时间结束'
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
      'remote': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '163',
      'dataSourceCode': 'GetShopInfoWithFilter'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'value': '0',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'recon_status',
      'placeholder': '状态',
      'dataSourreId': '165',
      'dataSourceCode': 'abnormal_package_status'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '问题类型',
      'remote': true,
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'problem_type',
      'placeholder': '问题类型',
      'dataSourreId': '164',
      'dataSourceCode': 'GetProblemTypeInfoWithFilter'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'package_code',
      'clearable': true,
      'placeholder': '运单号'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'src_tid',
      'clearable': true,
      'placeholder': '原始单号'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetAbnormalPackages'
    }
  },
  log: {
    table: 'abnormal_package_tbl'
  }
}

export default searchData
