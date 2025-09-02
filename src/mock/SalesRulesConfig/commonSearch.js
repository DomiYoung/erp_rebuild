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
  'DocModel': 'SalesRulesConfig',
  'isShowMore': true,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'rules_no',
      'placeholder': '规则编号'
    },

    {
      'type': 'select',
      'span': '6',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '标签类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'target_type',
      'dataSourreId': '25',
      'dataSourceCode': 'sales_rules_target_type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '启用状态',
      'class': 'filter-item',
      'key': 'deleted_flag',
      'dataSourreId': '39',
      'dataSourceCode': 'sales_rules_deleted_flag',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '生效状态',
      'class': 'filter-item',
      'key': 'action_flag',
      'dataSourreId': '39',
      'dataSourceCode': 'sales_rules_action_flag',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'clearable': true,
      'filterable': true,
      'placeholder': '请选择适用店铺 (可多选)',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'GetAllShops',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': true,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '适用商品 (可多选)',
      'class': 'filter-item',
      'key': 'goods_no',
      'dataSourceCode': 'GetAllSpecs',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '生效开始时间',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'from_date',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '生效效结束时间',
      'clearable': true,
      'class': 'filter-item',
      'width': '135px',
      'key': 'to_date',
      sort: 0
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建销售策略规则',
      url: '/systemOperation/SalesRulesConfigDetail?type=1' // 将要前往的路径
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
      'type': 'input',
      'span': '12',
      'label': '销售单价起',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'width': '100%',
      'clearable': true,
      'key': 'from_amount',
      'placeholder': '销售单价起'
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'width': '100%',
      'label': '销售单价止',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'to_amount',
      'placeholder': '销售单价止'
    }
    ]
  }
}

export default searchData
