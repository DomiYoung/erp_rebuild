/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2022-05-26 11:48:37
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocFieldTranslate\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'DocFieldTranslate',
  'moduleName': 'bsc', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowNetWork': false, // 是否显示关系网
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': null,
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/bsc/commonForm/docFieldTranslateConfig/DocFieldTranslate' // 去详情页面 传递的参数

  },
  detail: {
    'isAlwaysShowEditBtn': true,
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    log: {
      table: 'list_field_conf_detail_translate_tbl'
    }
  }

}
export default modelData
