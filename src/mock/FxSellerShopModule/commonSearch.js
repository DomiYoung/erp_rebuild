const searchData = {
  'DocModel': 'FxSellerShopModule',
  'isShowMore': true,
  'searchHeaderList': [

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '店铺状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '店铺状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'action_flag_all',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'label': '店铺编码',
      'class': 'filter-item',
      'clearable': true,
      'value': '',
      'subtype': 'text',
      'key': 'shop_code',
      'placeholder': '店铺编码'
    },
    {
      'type': 'input',
      'span': '12',
      'label': '店铺名称',
      'class': 'filter-item',
      'clearable': true,
      'value': '',
      'subtype': 'text',
      'key': 'shop_name',
      'placeholder': '店铺名称'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '店铺网名',
      'class': 'filter-item',
      'clearable': true,
      'value': '',
      'subtype': 'text',
      'key': 'shop_nickname',
      'placeholder': '店铺网名'
    },
    {
      'type': 'input',
      'clearable': true,
      'span': '6',
      'label': '客户名称',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'seller_nickname',
      'placeholder': '客户名称'
    },
    {
      'type': 'input',
      'span': '6',
      'clearable': true,
      'label': '客户主体',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'company_name',
      'placeholder': '客户主体'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '店铺类型',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '店铺类型',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'shop_type',
      'dataSourreId': '25',
      'dataSourceCode': 'fx_shop_type',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '120px',
    inline: false,
    'formItemList': [
      {
        'type': 'input',
        'label': '客户主体NC编码',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'nc_customer_no',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '客户编码',
        'span': '12',
        'width': '150px',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'customer_code',
        'placeholder': '请填写'
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '销售平台',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'sales_platform',
        'dataSourreId': '25',
        'dataSourceCode': 'platform_type',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '店铺等级',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'shop_level',
        'dataSourreId': '25',
        'dataSourceCode': 'shop_level',
        sort: 0
      },
      {
        'type': 'select',
        'span': '12',
        'width': '150px',
        'label': '是否录入黑名单',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'change_type',
        'dataSourreId': '25',
        'dataSourceCode': 'common_bool',
        sort: 0
      },
      {
        'type': 'input',
        'span': '12',
        'label': '创建人',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'key': 'create_user_name',
        'placeholder': '请输入'
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '创建时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '创建时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '审核通过时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'create_time_end',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间起',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 00:00:00',
        'placeholder': '更新时间起',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_start',
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '12',
        'label': '更新时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '更新时间止',
        'clearable': true,
        'class': 'filter-item',
        'key': 'update_time_end',
        sort: 0
      },

      {
        'type': 'input',
        'label': '备注',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'remark',
        'placeholder': '请填写'
      },
      {
        'type': 'input',
        'label': '更新人',
        'span': '12',
        'class': 'filter-item',
        'value': '',
        'subtype': 'text',
        'clearable': true,
        'key': 'update_user_name',
        'placeholder': '请填写'
      }
    ] },
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/erp/commonForm/priceSystem/FxSellerShopModule?type=3'

    },
    isShowExport: false,
    exportOptions: {
      label: '导出',
      queryName: 'GetFxSellerShopList'
    }
  }

}

export default searchData
