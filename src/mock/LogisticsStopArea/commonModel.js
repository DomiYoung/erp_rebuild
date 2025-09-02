/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-07-07 18:00:56
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\LogisticsStopArea\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // 物流停运列表
  'DocModel': 'LogisticsStopArea',
  'moduleName': 'erp', // 后端业务模块
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'LogisticsStopAreaGetPageList',
    'isCanEditTable': true
  }
}

export default modelData
