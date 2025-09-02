/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:20
 * @LastEditTime: 2022-03-08 19:25:15
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonSearch.js
 * Think first, Program later
 */
const searchData = {
  'DocModel': 'TmsClaimRule',
  'isShowMore': false,
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/finance/TmsClaimRuleDetail?type=1' // 将要前往的路径
    }
  },
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '6',
      'width': '150px',
      'label': '业务类型',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '业务类型',
      'class': 'filter-item',
      'key': 'business_no',
      'dataSourreId': '39',
      'dataSourceCode': 'GetTmsBusinessClassification',
      sort: 0
    }
  ],
  searchList: {
    'labelPosition': 'right',
    'labelWidth': '100px'
  }
}

export default searchData
