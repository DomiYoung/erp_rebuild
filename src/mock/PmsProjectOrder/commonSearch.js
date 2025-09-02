// 项目列表
const searchData = {
  'DocModel': 'PmsProjectOrder',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'label': '类别',
      'value': 'P',
      'disabled': false,
      'filterable': true,
      'placeholder': '类别',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'project_type',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Project_Type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'label': '项目编号',
      'value': '',
      'subtype': 'text',
      'key': 'project_id',
      'class': 'filter-item',
      'placeholder': '项目编号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '名称',
      'value': '',
      'subtype': 'text',
      'key': 'project_name',
      'class': 'filter-item',
      'placeholder': '名称',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'disabled': false,
      'filterable': true,
      'placeholder': '状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'execution_status',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Project_Execution_Status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '12',
      'label': '项目经理',
      'value': '',
      'subtype': 'text',
      'key': 'project_manager_id',
      'class': 'filter-item',
      'placeholder': '项目经理',
      'clearable': true,
      'filterable': true,
      'dataSourreId': '28',
      'dataSourceCode': 'GetUserListByRemote',
      remote: true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/pms/addProjectList/PmsProjectOrder?flag=1' // 将要前往的路径
    },
    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
