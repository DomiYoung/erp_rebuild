/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-04-01 16:19:33
 */
const searchData = {
  // 账单模板配置
  'DocModel': 'BillUploadRuleList',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [
    {
      'type': 'select',
      'span': '4',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '平台',
      'class': 'filter-item',
      'key': 'platform',
      'dataSourreId': '167',
      'dataSourceCode': 'nc_billupload_platform',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'sheet_name',
      'placeholder': 'sheet名称'
    },
    {
      'type': 'select',
      'span': '4',
      'label': '状态',
      'value': '',
      'disabled': false,
      'placeholder': '请选择状态',
      'clearable': true,
      'class': 'filter-item',
      'key': 'inuse',
      'dataSourreId': '188',
      'dataSourceCode': 'inuse_status',
      sort: 0
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'create_user_name',
      'placeholder': '创建人'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/nc/commonForm/toolBox/BillUploadRuleDetail?type=1' // 将要前往的路径
    }
  }

}

export default searchData
