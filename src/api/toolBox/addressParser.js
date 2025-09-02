/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2023-05-29 16:53:55
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-05-29 16:55:18
 * @FilePath: \oak\src\api\toolBox\addressParser.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

// 设置模板 角色关联
export function ImportFile(data) {
  return request({
    url: 'erp/SmartAddress/ImportFile',
    method: 'post',
    data
  })
}

export default {
  ImportFile

}

