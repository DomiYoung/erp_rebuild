/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-08-21 11:28:45
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-21 13:23:33
 * @FilePath: \oak\src\utils\kolModular\defaultDate.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
export const getOneYearAgoToday = () => {
  const date = new Date()
  date.setFullYear(date.getFullYear() - 1)
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  return `${year}-${month}-${day} 00:00:00`
}
