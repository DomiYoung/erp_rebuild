import request from '@/utils/request'
// 获取加热费用列表
const GetPromoteHeatCostFileInfo = function (data) {
  return request({
    url: 'CelebPromote/GetPromoteHeatCostFileInfo',
    method: 'get',
    params: data
  })
}

// 加热费用导入
const ImportHeatCost = function (data) {
  return request({
    url: 'CelebPromote/ImportHeatCost',
    method: 'post',
    data
  })
}
export default {
  GetPromoteHeatCostFileInfo,
  ImportHeatCost
}
