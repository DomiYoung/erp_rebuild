/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-12-31 17:37:57
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 对账申请单
  'DocModel': 'ErpStockInOrder',
  'moduleName': 'erp', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': false, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'ErpStockInOrderGetList', // 查询列表接口
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowBottomPopover': true // 是否展示底部弹框
  },
  detailList: {
    activeTabName: 'detail', // 默认选中tab
    docModel: 'ErpStockInOrder', // 详情数据模型
    logTypeName: 'erp_stockin_order_tbl',
    customData: { serviceCode: 'erp', table: 'erp_stockin_order_tbl' },
    activeList: [{
      label: '入库详情', // 选项卡名称
      name: 'detail' // 选项卡名称
    }, {
      label: '操作日志',
      name: 'log'
    },
    {
      label: '同步日志',
      name: 'customTab'
    }],
    detailApiList: {
      detail: 'ErpStockInOrderGetDetailList',
      log: ''
    }
  }

}
export default modelData
