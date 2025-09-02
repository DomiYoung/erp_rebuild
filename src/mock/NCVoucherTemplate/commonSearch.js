/*
 * @Author: yangtao yangtao123
 * @Date: 2024-08-18 15:18:57
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-20 13:11:03
 * @FilePath: \oak\src\mock\NCVoucherTemplate\commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  'DocModel': 'NCVoucherTemplate',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'name',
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
      'placeholder': '模板状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourceCode': 'voucher_template_status',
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
    },
    {
      'type': 'input',
      'span': '4',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'update_user_name',
      'placeholder': '最后修改人'
    }
  ],
  searchButton: {
    isShowExport: false,
    exportOptions: {
      queryName: 'GetVoucherTemplateList'
    },
    'isCreateCheck': true, // 是否可以新建
    'createOptions': {
      'label': '新建',
      /**
       * 将要前往的路径 格式：
       * eg: /doc/commonForm/transferApproval/DimissionHandoverOrder?type=1
       */
      'url': '/nc/commonList/financeAccounting/nCVoucherTemplateDetail?type=1'
    }
  }
}

export default searchData
