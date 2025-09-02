/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:00
 * @LastEditTime: 2022-11-30 16:06:58
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\TestDetail\commonForm.js
 * Think first, Program later
 */
const formdata = {
  // 'DocModel': 'BondedTaxBillReconOrder',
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
      'label': '省',
      'value': '',
      'multiple': false,
      'placeholder': '请选择省',
      'clearable': true, // 只对单选下拉起效果
      'key': 'province_id',
      'dataSourceCode': 'getRegionList',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.city_id', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                    {
                      // 接口获取
                      'type': 'interfaceAcquire',
                      'apiMethod': 'get',
                      'apiUrl': 'SearchTool/EexcuteDataSource',
                      'apiParams': {
                        'keyword_value': '$this.formValue.province_id',
                        'data_source_code': 'citySourceList'
                      },
                      // 回调事件
                      'cb': function(val, { itemInstance, formInstance }) {

                      }
                    }
                  // 设置固定值
                }
              ]
            },
            {
              'linkKey': 'formdata.recon_amount1', // 关联的元素key
              'operationList': [
                {
                  'linkRequired': true // linkRequired 为 true 表示设置为必填，false 表示取消必填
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
      'label': '市',
      'value': '',
      'multiple': false,
      'placeholder': '请选择市',
      'clearable': true, // 只对单选下拉起效果
      'key': 'city_id',
      'options': []
    },
    {
      'type': 'select',
      'span': '6',
      'label': '币种',
      'value': '',
      'multiple': false,
      'placeholder': '请选择币种',
      'clearable': true, // 只对单选下拉起效果
      'key': 'currency_code',
      'dataSourceCode': 'currencyCode',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.exchange_rate', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                    {
                      // 接口获取
                      'type': 'interfaceAcquire',
                      'apiMethod': 'get',
                      'apiUrl': 'ApiCommon/GetCurrencyFinanceRate',
                      'apiParams': {
                        'currency_code': '$this.formValue.currency_code'
                      },
                      // 回调事件
                      'cb': function(val, { itemInstance, formInstance }) {

                      }
                    }
                  // 设置固定值
                }
              ]
            }
          ]
        },
        {
          'value': 'CNY',
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.exchange_rate', // 关联的元素key
              'operationList': [
                {
                  'type': 'setHidden',
                  'setlinkHidden': true
                }
              ]
            }
          ]
        },
        {
          'value': 'CNY',
          'op': '!=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.exchange_rate', // 关联的元素key
              'operationList': [
                {
                  'type': 'setHidden',
                  'setlinkHidden': false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '汇率',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'exchange_rate',
      'placeholder': '汇率'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间起',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '创建时间起',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'create_time_start',
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.fixedValue', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                {
                  'type': 'fixValue',
                  'value': 1
                }
                  // 设置固定值
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '固定值',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'fixedValue',
      'placeholder': '固定值'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '数量',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'num',
      'placeholder': '数量',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.total_num', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': '$this.formValue.num'
                        }
                // 设置固定值
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '最大数量',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'total_num',
      'placeholder': '最大数量',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.total_amount', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                      {
                        // 公式
                        'type': 'formula',
                        'calculateMethod': 'lowcodeMultiply',
                        'params': {
                          'values': [
                            '$this.formValue.total_num',
                            5
                          ], // 数据源
                          'formatOptions': {
                            'decimals': 2
                          }, // 格式化
                          '_this': '' // this实例
                        }
                      }
                  // 设置固定值
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '6',
      'label': '总金额',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'total_amount',
      'placeholder': '总金额'
    },
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'label': '红人',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'remote': true,
      'placeholder': '红人(change 接口赋值数据源)',
      'class': 'filter-item',
      'key': 'celebrity_id',
      'keyName': 'celebrity_name',
      'dataSourceCode': 'GetCelebrityByConditionForRemote',
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.hr_organ_id', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options': {
                    // 接口获取
                    'type': 'interfaceAcquire',
                    'apiMethod': 'get',
                    'apiUrl': 'SearchTool/EexcuteDataSource',
                    'apiParams': {
                      'data_source_code': 'GetHongrenOrgListForRemote',
                      'keyword_value': '$this.formValue.celebrity_name'
                    },
                    // 回调事件
                    'cb': function(val, { itemInstance, formInstance }) {

                    }
                  }
                },
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': "getItemFromFormItemList('hr_organ_id')['options'][0].strValue"
                        }
                }
              ] // 设置固定值
            }
          ]
        }
      ]
    },
    // {
    //   'type': 'select',
    //   'span': '6',
    //   'label': '红人结算公司',
    //   'class': 'filter-item',
    //   'subtype': 'text',
    //   'value': '',
    //   'multiple': false,
    //   'clearable': true,
    //   'filterable': true,
    //   'isSelectLinked': true,
    //   'placeholder': '请选择红人结算公司',
    //   'options': [],
    //   'key': 'hr_organ_id',
    //   'keyName': 'hr_organ_name',
    //   'dataSourceCode': 'GetHongrenOrgListForRemote',
    //   'default-first-option': true,
    //   'sort': 0,
    //   'rules': [
    //     {
    //       'required': 'true',
    //       'message': '请选择红人结算公司'
    //     }
    //   ]
    // },
    {
      'type': 'input',
      'span': '12',
      'label': '金额',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'price',
      'placeholder': '金额变动变更理由必填',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.change_reason', // 关联的元素key
              'operationList': [
                {
                  'type': 'setRules',
                  'rules': [
                    { required: true, message: '请输入金额变动变更理由', trigger: 'blur' }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'label': '变更理由',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'change_reason',
      'placeholder': '变更理由'
    },
    {
      'type': 'select',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'label': '类型',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '类型选择（红人对应红人供应商）',
      'class': 'filter-item',
      'key': 'test_type_id',
      'keyName': 'celebrity_name',
      'options': [
        {
          'strKey': '红人',
          'strValue': 1
        },
        {
          'strKey': '供应商',
          'strValue': 2
        },
        {
          'strKey': '物流供应商',
          'strValue': 3
        },
        {
          'strKey': '测试字段1',
          'strValue': 4
        },
        {
          'strKey': '测试字段2',
          'strValue': 5
        }
      ],
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': 1,
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.test_company_id', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options': {
                    // 接口获取
                    'type': 'interfaceAcquire',
                    'apiMethod': 'get',
                    'apiUrl': 'SearchTool/EexcuteDataSource',
                    'apiParams': {
                      'data_source_code': 'GetHongrenOrgListForRemote'
                      // 'keyword_value': '$this.formValue.test_type_id'
                    },
                    // 回调事件
                    'cb': function(val, { itemInstance, formInstance }) {

                    }
                  }
                }
              ] // 设置固定值
            }
          ]
        },
        {
          'value': '2,3',
          'op': '[]', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.test_company_id', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options': {
                    // 接口获取
                    'type': 'interfaceAcquire',
                    'apiMethod': 'get',
                    'apiUrl': 'SearchTool/EexcuteDataSource',
                    'apiParams': {
                      'data_source_code': 'GetLogisticsCompanyByCondition'
                      // 'keyword_value': '$this.formValue.test_type_id'
                    },
                    // 回调事件
                    'cb': function(val, { itemInstance, formInstance }) {

                    }
                  }
                }

              ] // 设置固定值
            }
          ]
        }
      ]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '公司',
      'class': 'filter-item',
      'subtype': 'text',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'isSelectLinked': true,
      'placeholder': '公司根据前面类型选择数据源',
      'options': [],
      'key': 'test_company_id',
      'keyName': 'test_company_name',
      'default-first-option': true,
      'sort': 0
    },
    {
      'type': 'select',
      'span': '12',
      'value': '',
      'subtype': 'text',
      'label': '状态',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态选择（设置接口获取值）',
      'class': 'filter-item',
      'key': 'formula_type_id',
      'keyName': 'celebrity_name',
      'options': [
        {
          'strKey': '状态1',
          'strValue': 20
        },
        {
          'strKey': '状态2',
          'strValue': 40
        },
        {
          'strKey': '状态3',
          'strValue': 60
        }
      ],
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': 40,
          'op': '<', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.available_stock', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options': {
                    // 接口获取
                    'type': 'interfaceAcquire',
                    'apiMethod': 'get',
                    'apiUrl': 'nc/PettyCashRemittance/CheckNickNameRecord',
                    'apiParams': {
                      'wangwang_id': 'test'
                    },
                    // 回调事件
                    'cb': function(val, { itemInstance, formInstance }) {

                    }
                  }
                }
              ] // 设置固定值
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'label': '可发库存',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'available_stock',
      'placeholder': '可发库存'
    },
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'label': '授信类型',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '授信类型（设置固定值）',
      'class': 'filter-item',
      'key': 'test_sxtype_id',
      'keyName': 'celebrity_name',
      'options': [
        {
          'strKey': '金额',
          'strValue': 1
        },
        {
          'strKey': '月份',
          'strValue': 2
        },
        {
          'strKey': '测试',
          'strValue': 3
        }
      ],
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': 1,
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.month', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 0
                        }
                // 设置固定值
                },
                {
                  'type': 'setHidden',
                  'setlinkHidden': true
                }
              ]
            },
            {
              'linkKey': 'formValue.amount_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 1
                        }
                // 设置固定值
                },
                {
                  'type': 'setHidden',
                  'setlinkHidden': false
                }
              ]
            }
          ]
        },
        {
          'value': 2,
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.amount_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 0
                        }
                // 设置固定值
                },
                {
                  'type': 'setHidden',
                  'setlinkHidden': true
                }
              ]
            },
            {
              'linkKey': 'formValue.month', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 2
                        }
                // 设置固定值
                },
                {
                  'type': 'setHidden',
                  'setlinkHidden': false
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '月份',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'month',
      'placeholder': '月份'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '金额',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'amount_price',
      'placeholder': '金额'
    },
    {
      'type': 'input',
      'span': '8',
      'label': '采购价',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'purchase_price',
      'placeholder': '采购价',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                      {
                        'type': 'computeFormula',
                        'value': 'this.formValue.purchase_price>this.formValue.last_purchase_price?this.formValue.purchase_price:this.formValue.last_purchase_price'
                      }
                  // 设置固定值
                }
              ]
            }
          ]
        },
        {
          'value': '100',
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue', // 公式
                          'value': '$this.formValue.purchase_price'
                        }
                // 设置固定值
                }
              ]
            }
          ]
        },
        {
          'value': 0,
          'op': '', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 100
                        }
                // 设置固定值
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '最后一次采购价',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'last_purchase_price',
      'placeholder': '采购价',
      'valueLink': [ // 值联动
        {
          'value': '',
          'op': '', // = != > >= < <= null
          'trigger': 'change', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                    {
                      'type': 'computeFormula',
                      'value': 'this.formValue.purchase_price>this.formValue.last_purchase_price?this.formValue.purchase_price:this.formValue.last_purchase_price'
                    }
                // 设置固定值
                }
              ]
            }
          ]
        },
        {
          'value': 100,
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': '$this.formValue.purchase_price'
                        }
                // 设置固定值
                }
              ]
            }
          ]
        },
        {
          'value': 100,
          'op': '<=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.min_purchase_price', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                        {
                          'type': 'fixValue',
                          'value': 100
                        }
                // 设置固定值
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '8',
      'label': '最小采购价',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'min_purchase_price',
      'placeholder': '金额'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '金额12',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'formula_price',
      'placeholder': '金额',
      'valueLink': [ // 值联动
        {
          'value': 100,
          'op': '>', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.formula_sum', // 关联的元素key
              'operationList': [
                {
                  'type': 'setLinkValue',
                  'options':
                      {
                        // 公式
                        'type': 'formula',
                        'calculateMethod': 'lowcodeMultiply',
                        'params': {
                          'values': [
                            '$this.formValue.formula_price',
                            5
                          ], // 数据源
                          'formatOptions': {
                            'decimals': 2
                          }, // 格式化
                          '_this': '' // this实例
                        }
                      }
                  // 设置固定值
                }
              ]
            },
            {
              'linkKey': 'formValue.test_result_value', // 关联的元素key
              'operationList': [
                {
                  'type': 'setRules',
                  'rules': [
                    { required: true, message: '请输入金额大于1000申请变更理由', trigger: ['blur', 'change'] }
                  ]
                }
              ]
            }
          ]
        },
        {
          'value': 1000,
          'op': '<=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.test_result_value', // 关联的元素key
              'operationList': [
                {
                  'type': 'setRules',
                  'rules': [

                  ]
                }
              ]
            }
          ]
        }

      ]
    },
    {
      'type': 'input',
      'span': '12',
      'label': '合计',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'formula_sum',
      'placeholder': '合计'
    },
    {
      'type': 'select',
      'span': '8',
      'value': '',
      'subtype': 'text',
      'label': '委托打款',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '委托打款（设置禁用）',
      'class': 'filter-item',
      'key': 'test_wtdktype_id',
      'keyName': 'celebrity_name',
      'options': [
        {
          'strKey': '是',
          'strValue': 1
        },
        {
          'strKey': '否',
          'strValue': 2
        }
      ],
      'sort': 0,
      'valueLink': [ // 值联动
        {
          'value': 2,
          'op': '=', // = != > >= < <= null
          'trigger': 'formula', // 为change时 不再看op value属性 值变化就会执行下面的操作
          'linkList': [
            {
              'linkKey': 'formValue.test_supplier_id', // 关联的元素key
              'operationList': [
                {
                  'type': 'setDisable',
                  'setlinkDisable': true
                }
              ]
            }
          ]
        }
      ]
    },
    {
      'type': 'input',
      'span': '12',
      'label': '供应商',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'test_supplier_id',
      'placeholder': '供应商'
    },
    {
      'type': 'input',
      'span': '24',
      'label': '金额大于1000申请事由',
      'class': 'filter-item',
      'value': '',
      'subtype': 'textarea',
      'key': 'test_result_value',
      'placeholder': '金额大于1000申请事由'
    }
  ]
}
export default formdata
