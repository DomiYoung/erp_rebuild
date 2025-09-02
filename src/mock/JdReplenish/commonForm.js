// NC处理进度
const formdata = {
  'DocModel': 'JdReplenish',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '补货单号',
      'class': 'filter-item',
      'value': '',
      'disabled': true,
      'subtype': 'text',
      'clearable': true,
      'key': 'order_no',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '品牌',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true,
      'key': 'brand_name',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '一级类目',
      'class': 'filter-item',
      'value': '',
      'disabled': true,
      'subtype': 'text',
      'clearable': true,
      'key': 'first_property',
      'placeholder': '请输入'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '发货仓库',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'warehouse_no',
      'placeholder': '发货仓库',
      'dataSourreId': '32',
      'dataSourceCode': 'jd_sale_warehouse'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '状态',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true,
      'key': 'status_name',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '创建人',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'disabled': true,
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '创建时间',
      'disabled': true,
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_time',
      'placeholder': '请输入'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '备注',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'remark',
      'placeholder': '请输入'
    }
  ]
}
export default formdata
