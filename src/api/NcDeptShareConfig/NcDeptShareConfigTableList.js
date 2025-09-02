/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-21 14:58:53
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-21 16:12:41
 * @FilePath: \oak\src\api\NcDeptShareConfig\NcDeptShareConfigTableList.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import request from '@/utils/request'

export function GetChannelRange(data) {
  return request({
    url: 'nc/DeptShareConfig/GetChannelRange',
    method: 'get',
    params: data
  })
}

// 保存nc部门分摊配置
export function SaveNCDeptShareConfig(data) {
  return request({
    url: 'nc/DeptShareConfig/SaveNCDeptShareConfig',
    method: 'post',
    data
  })
}

