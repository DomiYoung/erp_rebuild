/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-06-17 16:43:58
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconAdjustOrder\commonForm.js
 * Think first, Program later
 */
const formdata = {
  'DocModel': 'BondedTaxBillReconOrder',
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
      'label': '源单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'source_doc_no',
      disabled: true,
      'placeholder': '源单号'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '对账单号',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'recon_no',
      'placeholder': '对账单号',
      disabled: true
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
      'key': 'status',
      'dataSourreId': '28',
      'dataSourceCode': 'BaseDataIntDocReconStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '调整状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择调整状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_status',
      'dataSourreId': '29',
      'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'label': '账单金额',
      'value': '',
      'subtype': 'text',
      'key': 'bill_amount',
      disabled: true,
      'placeholder': '账单金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': 'NC推送金额',
      'value': '',
      'subtype': 'text',
      'key': 'recon_amount',
      disabled: true,
      'placeholder': 'NC推送金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '调整金额',
      'value': '',
      'subtype': 'text',
      'key': 'adj_amount',
      disabled: true,
      'placeholder': '调整金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '加数1',
      'class': 'filter-item',
      'value': 12,
      'subtype': 'text',
      'key': 'addNum1',
      disabled: true,
      'placeholder': '加数1'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '加数2',
      'class': 'filter-item',
      'value': 13,
      'subtype': 'text',
      'key': 'addNum2',
      disabled: true,
      'placeholder': '加数2'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '计算后的值',
      'class': 'filter-item',
      'value': 0,
      'subtype': 'text',
      'key': 'computeNum',
      'placeholder': '计算后的值'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '币种',
      'value': '',
      'placeholder': '请选择币种',
      'clearable': true, // 只对单选下拉起效果
      'key': 'currency_code',
      'dataSourreId': '28',
      'dataSourceCode': 'currencyCode',
      disable: '',
      'sort': 0,
      'events': {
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
              // {
              //   // 接口获取
              //   'type': 'interfaceAcquire',
              //   'linkKey': 'formValue.exchangeRate',
              //   'apiMethod': 'get',
              //   'apiUrl': 'ApiCommon/GetCurrencyFinanceRate',
              //   'apiParams': {
              //     'currency_code': '$this.formValue.currency_code'
              //   },
              //   // 回调事件
              //   'cb': function(val, { itemInstance, formInstance }) {

              //   }
              // },
              // {
              //   // 固定值
              //   'type': 'fixValue',
              //   'linkKey': 'formValue.exchangeRate',
              //   'value': '$this.formValue.currency_code'
              // }
              {
                // 公式
                'type': 'formula',
                'calculateMethod': 'lowcodeDivide',
                'linkKey': 'formValue.computeNum',
                'params': {
                  'values': [
                    '$this.formValue.addNum1',
                    '$this.formValue.addNum2',
                    2,
                    '3',
                    null,
                    undefined,
                    ''
                  ], // 数据源
                  'formatOptions': {
                    'decimals': 2
                  }, // 格式化
                  '_this': '' // this实例
                }
              },
              {
                // 数据源
                'type': 'selectSourceData',
                'linkKey': 'formValue.exchangeRate',
                'apiMethod': 'get',
                'apiUrl': 'ApiCommon/GetCurrencyFinanceRate',
                'apiParams': {
                  'data_source_code': '123',
                  'keyword_value': '$this.formValue.currency_code'
                },
                // 回调事件
                'cb': function(val, { itemInstance, formInstance }) {

                }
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
      'type': 'input',
      'span': '6',
      'label': '汇率',
      'value': '',
      'subtype': 'text',
      'key': 'exchangeRate',
      'placeholder': '汇率'
    }

  ]
}
export default formdata
