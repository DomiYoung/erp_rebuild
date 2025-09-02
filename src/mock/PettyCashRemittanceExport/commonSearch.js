/*
 * @Descripttion: // 备用金打款批量导出确认
 * @Author: etong
 * @Date: 2022-08-03 13:43:44
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-01 15:47:00
 */
const searchData = {
  'DocModel': 'GetPettyCashExportRecordList',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'remittance_mode',
      'placeholder': '打款方式',
      'dataSourceCode': 'petty_cash_remittance_base_status'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'filterable': true,
      'key': 'is_paid',
      'placeholder': '打款确认',
      'dataSourceCode': 'petty_cash_export_paid_status'
    },
    {
      'type': 'date',
      'subtype': 'date',
      'span': '6',
      'label': '导出时间起',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '导出时间起',
      'clearable': true,
      'class': 'filter-item',
      'key': 'start_date',
      sort: 0
    },
    {
      'type': 'date',
      'width': '140px',
      'span': '6',
      'label': '导出时间止',
      'value': '',
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd 23:59:59',
      'placeholder': '导出时间止',
      'clearable': true,
      'class': 'filter-item',
      'key': 'end_date',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: false,
    isShowExport: false
  }

}

export default searchData
