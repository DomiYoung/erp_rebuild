/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-11-17 16:32:19
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\DocTrademarkOrder\commonModel.js
 * Think first, Program later
 */
const testFn = function() {
  return this.docModel
}
const modelData = {
  'DocModel': 'DocTrademarkOrder',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: false, // 是否显示关系网
  isShowOperationBtn: true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
  list: {
    'operationTopBtnList': [
      {
        type: 'default',
        icon: 'el-icon-plus',
        label: '创建下游单据', // 按钮名称
        gotoPath: '', // 跳转路径
        fn: {
          'arguments': 'a,b,c',
          'body': 'if(a*b+c > 4) {return this.docModel}'
        },
        // fn: testFn.toString(),
        class: '', // 按钮样式
        disabled: false, // 是否禁用
        error_message: '' // 错误提示
      }
    ], // 顶部操作按钮组 如推送 生成下游单据等
    rightOperationBtnConfig: [
      {
        type: 'delete',
        isShow: true,
        otherConfig: [
          {
            field: 'status',
            name: '单据状态',
            value: 0,
            op: '=' // 操作符
          }
        ]
      }
    ], // 列表、详情界面是否展示操作栏按钮[删除][导出]
    'isCanEditTable': false, // 是否可以编辑 展示selection
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/doc/commonForm/brandRecordList/DocTrademarkOrder' // 去详情页面 传递的参数
  },
  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
    // optlist: [
    //   {
    //     type: 'del',
    //     config: [

    //     ]
    //   },
    //   {
    //     type: 'expo'
    //   }
    // ],
    operationBtnConfig: [
      {
        type: 'delete',
        isShow: true,
        otherConfig: [
          {
            field: 'status',
            name: '单据状态',
            value: 0,
            op: '=' // 操作符
          }
        ]
      }
    ], // 详情界面是否展示操作栏按钮[删除][导出]
    tabs: { // 右侧标签页显示相关
      needShowTabsName: ['operationLog']
    },
    detailList: {
      functionMethod: '',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false // 是否显示复选按钮
    },
    log: {
      table: 'doc_trademark_tbl'
    }
  }
}
export default modelData
