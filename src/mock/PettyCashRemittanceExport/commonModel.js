/*
 * @Author: etong
 * @Date: 2022-05-25 14:17:13
 * @LastEditTime: 2022-09-01 17:11:24
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PettyCash\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 批量导出确认导出记录列表
  'DocModel': 'PettyCashRemittanceExport',
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'moduleName': 'nc', // 后端业务模块
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false,
  list: {
    'queryName': 'GetPettyCashExportRecordList',
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/finance/PettyCashRemittanceExportDetail'
  },
  detail: {
    tabs: {
      needShowTabsName: ['operationLog']
    },
    'queryName': 'GetPettyCashExportRecord',
    detailList: {
      'queryName': 'GetPettyCashExportLine'
    },
    log: {
      table: 'petty_cash_remittance_export_tbl'
    }

  }
}

export default modelData
