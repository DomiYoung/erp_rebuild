const searchData = {
  // 年度采购申请
  'DocModel': 'PurchaseApplicationYearOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'year',
      'span': '6',
      'label': '请选择年',
      'value': new Date().getFullYear(),
      'width': '130px',
      'format': 'yyyy',
      'value-format': 'yyyy',
      'placeholder': '请选择年',
      'clearable': false, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'year',
      'editable': false,
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_no',
      'placeholder': '公司主体',
      'dataSourreId': '94',
      'dataSourceCode': 'paid_account'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '所属部门',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'dept_id',
      'placeholder': '所属部门',
      'dataSourreId': '129',
      'dataSourceCode': 'purchase_department_code'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'width': '120px',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_id',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'goods_name',
      'placeholder': '商品名称'
    }
  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建',
      url: '' // 将要前往的路径
    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}
}

export default searchData
