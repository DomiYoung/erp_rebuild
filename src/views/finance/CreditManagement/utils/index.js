// 获取月底最后一天
export function getLastDay(year, month) {
  return new Date(new Date(`${month < 12 ? year : ++year}-${month == 12 ? 1 : ++month} 00:00`).getTime() - 1).getTime()
}

