
/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2024-03-29 13:22:00
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'PlatformBalanceCheckSystemFlowMoudel',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  isShowDetailPreNextBtn: false, // 是否显示上下页
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'queryName': 'GetPlatformSystemFlowList'
  }
}
export default modelData
