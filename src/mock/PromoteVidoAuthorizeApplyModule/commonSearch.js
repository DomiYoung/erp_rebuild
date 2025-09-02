/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-04-13 13:22:27
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'PromoteVidoAuthorizeApplyModule',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'applyNo',
      'placeholder': '申请单号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'workNo',
      'placeholder': '推广号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'nickName',
      'placeholder': '博主名称'
    },

    {
      'type': 'select',
      'span': '6',
      'label': '单据状态',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择单据状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'orderStatus',
      'dataSourreId': '25',
      'dataSourceCode': 'CommonApprovalStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '审批状态',
      'value': '',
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
      'label': '品牌',
      'value': '',
      'disabled': false,
      'multiple': false,
      'placeholder': '请选择品牌',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'brandCode',
      'dataSourreId': '25',
      'dataSourceCode': 'GetAllCelebPromoteBrand',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '推广商品',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      remote: true,
      'placeholder': '推广商品',
      'class': 'filter-item',
      'key': 'wdtSpecNo',
      'dataSourreId': '39',
      'dataSourceCode': 'GetPromoteProductList',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'createUserName',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isShowExport: true,
    isCreateCheck: true,
    createOptions: {
      label: '创建视频授权申请单',
      url: '/celeb/commonForm/media/PromoteVidoAuthorizeApplyModuleDetail?type=1' // 将要前往的路径
    },
    exportOptions: {
      label: '导出',
      'queryName': 'GetVidoAuthorizeApplyList'
    }
  }
}

export default searchData
