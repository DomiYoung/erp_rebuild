/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2021-09-29 15:28:08
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'BondedTaxBillReconApplyOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择店铺',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'shop_no',
      'optionsUrl': '/api/some/options',
      'dataSourreId': '14',
      'dataSourceCode': 'GetShopByUser',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '文件类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择文件模板',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'template_id',
      'optionsUrl': '/api/some/options',
      'dataSourreId': '25',
      'dataSourceCode': 'BaseDataIntDocTaxUpload',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/doc/commonForm/checkAccountCenter/BondedTaxBillReconApplyOrder?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
    // 'formItemList': [
    //   {
    //     'type': 'select',
    //     'span': '12',
    //     'label': '店铺1',
    //     'value': '',
    //     'disabled': false,
    //     'multiple': false,
    //     'placeholder': '状态',
    //     'clearable': true, // 只对单选下拉起效果
    //     'rules': [
    //     ],
    //     'key': 'status1',
    //     'options': [
    //       {
    //         label: '测试1',
    //         value: 1
    //       },
    //       {
    //         label: '测试2',
    //         value: 2
    //       }
    //     ],
    //     'optionsUrl': '/api/some/options',
    //     'dataSourreId': '14',
    //     sort: 0
    //   },
    //   {
    //     'type': 'input',
    //     'span': '12',
    //     'label': '创建人1',
    //     'value': '',
    //     'subtype': 'text',
    //     'key': 'name1',
    //     'placeholder': '创建人1'
    //   }
    // ]
  }
}

export default searchData
