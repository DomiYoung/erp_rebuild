/*
 * @Descripttion: 钉钉/飞书&合同关系
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-15 16:17:35
 */
const searchData = {
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'dingtalkNo',
      'placeholder': '钉钉/飞书号'
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'contractNo',
      'placeholder': '合同号'
    },
    {
      'type': 'select',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'multiple': false,
      'clearable': true,
      'filterable': true,
      'placeholder': '状态',
      'key': 'status',
      'dataSourceCode': 'ad_dingtalk_contract_status',
      sort: 0
    }

  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/hr/commonForm/advertising/AdDingtalkContractRelationModule?type=1' // 将要前往的路径
    }
  },
  searchList: {
  }
}

export default searchData
