const formdata = {
  // 品牌授权模板
  'DocModel': 'BrandAuthTemplate',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'select',
      'span': '6',
      'label': '模板类型',
      'class': 'filter-item',
      'value': '',
      // 'options': [{ label: '线上', value: '1' }, { label: '线下', value: '2' }],
      'dataSourreId': '33',
      'dataSourceCode': 'BaseDataIntDocAuthType1',
      'subtype': 'text',
      'key': 'template_type',
      disabled: false,
      'placeholder': '模板类型',
      'clearable': true,
      'filterable': true,
      'rules': [
        { required: true, message: '模板类型不能为空', trigger: 'change' }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'brand_code',
      'placeholder': '品牌',
      'clearable': true,
      'filterable': true,
      disabled: false,
      'dataSourreId': '32',
      'dataSourceCode': 'GetBrandInfo',
      'rules': [
        { required: true, message: '品牌不能为空', trigger: ['change', 'blur'] }
      ]
    },
    {
      'type': 'file',
      'span': '6',
      'label': '附件',
      'value': '',
      'placeholder': '附件',
      'key': 'path',
      'maxFiles': 1,
      'acceptedFiles': '.doc,.docx',
      'files': '',
      sort: 0,
      'rules': [
        { required: true, message: '附件不能为空', trigger: ['change', 'blur'] }
      ]
    }
  ]

}

export default formdata
