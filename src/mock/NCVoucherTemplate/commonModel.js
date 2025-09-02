/*
 * @Author: yangtao yangtao123
 * @Date: 2024-08-18 18:16:18
 * @LastEditors: yangtao yangtao123
 * @LastEditTime: 2024-08-22 13:54:12
 * @FilePath: \oak\src\mock\NCVoucherTemplate\commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const modelData = {
  'DocModel': 'NCVoucherTemplate',
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    queryName: 'GetVoucherTemplateList',
    isCanEditTable: false, // 是否显示勾选框
    isShowContextmenu: true, // 是否展示右键弹框
    goToDetailRouteName: '',
    goToDetailParams: {},
    goToDetailPath: '/nc/commonList/financeAccounting/nCVoucherTemplateDetail',
    isNeedSaveListQuery: true
  }
}

export default modelData
