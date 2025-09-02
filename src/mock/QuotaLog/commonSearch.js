const currentMonth = new Date().getMonth() + 1
const currentYear = new Date().getFullYear()
import { parseTime } from '@/utils/index'
import { getLastDay } from '@/views/finance/CreditManagement/utils/index'
const dateEnd = getLastDay(currentYear, currentMonth)
const searchData = {
  // 授权管理明细列表
  'DocModel': 'QuotaLog',
  'isShowMore': false,
  'searchHeaderList': [

    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': currentMonth === 0 ? (currentYear - 1) : currentYear + '-' + (currentMonth < 10 ? (currentMonth === 0 ? 12 : '0' + currentMonth) : currentMonth) + '-01',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 00:00:00',
      'width': '150px',
      'placeholder': '支付日期开始',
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
      'placeholder': '支付日期结束',
      'width': '150px',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_time',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'width': '180px',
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
      'type': 'input',
      'span': '6',
      'class': 'filter-item',
      'label': '',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'key': 'src_tid',
      'placeholder': '业务单号'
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
      'placeholder': '支付类型',
      'class': 'filter-item',
      'key': 'pay_type',
      'dataSourreId': '92',
      'dataSourceCode': 'nc_quota_log_tbl_pay_type',
      sort: 0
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
      'placeholder': '业务类型',
      'class': 'filter-item',
      'key': 'business_type',
      'dataSourreId': '92',
      'dataSourceCode': 'nc_quota_log_tbl_business_type',
      sort: 0
    }
  ],

  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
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
