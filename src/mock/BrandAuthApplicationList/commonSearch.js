const searchData = {
  // 品牌授权一览
  'DocModel': 'BrandAuthApplicationList',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'brand_name_new',
      'placeholder': '品牌'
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
      'label': '外部渠道',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'key': 'out_channel',
      'placeholder': '外部渠道'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '公司',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'company_name',
      'placeholder': '公司'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '授权书编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'authorization_file_code_detail',
      'placeholder': '授权书编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'creator',
      'placeholder': '创建人'
    },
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
      'key': 'detail_status',
      'dataSourreId': '36',
      'dataSourceCode': 'BaseDataIntDocAuthFileStatus',
      sort: 0
    },
    {
      'type': 'hidden',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '1',
      'subtype': 'text',
      'disabled': true,
      'clearable': true, // 只对单选下拉起效果
      'key': 'authorize_status',
      'placeholder': ''
    }
  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '/brdms/commonForm/brandAuthList/BrandAuthApplicationList&backPath=BrandAuthApplicationOrder' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
