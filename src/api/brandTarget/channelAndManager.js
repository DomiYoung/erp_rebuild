/*
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-10 15:57:11
 */
import request from '@/utils/request'

// 获取渠道
const  GetBigChannelList = function(data) {
    return request({
        url: 'BcstChannel/GetBigChannelList',
        method: 'get',
        params: data
    })
}

  // 获取负责人
const  GetBigChannelOwnerList = function(data) {
    return request({
      url: 'BcstChannel/GetBigChannelOwnerList',
      method: 'get',
      params: data
    })
  }

  // 查询
const  GetSalesBreakdownList = function(data) {
    return request({
      url: 'BcstChannel/GetSalesBreakdownList',
      method: 'get',
      params: data
    })
  }

  // 查询 二级负责人
  const  GetChannelOwnerListByName = function(data) {
    return request({
      url: 'BcstChannel/GetChannelOwnerListByName',
      method: 'get',
      params: data
    })
  }

  // 保存接口
const  EditSalesBreakdownNode = function(data) {
    return request({
      url: 'BcstChannel/EditSalesBreakdownNode',
      method: 'post',
      data: data
    })
  }

  // 删除接口
  const  DeleteBcstChannelLeader = function(data) {
    return request({
      url: 'BcstChannel/DeleteBcstChannelLeader',
      method: 'post',
      data: data
    })
  }

  // 导出接口
  const  ExportSalesBreakdownList = function(data) {
    return request({
      url: 'BcstChannel/ExportSalesBreakdownList',
      method: 'get',
      params: data
    })
  }
  
  // 统计维度
  const  GetRealChannelList = function(data) {
    return request({
      url: 'BcstChannel/GetRealChannelList',
      method: 'get',
      params: data
    })
  }

  export default {
    GetBigChannelList,
    ExportSalesBreakdownList,
    GetSalesBreakdownList,
    EditSalesBreakdownNode,
    GetBigChannelOwnerList,
    DeleteBcstChannelLeader,
    GetChannelOwnerListByName,
    GetRealChannelList
}