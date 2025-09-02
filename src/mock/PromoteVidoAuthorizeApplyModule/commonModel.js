/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2023-08-31 13:46:54
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconApplyOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  // 视频授权需求申请单
  'DocModel': 'PromoteVidoAuthorizeApplyModule',
  'moduleName': 'celeb', // 后端业务模块
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': 'approval_status', // 详情列表需要用到的不固定的单据状态字段code
  'isOtherOrderStatusCode': [0],
  'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  'isShowDetailPreNextBtn': true, // 是否显示上下页
  'isShowNetWork': false, // 是否显示关系网
  'modular_key': 'promote_vido_authorize_jjflow',
  'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  'list': {
    'queryName': 'GetVidoAuthorizeApplyList',
    'isCanEditTable': false, // 是否显示勾选框
    'isShowContextmenu': true, // 是否展示右键弹框
    'isShowOrderShowBtn': true, // 是否显示查看按钮
    'isNeedSaveListQuery': true,
    isNeedGetUserPower: false,
    'goToDetailRouteName': '',
    'goToDetailParams': {},
    'goToDetailPath': '/celeb/commonForm/media/PromoteVidoAuthorizeApplyModuleDetail?type=3'
  },
  'detail': {
    'queryName': 'GetVidoAuthorizeApplyById',
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    'isShowApproveBtnGroup': true, // 是否显示审核按钮
    'isShowOrderOprBtn': false, // 详情是否显示操作按钮
    'isNeedBackListAfterSq': false, // 审批后是否需要返回列表
    isShowBackBtn: true, // 是否显示退回按钮
    operationBtnConfig: [{
      type: 'delete',
      isShow: true,
      otherConfig: [{
        field: 'approval_status',
        name: '审批',
        value: 0,
        op: '=' // 操作符
      }]
    }],
    'tabs': { // 右侧标签页显示相关
      needShowTabsName: [
        'operationLog',
        'checkLog',
        'reviewProcess',
        'approveAndComment'
      ]
    },
    'log': {
      'table': 'celeb_promote_authorize_apply_tbl'
    }
  }

}
export default modelData
