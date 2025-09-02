/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-26 13:23:29
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-08-01 10:06:48
 * @FilePath: \oak\src\mock\GeneralUploadMap\commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const modelData = {
  'DocModel': 'GeneralUploadMap',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'moduleName': 'bsc', // 后端业务模块
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  list: {
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isShowOrderDelBtn': true, // 显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
    isCanEditTable: false,
    queryName: 'PageList',
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/toolBox/GeneralUploadMapDetail?type=3'
  },
    detail: {
    'queryName': 'GetDetailById',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    innerCustomBackPath: '',
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    }
  }
}
export default modelData
