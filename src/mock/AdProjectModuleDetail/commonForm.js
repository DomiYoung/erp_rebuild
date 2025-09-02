/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-04-14 09:47:41
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-22 13:51:00
 */
const formdata = {
  'DocModel': 'AdProjectModule',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [{
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '项目号',
      'value': '',
      'subtype': 'text',
      'key': 'project_no',
      'placeholder': '待生成',
      'disabled': true,
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '状态16',
      'class': 'filter-item',
      'filterable': true,
      'value': ['0', '1'],
      'multiple': true,
      'clearable': true,
      'placeholder': '状态1',
      'key': 'vendor_id1',
      'keyName': 'vendor_name1',
      'dataSourceCode': 'paperinvoice_process_status',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '状态'
      }]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '广告名称',
      'value': '',
      'subtype': 'text',
      'key': 'project_name',
      'placeholder': '请输入广告名称',
      'clearable': true,
      'rules': [{
        'required': 'true',
        'message': '请输入广告名称'
      }]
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
      'options': [],
      remote: true,
      'placeholder': '请选择广告商',
      'key': 'vendor_id',
      'keyName': 'vendor_name',
      'dataSourceCode': 'GetKolCompanyList',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择广告商'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '品牌',
      'class': 'filter-item',
      'subtype': 'text',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'options': [],
      remote: true,
      'placeholder': '请选择品牌',
      'key': 'brand_id',
      'keyName': 'brand_name',
      'dataSourceCode': 'GetAdBrandPageListForRemote',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择品牌'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '红人',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'remote': true,
      'placeholder': '红人',
      'class': 'filter-item',
      'key': 'celebrity_id',
      'keyName': 'celebrity_name',
      'dataSourceCode': 'GetCelebrityByConditionForRemote',
      'options': [],
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择红人'
      }],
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
            'setLinkValue': [{
              // 接口获取
              'type': 'interfaceAcquire',
              'linkKey': 'formfata.hr_organ_id',
              'apiMethod': 'get',
              'apiUrl': 'SearchTool/EexcuteDataSource',
              'apiParams': {
                'data_source_code': 'GetHongrenOrgListForRemote',
                'keyword_value': '$this.formValue.celebrity_name'
              },
              // 回调事件
              'cb': function (val, {
                itemInstance,
                formInstance
              }) {

              }
            }] // 设置固定值
          }
        }
      }
    },
    {
      'type': 'select',
      'span': '6',
      'label': '红人结算公司',
      'class': 'filter-item',
      'subtype': 'text',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'isSelectLinked': true,
      'placeholder': '请选择红人结算公司',
      'options': [],
      'key': 'hr_organ_id',
      'keyName': 'hr_organ_name',
      'dataSourceCode': 'GetHongrenOrgListForRemote',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择红人结算公司'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '销售方',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择销售方',
      'key': 'paid_account_kol_value',
      'dataSourceCode': 'GetAdPaidAccountKols',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择销售方'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '居间服务商',
      'class': 'filter-item',
      'subtype': 'text',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      remote: true,
      'placeholder': '请选择居间服务商',
      'key': 'mediate_vendor_id',
      'keyName': 'mediate_vendor_name',
      'options': [],
      'dataSourceCode': 'GetKolCompanyList',
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择居间服务商'
      }]
    },
    {
      'type': 'select',
      'span': '6',
      'label': '广告来源',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择广告来源',
      'key': 'ad_source_value',
      'dataSourceCode': 'ad_source',
      'options': [],
      sort: 0,
      'rules': [{
        'required': 'true',
        'message': '请选择广告来源'
      }]
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '合同号',
      'value': '',
      'subtype': 'text',
      'key': 'contract_no',
      'placeholder': '请输入合同号',
      'clearable': true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '合同币种',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择合同币种',
      'key': 'currency_value',
      'dataSourceCode': 'currency',
      sort: 0
    },
    {
      'type': 'input',
      'span': '12',
      'class': 'filter-item',
      'label': '备注',
      'value': '',
      'subtype': 'text',
      'key': 'remark',
      'placeholder': '请输入备注',
      'clearable': true
    }

  ]
}

export default formdata
