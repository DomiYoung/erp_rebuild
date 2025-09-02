/*
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-15 17:16:01
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-17 16:32:00
 */
const modelData = {
  'DocModel': 'OrderShippedGoodsModule',
  'moduleName': 'nc',
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'isShowOperationBtn': false, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'isCanEditTable': false, // 是否显示勾选框
    'isShowOrderShowBtn': false, // 是否显示查看按钮
    'isShowOrderDelBtn': false, // 不显示删除
    'isShowContextmenu': true, // 是否展示右键弹框
  },
}

export default modelData
