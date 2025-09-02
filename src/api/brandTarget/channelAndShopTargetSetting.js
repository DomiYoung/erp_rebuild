/*
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-12-01 09:59:32
 * @LastEditors: etong
 * @LastEditTime: 2020-12-24 10:38:20
 */
import request from '@/utils/request'

// 获取渠道
const ImportBcstGroupTargetApproval = function(data) {
  return request({
    url: "BcstTargetOutput/ImportBcstGroupTargetApproval",
    method: "post",
    data: data
  });
};

// 查实际销售额
const GetShopOrCrewActualDetailList = function(data) {
  return request({
    url: "BcstTargetOutput/GetShopOrCrewActualDetailList",
    method: "get",
    params: data
  });
};

// 保存接口
const SaveGroupTargetApproval = function(data) {
  return request({
    url: "BcstTargetOutput/SaveGroupTargetApproval",
    method: "post",
    data: data
  });
};

const GetChannelTotalTargetAmount = function(data) {
  return request({
    url: "BcstTargetOutput/GetChannelTotalTargetAmount",
    method: "get",
    params: data
  });
};

// 查询店铺/组员目标 GetShopOrCrewTargetDetailList
const GetShopOrCrewTargetDetailList = function(data) {
  return request({
    url: "BcstTargetOutput/GetShopOrCrewTargetDetailList",
    method: "get",
    params: data
  });
};

const UpdateGroupTargetStatus = function() {
  return request({
    url: "BcstTargetOutput/UpdateGroupTargetStatus",
    method: "post",
    data: data
  });
};

// 导出
const ExportShopOrCrewDetailList = function(data) {
  return request({
    url: "BcstTargetOutput/ExportShopOrCrewDetailList",
    method: "get",
    params: data
  });
};

// 详情导出
const ExportGroupTargetDetailList = function(data) {
  return request({
    url: "BcstTargetOutput/ExportGroupTargetDetailList",
    method: "get",
    params: data
  });
};

// 获取店铺 组员下的数据
const GetSalesUnitByGroupId = function(data) {
  return request({
    url: "BcstChannel/GetSalesUnitByGroupId",
    method: "get",
    params: data
  });
};

export default {
  ImportBcstGroupTargetApproval,
  SaveGroupTargetApproval,
  GetShopOrCrewActualDetailList,
  GetChannelTotalTargetAmount,
  GetShopOrCrewTargetDetailList,
  UpdateGroupTargetStatus,
  ExportShopOrCrewDetailList,
  GetSalesUnitByGroupId,
  ExportGroupTargetDetailList
};
