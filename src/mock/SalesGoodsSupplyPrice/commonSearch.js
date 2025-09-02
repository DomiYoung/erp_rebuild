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
  'DocModel': 'SalesGoodsSupplyPrice',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '单据状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '单据状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'SuggestRetailStatusEnum',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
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
      'key': 'apply_no',
      'placeholder': '调整单号'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'title',
      'placeholder': '调整标题'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListAndSort'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'seller_nickname',
      'placeholder': '客户名称'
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
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '创建时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_start'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'label': '创建时间止',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '创建时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_end'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'select',
        'span': '12',
        'label': '活动类型',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '活动类型',
        'class': 'filter-item',
        'dataSourreId': '39',
        'key': 'business_type',
        'dataSourceCode': 'supply_business_type',

        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'label': '业务模式',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '业务模式',
        'class': 'filter-item',
        'dataSourreId': '39',
        'key': 'business_mode',
        'dataSourceCode': 'purchase_mode'
      },
      {
        'type': 'input',
        'label': '更新人',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'update_user_name',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审核通过时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'check_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审核通过时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'check_time_end',
        sort: 0
      },
      {
        'type': 'input',
        'label': '备注',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'remark',
        'placeholder': '请填写'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/sales/commonForm/priceSystem/SalesGoodsSupplyPrice?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'SalesGoodsSupplyPricePageList'
    }
  }
}

export default searchData
