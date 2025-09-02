import request from "@/utils/request";

// 获取累计预算调整信息
export function GetAddBudgetAdjustData(data) {
  return request({
    url: "CelebBrandBudget/GetAddBudgetAdjustData",
    method: "get",
    params: data
  });
}
// 提交累计预算调整信息
export function SubmitAddBudgetAdjustData(data) {
  return request({
    url: "CelebBrandBudget/SubmitAddBudgetAdjustData",
    method: "post",
    data
  });
}
