/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-17 10:26:40
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-08 13:36:07
 */
const searchData = {
  'DocModel': 'PlannedOrder',
  'isShowMore': true,
  'searchHeaderList': [{
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '公司主体',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'company_nc_org_no',
      'placeholder': '公司主体',
      'dataSourreId': '94',
      'dataSourceCode': 'paid_account'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '采购申请单号',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'planned_no',
      'placeholder': '采购申请单号'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间起',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'placeholder': '制单时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_start',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '创建时间止',
      'value': '',
      'width': '130px',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '制单时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'create_time_end',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '状态',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '135',
      'dataSourceCode': 'plannedOrderStatus'
    },
    {
      'type': 'select',
      'span': '6',
      'class': 'filter-item',
      'label': '品牌',
      'width': '100px',
      'value': '',
      'subtype': 'text',
      remote: true,
      'clearable': true,
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListForRemote'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品编码',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_no',
      'placeholder': '商品编码'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '商品名称',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '商品名称'
    },
    {
      'type': 'select',
      'span': '6',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'bpm_approval_status',
      'dataSourreId': '39',
      'dataSourceCode': 'bpm_approval_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '创建人',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {

    isShowExport: false,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [{
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '供应商',
        'width': '100%',
        'value': '',
        'subtype': 'select',
        'remote': true,
        'clearable': true,
        'filterable': true,
        'key': 'provider_no',
        'placeholder': '供应商',
        'dataSourceCode': 'GetLogisticsCompanyByCondition'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '入库仓库',
        'width': '100%',
        'value': '',
        'subtype': 'select',
        'clearable': true,
        'filterable': true,
        'key': 'warehouse_no',
        'placeholder': '入库仓库',
        'dataSourceCode': 'GetWarehouseList'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '采购部门',
        'width': '100%',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'dept_id',
        'placeholder': '采购部门',
        'dataSourreId': '129',
        'dataSourceCode': 'purchase_department_code'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '采购组',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'multiple': true,
        'key': 'class_name',
        'placeholder': '采购组',
        'dataSourceCode': 'purchase_team_group_qhyl'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '申请类型',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'multiple': true,
        'key': 'pr_type_code',
        'placeholder': '申请类型',
        'dataSourceCode': 'prTypeCodeList'
      },
      {
        'type': 'select',
        'span': '12',
        'class': 'filter-item',
        'label': '推送状态',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'filterable': true,
        'key': 'push_status',
        'placeholder': '推送状态',
        'dataSourceCode': 'PRPushStatus'
      }
    ]
  }
}

export default searchData
