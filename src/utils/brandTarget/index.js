/*
 * @Descripttion: 品牌目标达成
 * @Author: etong
 * @Date: 2021-11-11 17:40:31
 * @LastEditors: WangQi
 * @LastEditTime: 2021-11-12 17:07:04
 */
const months = [
  {
    key: 1,
    label: '一月'
  },
  {
    key: 2,
    label: '二月'
  },
  {
    key: 3,
    label: '三月'
  },
  {
    key: 4,
    label: '四月'
  },
  {
    key: 5,
    label: '五月'
  },
  {
    key: 6,
    label: '六月'
  },
  {
    key: 7,
    label: '七月'
  },
  {
    key: 8,
    label: '八月'
  },
  {
    key: 9,
    label: '九月'
  },
  {
    key: 10,
    label: '十月'
  },
  {
    key: 11,
    label: '十一月'
  },
  {
    key: 12,
    label: '十二月'
  }
]
const currentMonth = new Date().getMonth() + 1
export function sortMonth(isReverse = true) {
  const monthList = [...months]
  let reverseMonthList = []
  const positiveList = []
  monthList.forEach(item => {
    if (item.key <= currentMonth) {
      reverseMonthList.push(item)
    } else {
      positiveList.push(item)
    }
  })
  reverseMonthList = isReverse ? reverseMonthList.reverse() : reverseMonthList
  const newMonths = [...reverseMonthList, ...positiveList]
  return newMonths
}
