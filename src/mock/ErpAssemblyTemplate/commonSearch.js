/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'ErpAssemblyTemplateModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'template_no',
      'placeholder': '模板编号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'wdt_spec_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'ErpAssemblyTemplateStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'line_wdt_spec_no',
      'placeholder': '行内商品编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'line_goods_name',
      'placeholder': '行内商品名称'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/supplyChain/ErpAssemblyTemplate?type=1'
    },
    isShowExport: false,
    exportOptions: {
      label: '导出',
      queryName: 'GetErpAssemblyTemplateList'
    }
  }
}

export default searchData
