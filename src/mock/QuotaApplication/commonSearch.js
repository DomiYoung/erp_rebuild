const currentMonth = new Date().getMonth() + 1
const currentYear = new Date().getFullYear()
import { parseTime } from '@/utils/index'
import { getLastDay } from '@/views/finance/CreditManagement/utils/index'
const dateEnd = getLastDay(currentYear, currentMonth)
const searchData = {
  // 采购供货价列表
  'DocModel': 'QuotaApplication',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '主体公司',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'org_code',
      'placeholder': '主体公司',
      'dataSourceCode': 'GetLogisticsCompanyList'
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '200px',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'archive_name',
      'placeholder': '客户主体名称'
    },

    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '旺店通店铺名称',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '旺店通店铺名称',
      'dataSourceCode': 'quota_shop_tbl'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '92',
      'dataSourceCode': 'nc_quota_application_tbl_status',
      sort: 0
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '账期规则',
      'width': '140px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'operation_type',
      'placeholder': '账期规则',
      'dataSourceCode': 'accounting_period_type'
    },
    {
      'type': 'select',
      'span': '12',
      'class': 'filter-item',
      'label': '申请人',
      'width': '180px',
      'value': '',
      'subtype': 'select',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'create_user_id',
      'placeholder': '申请人',
      'dataSourceCode': 'quota_application_erp_user_tbl'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth) + '-01',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'width': '180px',
      'placeholder': '授信生效时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'start_time',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': parseTime(dateEnd, '{y}-{m}-{d} 23:59:59'),
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '授信生效时间止',
      'width': '180px',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    }
  ],

  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '发起申请',
      url: '/finance/CreditApplyDetail?type=1' // 将要前往的路径
    },

    isShowExport: true,
    exportOptions: {
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
