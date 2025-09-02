const searchData = {
  // 品牌授权管理
  'DocModel': 'BrandAuthApplicationOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '签章类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '签章类型',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'class': 'filter-item',
      'key': 'chapter_type',
      'dataSourreId': '34',
      'dataSourceCode': 'BaseDataIntDocChapterType',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '35',
      'dataSourceCode': 'BaseDataIntDocBrandAuthStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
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
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '外部渠道',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'out_channel',
      'placeholder': '外部渠道',
      'dataSourreId': '37',
      'dataSourceCode': 'GetOutChannelInfo'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'shop_name',
      'placeholder': '店铺'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '授权对象',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'authorization_shop',
      'placeholder': '授权对象'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'brand_new_name',
      'placeholder': '品牌'
    },

    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '申请编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'authorization_file_code',
      'placeholder': '申请编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'key': 'creator',
      'clearable': true, // 只对单选下拉起效果
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/brand/brandAuthorizationInformation/?type=1&backPath=BrandAuthApplicationOrder' // 将要前往的路径

    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
