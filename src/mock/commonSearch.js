/*
 * @Author: etong
 * @Date: 2021-07-07 13:51:12
 * @LastEditTime: 2022-07-05 14:13:24
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\commonSearch.js
 * Think first, Program later
 */
const searchObj = {
  'BondedTaxBillReconApplyOrder': {
    'DocModel': 'BondedTaxBillReconApplyOrder',
    'isShowMore': false,
    'searchHeaderList': [
      {
        'type': 'select',
        'span': '6',
        'label': '店铺',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择店铺',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'shop_no',
        'optionsUrl': '/api/some/options',
        'dataSourreId': '14',
        'dataSourceCode': 'GetShopByUser',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'label': '文件类型',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择文件模板',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'template_id',
        'optionsUrl': '/api/some/options',
        'dataSourreId': '25',
        'dataSourceCode': 'BaseDataIntDocTaxUpload',
        sort: 0
      }
    ],
    searchButton: {
      isCreateCheck: true,
      createOptions: {
        label: '新建',
        url: '/commonForm/BondedTaxBillReconApplyOrder?type=1' // 将要前往的路径
      },
      isShowExport: true,
      exportOptions: {
        label: '导出'
      }
    },
    searchList: {
      'labelPosition': 'right',
      'labelWidth': '100px'
      // 'formItemList': [
      //   {
      //     'type': 'select',
      //     'span': '12',
      //     'label': '店铺1',
      //     'value': '',
      //     'disabled': false,
      //     'multiple': false,
      //     'placeholder': '状态',
      //     'clearable': true, // 只对单选下拉起效果
      //     'rules': [
      //     ],
      //     'key': 'status1',
      //     'options': [
      //       {
      //         label: '测试1',
      //         value: 1
      //       },
      //       {
      //         label: '测试2',
      //         value: 2
      //       }
      //     ],
      //     'optionsUrl': '/api/some/options',
      //     'dataSourreId': '14',
      //     sort: 0
      //   },
      //   {
      //     'type': 'input',
      //     'span': '12',
      //     'label': '创建人1',
      //     'value': '',
      //     'subtype': 'text',
      //     'key': 'name1',
      //     'placeholder': '创建人1'
      //   }
      // ]
    }
  },
  'BondedTaxBillReconOrder': {
    'DocModel': 'BondedTaxBillReconOrder',
    'isShowMore': false,
    'searchHeaderList': [
      {
        'type': 'input',
        'span': '12',
        'label': '源单号',
        'value': '',
        'subtype': 'text',
        'key': 'source_doc_no',
        'class': 'filter-item',
        'placeholder': '源单号',
        'clearable': true
      },
      {
        'type': 'input',
        'span': '12',
        'label': '对账单号',
        'value': '',
        'subtype': 'text',
        'key': 'recon_no',
        'class': 'filter-item',
        'placeholder': '对账单号',
        'clearable': true
      },
      {
        'type': 'select',
        'span': '6',
        'label': '对账状态',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择对账状态',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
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
        'disabled': false,
        'multiple': false,
        'placeholder': '请选择调整状态',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'adj_status',
        'dataSourreId': '29',
        'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
        sort: 0
      }
    ],
    searchButton: {
      isShowExport: true,
      exportOptions: {
        label: '导出'
      }
    },
    searchList: {
      'labelPosition': 'right',
      'labelWidth': '100px'
    }
  },
  // 品牌授权管理
  'BrandAuthApplicationOrder': {
    'DocModel': 'BrandAuthApplicationOrder',
    'isShowMore': false,
    'searchHeaderList': [
      {
        'type': 'select',
        'span': '6',
        'label': '签章类型',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '签章类型',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'class': 'filter-item',
        'key': 'chapter_type',
        'dataSourreId': '34',
        'dataSourceCode': 'BaseDataIntDocChapterType',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'label': '状态',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '状态',
        'class': 'filter-item',
        'key': 'status',
        'dataSourreId': '35',
        'dataSourceCode': 'BaseDataIntDocBrandAuthStatus',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'label': '审批状态',
        'value': 10,
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '审批状态',
        'class': 'filter-item',
        'key': 'bpm_approval_status',
        'dataSourreId': '39',
        'dataSourceCode': 'bpm_approval_status',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'class': 'filter-item',
        'label': '外部渠道',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'out_channel',
        'placeholder': '外部渠道',
        'dataSourreId': '37',
        'dataSourceCode': 'GetOutChannelInfo'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '店铺',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'shop_name',
        'placeholder': '店铺'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '授权对象',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'authorization_shop',
        'placeholder': '授权对象'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'brand_new_name',
        'placeholder': '品牌'
      },

      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '申请编码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'authorization_file_code',
        'placeholder': '申请编码'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'key': 'creator',
        'clearable': true, // 只对单选下拉起效果
        'placeholder': '创建人'
      }
    ],
    searchButton: {
      isCreateCheck: true,
      createOptions: {
        label: '新建',
        url: '/brand/brandAuthorizationInformation/?type=1' // 将要前往的路径

      },
      isShowExport: false,
      exportOptions: {
        label: '导出'
      }
    },
    searchList: {}
  },
  // 品牌授权一览
  'BrandAuthApplicationList': {
    'DocModel': 'BrandAuthApplicationList',
    'isShowMore': false,
    'searchHeaderList': [
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'brand_name_new',
        'placeholder': '品牌'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '授权对象',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'authorization_shop',
        'placeholder': '授权对象'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '外部渠道',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': false,
        'clearable': true, // 只对单选下拉起效果
        'key': 'out_channel',
        'placeholder': '外部渠道'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '公司',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'company_name',
        'placeholder': '公司'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '授权书编码',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'authorization_file_code_detail',
        'placeholder': '授权书编码'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'creator',
        'placeholder': '创建人'
      },
      {
        'type': 'select',
        'span': '6',
        'label': '签章类型',
        'value': '',
        'disabled': false,
        'multiple': false,
        'placeholder': '签章类型',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'class': 'filter-item',
        'key': 'chapter_type',
        'dataSourreId': '34',
        'dataSourceCode': 'BaseDataIntDocChapterType',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'label': '状态',
        'value': '',
        'subtype': 'text',
        'disabled': false,
        'multiple': true,
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'placeholder': '状态',
        'class': 'filter-item',
        'key': 'detail_status',
        'dataSourreId': '36',
        'dataSourceCode': 'BaseDataIntDocAuthFileStatus',
        sort: 0
      },
      {
        'type': 'hidden',
        'span': '6',
        'class': 'filter-item',
        'label': '',
        'value': '1',
        'subtype': 'text',
        'disabled': true,
        'clearable': true, // 只对单选下拉起效果
        'key': 'authorize_status',
        'placeholder': ''
      }
    ],
    searchButton: {
      isCreateCheck: false,
      createOptions: {
        label: '新建',
        url: '/commonForm/brandAuthList/BrandAuthApplicationList' // 将要前往的路径

      },
      isShowExport: true,
      exportOptions: {
        label: '导出'
      }
    },
    searchList: {}
  },
  // 品牌授权模板
  'BrandAuthTemplate': {
    'DocModel': 'BrandAuthTemplate',
    'isShowMore': false,
    'searchHeaderList': [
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
        sort: 0
      },
      {
        'type': 'date',
        'subtype': 'date',
        'span': '6',
        'label': '创建时间止',
        'value': '',
        'format': 'yyyy-MM-dd',
        'value-format': 'yyyy-MM-dd 23:59:59',
        'placeholder': '创建时间止',
        'clearable': true, // 只对单选下拉起效果
        'class': 'filter-item',
        'key': 'create_time_end',
        sort: 0
      },
      {
        'type': 'select',
        'span': '6',
        'class': 'filter-item',
        'label': '模板类型',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'filterable': true,
        'key': 'template_type',
        'placeholder': '模板类型',
        'dataSourreId': '33',
        'dataSourceCode': 'BaseDataIntDocAuthType'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'brand_name',
        'placeholder': '品牌'
      },
      {
        'type': 'input',
        'span': '6',
        'class': 'filter-item',
        'label': '创建人',
        'value': '',
        'subtype': 'text',
        'clearable': true, // 只对单选下拉起效果
        'key': 'creator',
        'placeholder': '创建人'
      }
    ],
    searchButton: {
      isCreateCheck: true,
      createOptions: {
        label: '新建',
        url: '/commonForm/BrandAuthTemplate' // 将要前往的路径

      },
      isShowExport: false,
      exportOptions: {
        label: '导出'
      }
    },
    searchList: {}
  }
}

export default searchObj
