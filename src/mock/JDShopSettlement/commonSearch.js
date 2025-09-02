/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-03-31 14:29:48
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-05-26 10:58:30
 * @FilePath: /oak/src/mock/JDSalesRefund/commonSearch.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const searchData = {
  'DocModel': 'JDShopSettlement',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'input',
      'span': '4',
      'width': '180px',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'clearable': true,
      'key': 'settlement_no',
      'placeholder': '销售结算单号'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '店铺',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'shop_no',
      'placeholder': '店铺',
      'dataSourreId': '41',
      'dataSourceCode': 'jd_shop_bill'
    },
    {
      'type': 'date',
      'subtype': 'month',
      'span': '12',
      'label': '结算账期开始',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '结算账期开始',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'start_date',
      sort: 0
    },
    {
      'type': 'date',
      'subtype': 'month',
      'span': '12',
      'label': '结算账期结束',
      'width': '140px',
      'value': '',
      'format': 'yyyy-MM',
      'value-format': 'yyyy-MM',
      'placeholder': '结算账期结束',
      'clearable': true, // 只对单选下拉起效果
      'class': 'filter-item',
      'key': 'end_date',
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
      'key': 'user_name',
      'placeholder': '创建人'
    },
    {
      'type': 'select',
      'span': '6',
      'width': '140px',
      'label': '审批状态',
      'value': '',
      'subtype': 'text',
      'disabled': false,
      'multiple': false,
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'placeholder': '审批状态',
      'class': 'filter-item',
      'key': 'status',
      'dataSourreId': '39',
      'dataSourceCode': 'MapleStatusEnum',
      sort: 0
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '我方主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'key': 'orgcode',
      'placeholder': '我方主体',
      'dataSourreId': '41',
      'dataSourceCode': 'GetNCCompany'
    },
    {
      'type': 'select',
      'width': '200px',
      'span': '6',
      'class': 'filter-item',
      'label': '对方主体',
      'value': '',
      'subtype': 'text',
      'clearable': true, // 只对单选下拉起效果
      'filterable': true,
      'remote': true,
      'key': 'cust_code',
      'placeholder': '对方主体',
      'dataSourreId': '42',
      'dataSourceCode': 'GetNCCust'
    }
  ],
  searchButton: {
    isCreateCheck: true,
    createOptions: {
      label: '新建',
      url: '/finance/TobSalesSettlement/tobSalesSettlementEdit?type=1'
    },
    isShowExport: true,
    exportOptions: {
      label: '导出',
      queryName: 'GetJdSettleOrderDetailList'
    }
  }
}

export default searchData
