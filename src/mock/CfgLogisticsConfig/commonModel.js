/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-12-12 15:45:12
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-12-13 16:08:47
 * @FilePath: \oak\src\mock\CfgLogisticsConfig\commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const modelData = {
  // 新增物流
  'DocModel': 'CfgLogisticsConfig',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'moduleName': 'recon', // 后端业务模块
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': false, // 详情时是否需要显示编辑按钮
  'orderStatusCode': 'deleted', // 详情列表需要用到的不固定的单据状态字段code
  list: {
    'queryName': 'GetCfgLogisticsConfig', // 查询时的queryName
    'isCanEditTable': false, // 是否显示勾选框
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {} // 去详情页面 传递的参数
    // 'goToDetailPath': '/erp/commonForm/warehouseManagement/StockOutOrder' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: false, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      // functionMethod: 'ZmdStockoutOrder.erp_stockout_order_detail_tbl.GetPageList',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: ''
    }
  }
}

export default modelData
