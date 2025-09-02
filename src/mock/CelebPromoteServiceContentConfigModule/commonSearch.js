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
  'DocModel': 'CelebPromoteServiceContentConfigModule',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'order_no',
      'placeholder': '服务配置编号'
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
      'dataSourceCode': 'deleted_type',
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
      'key': 'goods_no',
      'placeholder': '服务内容编码'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'service_content_name',
      'placeholder': '服务内容'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '平台',
      'class': 'filter-item',
      'key': 'celebrity_platform_code',
      'dataSourreId': '39',
      'dataSourceCode': 'cele_plateform_code',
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
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '供应商编码',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'provider_code',
        'placeholder': '请填写'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建服务内容配置',
      url: '/celeb/commonForm/kolPurchase/CelebPromoteServiceContentConfigModule?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'CelebPromoteServiceContentConfigPageList'
    }
  }
}

export default searchData
