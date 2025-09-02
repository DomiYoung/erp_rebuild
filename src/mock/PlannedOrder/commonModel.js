/*
 * @Author: etong
 * @Date: 2022-02-16 17:51:12
 * @LastEditTime: 2023-08-03 15:54:08
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\PlannedOrder\commonModel.js
 * Think first, Program later
 */

const modelData = {
  // 供应商货品
  'DocModel': 'PlannedOrder',
  'moduleName': 'doc', // 后端业务模块
  'editIsShowDetailList': true, // 编辑时是否显示明细列表
  'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'isShowDetailEditBtn': true, // 详情时是否需要显示编辑按钮
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': 'planned_order_jjflow', // 详情列表审批流modular_key
  'isShowOperationBtn': false, // 是否显示删除按钮
  list: {
    'isCanEditTable': true,
    'isNeedSaveListQuery': true
  },
  detail: {
    detailList: {
      functionMethod: 'PurchaseSupplierGoods.erp_purchase_supplier_goods_tbl.GetPageList',
      isShowCheckbox: true, // 是否显示复选按钮
      queryPageSize: 99999
    }

  }
}

export default modelData
