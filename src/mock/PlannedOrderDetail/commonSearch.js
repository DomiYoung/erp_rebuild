const searchData = {
  // 采购申请单明细列表
  'DocModel': 'PlannedOrder',
  'isShowMore': false,
  'searchHeaderList': [{
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'company_nc_org_no',
      'placeholder': '公司主体',
      'dataSourreId': '94',
      'dataSourceCode': 'paid_account'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '所属部门',
      'width': '150px',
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
      'width': '100px',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '135',
      'dataSourceCode': 'plannedOrderStatusMx'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '采购申请单号',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'planned_no',
      'placeholder': '采购申请单号'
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
    isShowExport: true,
    exportOptions: {
      label: '导出',
      'queryName': 'PlannedOrderDetailsMX'
    }
  }
}

export default searchData
