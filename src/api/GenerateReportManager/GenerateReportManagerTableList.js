/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-08-01 16:31:00
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-08-02 17:22:03
 * @FilePath: \oak\src\api\GenerateReportManager\GenerateReportManagerTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

export function GetGenerationProcess(data) {
  return request({
    url: 'nc/GenerateReportManager/GetGenerationProcess',
    method: 'get',
    params: data
  })
}

export function Generate(data) {
  return request({
    url: 'nc/GenerateReportManager/Generate',
    method: 'post',
    data
  })
}

