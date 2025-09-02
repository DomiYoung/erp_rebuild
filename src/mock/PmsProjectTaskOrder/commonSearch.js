// 项目列表
const searchData = {
  'DocModel': 'PmsProjectTaskOrder',
  'isShowMore': false,
  'searchHeaderList': [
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
      'label': '任务编号',
      'value': '',
      'subtype': 'text',
      'key': 'task_id',
      'class': 'filter-item',
      'placeholder': '任务编号',
      'clearable': true
    },
    {
      'type': 'input',
      'span': '12',
      'label': '名称',
      'value': '',
      'subtype': 'text',
      'key': 'task_name',
      'class': 'filter-item',
      'placeholder': '名称',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态',
      'value': '',
      'width': '110px',
      'disabled': false,
      'filterable': true,
      'placeholder': '状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'execution_status',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Task_Execution_Status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '类别',
      'value': '',
      'width': '110px',
      'disabled': false,
      'filterable': true,
      'placeholder': '类别',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'task_type',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Task_Type',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '任务子类别',
      'value': '',
      'width': '110px',
      'disabled': false,
      'filterable': true,
      'placeholder': '任务子类别',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'task_sub_type',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Sub_Task_Type',
      sort: 0
    },

    {
      'type': 'select',
      'span': '12',
      'label': '负责人',
      'value': '',
      'subtype': 'text',
      'key': 'director_id',
      'class': 'filter-item',
      'placeholder': '负责人',
      'clearable': true,
      'filterable': true,
      'multiple': true,
      'dataSourreId': '28',
      'dataSourceCode': 'GetUserListByRemote',
      remote: true
    },
    {
      'type': 'select',
      'span': '12',
      'label': '执行人',
      'value': '',
      'subtype': 'text',
      'key': 'executor_id',
      'class': 'filter-item',
      'placeholder': '执行人',
      'clearable': true,
      'filterable': true,
      'multiple': true,
      'dataSourreId': '28',
      'dataSourceCode': 'GetUserListByRemote',
      remote: true
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/pms/addTaskListDetail/PmsProjectTaskOrder?flag=1' // 将要前往的路径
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
