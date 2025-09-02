/*
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-30 11:26:03
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-30 14:50:54
 * @FilePath: \oak\src\mock\CelebKolStorageModule\commonModel.js
 * @Description: 推广SRM入库列表mock配置
 */
const modelData = {
  'DocModel': 'CelebKolStorageModule',
  'moduleName': 'celeb', // 后端业务模块
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  isShowDetailEditBtn: false, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowOperationBtn: false,
  list: {
    'isNeedSaveListQuery': true,
    queryName: 'GetCelebStorageList',
    goToDetailPath: '/celeb/commonForm/kolPurchase/CelebKolStorageModule?type=3'
  },
  detail: {
    queryName: 'GetCelebStorageList',
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    innerCustomBackPath: '/kolPurchase/CelebKolStorageModule',
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    detailList: {
      // isReadOnlyTable: true, // 是否是只读表格
      queryName: 'GetCelebStorageDetailList',
      functionMethod: 'Jinjia.CELEB.API.KolPurchase.GetCelebStorageDetailList'
    }
  }
}
export default modelData
