import request from "@/utils/request";
// 查询品牌调拨统计配置列表
export function GetPretransferBrandAllocationStatisticsList(data) {
  return request({
    url: "PretransferWarning/GetPretransferBrandAllocationStatisticsList",
    method: "get",
    params: data
  });
}
//  导出品牌调拨统计配置
export function GetExportBrandAllocationStatistics(data) {
  return request({
    url: "PretransferWarning/ExportPretransferBrandAllocationStatistics",
    method: "get",
    params: data
  });
}
//UpdatePretransferBrandAllocationStatistics
export function UpdatePretransferBrandAllocationStatistics(data) {
  return request({
    url: "PretransferWarning/UpdatePretransferBrandAllocationStatistics",
    method: "post",
    data: data
  });
}
// 更新所属部门
export function UpdateDepartment(data) {
  return request({
    url: "PretransferWarning/UpdateDepartment",
    method: "post",
    data: data
  });
}
// 更新预警策略
export function UpdateWarningStrategy(data) {
  return request({
    url: "PretransferWarning/UpdateWarningStrategy",
    method: "post",
    data: data
  });
}
