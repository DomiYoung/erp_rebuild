// 项目列表
const formdata = {
  'DocModel': 'PmsProjectOrder',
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
      'label': '类别',
      'value': '',
      'disabled': false,
      'filterable': true,
      'placeholder': '请选择类别',
      'clearable': true, // 只对单选下拉起效果
      'key': 'project_type',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Project_Type',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '项目编号',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'disabled': true,
      'key': 'project_id',
      'placeholder': '项目编号'
    },

    {
      'type': 'input',
      'span': '6',
      'label': '项目名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'project_name',
      'placeholder': '项目名称',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '预计开始时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '预计开始时间',
      'clearable': true, // 只对单选下拉起效果
      'key': 'estimated_start_time',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '预计结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '预计结束时间',
      'clearable': true, // 只对单选下拉起效果
      'key': 'estimated_finish_time',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '项目经理',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'multiple': true,
      'key': 'project_manager_id',
      'placeholder': '项目经理',
      'dataSourreId': '28',
      'dataSourceCode': 'GetUserList',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '实际开始时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '实际开始时间',
      'clearable': true, // 只对单选下拉起效果
      'disabled': true,
      'key': 'actual_start_time'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '实际结束时间',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '实际结束时间',
      'clearable': true, // 只对单选下拉起效果
      'disabled': true,
      'key': 'actual_finish_time'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '执行状态',
      'value': '',
      'subtype': 'text',
      'rows': '4',
      'clearable': true,
      'filterable': true,
      'key': 'execution_status',
      'placeholder': '执行状态',
      'dataSourreId': '28',
      'dataSourceCode': 'PMS_Project_Execution_Status',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    },

    {
      'type': 'input',
      'span': '8',
      'label': '项目描述',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'clearable': true,
      'key': 'project_description',
      'placeholder': '项目描述',
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ]
    }
  ]
}
export default formdata
