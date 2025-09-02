/*
 * @Author: etong
 * @Date: 2022-01-25 10:11:31
 * @LastEditTime: 2022-01-25 16:20:12
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\VisitRelationTables\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 数据库表结构
  'DocModel': 'VisitRelationTables',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'bsc', // 后端业务模块
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowNetWork': false, // 是否显示关系网
  list: {
    'queryOderBy': 'id',
    'queryDirection': 'desc',
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/bsc/commonForm/system/VisitRelationTables' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      functionMethod: 'VisitRelationTables.table_relation_tbl.GetPageList',
      isCanDel: true, // 删除 批量删除
      isCanAdd: true, // 新增
      isShowCheckbox: true, // 是否显示复选按钮
      queryPageSize: 99999
    },
    log: {
      // table: 'erp_stockout_order_tbl'
    }
  }
}

export default modelData
