/*
 * @Author: etong
 * @Date: 2021-07-07 13:51:23
 * @LastEditTime: 2022-06-02 18:16:34
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\commonForm.js
 * Think first, Program later
 */
const formMockDataObj = {
  'BondedTaxBillReconApplyOrder': {
    'DocModel': 'BondedTaxBillReconApplyOrder',
    'inline': false,
    'labelPosition': 'right',
    'labelWidth': '120px',
    'size': 'small',
    'statusIcon': false,
    'disabled': false, // 是否全部禁用
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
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
        'disabled': true
      },
      {
        'type': 'select',
        'span': '6',
        'label': '店铺',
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
  },
  'BondedTaxBillReconOrder': {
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
      }

    ]
  },
  // 品牌授权模板
  'BrandAuthTemplate': {
    'DocModel': 'BrandAuthTemplate',
    'inline': false,
    'labelPosition': 'right',
    'labelWidth': '120px',
    'size': 'small',
    'statusIcon': false,
    'disabled': false, // 是否全部禁用
    'formItemList': [
      {
        'type': 'radio',
        'span': '6',
        'label': '模板类型',
        'class': 'filter-item',
        'value': '',
        'options': [{ label: '线上', value: '1' }, { label: '线下', value: '2' }],
        'subtype': 'text',
        'key': 'template_type',
        disabled: false,
        'placeholder': '模板类型',
        'rules': [
          { required: true, message: '模板类型不能为空', trigger: 'change' }
        ]
      },
      {
        'type': 'select',
        'span': '6',
        'label': '品牌',
        'value': '',
        'subtype': 'text',
        'class': 'filter-item',
        'key': 'brand_code',
        'placeholder': '品牌',
        'clearable': true,
        'filterable': true,
        disabled: false,
        'dataSourreId': '32',
        'dataSourceCode': 'GetBrandInfo',
        'rules': [
          { required: true, message: '品牌不能为空', trigger: ['change', 'blur'] }
        ]
      },
      {
        'type': 'file',
        'span': '6',
        'label': '附件',
        'value': '',
        'placeholder': '附件',
        'key': 'path',
        'maxFiles': 1,
        'acceptedFiles': '.doc,.docx',
        'files': '',
        sort: 0,
        'rules': [
          { required: true, message: '附件不能为空', trigger: ['change', 'blur'] }
        ]
      }
    ]
  }
}

export default formMockDataObj
