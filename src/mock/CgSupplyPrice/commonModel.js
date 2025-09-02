/*
 * @Descripttion: 采购供货价
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-14 14:08:32
 */
const modelData = {
  'DocModel': 'CgSupplyPrice',
  orderStatusCode: 'status',
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    queryOderBy: 'activity_time_from',
    queryDirection: 'desc',
    queryName: 'CgSupplyPricePageList',
    isShowContextmenu: false
  }
}

export default modelData
