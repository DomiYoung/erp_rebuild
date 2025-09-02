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
  'DocModel': 'RetailPriceWarningRecord',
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
      'label': '业务类型',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '业务类型',
      'key': 'business_type',
      'dataSourceCode': 'warning_business_type',
      sort: 0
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
      'placeholder': '行状态',
      'class': 'filter-item',
      'key': 'line_status',
      'dataSourreId': '39',
      'dataSourceCode': 'WarningPriceStatusEnum',
      sort: 0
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
      'key': 'wdt_goods_no',
      'placeholder': '货品编码'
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
      'placeholder': '货品名称'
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
      'value': '',
      'format': 'yyyy-MM-dd 00:00:00',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '审核通过时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'check_time_start'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM-dd 23:59:59',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '审核通过时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'check_time_end'
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': '调整单号',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'apply_no',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'label': '币种',
        'span': '12',
        'width': '150px',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '请填写',
        'class': 'filter-item',
        'key': 'currency_code',
        'dataSourreId': '39',
        'dataSourceCode': 'currency',
        sort: 0
      },
      {
        'type': 'input',
        'label': '调整标题',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'title',
        'placeholder': '请填写'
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
        'type': 'input',
        'label': '建议零售价起',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'recommended_retail_price_start',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '建议零售价止',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'recommended_retail_price_end',
        'placeholder': '请填写'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行生效时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'effect_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行生效时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'effect_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行失效时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'lose_effect_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行失效时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'lose_effect_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行创建时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行创建时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '行更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '请选择',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_end',
        sort: 0
      },
      {
        'type': 'input',
        'label': '行备注',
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
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetWarningRetailPriceRecord'
    }
  }
}

export default searchData
