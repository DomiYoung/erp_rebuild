/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-10-26 09:52:16
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-10-31 09:44:46
 * @FilePath: \oak\src\mock\NCAccountBalance\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  // 代发nc余额核对
  'DocModel': 'NCAgencyBalanceDiff',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'span': '6',
      'class': 'filter-item',
      'value': new Date().getFullYear() + '-' + ((new Date().getMonth() + 1) < 10 ? ('0' + (new Date().getMonth() + 1)) : (new Date().getMonth() + 1)),
      'key': 'period',
      'value-format': 'yyyy-MM',
      'subtype': 'month',
      'clearable': true,
      'placeholder': '账期'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'account_no',
      'clearable': true,
      'placeholder': '账号编号'
    },

    {
      'type': 'input',
      'span': '6',
      'width': '140px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'account_name',
      'clearable': true,
      'placeholder': '账户名称'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '核对结果',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'diff_result',
      'placeholder': '核对结果',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_balance_diff_check_result'
    },

    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'class': 'filter-item',
      'label': '状态',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'status',
      'placeholder': '状态',
      'dataSourreId': '53',
      'dataSourceCode': 'nc_balance_diff_status'
    }

  ],
  searchButton: {
    isCreateCheck: false,
    createOptions: {
      label: '新建'
      // url: '/commonForm/brandAuthTem/BrandAuthTemplate' // 将要前往的路径

    },
    isShowExport: true,
    exportOptions: {
      'queryName': 'GetNCAgencyBalanceDiffList',
      label: '导出'
    }
  },
  searchList: {}

}

export default searchData
