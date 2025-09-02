const formdata = {
  // 商品spu关系配置
  'DocModel': 'SpuGoodsRelation',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  isShowRevokeBtnGroup: false, // 是否显示撤回按钮
  isShowApproveBtnGroup: false, // 是否显示审核按钮
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': 'spu名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'spu_name',
      'rules': [
        {
          'required': 'true',
          'message': '请填写spu名称'
        }
      ]

    },
    {
      'type': 'input',
      'span': '6',
      'label': '旺店通商品编码',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'wdt_spec_no',
      'rules': [
        {
          'required': 'true',
          'message': '请填写旺店通商品编码'
        }
      ]

    },
    {
      'type': 'input',
      'span': '6',
      'label': '商品名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'goods_name'

    }

  ]
}
export default formdata
