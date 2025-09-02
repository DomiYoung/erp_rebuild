/**
 * @description: 默认配置模板管理器 - 为不同页面类型提供标准默认配置
 * @author: domiyoung
 * @created: 2025-07-18
 * @version: 1.5.0
 * @category: LowCode Templates
 * @framework: Vue2 + Oak
 */

/**
 * 默认配置模板管理器
 * 为5种页面类型提供标准的默认JSON配置
 */
export class DefaultConfigTemplates {
  
  /**
   * 获取所有可用的页面类型
   * @returns {Array} 页面类型列表
   */
  static getAvailableTypes() {
    return [
      { 
        key: 'multi-tab', 
        name: '多Tab列表', 
        description: '支持多Tab切换的列表页面，适用于分类展示数据',
        icon: 'el-icon-s-grid',
        features: ['多Tab切换', '搜索筛选', '批量操作', 'CRUD功能']
      },
      {
        key: 'oak-list',
        name: '复杂列表页面',
        description: '标准的列表页面，支持完整的CRUD操作',
        icon: 'el-icon-menu',
        features: ['标准列表', '高级搜索', 'CRUD操作', '数据导出']
      },
      { 
        key: 'oak-detail', 
        name: '复杂详情页面', 
        description: '用于展示单条记录的详细信息',
        icon: 'el-icon-view',
        features: ['详情展示', '字段配置', '关联数据', '操作按钮']
      }
    ]
  }

  /**
   * 多Tab列表页面默认配置
   */
  static getMultiTabConfig() {
    return {
      metadata: {
        id: 'template_multi_tab_' + Date.now(),
        name: '多标签页模板',
        description: '支持多标签页切换的页面模板',
        version: '1.5.0',
        category: 'multi-tab',
        tags: ['多标签', '组合式', '模板'],
        status: 'draft',
        createTime: new Date().toISOString(),
        updateTime: new Date().toISOString(),
        author: 'system'
      },
      routeData: {
        function_name: '多标签页模板',
        router_url: 'multiTabDemo',
        modular_key: 'MultiTabDemo',
        modular_name: '多标签页模板'
      },
      commonModelData: {
        DocModel: 'MultiTabDemoDoc',
        moduleName: 'MultiTabDemo'
      },
      configVersion: '1.5',
      config: {
        pageType: 'multi-tab',
        tabsConfig: {
          defaultTab: 'list',
          tabs: [
            {
              name: 'list',
              label: '数据列表',
              type: 'list',
              config: {
                metadata: {
                  id: 'template_oak_list_' + Date.now(),
                  name: '标准列表模板',
                  description: '标准的列表页面模板，支持完整CRUD操作',
                  version: '1.5.0',
                  category: 'oak-list',
                  tags: ['列表', 'CRUD', '标准'],
                  status: 'draft',
                  createTime: new Date().toISOString(),
                  updateTime: new Date().toISOString(),
                  author: 'system',
                  routeData: {
                    function_name: '标准列表模板',
                    router_url: 'oakListDemo',
                    modular_key: 'OakListDemo',
                    modular_name: '标准列表模板'
                  }
                },
                commonSearchData: {
                  DocModel: 'OakListDemo',
                  isShowMore: true,
                  'searchHeaderList': [
                    {
                      'type': 'select',
                      'width': '150px',
                      'span': '6',
                      'class': 'filter-item',
                      'label': '公司主体',
                      'value': '',
                      'subtype': 'text',
                      'clearable': true, // 只对单选下拉起效果
                      'filterable': true,
                      'key': 'company_code',
                      'placeholder': '公司主体',
                      'dataSourreId': '32',
                      'dataSourceCode': 'XNCompanyList'
                    },
                    {
                      'type': 'select',
                      'width': '150px',
                      'span': '6',
                      'class': 'filter-item',
                      'label': '仓库',
                      'value': '',
                      'subtype': 'text',
                      'clearable': true, // 只对单选下拉起效果
                      'filterable': true,
                      'key': 'warehouse_no',
                      'placeholder': '仓库',
                      'dataSourreId': '41',
                      'dataSourceCode': 'GetZtVirtualWarehouses'
                    },
                    {
                      'type': 'select',
                      'width': '150px',
                      'span': '6',
                      'class': 'filter-item',
                      'label': '品牌',
                      'value': '',
                      'subtype': 'text',
                      'clearable': true, // 只对单选下拉起效果
                      'filterable': true,
                      'key': 'wdt_brand_id',
                      'placeholder': '品牌',
                      'dataSourreId': '41',
                      'dataSourceCode': 'xn_stock_brand_list'
                    },
                    {
                      'type': 'input',
                      'width': '150px',
                      'span': '6',
                      'class': 'filter-item',
                      'label': '商品编码',
                      'value': '',
                      'subtype': 'text',
                      'clearable': true, // 只对单选下拉起效果
                      'filterable': true,
                      'key': 'goods_no',
                      'placeholder': '商品编码'
                    },
                    {
                      'type': 'input',
                      'width': '150px',
                      'span': '6',
                      'class': 'filter-item',
                      'label': '商品名称',
                      'value': '',
                      'subtype': 'text',
                      'clearable': true, // 只对单选下拉起效果
                      'filterable': true,
                      'key': 'goods_name',
                      'placeholder': '商品名称'
                    }
                  ],
                },
                commonModelData: {
                  'DocModel': 'ShareInventoryStockManagerment',
                  'moduleName': 'erp', // 后端业务模块
                  'editIsShowDetailList': false, // 编辑时是否显示明细列表
                  'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
                  'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
                  'modular_key': '', // 详情列表审批流modular_key
                  isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
                  isShowDetailPreNextBtn: false, // 是否显示上下页
                  isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
                  isShowNetWork: false, // 是否显示关系网
                  list: {
                    'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
                    'goToDetailParams': {}, // 去详情页面 传递的参数
                    'goToDetailPath': '/erp/commonForm/inventoryManage/TestDetail/V2' // 去详情页面 传递的参数
                  },
                  detail: {
                    isShowRevokeBtnGroup: false, // 是否显示撤回按钮
                    isShowApproveBtnGroup: false, // 是否显示审核按钮
                    isShowOrderOprBtn: true, // 详情是否显示操作按钮
                    isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
                    operationBtnConfig: [
                      {
                        type: 'delete',
                        isShow: true,
                        otherConfig: []
                      }
                    ], // 详情界面是否展示操作栏按钮[删除][导出]
                    tabs: { // 右侧标签页显示相关
                      needShowTabsName: ['operationLog']
                    },
                    detailList: {
                      isCanDel: false, // 删除 批量删除
                      isShowCheckbox: false // 是否显示复选按钮
                    },
                    log: {
                      table: ''
                    }
                  }
                },
                configVersion: '1.5',
                config: {
                  pageType: 'oak-list',
                  tableConfig: {
                    columns: [
                      { prop: 'id', label: 'ID', width: 80, sortable: true },
                      { prop: 'name', label: '名称', width: 150, sortable: true },
                      { prop: 'category', label: '分类', width: 120 },
                      { prop: 'status', label: '状态', width: 80, formatter: 'statusFormatter' },
                      { prop: 'createTime', label: '创建时间', width: 150 },
                      { prop: 'actions', label: '操作', width: 180, fixed: 'right' }
                    ],
                    pagination: true,
                    selection: true,
                    border: true,
                    stripe: true
                  },
                  apiConfig: {
                    list: '/api/oak-list/list',
                    add: '/api/oak-list/add',
                    update: '/api/oak-list/update',
                    delete: '/api/oak-list/delete',
                    export: '/api/oak-list/export'
                  },
                  // 插槽配置 - 使用简单实用的方案
                  slotConfigs: {
                    list: {
                      // 列表顶部右侧操作按钮插槽 - 推送按钮
                      listTopRightOprSlots: {
                        type: 'template',
                        template: `
                          <el-button
                            v-waves
                            v-preventReClick
                            class="filter-item primary-btn hasIcon-btn"
                            round
                            type="primary"
                            icon="el-icon-s-promotion"
                            @click="$emit('slot-event', { 
                              eventName: 'push-button-click',
                              eventPayload: scopeData 
                            })"
                          >
                            推送
                          </el-button>
                        `,
                        props: {
                          scopeData: {} // 接收插槽数据
                        },
                        // 配置对应的API
                        apiConfig: {
                          push: '/api/push/data'
                        }
                      }
                    }
                  }
                }
              }
            },
            {
              name: 'form',
              label: '表单详情',
              type: 'form',
              config: {
                metadata: {
                  id: 'template_oak_detail_' + Date.now(),
                  name: '复杂详情页面',
                  description: '用于展示单条记录的详细信息',
                  version: '1.5.0',
                  category: 'oak-detail',
                  tags: ['详情', '展示'],
                  status: 'draft',
                  createTime: new Date().toISOString(),
                  updateTime: new Date().toISOString(),
                  author: 'system',
                  routeData: {
                    function_name: '复杂详情页面',
                    router_url: 'oakDetailDemo',
                    modular_key: 'OakDetailDemo',
                    modular_name: '复杂详情页面'
                  }
                },
                commonModelData: {
                  DocModel: 'BondedTaxBillReconOrder',
                  moduleName: 'erp',
                  editIsShowDetailList: false,
                  detailIsShowDetailList: true,
                  isShowDetailMultiTabsContainer: true,
                  isShowDetailEditBtn: true,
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
                },
                commonSearchData: {
                  DocModel: 'BondedTaxBillReconOrder',
                  isShowMore: false,
                  searchHeaderList: []
                },
                'commonFormData': {
            'DocModel': 'BondedTaxBillReconOrder',
            'inline': false,
            'labelPosition': 'right',
            'labelWidth': '120px',
            'size': 'small',
            'statusIcon': false,
            'disabled': false, // 是否全部禁用
            'formItemList': [
              {
                'type': 'input',
                'span': '6',
                'label': '源单号',
                'class': 'filter-item',
                'value': '',
                'subtype': 'text',
                'key': 'source_doc_no',
                disabled: true,
                'placeholder': '源单号'
              },
              {
                'type': 'input',
                'span': '6',
                'label': '对账单号',
                'value': '',
                'subtype': 'text',
                'class': 'filter-item',
                'key': 'recon_no',
                'placeholder': '对账单号',
                disabled: true
              },
              {
                'type': 'select',
                'span': '6',
                'label': '对账状态',
                'value': '',
                'disabled': true,
                'multiple': false,
                'placeholder': '请选择对账状态',
                'clearable': true, // 只对单选下拉起效果
                'key': 'status',
                'dataSourreId': '28',
                'dataSourceCode': 'BaseDataIntDocReconStatus',
                sort: 0
              },
              {
                'type': 'select',
                'span': '6',
                'label': '调整状态',
                'value': '',
                'disabled': true,
                'multiple': false,
                'placeholder': '请选择调整状态',
                'clearable': true, // 只对单选下拉起效果
                'key': 'adj_status',
                'dataSourreId': '29',
                'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
                sort: 0
              },
              {
                'type': 'input',
                'span': '6',
                'label': '账单金额',
                'value': '',
                'subtype': 'text',
                'key': 'bill_amount',
                disabled: true,
                'placeholder': '账单金额'
              },
              {
                'type': 'input',
                'span': '6',
                'label': 'NC推送金额',
                'value': '',
                'subtype': 'text',
                'key': 'recon_amount',
                disabled: true,
                'placeholder': 'NC推送金额'
              },
              {
                'type': 'input',
                'span': '6',
                'label': '调整金额',
                'value': '',
                'subtype': 'text',
                'key': 'adj_amount',
                disabled: true,
                'placeholder': '调整金额'
                  }
          
                ]
                }, 
                configVersion: '1.5',
                config: {
                  pageType: 'oak-detail',
                  detailConfig: {
                    layout: 'card',
                    showHeader: true,
                    showFooter: true,
                    fields: [
                      { key: 'id', label: 'ID', type: 'text', span: 6, readonly: true },
                      { key: 'name', label: '名称', type: 'text', span: 12, required: true },
                      { key: 'description', label: '描述', type: 'textarea', span: 24, rows: 4 },
                      { key: 'status', label: '状态', type: 'select', span: 6, options: [
                        { label: '启用', value: '1' },
                        { label: '禁用', value: '0' }
                      ]},
                      { key: 'createTime', label: '创建时间', type: 'datetime', span: 8, readonly: true }
                    ]
                  },
                  apiConfig: {
                    detail: '/api/oak-detail/detail',
                    update: '/api/oak-detail/update',
                    delete: '/api/oak-detail/delete'
                  }
                }
              }
            }
          ]
        }
      }
    }
  }

  /**
   * 复杂列表页面默认配置 (OakList)
   */
  static getOakListConfig() {
    return {
      metadata: {
        id: 'template_oak_list_' + Date.now(),
        name: '标准列表模板',
        description: '标准的列表页面模板，支持完整CRUD操作',
        version: '1.5.0',
        category: 'oak-list',
        tags: ['列表', 'CRUD', '标准'],
        status: 'draft',
        createTime: new Date().toISOString(),
        updateTime: new Date().toISOString(),
        author: 'system',
        routeData: {
          function_name: '标准列表模板',
          router_url: 'oakListDemo',
          modular_key: 'OakListDemo',
          modular_name: '标准列表模板'
        }
      },
      commonSearchData: {
        DocModel: 'OakListDemo',
        isShowMore: true,
        'searchHeaderList': [
          {
            'type': 'select',
            'width': '150px',
            'span': '6',
            'class': 'filter-item',
            'label': '公司主体',
            'value': '',
            'subtype': 'text',
            'clearable': true, // 只对单选下拉起效果
            'filterable': true,
            'key': 'company_code',
            'placeholder': '公司主体',
            'dataSourreId': '32',
            'dataSourceCode': 'XNCompanyList'
          },
          {
            'type': 'select',
            'width': '150px',
            'span': '6',
            'class': 'filter-item',
            'label': '仓库',
            'value': '',
            'subtype': 'text',
            'clearable': true, // 只对单选下拉起效果
            'filterable': true,
            'key': 'warehouse_no',
            'placeholder': '仓库',
            'dataSourreId': '41',
            'dataSourceCode': 'GetZtVirtualWarehouses'
          },
          {
            'type': 'select',
            'width': '150px',
            'span': '6',
            'class': 'filter-item',
            'label': '品牌',
            'value': '',
            'subtype': 'text',
            'clearable': true, // 只对单选下拉起效果
            'filterable': true,
            'key': 'wdt_brand_id',
            'placeholder': '品牌',
            'dataSourreId': '41',
            'dataSourceCode': 'xn_stock_brand_list'
          },
          {
            'type': 'input',
            'width': '150px',
            'span': '6',
            'class': 'filter-item',
            'label': '商品编码',
            'value': '',
            'subtype': 'text',
            'clearable': true, // 只对单选下拉起效果
            'filterable': true,
            'key': 'goods_no',
            'placeholder': '商品编码'
          },
          {
            'type': 'input',
            'width': '150px',
            'span': '6',
            'class': 'filter-item',
            'label': '商品名称',
            'value': '',
            'subtype': 'text',
            'clearable': true, // 只对单选下拉起效果
            'filterable': true,
            'key': 'goods_name',
            'placeholder': '商品名称'
          }
        ],
      },
      commonModelData: {
        'DocModel': 'ShareInventoryStockManagerment',
        'moduleName': 'erp', // 后端业务模块
        'editIsShowDetailList': false, // 编辑时是否显示明细列表
        'detailIsShowDetailList': false, // 详情时是否需要显示明细列表
        'orderStatusCode': '', // 详情列表需要用到的不固定的单据状态字段code
        'modular_key': '', // 详情列表审批流modular_key
        isShowDetailMultiTabsContainer: true, // 是否展示详情右侧选项卡
        isShowDetailPreNextBtn: false, // 是否显示上下页
        isShowDetailEditBtn: true, // 详情是否显示编辑按钮 去编辑等类似编辑按钮
        isShowNetWork: false, // 是否显示关系网
        list: {
          'goToDetailRouteName': '', // 去详情页面需要传递的路由名称 就是配置的组件名称
          'goToDetailParams': {}, // 去详情页面 传递的参数
          'goToDetailPath': '/erp/commonForm/inventoryManage/TestDetail/V2' // 去详情页面 传递的参数
        },
        detail: {
          isShowRevokeBtnGroup: false, // 是否显示撤回按钮
          isShowApproveBtnGroup: false, // 是否显示审核按钮
          isShowOrderOprBtn: true, // 详情是否显示操作按钮
          isAlwaysShowEditBtn: true, // 详情是否一直显示编辑按钮
          operationBtnConfig: [
            {
              type: 'delete',
              isShow: true,
              otherConfig: []
            }
          ], // 详情界面是否展示操作栏按钮[删除][导出]
          tabs: { // 右侧标签页显示相关
            needShowTabsName: ['operationLog']
          },
          detailList: {
            isCanDel: false, // 删除 批量删除
            isShowCheckbox: false // 是否显示复选按钮
          },
          log: {
            table: ''
          }
        }
      },
      configVersion: '1.5',
      config: {
        pageType: 'oak-list',
        tableConfig: {
          columns: [
            { prop: 'id', label: 'ID', width: 80, sortable: true },
            { prop: 'name', label: '名称', width: 150, sortable: true },
            { prop: 'category', label: '分类', width: 120 },
            { prop: 'status', label: '状态', width: 80, formatter: 'statusFormatter' },
            { prop: 'createTime', label: '创建时间', width: 150 },
            { prop: 'actions', label: '操作', width: 180, fixed: 'right' }
          ],
          pagination: true,
          selection: true,
          border: true,
          stripe: true
        },
        apiConfig: {
          list: '/api/oak-list/list',
          add: '/api/oak-list/add',
          update: '/api/oak-list/update',
          delete: '/api/oak-list/delete',
          export: '/api/oak-list/export'
        },
        // 插槽配置 - 使用简单实用的方案
        slotConfigs: {
          list: {
            // 列表顶部右侧操作按钮插槽 - 推送按钮
            listTopRightOprSlots: {
              type: 'template',
              template: `
                <el-button
                  v-waves
                  v-preventReClick
                  class="filter-item primary-btn hasIcon-btn"
                  round
                  type="primary"
                  icon="el-icon-s-promotion"
                  @click="$emit('slot-event', { 
                    eventName: 'push-button-click',
                    eventPayload: scopeData 
                  })"
                >
                  推送
                </el-button>
              `,
              props: {
                scopeData: {} // 接收插槽数据
              },
              // 使用说明
              _comment: `
                这是一个简化的推送按钮配置：
                1. 按钮点击时触发 'push-button-click' 事件
                2. 父组件通过 handleSlotEvent 处理事件
                3. 加载状态等由父组件管理
                
                父组件示例：
                methods: {
                  handleSlotEvent(event) {
                    if (event.eventName === 'push-button-click') {
                      this.handlePush(event.eventPayload);
                    }
                  },
                  async handlePush(scopeData) {
                    const selectedData = scopeData.multipleDatas || [];
                    // 推送逻辑...
                  }
                }
              `
            }
          }
        }
      }
    }
  }

  /**
   * 简单详情页面默认配置 (OakDetail)
   */
  static getOakDetailConfig() {
    return {
      metadata: {
        id: 'template_oak_detail_' + Date.now(),
        name: '复杂详情页面',
        description: '用于展示单条记录的详细信息',
        version: '1.5.0',
        category: 'oak-detail',
        tags: ['详情', '展示'],
        status: 'draft',
        createTime: new Date().toISOString(),
        updateTime: new Date().toISOString(),
        author: 'system',
        routeData: {
          function_name: '复杂详情页面',
          router_url: 'oakDetailDemo',
          modular_key: 'OakDetailDemo',
          modular_name: '复杂详情页面'
        }
      },
      commonModelData: {
        DocModel: 'BondedTaxBillReconOrder',
        moduleName: 'erp',
        editIsShowDetailList: false,
        detailIsShowDetailList: true,
        isShowDetailMultiTabsContainer: true,
        isShowDetailEditBtn: true,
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
      },
      commonSearchData: {
        DocModel: 'BondedTaxBillReconOrder',
        isShowMore: false,
        searchHeaderList: []
      },
      'commonFormData': {
  'DocModel': 'BondedTaxBillReconOrder',
  'inline': false,
  'labelPosition': 'right',
  'labelWidth': '120px',
  'size': 'small',
  'statusIcon': false,
  'disabled': false, // 是否全部禁用
  'formItemList': [
    {
      'type': 'input',
      'span': '6',
      'label': '源单号',
      'class': 'filter-item',
      'value': '',
      'subtype': 'text',
      'key': 'source_doc_no',
      disabled: true,
      'placeholder': '源单号'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '对账单号',
      'value': '',
      'subtype': 'text',
      'class': 'filter-item',
      'key': 'recon_no',
      'placeholder': '对账单号',
      disabled: true
    },
    {
      'type': 'select',
      'span': '6',
      'label': '对账状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择对账状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'status',
      'dataSourreId': '28',
      'dataSourceCode': 'BaseDataIntDocReconStatus',
      sort: 0
    },
    {
      'type': 'select',
      'span': '6',
      'label': '调整状态',
      'value': '',
      'disabled': true,
      'multiple': false,
      'placeholder': '请选择调整状态',
      'clearable': true, // 只对单选下拉起效果
      'key': 'adj_status',
      'dataSourreId': '29',
      'dataSourceCode': 'BaseDataIntDocReconAdjStatus',
      sort: 0
    },
    {
      'type': 'input',
      'span': '6',
      'label': '账单金额',
      'value': '',
      'subtype': 'text',
      'key': 'bill_amount',
      disabled: true,
      'placeholder': '账单金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': 'NC推送金额',
      'value': '',
      'subtype': 'text',
      'key': 'recon_amount',
      disabled: true,
      'placeholder': 'NC推送金额'
    },
    {
      'type': 'input',
      'span': '6',
      'label': '调整金额',
      'value': '',
      'subtype': 'text',
      'key': 'adj_amount',
      disabled: true,
      'placeholder': '调整金额'
        }

      ]
      }, 
      configVersion: '1.5',
      config: {
        pageType: 'oak-detail',
        detailConfig: {
          layout: 'card',
          showHeader: true,
          showFooter: true,
          fields: [
            { key: 'id', label: 'ID', type: 'text', span: 6, readonly: true },
            { key: 'name', label: '名称', type: 'text', span: 12, required: true },
            { key: 'description', label: '描述', type: 'textarea', span: 24, rows: 4 },
            { key: 'status', label: '状态', type: 'select', span: 6, options: [
              { label: '启用', value: '1' },
              { label: '禁用', value: '0' }
            ]},
            { key: 'createTime', label: '创建时间', type: 'datetime', span: 8, readonly: true }
          ]
        },
        apiConfig: {
          detail: '/api/oak-detail/detail',
          update: '/api/oak-detail/update',
          delete: '/api/oak-detail/delete'
        }
      }
    }
  }

  /**
   * 根据页面类型获取默认配置
   */
  static getDefaultConfigByType(type) {
    const configMap = {
      'multi-tab': this.getMultiTabConfig(),
      'oak-list': this.getOakListConfig(),
      'oak-detail': this.getOakDetailConfig(),
    }
    
    return configMap[type] || this.getTestListConfig()
  }

  /**
   * 获取所有默认配置
   */
  static getAllDefaultConfigs() {
    return [
      {
        type: 'multi-tab',
        info: this.getAvailableTypes().find(t => t.key === 'multi-tab'),
        config: this.getMultiTabConfig()
      },
      {
        type: 'oak-list',
        info: this.getAvailableTypes().find(t => t.key === 'oak-list'),
        config: this.getOakListConfig()
      },
      {
        type: 'oak-detail',
        info: this.getAvailableTypes().find(t => t.key === 'oak-detail'),
        config: this.getOakDetailConfig()
      },
    ]
  }

  /**
   * 验证配置格式
   */
  static validateConfig(config) {
    const result = {
      valid: true,
      errors: [],
      warnings: []
    }

    if (!config.metadata) {
      result.valid = false
      result.errors.push('缺少metadata字段')
    }

    if (!config.commonModelData) {
      result.valid = false
      result.errors.push('缺少commonModelData字段')
    }

    if (!config.configVersion) {
      result.warnings.push('建议添加configVersion字段')
    }

    return result
  }

  /**
   * 获取常用插槽配置模板
   */
  static getSlotTemplates() {
    return {
      // 列表页面顶部右侧操作按钮插槽
      listTopRightOprSlots: {
        // 方案1：简单事件模式（推荐）
        pushButtonSimple: {
          type: 'template',
          template: `
            <el-button
              v-waves
              v-preventReClick
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-s-promotion"
              @click="$emit('slot-event', { 
                eventName: 'push-button-click',
                eventPayload: scopeData 
              })"
            >
              推送
            </el-button>
          `,
          props: {
            scopeData: {} // 接收插槽数据
          }
        },
        
        // 方案2：JavaScript模式 - 完整功能实现
        pushButtonComplete: {
          type: 'javascript',
          code: `
            // 创建推送按钮组件
            return {
              name: 'PushButtonComponent',
              data() {
                return {
                  loading: false
                }
              },
              props: ['scopeData', 'contextData'],
              methods: {
                async handlePush() {
                  const selectedData = (this.scopeData && this.scopeData.multipleDatas) || []
                  
                  if (selectedData.length === 0) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage('请选择要推送的数据', 'warning')
                    return
                  }
                  
                  if (selectedData.length > 1) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage('一次只能推送一条数据', 'warning')
                    return
                  }
                  
                  try {
                    const confirmed = await (this.contextData.utils && this.contextData.utils.showConfirm
                      ? this.contextData.utils.showConfirm('确定要推送选中的数据吗？')
                      : Promise.resolve(true)
                    ).catch(() => false)
                    
                    if (!confirmed) return
                    
                    this.loading = true
                    
                    // 调用API
                    const result = await (this.contextData.api && this.contextData.api.push
                      ? this.contextData.api.push({
                          id: selectedData[0].id,
                          ...selectedData[0]
                        })
                      : Promise.reject(new Error('API不可用'))
                    )
                    
                    if (result && result.data && result.data.success) {
                      this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage('推送成功', 'success')
                      this.contextData.utils && this.contextData.utils.refreshList && this.contextData.utils.refreshList()
                    } else {
                      throw new Error((result && result.data && result.data.message) || '推送失败')
                    }
                  } catch (error) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage(
                      error.message || '推送失败',
                      'error'
                    )
                  } finally {
                    this.loading = false
                  }
                }
              },
              render(h) {
                return h('el-button', {
                  props: {
                    type: 'primary',
                    round: true,
                    icon: 'el-icon-s-promotion',
                    loading: this.loading
                  },
                  class: 'filter-item primary-btn hasIcon-btn',
                  directives: [
                    { name: 'waves' },
                    { name: 'preventReClick' }
                  ],
                  on: {
                    click: this.handlePush
                  }
                }, '推送')
              }
            }
          `,
          props: {
            scopeData: {},
            contextData: {}
          }
        },
        
        // 方案3：组件模式 - 带状态管理
        pushButtonWithState: {
          type: 'component',
          components: [
            {
              component: 'el-button',
              key: 'pushBtn',
              props: {
                type: 'primary',
                round: true,
                icon: 'el-icon-s-promotion',
                loading: '{{contextData.pushLoading}}'
              },
              class: 'filter-item primary-btn hasIcon-btn',
              directives: [
                { name: 'waves' },
                { name: 'preventReClick' }
              ],
              events: {
                click: `
                  function() {
                    $emit('slot-event', {
                      eventName: 'push-with-state',
                      eventPayload: scopeData,
                      stateKey: 'pushLoading'
                    })
                  }
                `
              },
              children: [
                { type: 'text', content: '推送' }
              ]
            }
          ]
        },
        
        // 批量推送按钮配置
        batchPushButton: {
          type: 'template',
          template: `
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="success"
              icon="el-icon-s-promotion"
              :disabled="!scopeData.multipleDatas || scopeData.multipleDatas.length === 0"
              @click="handleBatchPush(scopeData)"
            >
              批量推送
            </el-button>
          `,
          props: {
            scopeData: {}
          },
          events: {
            click: 'handleBatchPush'
          }
        },

        // 推送按钮组合配置
        pushButtonGroup: {
          type: 'template',
          template: `
            <div class="push-button-group">
              <el-button
                v-waves
                v-preventReClick
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                icon="el-icon-s-promotion"
                :loading="pushButtonLoading || false"
                @click="handlePush(scopeData)"
              >
                推送
              </el-button>
              <el-button
                v-if="scopeData.multipleDatas && scopeData.multipleDatas.length > 1"
                v-waves
                class="filter-item hasIcon-btn"
                round
                type="success"
                icon="el-icon-s-promotion"
                @click="handleBatchPush(scopeData)"
              >
                批量推送
              </el-button>
            </div>
          `,
          style: {
            display: 'inline-flex',
            gap: '10px'
          }
        },

        // 使用component模式的推送按钮配置
        pushButtonComponent: {
          type: 'component',
          components: [
            {
              component: 'el-button',
              key: 'pushBtn',
              props: {
                type: 'primary',
                round: true,
                icon: 'el-icon-s-promotion',
                loading: '{{pushButtonLoading}}'
              },
              class: 'filter-item primary-btn hasIcon-btn',
              directives: [
                { name: 'waves' },
                { name: 'preventReClick' }
              ],
              events: {
                click: 'handlePush'
              },
              children: [
                { type: 'text', content: '推送' }
              ]
            }
          ]
        },
        
        // 方案4：完整Vue组件模式（最强大）
        pushButtonVueComponent: {
          type: 'vue-component',
          
          // === 标准Vue组件写法 ===
          name: 'PushButton',
          
          // 组件自己的状态
          data() {
            return {
              loading: false,
              pushCount: 0,
              lastPushTime: null,
              errorMessage: ''
            }
          },
          
          // 接收的属性
          props: {
            scopeData: {
              type: Object,
              default: () => ({})
            },
            buttonText: {
              type: String,
              default: '推送'
            },
            apiEndpoint: {
              type: String,
              default: '/api/push'
            }
          },
          
          // 计算属性
          computed: {
            selectedItems() {
              return (this.scopeData && this.scopeData.multipleDatas) || []
            },
            
            selectedCount() {
              return this.selectedItems.length
            },
            
            canPush() {
              return this.selectedCount > 0 && !this.loading
            },
            
            displayText() {
              if (this.loading) return '推送中...'
              if (this.selectedCount > 1) {
                return `${this.buttonText}(${this.selectedCount})`
              }
              return this.buttonText
            },
            
            hasError() {
              return !!this.errorMessage
            }
          },
          
          // 方法定义
          methods: {
            async handlePush() {
              // 验证
              if (!this.validate()) return
              
              this.loading = true
              this.errorMessage = ''
              
              try {
                // 确认对话框
                const confirmMsg = this.selectedCount > 1 
                  ? `确定要推送选中的${this.selectedCount}条数据吗？`
                  : '确定要推送选中的数据吗？'
                  
                await this.$confirm(confirmMsg, '推送确认', {
                  confirmButtonText: '确定',
                  cancelButtonText: '取消',
                  type: 'warning'
                })
                
                // 调用API
                const result = await this.$api.post(this.apiEndpoint, {
                  ids: this.selectedItems.map(item => item.id),
                  timestamp: new Date().toISOString()
                })
                
                if (result.data.success) {
                  this.pushCount++
                  this.lastPushTime = new Date()
                  
                  this.$message.success(
                    result.data.message || `推送成功：${result.data.count}条`
                  )
                  
                  // 触发刷新
                  this.$emit('refresh')
                  this.$emit('push-success', result.data)
                } else {
                  throw new Error(result.data.message || '推送失败')
                }
              } catch (error) {
                if (error === 'cancel') return
                
                this.errorMessage = error.message
                this.$message.error(this.errorMessage)
                this.$emit('push-error', error)
              } finally {
                this.loading = false
              }
            },
            
            validate() {
              if (this.selectedCount === 0) {
                this.$message.warning('请选择要推送的数据')
                return false
              }
              
              if (this.selectedCount > 100) {
                this.$message.warning('一次最多推送100条数据')
                return false
              }
              
              // 检查权限
              if (this.$auth && !this.$auth.hasPermission('push')) {
                this.$message.error('您没有推送权限')
                return false
              }
              
              return true
            },
            
            formatTime(date) {
              if (!date) return ''
              return new Intl.DateTimeFormat('zh-CN', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
              }).format(date)
            }
          },
          
          // 监听器
          watch: {
            selectedCount(newVal, oldVal) {
              if (newVal > 0 && oldVal === 0) {
                this.$message.info('已选择数据，可以进行推送')
              }
            },
            
            errorMessage(newVal) {
              if (newVal) {
                // 5秒后清除错误信息
                setTimeout(() => {
                  this.errorMessage = ''
                }, 5000)
              }
            }
          },
          
          // 生命周期
          created() {
            console.log('推送按钮组件创建', this.scopeData)
          },
          
          mounted() {
            // 检查初始状态
            if (this.selectedCount > 0) {
              this.$message.info(`已选择${this.selectedCount}条数据`)
            }
          },
          
          // 模板
          template: `
            <div class="push-button-wrapper">
              <el-button
                v-waves
                v-preventReClick
                :loading="loading"
                :disabled="!canPush"
                type="primary"
                icon="el-icon-s-promotion"
                class="filter-item primary-btn hasIcon-btn"
                round
                @click="handlePush"
              >
                {{ displayText }}
              </el-button>
              
              <el-tooltip 
                v-if="lastPushTime" 
                :content="'上次推送：' + formatTime(lastPushTime)"
                placement="top"
              >
                <el-tag 
                  size="small" 
                  type="info"
                  class="push-info"
                >
                  已推送{{ pushCount }}次
                </el-tag>
              </el-tooltip>
              
              <transition name="el-fade-in">
                <span 
                  v-if="hasError" 
                  class="error-message"
                >
                  {{ errorMessage }}
                </span>
              </transition>
            </div>
          `,
          
          // 组件样式
          style: `
            .push-button-wrapper {
              display: inline-flex;
              align-items: center;
              gap: 10px;
            }
            
            .push-info {
              margin-left: 8px;
            }
            
            .error-message {
              color: #F56C6C;
              font-size: 12px;
              margin-left: 8px;
            }
          `
        }
      }
    }
  }

  /**
   * 获取预定义的事件处理函数
   */
  static getEventHandlers() {
    return {
      // 推送事件处理
      handlePush: `
        async function handlePush(scopeData) {
          const { multipleDatas = [] } = scopeData || {};
          
          if (multipleDatas.length === 0) {
            this.$message.warning('请选择要推送的数据');
            return;
          }
          
          if (multipleDatas.length > 1) {
            this.$message.warning('单个推送只能选择一条数据');
            return;
          }
          
          try {
            await this.$confirm('确定要推送选中的数据吗？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            });
            
            this.pushButtonLoading = true;
            
            // 调用推送API
            const result = await this.$api.push({
              id: multipleDatas[0].id,
              data: multipleDatas[0]
            });
            
            if (result.success) {
              this.$message.success('推送成功');
              this.getList(); // 刷新列表
            } else {
              this.$message.error(result.message || '推送失败');
            }
          } catch (error) {
            if (error !== 'cancel') {
              console.error('推送错误:', error);
              this.$message.error('推送失败，请稍后重试');
            }
          } finally {
            this.pushButtonLoading = false;
          }
        }
      `,
      
      // 批量推送事件处理
      handleBatchPush: `
        async function handleBatchPush(scopeData) {
          const { multipleDatas = [] } = scopeData || {};
          
          if (multipleDatas.length === 0) {
            this.$message.warning('请选择要推送的数据');
            return;
          }
          
          try {
            await this.$confirm(\`确定要批量推送选中的\${multipleDatas.length}条数据吗？\`, '批量推送确认', {
              confirmButtonText: '确定推送',
              cancelButtonText: '取消',
              type: 'warning'
            });
            
            const loading = this.$loading({
              lock: true,
              text: '正在推送...',
              spinner: 'el-icon-loading',
              background: 'rgba(0, 0, 0, 0.7)'
            });
            
            let successCount = 0;
            let failedCount = 0;
            
            // 批量推送
            for (let i = 0; i < multipleDatas.length; i++) {
              loading.text = \`正在推送... (\${i + 1}/\${multipleDatas.length})\`;
              
              try {
                const result = await this.$api.push({
                  id: multipleDatas[i].id,
                  data: multipleDatas[i]
                });
                
                if (result.success) {
                  successCount++;
                } else {
                  failedCount++;
                }
              } catch (error) {
                failedCount++;
              }
            }
            
            loading.close();
            
            if (failedCount === 0) {
              this.$message.success(\`批量推送完成，成功\${successCount}条\`);
            } else {
              this.$message.warning(\`批量推送完成，成功\${successCount}条，失败\${failedCount}条\`);
            }
            
            this.getList(); // 刷新列表
            
          } catch (error) {
            if (error !== 'cancel') {
              console.error('批量推送错误:', error);
              this.$message.error('批量推送失败');
            }
          }
        }
      `
    }
  }

  /**
   * 为列表配置添加推送按钮插槽
   * @param {Object} listConfig - 列表配置
   * @param {string} buttonType - 按钮类型
   * @param {Object} options - 额外选项
   */
  static addPushButtonToListConfig(listConfig, buttonType = 'pushButtonSimple', options = {}) {
    if (!listConfig.slotConfigs) {
      listConfig.slotConfigs = { list: {} };
    }
    
    if (!listConfig.slotConfigs.list) {
      listConfig.slotConfigs.list = {};
    }
    
    const slotTemplates = this.getSlotTemplates();
    const buttonConfig = slotTemplates.listTopRightOprSlots[buttonType];
    
    // 合并额外配置
    if (options.apiConfig) {
      buttonConfig.apiConfig = { ...buttonConfig.apiConfig, ...options.apiConfig };
    }
    
    listConfig.slotConfigs.list.listTopRightOprSlots = buttonConfig;
    
    return listConfig;
  }
  
  /**
   * 获取增强的插槽配置工厂
   * @returns {Object} 配置工厂方法集
   */
  static getSlotConfigFactory() {
    return {
      /**
       * 创建推送按钮配置
       */
      createPushButton: (options = {}) => {
        const {
          api = '/api/push',
          confirmMessage = '确定要推送选中的数据吗？',
          successMessage = '推送成功',
          needSelection = true,
          maxSelection = 1
        } = options;
        
        return {
          type: 'javascript',
          code: `
            return {
              name: 'DynamicPushButton',
              data: () => ({ loading: false }),
              props: ['scopeData', 'contextData'],
              methods: {
                async handleClick() {
                  const selected = (this.scopeData && this.scopeData.multipleDatas) || [];
                  
                  if (${needSelection} && selected.length === 0) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage('请选择要操作的数据', 'warning');
                    return;
                  }
                  
                  if (${maxSelection} > 0 && selected.length > ${maxSelection}) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage(
                      '一次最多只能选择${maxSelection}条数据',
                      'warning'
                    );
                    return;
                  }
                  
                  try {
                    const confirmed = await (this.contextData.utils && this.contextData.utils.showConfirm
                      ? this.contextData.utils.showConfirm('${confirmMessage}')
                      : Promise.resolve(true)
                    ).catch(() => false);
                    
                    if (!confirmed) return;
                    
                    this.loading = true;
                    
                    const result = await (this.contextData.api && this.contextData.api.customPush
                      ? this.contextData.api.customPush({
                          api: '${api}',
                          data: selected
                        })
                      : Promise.reject(new Error('API不可用'))
                    );
                    
                    if (result && result.success) {
                      this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage('${successMessage}', 'success');
                      this.contextData.utils && this.contextData.utils.refreshList && this.contextData.utils.refreshList();
                    }
                  } catch (error) {
                    this.contextData.utils && this.contextData.utils.showMessage && this.contextData.utils.showMessage(error.message, 'error');
                  } finally {
                    this.loading = false;
                  }
                }
              },
              render(h) {
                return h('el-button', {
                  props: {
                    type: 'primary',
                    round: true,
                    icon: 'el-icon-s-promotion',
                    loading: this.loading
                  },
                  class: 'filter-item primary-btn hasIcon-btn',
                  directives: [
                    { name: 'waves' },
                    { name: 'preventReClick' }
                  ],
                  on: { click: this.handleClick }
                }, '${options.buttonText || '推送'}')
              }
            }
          `
        };
      },
      
      /**
       * 创建自定义操作按钮
       */
      createActionButton: (config) => {
        const {
          text = '操作',
          icon = 'el-icon-s-tools',
          type = 'primary',
          action = 'custom-action'
        } = config;
        
        return {
          type: 'template',
          template: `
            <el-button
              v-waves
              v-preventReClick
              class="filter-item hasIcon-btn"
              round
              type="${type}"
              icon="${icon}"
              @click="$emit('slot-event', {
                eventName: '${action}',
                eventPayload: scopeData,
                config: ${JSON.stringify(config)}
              })"
            >
              ${text}
            </el-button>
          `
        };
      }
    };
  }
  
  /**
   * 获取页面级配置模板（新架构）
   * @returns {Object} 页面配置模板
   */
  static getPageTemplates() {
    return {
      // 列表页模板
      listPage: {
        pageType: 'list',
        
        // 页面级数据
        data() {
          return {
            // 推送相关
            pushButtonLoading: false,
            batchPushLoading: false,
            pushHistory: [],
            
            // 业务状态
            businessStatus: 'normal',
            lastOperationTime: null
          }
        },
        
        // 计算属性
        computed: {
          canOperate() {
            return this.hasSelection && !this.loading
          },
          
          operationButtonText() {
            if (this.pushButtonLoading) return '推送中...'
            return this.selectionCount > 0 ? `推送(${this.selectionCount})` : '推送'
          }
        },
        
        // 方法
        methods: {
          // 推送处理
          async handlePush() {
            if (!this.multipleSelection.length) {
              this.showMessage('请选择要推送的数据', 'warning')
              return
            }
            
            try {
              await this.showConfirm(`确定要推送选中的${this.multipleSelection.length}条数据吗？`)
              
              this.pushButtonLoading = true
              const result = await this.$api.post('/api/push', {
                ids: this.multipleSelection.map(item => item.id)
              })
              
              this.pushHistory.unshift({
                time: new Date(),
                count: this.multipleSelection.length,
                success: result.data.success
              })
              
              this.showMessage('推送成功', 'success')
              this.handleRefresh()
              
            } catch (error) {
              if (error !== 'cancel') {
                this.showMessage('推送失败', 'error')
              }
            } finally {
              this.pushButtonLoading = false
            }
          },
          
          // 批量导出
          async handleBatchExport() {
            // 导出逻辑
          }
        },
        
        // 插槽配置（简化版）
        slots: {
          listTopRightOprSlots: `
            <el-button
              v-waves
              v-preventReClick
              :loading="$page.pushButtonLoading"
              :disabled="!$page.canOperate"
              type="primary"
              icon="el-icon-s-promotion"
              class="filter-item primary-btn hasIcon-btn"
              round
              @click="$methods.handlePush"
            >
              {{ $page.operationButtonText }}
            </el-button>
          `
        }
      },
      
      // 表单页模板
      formPage: {
        pageType: 'form',
        
        data() {
          return {
            submitLoading: false,
            autoSaveTimer: null
          }
        },
        
        methods: {
          // 自动保存
          enableAutoSave() {
            this.autoSaveTimer = setInterval(() => {
              this.saveDraft()
            }, 30000) // 30秒自动保存
          },
          
          async saveDraft() {
            // 保存草稿逻辑
          }
        },
        
        created() {
          this.enableAutoSave()
        },
        
        beforeDestroy() {
          if (this.autoSaveTimer) {
            clearInterval(this.autoSaveTimer)
          }
        }
      }
    }
  }
  
  /**
   * 创建页面配置（便捷方法）
   * @param {string} templateName - 模板名称
   * @param {Object} customConfig - 自定义配置
   * @returns {Object} 合并后的页面配置
   */
  static createPageConfig(templateName, customConfig = {}) {
    const templates = this.getPageTemplates()
    const baseTemplate = templates[templateName]
    
    if (!baseTemplate) {
      throw new Error(`页面模板不存在: ${templateName}`)
    }
    
    // 深度合并配置
    return this.deepMergeConfig(baseTemplate, customConfig)
  }
  
  /**
   * 深度合并配置
   * @private
   */
  static deepMergeConfig(base, custom) {
    const result = { ...base }
    
    Object.keys(custom).forEach(key => {
      if (key === 'data' || key === 'computed' || key === 'methods') {
        // 对于函数类型，需要特殊处理
        if (typeof custom[key] === 'function' && typeof base[key] === 'function') {
          result[key] = function() {
            const baseResult = base[key].call(this)
            const customResult = custom[key].call(this)
            return { ...baseResult, ...customResult }
          }
        } else if (typeof custom[key] === 'object' && typeof base[key] === 'object') {
          result[key] = { ...base[key], ...custom[key] }
        } else {
          result[key] = custom[key]
        }
      } else if (key === 'slots' && base.slots) {
        // 合并插槽配置
        result.slots = { ...base.slots, ...custom.slots }
      } else {
        result[key] = custom[key]
      }
    })
    
    return result
  }
}

export default DefaultConfigTemplates