/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */

const searchData = {
  // 账单模板配置
  'DocModel': 'BillRecon',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '4',
      'value': '',
      'subtype': 'month',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'clearable': false, // 只对单选下拉起效果
      'placeholder': '账期',
      'class': 'filter-item',
      'key': 'period',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'value': '576',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'remote': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '店铺',
      'class': 'filter-item',
      'key': 'shop_no',
      'dataSourceCode': 'shop_tbl_bill',
      'options': [{
        'strKey': 'TM|kimtrue天猫旗舰店',
        'strValue': '576'
      }],
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'src_tid',
      'placeholder': '原始单号'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '对账状态',
      'value': '',
      'disabled': false,
      'placeholder': '状态',
      'clearable': true,
      'multiple': true,
      'collapseTags': true,
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'ysts_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '来源',
      'value': '',
      'disabled': false,
      'placeholder': '来源',
      'clearable': true,
      'multiple': true,
      'collapseTags': true,
      'class': 'filter-item',
      'key': 'source_name',
      'dataSourceCode': 'special_receivable_tbl_source',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'remark',
      'placeholder': '备注'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/toolBox/BillUploadRuleDetail?type=1' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  }

}

export default searchData
