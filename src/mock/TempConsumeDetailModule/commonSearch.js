/*
 * @Descripttion: 推广发布列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-06-27 15:00:37
 */
// 获取当前年月
const searchData = {
  'DocModel': 'TempConsumeDetailModule',
  'isShowMore': true, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'value': '',
      'label': '暂估单号',
      'subtype': 'text',
      'key': 'temp_no',
      'class': 'filter-item',
      'placeholder': '暂估单号',
      'clearable': true
    },
    {
      'type': 'date',
      'span': '4',
      'width': '130px',
      'subtype': 'month',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '暂估消耗月份',
      'clearable': false,
      'class': 'filter-item',
      'key': 'temp_month'
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'label': '单据状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '单据状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'celeb_plateform_temp_consum_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'label': '付款公司',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'payment_company_id',
      'placeholder': '付款公司',
      'dataSourreId': '104',
      'dataSourceCode': 'GetCompanyList'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'provider_name',
      'placeholder': '供应商'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '100px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'select',
      'label': '单据类型',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '单据类型',
      'key': 'doc_type',
      'dataSourceCode': 'celeb_plateform_temp_consum_type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'system_account_no',
      'placeholder': '系统编号'
    },
    {
      'type': 'select',
      'label': '推送状态',
      'span': '4',
      'width': '100px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '推送状态',
      'key': 'push_status',
      'dataSourceCode': 'celeb_plateform_push_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '100px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'remark',
      'placeholder': '备注'
    },
    {
      'type': 'select',
      'label': '结算方式',
      'span': '4',
      'width': '130px',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '结算方式',
      'key': 'settlement_type',
      'dataSourceCode': 'celeb_plateform_invoice_type',
      sort: 0
    },
    
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '180px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'span': '12',
        'label': '系统账户名称',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'system_account_name',
        'placeholder': '请输入'
      },
      {
      'type': 'select',
      'label': '创建方式',
      'span': '12',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'placeholder': '请选择',
      'key': 'create_type',
      'dataSourceCode': 'celeb_plateform_temp_consum_create_type',
      sort: 0
    },
      {
        'type': 'select',
        'span': '12',
        'label': '币种',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择',
        'class': 'filter-item',
        'key': 'currency',
        'dataSourceCode': 'currency'
      },
      {
        'type': 'select',
        'span': '12',
        'label': 'SKU物料',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true,
        'filterable': true,
        'placeholder': '请选择',
        'class': 'filter-item',
        'key': 'tool_no',
        'dataSourceCode': 'GetAllTool'
      }
    ] },
  searchButton: {
    isCreateCheck: false,
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetTempConsumeDetailPageList'
    }
  }

}

export default searchData
