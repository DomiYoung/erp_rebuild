/*
 * @Descripttion: 广告项目列表
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-22 13:51:09
 */
const searchData = {
  'DocModel': 'CelebKolFinanceSettlementCloseConfigModule',
  'isShowMore': false, // 是否展示筛选条件插槽
  'searchHeaderList': [{
    'type': 'date',
    'width': '150px',
    'class': 'filter-item',
    'label': '月份',
    'value': '',
    'subtype': 'month',
    'key': 'close_month_date',
    'clearable': true,
    'placeholder': '请选择月份',
    'format': 'yyyy-MM',
    'value-format': 'yyyy-MM'
  }
  ],
  searchButton: {
    isCreateCheck: true,
    isShowExport: true,
    createOptions: {
      label: '新建',
      url: '/celeb/commonForm/kolPurchase/CelebKolFinanceSettlementCloseConfigModule?type=1' // 将要前往的路径
    },
    exportOptions: {
      'queryName': 'GetCelebKolFinanceSettlementCloseConfigList'
    }
  }

}

export default searchData
