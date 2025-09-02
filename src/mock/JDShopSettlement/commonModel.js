/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-03-31 14:29:48
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-14 13:12:23
 * @FilePath: /oak/src/mock/JDShopSettlement/commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

const modelData = {
  'DocModel': 'JDShopSettlement',
  'moduleName': 'nc', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': false, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': false, // 详情时是否需要显示编辑按钮
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'isShowOrderShowBtn': false,
    'queryName': 'GetJdSettleOrderDetailList',
    'isShowContextmenu': true
  },
  detail: {}
}

export default modelData
