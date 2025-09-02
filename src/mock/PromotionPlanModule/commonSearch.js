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
  'DocModel': 'PromotionPlanModule',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'select',
      'span': '6',
      'width': '100px',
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
      'dataSourceCode': 'celeb_promote_approval_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '4',
      'width': '100px',
      'label': '单据状态',
      'value': '10',
      'disabled': false,
      'multiple': false,
      'placeholder': '单据状态',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '25',
      'dataSourceCode': 'celeb_promote_project_tbl.status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '品牌',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'brand_code',
      'placeholder': '品牌',
      'dataSourreId': '104',
      'dataSourceCode': 'GetBrandListAndSort'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'goods_name',
      'placeholder': '推广商品'
    },
    {
      'type': 'date',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'month',
      'key': 'promote_time',
      'clearable': true,
      'placeholder': '选择月份',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM'
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'promote_name',
      'placeholder': '推广方案名称'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '120px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '推广方案类型',
      'class': 'filter-item',
      'key': 'project_type',
      'dataSourreId': '39',
      'dataSourceCode': 'celeb_promote_project_tbl.project_type',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'leader_user_name',
      'placeholder': '负责人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '创建推广方案',
      url: '/celeb/commonForm/kolPurchase/PromotionPlanModule?type=1'
    }
    // isShowExport: true,
    // exportOptions: {
    //   label: '导出',
    //   queryName: 'GetExpenseApplicationList'
    // }
  }
}

export default searchData
