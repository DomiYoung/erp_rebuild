/*
 * @Author: yangtao yangtao123
 * @Date: 2024-09-02 13:31:45
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-09-04 11:42:16
 * @FilePath: \0902jzpz\oak\src\mock\NCVoucherAccount\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  'DocModel': 'NCVoucherAccount',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sourcecode',
      'placeholder': '业务单号'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '主体',
      'class': 'filter-item',
      remote: true,
      'key': 'orgcode',
      'dataSourceCode': 'GetNCCompany',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'template_name',
      'placeholder': '凭证模板名称'
    },
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': 'NC推送状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'nc_voucher_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'business_type_name',
      'placeholder': '单据名称'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'nc_voucher_no',
      'placeholder': 'nc凭证号'
    },
    {
      'type': 'date',
      'subtype': 'month',
      'width': '150px',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '记账时间（月份）',
      'clearable': true,
      'class': 'filter-item',
      'key': 'createdate',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'shop',
      'placeholder': '店铺'
    }
  ],
  searchButton: {
    isShowExport: true,
    exportOptions: {
      queryName: 'GetAccountingDetailList'
    }
  }
}

export default searchData
