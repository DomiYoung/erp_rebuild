const searchData = {
  // 数据库表结构
  'DocModel': 'VisitRelationTables',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '数据库名称',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'db_name',
      'placeholder': '数据库名称',
      'dataSourreId': '53',
      'dataSourceCode': 'bsc_definition_db'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '表名称',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'table_name',
      'placeholder': '表名称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '主键',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'primary_key',
      'placeholder': '主键'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'table_memo',
      'placeholder': '备注'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'create_user_id',
      'placeholder': '创建人',
      'dataSourreId': '53',
      'dataSourceCode': 'GetUserList'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '模块',
      'width': '160px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'module',
      'placeholder': '模块',
      'dataSourreId': '53',
      'dataSourceCode': 'bsc_definition_module'
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/bsc/commonForm/system/VisitRelationTables?type=1' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
