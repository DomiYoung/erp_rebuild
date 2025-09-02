/*
 * @Author: etong
 * @Date: 2021-07-29 13:40:11
 * @LastEditTime: 2021-12-22 16:15:24
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\mock\BondedTaxBillReconAdjustOrder\commonModel.js
 * Think first, Program later
 */
const modelData = {
  'DocModel': 'BondedTaxBillReconOrder',
  'editIsShowDetailList': false, // 编辑时是否显示明细列表
  'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
  'modular_key': '', // 详情列表审批流modular_key
  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
  isShowDetailPreNextBtn: false, // 是否显示上下页
  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
  isShowNetWork: true, // 是否显示关系网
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

    'isCanEditTable': true, // 是否可以编辑 展示selection
    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
    'goToDetailParams': {}, // 去详情页面 传递的参数
    'goToDetailPath': '/doc/commonForm/adjustBillList/BondedTaxBillReconAdjustOrder' // 去详情页面 传递的参数

  },
  detail: {
    isShowRevokeBtnGroup: true, // 是否显示撤回按钮
    isShowApproveBtnGroup: true, // 是否显示审核按钮
    isShowOrderOprBtn: false, // 详情是否显示操作按钮
    tabs: { // 右侧标签页显示相关
      needShowTabsName: []
    },
    detailList: {
      functionMethod: 'BondedTaxBillReconAdjustOrder.nc_postdata_flat_tbl.GetPageList',
      isCanDel: false, // 删除 批量删除
      isShowCheckbox: false, // 是否显示复选按钮
      isReadOnlyTable: false, // 是否是只读表格
      linkOptions: [
        {
          'type': 'select',
          'span': '6',
          'label': '币种',
          'value': '',
          'placeholder': '请选择币种',
          'clearable': true, // 只对单选下拉起效果
          'key': 'currency_code',
          'dataSourreId': '28',
          'dataSourceCode': 'currencyCode',
          'sort': 0,
          'events': {
            // val 当前选中值
            // cb 回调事件
            // 当前表单元素实例
            // 表单实例
            // todo 当前form 或者 list实例
            // change: function(val, { cb, itemInstance, formInstance }) {
            //   console.log('val', val)
            // },
            'changeEvent': {
              'defaultConfig': {
                'setLinkValue': [
                  // {
                  //   // 接口获取
                  //   'type': 'interfaceAcquire',
                  //   'linkKey': 'formValue.exchangeRate',
                  //   'apiMethod': 'get',
                  //   'apiUrl': 'ApiCommon/GetCurrencyFinanceRate',
                  //   'apiParams': {
                  //     'currency_code': '$this.formValue.currency_code'
                  //   },
                  //   // 回调事件
                  //   'cb': function(val, { itemInstance, formInstance }) {

                  //   }
                  // },
                  // {
                  //   // 固定值
                  //   'type': 'fixValue',
                  //   'linkKey': 'formValue.exchangeRate',
                  //   'value': '$this.formValue.currency_code'
                  // }
                  {
                    // 公式
                    'type': 'formula',
                    'calculateMethod': 'lowcodeDivide',
                    'linkKey': 'formValue.computeNum',
                    'params': {
                      'values': [
                        '$this.formValue.addNum1',
                        '$this.formValue.addNum2',
                        2,
                        '3',
                        null,
                        undefined,
                        ''
                      ], // 数据源
                      'formatOptions': {
                        'decimals': 2
                      }, // 格式化
                      '_this': '' // this实例
                    }
                  }
                ], // 设置固定值
                'setLinkDisabled': [], // 设置禁用
                'setLinkRequired': [], // 设置必填
                'setLinkHidden': [] // 设置隐藏
              }
            }
          }
        }
      ]
    },
    log: {
      table: 'doc_recon_tbl'
    }
  }

}
export default modelData
