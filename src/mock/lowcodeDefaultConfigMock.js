/*
 * @Author: etong
 * @Date: 2021-12-04 14:18:18
 * @LastEditTime: 2023-08-31 13:40:26
 * @LastEditors: WangQi
 * @Description: 低代码默认的mock数据 参考后端返回的数据结构模拟返回结果
 * 后端之后 可能数据结构会变 但对于我们而言 肯定是会一个大的json 中包含我们需要的
 * 如果 后续有改动 前端低代码部分解析逻辑自行处理
 * @FilePath: \oak\src\mock\lowcodeDefaultConfigMock.js
 * Think first, Program later
 */

const DEFAULT_CONFIG_DATA = {
  'modelDefaultData': {
    'DocModel': '', // NOTE: 需要确认
    'moduleName': 'doc', // 后端业务模块
    'editIsShowDetailList': false, // 编辑时是否显示明细列表
    'detailIsShowDetailList': true, // 详情时是否需要显示明细列表
    'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
    'modular_key': '', // 详情列表审批流modular_key
    'isShowDetailMultiTabsContainer': true, // 是否展示详情右侧选项卡
    'isShowDetailPreNextBtn': false, // 是否显示上下页
    'isShowDetailEditBtn': true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
    'isShowNetWork': false, // 是否显示关系网
    'isShowOperationBtn': true, // 列表、详情界面是否展示操作栏按钮[删除][导出]
    'isShowListPager': true, // 是否显示列表分页器
    'list': {
      'isNeedSaveListQuery': false, // 是否需要缓存列表查询条件
      isNeedGetUserPower: true, // 是否需要查询代办审批权限
      'queryName': '', // 查询时的queryName
      'topBtnQueryCode': '', // 创建下游单据的query_code
      'operationTopBtnList': [
        // {
        //   'type': 'default',
        //   'icon': 'el-icon-plus',
        //   'label': '创建下游单据', // 按钮名称
        //   'gotoPath': '', // 跳转路径
        //   'fn': {
        //     'arguments': 'a,b,c',
        //     'body': 'if(a*b+c > 4) {return this.docModel}'
        //   },
        //   // fn: testFn.toString(),
        //   'class': '', // 按钮样式
        //   'disabled': false, // 是否禁用
        //   'error_message': '' // 错误提示
        // }
      ], // 顶部操作按钮组 如推送 生成下游单据等
      'rightOperationBtnConfig': [
        // {
        //   'type': 'delete',
        //   'isShow': true,
        //   'otherConfig': [
        //     {
        //       'field': 'status',
        //       'name': '单据状态',
        //       'value': 0,
        //       'op': '=' // 操作符
        //     }
        //   ]
        // }
      ], // 列表、详情界面是否展示操作栏按钮[删除][导出]
      'isCanEditTable': false, // 是否可以编辑 展示selection
      'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
      'goToDetailParams': {}, // 去详情页面 传递的参数
      /**
       * 去详情页面 路由
       * eg: /doc/commonForm/checkBillList/BondedTaxBillReconOrder
       */
      'goToDetailPath': '',
      'isShowContextmenu': true // 是否展示右键弹框

    }, // 查询页面列表的配置数据
    'detail': {
      'isShowRevokeBtnGroup': true, // 是否显示撤回按钮
      'isShowApproveBtnGroup': true, // 是否显示审核按钮
      'isShowOrderOprBtn': false, // 详情是否显示操作按钮
      'isNeedBackListAfterSq': false, // 审批后是否需要返回列表
      'isShowDetailsByTabs': false, // 是否以多标签页显示明细数据
      'isShowSearchBtnDetailsByTabs': false, // 以多标签页显示明细数据是否显示搜索按钮
      'innerCustomBackPath': '', // 返回需要的自定义路径
      'tabs': {
        'needShowTabsName': []
      }, // 右侧标签页显示相关，默认全部显示
      'detailList': {
        'functionMethod': '', // 动态表头的方法名
        'isCanDel': false, // 删除 批量删除
        'isCanAdd': false, // 新增 单行新增
        'isShowCheckbox': false, // 是否显示复选按钮
        'isReadOnlyTable': false, // 是否是只读表格
        'isNeedManualDel': true, // 是否需要手动删除
        'isShowDetailPager': false // 是否显示明细列表分页器
        // 'queryOderBy': '', // 排序字段
        // 'queryDirection': '', // 升降序
        // 'queryPageSize': 50, // 页面条数
        // 'queryPageNo': 1 // 页码
      },
      'operationBtnConfig': [{
        'type': 'delete',
        'isShow': true,
        'otherConfig': []
      }], // 详情界面是否展示操作栏按钮[删除][导出]
      'log': {
        'table': '' // NOTE: 默认不查任何表的操作日志
      }
    }
  }, // 通用的配置数据 适用于创建 详情等界面
  'formDefaultData': {
    'DocModel': '', // NOTE: 需要确认 建议与后端协商给个默认的code
    'inline': false,
    'labelPosition': 'right',
    'labelWidth': '120px',
    'size': 'small',
    'statusIcon': false,
    'disabled': false, // 是否全部禁用
    'formItemList': []
  }, // 创建及详情界面的表单主表配置数据 属性继承element-ui的表单属性
  'searchDefaultData': {
    'DocModel': '', // NOTE: 需要确认 建议与后端协商给个默认的code
    'isShowMore': false, // 筛选条件是否需要展示更多
    'searchHeaderList': [

    ], // 外部展示搜索条件
    'searchButton': {
      'isCreateCheck': true, // 是否可以新建
      'createOptions': {
        'label': '新建',
        /**
         * 将要前往的路径 格式：
         * eg: /doc/commonForm/transferApproval/DimissionHandoverOrder?type=1
         */
        'url': ''
      },
      'isShowExport': true, // 是否可以导出
      'exportOptions': {
        'label': '导出'
      }
    }, // 右侧按钮集合 支持搜索创建导出操作
    'searchList': {
      'labelPosition': 'right',
      'labelWidth': '100px'
      // 'formItemList': [
      // ] // 同其他formItemList
    } // 收缩起来的搜索条件
  } // 列表筛选配置数据
}

export default DEFAULT_CONFIG_DATA
