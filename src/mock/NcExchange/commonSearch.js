/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-28 15:55:03
 */
import { parseTime } from '@/utils/index'
var year = new Date().getFullYear()
var month = new Date().getMonth()
var date = new Date(year, month, 1)
const searchData = {
  'DocModel': 'NcExchange',
  'isShowMore': false,
  'searchHeaderList': [
    {
      'type': 'date',
      'subtype': 'date',
      'span': '4',
      'value': parseTime(new Date(date.getTime()), '{y}-{m}-{d}'),
      'format': 'yyyy-MM-dd',
      'value-format': 'yyyy-MM-dd',
      'placeholder': '兑换日期',
      'clearable': true,
      'class': 'filter-item',
      'key': 'exchange_date',
      sort: 0
    }
  ],
  searchButton: {
  },
  searchList: {}

}

export default searchData
