/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-10-26 09:52:16
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-10-26 11:13:31
 * @FilePath: \oak\src\mock\NCAccountBalance\commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const modelData = {
  // 代发nc余额核对
  'DocModel': 'NCAgencyBalanceDiff',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'recon', // 后端业务模块
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'orderStatusCode': 'status', // 详情列表需要用到的不固定的单据状态字段code
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false, // 不删除

  list: {
    // 'isShowOrderDelBtn': false, // 不显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
    'isCanEditTable': true, // 是否可以编辑 展示selection
    'queryName': 'GetNCAgencyBalanceDiffList',
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '' // 去详情页面 传递的参数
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
