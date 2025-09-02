/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-02-20 18:15:21
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-23 17:52:38
 * @FilePath: /oak/src/mock/NCVoucherAccount/commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const modelData = {
  'DocModel': 'NCVoucherAccount',
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    queryName: 'GetAccountingDetailList',
    isShowOrderShowBtn: false, // 是否显示查看按钮
    isShowContextmenu: true
  }
}

export default modelData
