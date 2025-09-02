/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-22 15:58:39
 * @LastEditors: your name
 * @LastEditTime: 2022-04-29 16:01:25
 */
const formdata = {
  'DocModel': 'AdCustomPaymentRecordModule',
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
      'label': '收款单号',
      'value': '',
      'subtype': 'text',
      'key': 'pay_no',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择收款单号'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '打款人',
      'value': '',
      'subtype': 'text',
      'key': 'pay_man',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择打款人'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '打款银行',
      'value': '',
      'subtype': 'text',
      'key': 'pay_account_bank',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择打款银行'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '打款账号',
      'value': '',
      'subtype': 'text',
      'key': 'pay_account',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择打款账号'
        }
      ]
    },
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'label': '打款时间',
      'value': '',
      'subtype': 'date',
      'key': 'pay_time',
      'disabled': true,
      'clearable': true,
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'rules': [
        {
          'required': 'true',
          'message': '请选择打款时间'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '打款金额',
      'value': '',
      'subtype': 'number',
      'key': 'pay_price',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择打款金额'
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '币种',
      'value': '',
      'subtype': 'text',
      'key': 'pay_currency',
      'disabled': true,
      'clearable': true,
      'rules': [
        {
          'required': 'true',
          'message': '请选择币种'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '广告商',
      'class': 'filter-item',
      'subtype': 'text',
      'filterable': true,
      'value': '',
      'multiple': false,
      'clearable': true,
      remote: true,
      'placeholder': '请选择广告商',
      'key': 'pay_custom_code',
      'keyName': 'company_name',
      'dataSourceCode': 'GetKolCompanyList',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择广告商'
        }
      ],
      'valueLink': [ // 值联动
        {
          'value': '1',
          'op': '=', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': 'formdata.delegate_flag', // 关联的元素key
              'operationList': [
                {
                  'enableLinkDisable': true, // 是否打开联动禁用
                  'linkDisable': true // linkDisable 为 true 表示设置为禁用。false 表示取消禁用
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '收款公司',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'disabled': true,
      'placeholder': '请选择收款公司',
      'key': 'company_body',
      'dataSourceCode': 'GetHongrenCompany',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择收款公司'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '收款银行',
      'disabled': true,
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择收款银行',
      'key': 'bank_name',
      'dataSourceCode': 'GetHongrenBank',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择收款银行'
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '收款账户',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'disabled': true,
      'placeholder': '请选择收款账户',
      'key': 'account_no',
      'dataSourceCode': 'GetHongreAccount',
      sort: 0,
      'rules': [
        {
          'required': 'true',
          'message': '请选择收款账户'
        }
      ]
    },
    {
      'type': 'switch',
      'appearance': 'checkbox',
      'span': '6',
      'class': 'filter-item',
      'label': '委托协议标记',
      'true-label': 1,
      'false-label': 0,
      'value': '',
      'multiple': false,
      'clearable': true,
      'key': 'delegate_flag',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '认领备注',
      'width': '120px',
      'value': '',
      'subtype': 'textarea',
      'clearable': true,
      'key': 'remark',
      'placeholder': '请输入内容',
      'rows': 3,
      'rules': [
        {
          'required': 'true',
          'message': '请输入备注'
        }
      ]
    },
    {
      'type': 'file',
      'value': null,
      'label': '上传委托协议',
      'key': 'file_list',
      'span': '6',
      'maxFiles': 999,
      'sort': 0,
      'rules': [
        {
          required: true,
          message: '请上传委托协议',
          trigger: 'change'
        }
      ],
      'files': '',
      'valueLink': [ // 值联动
        {
          'value': '1',
          'op': '=', // = != > >= < <= null
          'linkList': [
            {
              'linkKey': 'formdata.delegate_flag', // 关联的元素key
              'operationList': [
                {
                  'enableLinkRequired': true, // 是否打开联动必填
                  'linkRequired': true // linkRequired 为 true 表示设置为必填，false 表示取消必填
                }
              ]
            }
          ]
        }
      ]
    }

  ]
}

export default formdata
