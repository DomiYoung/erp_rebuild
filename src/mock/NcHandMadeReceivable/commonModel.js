/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-05-31 17:34:28
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\NcHandMadeReceivable\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // NC手动调整应收单
  'DocModel': 'NcHandMadeReceivable',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'nc', // 后端业务模块
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '', // 去详情页面 传递的参数
    isCanEditTable: true,
    isShowContextmenu: false
  },
  detail: {
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    detailList: {
      functionMethod: '',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: ''
    }
  }
}

export default modelData
