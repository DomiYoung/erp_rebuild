/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2021-08-09 17:17:35
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocTrademarkOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'DocTrademarkOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '申请人名称',
      'rules': [
        {
          'required': 'true',
          'message': '请输入申请人名称'
        }
      ],
      'value': '',
      'subtype': 'text',
      'key': 'applicant',
      'placeholder': '申请人名称'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [
        {
          'required': 'true',
          'message': '请输入商标'
        }
      ],
      'label': '商标',
      'value': '',
      'subtype': 'text',
      'key': 'trademark',
      'placeholder': '商标'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [
        {
          'required': 'true',
          'message': '请输入类别'
        }
      ],
      'label': '类别',
      'value': '',
      'subtype': 'text',
      'key': 'category',
      'placeholder': '类别'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [

      ],
      'label': '注册号',
      'value': '',
      'subtype': 'text',
      'key': 'registration_no',
      'placeholder': '注册号'
    },
    {
      'type': 'date',
      'value': null,
      'span': '6',
      'disabled': false,
      'rules': [
        {
          'required': 'true',
          'message': '请选择申请时间'
        }
      ],
      'placeholder': '申请时间',
      'key': 'application_time',
      'subtype': 'date',
      'label': '申请时间',
      'valueFormat': 'yyyy-MM-dd'
    },
    {
      'type': 'date',
      'value': null,
      'span': '6',
      'disabled': false,
      'rules': [
        {
          'required': 'true',
          'message': '请选择最新状态时间'
        }
      ],
      'placeholder': '最新状态时间',
      'key': 'latest_status_time',
      'subtype': 'date',
      'label': '最新状态时间',
      'valueFormat': 'yyyy-MM-dd'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '最新状态',
      'rules': [
        {
          'required': 'true',
          'message': '请输入最新状态'
        }
      ],
      'value': '',
      'subtype': 'text',
      'key': 'latest_status',
      'placeholder': '最新状态'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [

      ],
      'label': '费用',
      'value': '',
      'subtype': 'text',
      'key': 'expenses',
      'decimal1': 2,
      'min': 0,
      'placeholder': '费用'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [

      ],
      'label': '发票号',
      'value': '',
      'subtype': 'text',
      'key': 'invoice_no',
      'placeholder': '发票号'
    },
    {
      'type': 'date',
      'value': null,
      'span': '6',
      'disabled': false,
      'rules': [

      ],
      'placeholder': '注册日期',
      'key': 'register_time',
      'subtype': 'date',
      'label': '注册日期',
      'valueFormat': 'yyyy-MM-dd'
    },
    {
      'type': 'date',
      'value': null,
      'span': '6',
      'disabled': false,
      'rules': [

      ],
      'placeholder': '专有权截止日期',
      'key': 'rights_deadline_time',
      'subtype': 'date',
      'label': '专有权截止日期',
      'valueFormat': 'yyyy-MM-dd'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'rules': [

      ],
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'key': 'brand',
      'placeholder': '品牌'
    },
    {
      'type': 'input',
      'span': '24',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'textarea',
      'key': 'remark',
      'placeholder': '备注'
    },
    {
      'type': 'file',
      'value': null,
      'label': '图片文件',
      'key': 'logo',
      'span': '12',
      'maxFiles': 1,
      'acceptedFiles': '.jpg,.gif,.png',
      'sort': 0,
      'rules': [

      ],
      'files': ''
    },
    {
      'type': 'file',
      'value': null,
      'label': 'pdf文件',
      'key': 'file_list',
      'span': '12',
      'maxFiles': 99999,
      'acceptedFiles': '.pdf',
      'sort': 0,
      'rules': [

      ],
      'files': ''
    }
  ]
}
export default formdata
