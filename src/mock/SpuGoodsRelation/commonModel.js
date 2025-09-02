/*
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-09-23 17:31:16
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2022-09-23 18:38:41
 * @FilePath: \oak\src\mock\SpuGoodsRelation\commonModel.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
const modelData = {
  // 商品spu关系配置
  'DocModel': 'SpuGoodsRelation',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  isShowDetailMultiTabsContainer: false, // 是否展示详情右侧选项卡
  'moduleName': 'erp', // 后端业务模块
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  // 'isOtherOrderStatusCode':[0], // 详情时去编辑按钮根据状态判断显示
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowOperationBtn': true, // 是否显示删除按钮
  list: {
    'queryName': 'GetSpuGoodsRelationList', // 查询时的queryName
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/erp/commonForm/SpuGoods/SpuGoodsRelation' // 去详情页面
  },

  detail: {
    'queryName': 'GetSpuGoodsRelationList', // 查询时的queryName
    isAlwaysShowEditBtn: true,
    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
    isShowApproveBtnGroup: false, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    operationBtnConfig: [
      // {
      //   type: 'delete',
      //   isShow: true,
      //   otherConfig: []
      // }
    ], // 详情界面是否展示操作栏按钮[删除][导出]
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      functionMethod: '',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },

    log: {
      table: ''
    }
  }
}

export default modelData
