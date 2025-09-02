/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-06-17 17:17:12
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'BondedTaxBillReconApplyOrder',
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
      'label': '对账单号',
      'value': '',
      'subtype': 'text',
      'key': 'recon_apply_no',
      'placeholder': '待生成',
      'disabled': true,
      'valueLink': [ // 值联动
        {
          'value': '1, 2, 3',
          'op': '=', // = != > >= < <= null
          'trigger': '',
          'linkList': [
            {
              'linkKey': 'formdata.exchangeRate', // 关联的元素key
              'operationList': [
                {
                  'enableLinkValue': true, // 当 enableLinkValue 为 true 时，表示这个配置是联动设置值的。此时 linkValue 才生效
                  'linkValue': '123456' // 赋值
                },
                {
                  'enableLinkDisable': true, // 是否打开联动禁用
                  'linkDisable': true // linkDisable 为 true 表示设置为禁用。false 表示取消禁用
                },
                {
                  'enableLinkRequired': true, // 是否打开联动必填
                  'linkRequired': true // linkRequired 为 true 表示设置为必填，false 表示取消必填
                },
                {
                  'enableLinkHidden': true, // enableLinkHidden 表示是否打开联动隐藏/显示
                  'linkHidden': true // linkHidden 为 true 表示设置为隐藏。false 表示取消隐藏 被隐藏的元素，通过 $ref.form.validate 调用校验方法时，将不会出现在 data 里
                }
              ]
            }
          ]
        },
        {
          'value': '2',
          'linkList': [
            {
              'linkKey': 'test1', // 关联的元素key
              'enableLinkValue': true, // 当 enableLinkValue 为 true 时，表示这个配置是联动设置值的。此时 linkValue 才生效
              'linkValue': '123456' // 赋值
            }
          ]
        }
      ],
      events: {
        // val 当前选中值
        // cb 回调事件
        // 当前表单元素实例
        // 表单实例
        // todo 当前form 或者 list实例
        // change: function(val, { cb, itemInstance, formInstance }) {
        //   console.log('val', val)
        // },
        'changeEvent': {
          'defaultConfig': {
            'setLinkValue': [
              {
                // 接口获取
                'type': 'interfaceAcquire',
                'linkKey': 'formdata.exchangeRate',
                'apiMethod': 'get',
                'apiUrl': 'ApiCommon/GetCurrencyFinanceRate',
                'apiParams': {
                  'currency_code': this.formdata.currency_code
                },
                // 回调事件
                'cb': function(val, { itemInstance, formInstance }) {

                }
              },
              {
                // 固定值
                'type': 'fixValue',
                'linkKey': 'list[i].exchangeRate',
                'value': ''
              },
              {
                // 公式
                'type': 'formula',
                'calculateMethod': 'sum',
                'linkKey': 'exchangeRate',
                'value': ''
              }
            ], // 设置固定值
            'setLinkDisabled': [], // 设置禁用
            'setLinkRequired': [], // 设置必填
            'setLinkHidden': [] // 设置隐藏
          }
        }
      }
    },
    {
      'type': 'select',
      'span': '6',
      'label': '币种',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'shop_no',
      'dataSourreId': '14',
      'dataSourceCode': 'GetShopByUser',
      sort: 0,
      events: {
        // val 当前选中值
        // cb 回调事件
        // 当前表单元素实例
        // 表单实例
        // todo 当前form 或者 list实例
        change: function(val, { cb, itemInstance, formInstance }) {
          this.testFn()
        }
      }
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '汇率',
      'value': '',
      'subtype': 'text',
      'key': 'exchangeRate',
      'placeholder': '汇率',
      'disabled': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '店铺',
      'value': '',
      'disabled': false,
      'filterable': true,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'shop_no',
      'dataSourreId': '14',
      'dataSourceCode': 'GetShopByUser',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '单据状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择单据状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'status',
      'dataSourreId': '27',
      'dataSourceCode': 'BaseDataIntApplicationStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对账状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择对账状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'recon_status',
      'dataSourreId': '26',
      'dataSourceCode': 'BaseDataIntReconStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '上传金额',
      'value': '',
      'subtype': 'text',
      'key': 'upload_amount',
      'placeholder': '上传金额',
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': 'NC推送金额',
      'value': '',
      'subtype': 'text',
      'key': 'nc_accounting_amount',
      'placeholder': 'NC推送金额',
      'disabled': true
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '调整金额',
      'value': '',
      'subtype': 'text',
      'key': 'adjust_amount',
      'placeholder': '调整金额',
      'disabled': true
    },

    {
      'type': 'select',
      'span': '6',
      'label': '选择文件模板',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择',
      'clearable': true, // 只对单选下拉起效果
      'rules': [
        {
          'required': 'true',
          'message': '此项为必填项'
        }
      ],
      'key': 'template_id',
      'dataSourreId': '25',
      'dataSourceCode': 'BaseDataIntDocTaxUpload',
      'isConvertNum': false, // 是否需要将值转为数字
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '数据状态',
      'value': '',
      'subtype': 'text',
      'key': 'deal_status_name',
      'placeholder': '数据状态',
      'disabled': true
    },

    {
      'type': 'file',
      'value': null,
      'label': '文件',
      'key': 'url',
      'span': '6',
      'maxFiles': 1,
      'acceptedFiles': '.xlsx,.xls',
      'sort': 0,
      'rules': [
        {
          required: true,
          message: '请上传文件',
          trigger: 'change'
        }
      ],
      'files': ''
    }
  ]
}
export default formdata
