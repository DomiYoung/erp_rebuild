/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2022-01-26 16:08:54
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'InputInvoiceTrack',
  'moduleName': 'invoice', // 后端业务模块
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'isShowSelection': false,
  list: {
    'queryName': 'GetInputInvoiceTrackList',
    'isCanEditTable': true, // 是否显示勾选框
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'isShowContextmenu': true // 是否展示右键弹框
  }
}
export default modelData
