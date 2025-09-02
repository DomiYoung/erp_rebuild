<template>
  <div class="role-detail-container">
    <!-- 角色信息卡片 -->
    <main class="role-main">
      <!-- 步骤一：角色基本信息 -->
      <el-card
        shadow="never"
        class="acl-panel role-info-card"
        :body-style="{ padding: '0' }"
      >
        <div slot="header" class="panel-header">
          <h3 class="panel-title">
            <i class="el-icon-user"></i>
            角色信息
          </h3>
        </div>

        <div class="panel-content">
          <el-form
            ref="ruleForm"
            :model="formdata"
            label-width="100px"
            :rules="rules"
          >
            <el-row :gutter="24">
              <el-col :span="8">
                <el-form-item label="角色代码" prop="role_code">
                  <el-input
                    v-model="formdata.role_code"
                    v-trim
                    :disabled="id ? true : false"
                    placeholder="请输入角色代码"
                    class="search-input"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="角色名称" prop="role_name">
                  <el-input
                    v-model="formdata.role_name"
                    v-trim
                    placeholder="请输入角色名称"
                    class="search-input"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <div
                  style="
                    color: #909399;
                    font-size: 12px;
                    line-height: 32px;
                    padding-left: 12px;
                  "
                >
                  <i class="el-icon-info"></i>
                  角色代码创建后不可修改
                </div>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </el-card>

      <!-- 权限配置三栏布局 -->
      <el-row :gutter="20" class="permissions-row">
        <!-- 左栏：可用仓库 -->
        <el-col :span="7">
          <el-card
            shadow="never"
            class="acl-panel"
            :body-style="{ padding: '0' }"
          >
            <div slot="header" class="panel-header">
              <div class="panel-header-left">
                <h3 class="panel-title">
                  <i class="el-icon-house"></i>
                  可用仓库
                </h3>
                <div class="panel-actions">
                  <el-input
                    v-model="warehouseSearchText"
                    size="mini"
                    prefix-icon="el-icon-search"
                    placeholder="搜索仓库..."
                    class="search-input"
                    clearable
                    @input="handleWarehouseSearch"
                  />
                </div>
              </div>
            </div>

            <div class="panel-content" style="height: 480px; overflow-y: auto">
              <div v-if="loading" class="loading-container">
                <el-icon
                  class="is-loading"
                ><i class="el-icon-loading"></i></el-icon>
                <span>加载仓库数据中...</span>
              </div>
              <div
                v-else-if="!warehouselist || warehouselist.length === 0"
                class="empty-container"
              >
                <i class="el-icon-box"></i>
                <span>暂无仓库数据</span>
              </div>
              <el-tree
                v-else
                ref="warehouseTree"
                :data="warehouselist"
                :highlight-current="true"
                :default-expand-all="false"
                :default-expanded-keys="getDefaultExpandedKeys(warehouselist)"
                :expand-on-click-node="false"
                :props="defaultProps1"
                :filter-node-method="filterNode"
                node-key="warehouse_no"
                show-checkbox
                class="role-detail-tree"
              >
                <span slot-scope="{ node }" class="tree-node-content">
                  <span>{{ node && node.label ? node.label : "" }}</span>
                </span>
              </el-tree>
            </div>
          </el-card>
        </el-col>

        <!-- 中栏：功能权限（主要区域） -->
        <el-col :span="10">
          <el-card
            shadow="never"
            class="acl-panel"
            :body-style="{ padding: '0' }"
          >
            <div slot="header" class="panel-header">
              <div class="panel-header-left">
                <h3 class="panel-title">
                  <i class="el-icon-menu"></i>
                  功能权限
                </h3>
                <div class="panel-actions">
                  <el-input
                    v-model="functionSearchText"
                    size="mini"
                    prefix-icon="el-icon-search"
                    placeholder="搜索功能..."
                    class="search-input"
                    clearable
                    @input="handleFunctionSearch"
                  />
                </div>
              </div>
            </div>

            <div class="panel-content" style="height: 480px; overflow-y: auto">
              <div v-if="loading" class="loading-container">
                <el-icon
                  class="is-loading"
                ><i class="el-icon-loading"></i></el-icon>
                <span>加载功能权限中...</span>
              </div>
              <div
                v-else-if="!functionlist || functionlist.length === 0"
                class="empty-container"
              >
                <i class="el-icon-menu"></i>
                <span>暂无功能权限数据</span>
              </div>
              <el-tree
                v-else
                ref="tree"
                :data="functionlist"
                :highlight-current="true"
                :default-expand-all="false"
                :default-expanded-keys="getDefaultExpandedKeys(functionlist)"
                :expand-on-click-node="false"
                :props="defaultProps"
                :filter-node-method="filterNode"
                node-key="id"
                show-checkbox
                class="role-detail-tree"
              >
                <span slot-scope="{ node, data }" class="function-tree-node">
                  <div class="node-content">
                    <span class="node-label">{{
                      node && node.label ? node.label : ""
                    }}</span>

                    <!-- 权限状态标签 -->
                    <el-tag
                      v-if="data.use_limit_flag === '-1' && data.levle === 2"
                      size="mini"
                      type="danger"
                    >
                      不可见
                    </el-tag>
                    <el-tag
                      v-if="data.use_limit_flag === '0' && data.levle === 2"
                      size="mini"
                      type="warning"
                    >
                      只读
                    </el-tag>
                    <el-tag
                      v-if="data.use_limit_flag === '9' && data.levle === 2"
                      size="mini"
                      type="success"
                    >
                      无限制
                    </el-tag>
                  </div>

                  <!-- 操作按钮 -->
                  <div class="node-actions">
                    <el-button
                      v-if="data.levle === 2 && data.id > 0"
                      type="text"
                      size="mini"
                      icon="el-icon-edit"
                      @click="() => update(data)"
                    >
                      编辑
                    </el-button>
                    <el-button
                      v-if="
                        (data.levle === 2 || data.levle === 1) && data.id > 0
                      "
                      type="text"
                      size="mini"
                      icon="el-icon-view"
                      @click="() => examine(data, '1')"
                    >
                      查看
                    </el-button>
                  </div>
                </span>
              </el-tree>
            </div>
          </el-card>
        </el-col>

        <!-- 右栏：可用价格 -->
        <el-col :span="7">
          <el-card
            shadow="never"
            class="acl-panel"
            :body-style="{ padding: '0' }"
          >
            <div slot="header" class="panel-header">
              <div class="panel-header-left">
                <h3 class="panel-title">
                  <i class="el-icon-price-tag"></i>
                  可用价格
                </h3>
                <div class="panel-actions">
                  <el-input
                    v-model="priceSearchText"
                    size="mini"
                    prefix-icon="el-icon-search"
                    placeholder="搜索价格..."
                    class="search-input mini-search"
                    clearable
                    @input="handlePriceSearch"
                  />
                </div>
              </div>
            </div>

            <div class="panel-content" style="height: 480px; overflow-y: auto">
              <div v-if="loading" class="loading-container">
                <el-icon
                  class="is-loading"
                ><i class="el-icon-loading"></i></el-icon>
                <span>加载价格数据中...</span>
              </div>
              <div
                v-else-if="!pricelist || pricelist.length === 0"
                class="empty-container"
              >
                <i class="el-icon-price-tag"></i>
                <span>暂无价格数据</span>
              </div>
              <el-tree
                v-else
                ref="priceTree"
                :data="pricelist"
                :highlight-current="true"
                :default-expand-all="false"
                :default-expanded-keys="getDefaultExpandedKeys(pricelist)"
                :expand-on-click-node="false"
                :props="defaultProps2"
                :filter-node-method="filterNode"
                node-key="value"
                show-checkbox
                class="role-detail-tree"
              >
                <span slot-scope="{ node, data }" class="price-tree-node">
                  <div class="price-node-content">
                    <span class="price-node-label">{{
                      node && node.label ? node.label : ""
                    }}</span>
                  </div>
                  <div class="price-node-actions">
                    <el-button
                      type="text"
                      size="mini"
                      icon="el-icon-view"
                      class="view-btn"
                      @click="() => examine(data, '4')"
                    >
                      查看
                    </el-button>
                  </div>
                </span>
              </el-tree>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 步骤三：关联用户 -->
      <el-card shadow="never" :body-style="{ padding: '20px' }">
        <div slot="header" class="panel-header">
          <div class="panel-header-left">
            <h3 class="panel-title">
              <i class="el-icon-user"></i>
              关联用户
            </h3>
            <div class="panel-actions">
              <el-input
                v-model="userSearchText"
                size="mini"
                prefix-icon="el-icon-search"
                placeholder="搜索用户..."
                class="search-input"
                clearable
                @input="handleUserSearch"
              />
            </div>
          </div>
        </div>

        <div style="max-height: 300px; overflow-y: auto">
          <div v-if="loading" class="loading-container">
            <el-icon
              class="is-loading"
            ><i class="el-icon-loading"></i></el-icon>
            <span>加载用户数据中...</span>
          </div>
          <div
            v-else-if="!role_user_list || role_user_list.length === 0"
            class="empty-container"
          >
            <i class="el-icon-user"></i>
            <span>暂无用户数据</span>
          </div>

          <!-- 智能布局：如果是扁平数据使用横向布局，否则使用树形布局 -->
          <div v-else-if="isUserDataFlat" class="user-horizontal-layout">
            <div
              v-for="(user, index) in role_user_list"
              :key="user.id || index"
              class="user-card"
              :class="{ 'user-card--checked': isUserChecked(user.id) }"
              @click="handleUserCardClick(user)"
            >
              <el-checkbox
                :value="isUserChecked(user.id)"
                class="user-checkbox role-detail-checkbox"
                @change="handleUserCheckChange(user, $event)"
                @click.stop
              />
              <div class="user-info">
                <div class="user-name">{{ user.user_name || "未知用户" }}</div>
                <div class="user-id">ID: {{ user.id }}</div>
              </div>
              <div class="user-avatar">
                <i class="el-icon-user-solid"></i>
              </div>
            </div>
          </div>

          <!-- 保持原有树形布局用于层级数据 -->
          <el-tree
            v-else
            ref="userTree"
            :data="role_user_list"
            :highlight-current="true"
            :default-expand-all="false"
            :default-expanded-keys="getDefaultExpandedKeys(role_user_list)"
            :expand-on-click-node="false"
            :props="defaultProps3"
            :filter-node-method="filterNode"
            node-key="id"
            show-checkbox
            class="role-detail-tree"
          >
            <span slot-scope="{ node }" class="tree-node-content">
              <span>{{ node && node.label ? node.label : "" }}</span>
            </span>
          </el-tree>
        </div>
      </el-card>
    </main>

    <!-- 底部操作栏 -->
    <div class="acl-footer">
      <back :t="parent_t" link="roleList" />
      <el-button
        v-if="checkPermissionByMeta('edit', $route.meta.page_functions) === '9'"
        type="primary"
        :loading="submitLoading"
        @click="submitForm('ruleForm')"
      >
        {{ submitLoading ? '提交中...' : '提交' }}
      </el-button>
    </div>

    <!-- 权限编辑弹窗 -->
    <el-dialog
      :visible.sync="dialogFormVisible"
      title="修改权限"
      width="500px"
      top="15vh"
      :append-to-body="true"
      :close-on-click-modal="false"
    >
      <el-form
        ref="functionFormRef"
        :model="functionForm"
        label-width="120px"
        :rules="rules"
      >
        <el-form-item label="权限设置" prop="use_limit_flag">
          <el-select
            v-model="functionForm.use_limit_flag"
            placeholder="请选择权限"
          >
            <el-option
              v-for="item in use_limit_flag"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="updatePermission">确定</el-button>
      </div>
    </el-dialog>

    <!-- 查看详情弹窗 -->
    <el-dialog
      :visible.sync="dialogListVisible"
      title="关联信息详情"
      width="800px"
      top="5vh"
      :append-to-body="true"
      :close-on-click-modal="false"
      class="view-dialog"
    >
      <div class="user-el-dialog-div">
        <el-collapse v-model="activeNames" accordion>
          <el-collapse-item title="用户列表" name="1">
            <div class="dialog-section-header">
              <i class="el-icon-user"></i>
              <span>共找到 {{ userList ? userList.length : 0 }} 个关联用户</span>
            </div>
            <div v-if="!userList || userList.length === 0" class="empty-state">
              <i class="el-icon-user"></i>
              <p>暂无关联用户</p>
            </div>
            <div v-else class="modal-user-grid">
              <div
                v-for="(user, index) in userList"
                :key="user.id || index"
                class="modal-user-card"
              >
                <div class="modal-user-avatar">
                  <i class="el-icon-user-solid"></i>
                </div>
                <div class="modal-user-info">
                  <div class="modal-user-name">
                    {{ user.user_name || "未知用户" }}
                  </div>
                  <div v-if="user.user_code" class="modal-user-code">
                    工号: {{ user.user_code }}
                  </div>
                  <div v-if="user.department" class="modal-user-dept">
                    {{ user.department }}
                  </div>
                </div>
                <div class="modal-user-status">
                  <el-tag size="mini" type="info">正常</el-tag>
                </div>
              </div>
            </div>
          </el-collapse-item>
          <el-collapse-item title="角色详情" name="2">
            <div class="dialog-section-header">
              <i class="el-icon-key"></i>
              <span>角色权限详情</span>
            </div>
            <div
              v-if="!roleUserList || roleUserList.length === 0"
              class="empty-state"
            >
              <i class="el-icon-key"></i>
              <p>暂无角色信息</p>
            </div>
            <div v-else class="role-details">
              <div
                v-for="role in roleUserList"
                :key="role.id"
                class="role-detail-item"
              >
                <div class="role-header">
                  <h4 class="role-title">
                    <i class="el-icon-postcard"></i>
                    {{ role.role_name }}
                  </h4>
                  <el-tag size="mini" type="primary">{{
                    role.role_code || "无编码"
                  }}</el-tag>
                </div>
                <div
                  v-if="role.user_list && role.user_list.length"
                  class="role-users"
                >
                  <div class="role-users-header">关联用户：</div>
                  <div class="role-user-tags">
                    <el-tag
                      v-for="user in role.user_list"
                      :key="user.id"
                      size="small"
                      effect="plain"
                      class="role-user-tag"
                    >
                      <i class="el-icon-user"></i>
                      {{ user.user_name }}
                    </el-tag>
                  </div>
                </div>
                <div v-else class="no-users">
                  <span class="no-users-text">暂无关联用户</span>
                </div>
              </div>
            </div>
          </el-collapse-item>
        </el-collapse>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetRoleInfoByCode,
  GetAllFunctions,
  GetWarehouseFullList,
  GetUserListByCondition,
  GetRoleListByCondition,
  ExecuteSearchToolInstance,
  SaveRole
} from '@/api/system'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Back from '@/components/Back'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'RoleDetail',
  directives: { waves },
  components: { Back },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeNames: ['1'], // 默认打开用户列表
      id: this.$route.query.id,
      formdata: {},
      type: 'create', // 操作类型
      parent_t: this.$route.query.parent_t || +new Date(),
      rules: {}, // 表单规则
      listLoading: true,
      functionlist: [],
      warehouselist: [],
      defaultProps: {
        children: 'children',
        label: 'function_name'
      },
      defaultProps1: {
        children: 'children',
        label: 'warehouse_name'
      },
      defaultProps2: {
        children: 'children',
        label: 'name'
      },
      defaultProps3: {
        children: 'children',
        label: 'user_name'
      },
      supplier_flag: [
        { label: 'coco', value: '3' },
        { label: 'oak', value: '2' },
        { label: 'poplar', value: '1' }
      ],
      listQuery: {
        supplier_flag: '',
        role_code: ''
      }, // 搜索条件
      checkedCities: [],
      functionForm: {},
      dialogFormVisible: false,
      dialogListVisible: false,
      use_limit_flag: [
        { value: '-1', label: '不可见' },
        { value: '0', label: '只读' },
        { value: '9', label: '无限制' }
      ],
      checkedUsers: [],
      checkedRoles: [],
      userdata: {},
      userList: [],
      pricelist: [],
      roleList: [],
      roleUserList: [], // 角色下的用户
      role_user_list: [],
      loading: true,
      // 搜索文本
      warehouseSearchText: '',
      functionSearchText: '',
      priceSearchText: '',
      userSearchText: '',
      // 内存管理（避免Vue保留字段冲突）
      isDestroyed: false,
      pendingRequests: new Set(),
      dataCache: new Map(),
      // 用户选中状态管理
      checkedUserIds: [],
      submitLoading: false
    }
  },
  computed: {
    // 判断用户数据是否为扁平结构（适合横向布局）
    isUserDataFlat() {
      if (!this.role_user_list || this.role_user_list.length === 0) {
        return false
      }
      // 检查是否所有用户都没有children属性，或children为空
      return this.role_user_list.every(user => !user.children || user.children.length === 0)
    }
  },
  async created() {
    // 获取信息
    console.log('🚀 RoleDetail组件创建，开始加载数据...')

    this.loading = true
    try {
      // 1. 首先加载基础数据（功能权限、仓库、价格、用户）
      await this.getInfo()

      // 2. 等待一个事件循环，确保DOM更新完成
      await this.$nextTick()

      // 3. 如果是编辑模式，获取详情并回显数据
      if (this.id) {
        await this.getDetail()
      }
    } catch (error) {
      console.error('❌ 数据加载失败:', error)
      this.$message.error('数据加载失败，请刷新重试')
    } finally {
      this.loading = false
      console.log('✅ 数据加载完成')
    }
  },
  beforeDestroy() {
    // 标记组件为已销毁状态
    this.isDestroyed = true

    // 取消所有pending的请求
    this.pendingRequests.clear()

    // 清理数据缓存
    this.dataCache.clear()

    // 清理Tree组件引用，避免内存泄漏
    if (this.$refs.tree) {
      this.$refs.tree.$destroy && this.$refs.tree.$destroy()
    }
    if (this.$refs.warehouseTree) {
      this.$refs.warehouseTree.$destroy && this.$refs.warehouseTree.$destroy()
    }
    if (this.$refs.priceTree) {
      this.$refs.priceTree.$destroy && this.$refs.priceTree.$destroy()
    }
    if (this.$refs.userTree) {
      this.$refs.userTree.$destroy && this.$refs.userTree.$destroy()
    }

    // 清空大数组，释放内存
    this.functionlist = null
    this.warehouselist = null
    this.pricelist = null
    this.role_user_list = null
    this.userList = null
    this.roleList = null
    this.roleUserList = null

    console.log('✅ RoleDetail组件内存清理完成')
  },
  methods: {
    checkPermissionByMeta,
    // 获取默认展开的节点keys，展开到二级
    getDefaultExpandedKeys(treeData) {
      const expandedKeys = []
      if (!treeData || treeData.length === 0) {
        return expandedKeys
      }

      // 遍历树数据，收集一级和二级节点的key
      treeData.forEach(firstLevel => {
        // 一级节点的key
        const firstLevelKey = firstLevel.id || firstLevel.warehouse_no || firstLevel.value
        if (firstLevelKey) {
          expandedKeys.push(firstLevelKey)
        }

        // 如果有二级节点，也展开二级节点
        if (firstLevel.children && firstLevel.children.length > 0) {
          firstLevel.children.forEach(secondLevel => {
            const secondLevelKey = secondLevel.id || secondLevel.warehouse_no || secondLevel.value
            if (secondLevelKey) {
              expandedKeys.push(secondLevelKey)
            }
          })
        }
      })

      return expandedKeys
    },
    getDetail() {
      console.log('🔄 开始获取角色详情数据，role_code:', this.id)

      GetRoleInfoByCode({ role_code: this.id }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          console.log('✅ 角色详情API返回成功:', response.data.res_content)

          this.formdata = response.data.res_content
          const { available_function_list, available_warehouse_list, available_price_list } = response.data.res_content

          // 1. 处理功能权限数据 - 使用master分支逻辑
          available_function_list.forEach(element => {
            element.id = Number(element.function_id)
            if (element.use_limit_flag) {
              this.functionlist.forEach(item => {
                if (item.children && item.children.length) {
                  item.children.forEach(item1 => {
                    if (element.function_id === item1.id) {
                      item1.use_limit_flag = element.use_limit_flag
                    }
                    if (item1.children && item1.children.length) {
                      item1.children.forEach(a => {
                        if (element.function_id === a.id) {
                          a.use_limit_flag = element.use_limit_flag
                        }
                        if (a.children && a.children.length) {
                          a.children.forEach(b => {
                            if (element.function_id === b.id) {
                              b.use_limit_flag = element.use_limit_flag
                            }
                          })
                        }
                      })
                    }
                  })
                }
              })
            }
          })

          // 2. 处理仓库数据 - 使用master分支逻辑
          // available_warehouse_list 已经包含正确的 warehouse_no 字段，无需额外处理

          // 3. 处理价格数据 - 使用master分支逻辑
          available_price_list.forEach(element => {
            element.value = element.price_type
          })

          // 4. 设置选中状态 - 使用master分支的简单逻辑，但支持横向布局
          if (this.functionlist.length > 0) {
            this.$refs.tree.setCheckedNodes(available_function_list)
          }
          if (this.warehouselist.length > 0) {
            this.$refs.warehouseTree.setCheckedNodes(available_warehouse_list)
          }
          if (this.pricelist.length > 0) {
            this.$refs.priceTree.setCheckedNodes(available_price_list)
          }
          if (this.role_user_list.length > 0) {
            // 初始化横向布局的选中用户ID数组
            this.checkedUserIds = this.role_user_list.map(user => user.id)
            console.log('✅ 初始化用户选中状态:', this.checkedUserIds.length, '个用户')

            // 如果使用树形布局，设置树组件的选中状态
            if (this.$refs.userTree) {
              var avaliable_user_list = []
              this.role_user_list.forEach(element => {
                avaliable_user_list.push({ id: element.id })
              })
              this.$refs.userTree.setCheckedNodes(avaliable_user_list)
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(error => {
        console.error('❌ 获取角色详情失败:', error)
        this.$message.error('获取角色详情失败，请重试')
      })
    },

    async getInfo() {
      this.listLoading = true

      // 获取功能权限数据
      await GetAllFunctions(this.listQuery).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.$set(this, 'functionlist', response.data.res_content)
          console.log('✅ 功能权限数据加载完成:', response.data.res_content.length, '条')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取仓库数据 - 使用master分支的参数
      await GetWarehouseFullList({
        page_size: 5000,
        page_no: 1
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$set(this, 'warehouselist', response.data.res_content.data_list)
          console.log('✅ 仓库数据加载完成:', response.data.res_content.data_list.length, '条')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 获取价格数据
      await GetBaseDataByCodetype({ codetype: 'product_price_description' }).then(
        response => {
          if (+response.data.res_status_code === 0) {
            this.$set(this, 'pricelist', response.data.res_content)
            console.log('✅ 价格数据加载完成:', response.data.res_content.length, '条')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )

      // 获取用户数据
      await GetUserListByCondition({ type: '5', key: this.id }).then(
        response => {
          if (+response.data.res_status_code === 0) {
            this.$set(this, 'role_user_list', response.data.res_content)
            console.log('✅ 用户数据加载完成:', response.data.res_content.length, '条')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )

      // 统一设置加载状态
      this.loading = false
      this.listLoading = false
    },
    // 通用的节点过滤方法，根据不同的数据结构进行过滤
    filterNode(value, data) {
      if (!value) return true

      // 功能权限：搜索 function_name
      if (data.function_name) {
        return data.function_name.toLowerCase().indexOf(value.toLowerCase()) !== -1
      }

      // 仓库：搜索 warehouse_name
      if (data.warehouse_name) {
        return data.warehouse_name.toLowerCase().indexOf(value.toLowerCase()) !== -1
      }

      // 用户：搜索 user_name
      if (data.user_name) {
        return data.user_name.toLowerCase().indexOf(value.toLowerCase()) !== -1
      }

      // 价格和其他：搜索 name
      if (data.name) {
        return data.name.toLowerCase().indexOf(value.toLowerCase()) !== -1
      }

      return false
    },

    // 仓库搜索
    handleWarehouseSearch(value) {
      this.$refs.warehouseTree.filter(value)
    },

    // 功能权限搜索
    handleFunctionSearch(value) {
      this.$refs.tree.filter(value)
    },

    // 价格搜索
    handlePriceSearch(value) {
      this.$refs.priceTree.filter(value)
    },
    // 用户搜索 - 支持横向布局和树形布局
    handleUserSearch(value) {
      this.userSearchText = value

      if (this.isUserDataFlat) {
        // 横向布局：直接过滤数据
        const userCards = document.querySelectorAll('.user-card')

        if (!value.trim()) {
          // 如果搜索为空，显示所有用户卡片
          userCards.forEach(card => {
            card.style.display = 'flex'
          })
          return
        }

        // 这里我们可以通过CSS来隐藏不匹配的用户卡片
        userCards.forEach(card => {
          const userNameElement = card.querySelector('.user-name')
          const userIdElement = card.querySelector('.user-id')
          const userName = userNameElement ? userNameElement.textContent || '' : ''
          const userId = userIdElement ? userIdElement.textContent || '' : ''
          const searchText = value.toLowerCase()

          if (userName.toLowerCase().includes(searchText) || userId.toLowerCase().includes(searchText)) {
            card.style.display = 'flex'
          } else {
            card.style.display = 'none'
          }
        })
      } else if (this.$refs.userTree) {
        // 树形布局：使用原有过滤方法
        this.$refs.userTree.filter(value)
      }
    },

    // 用户横向布局交互方法
    isUserChecked(userId) {
      return this.checkedUserIds.includes(userId)
    },

    handleUserCardClick(user) {
      // 点击卡片时切换选中状态
      const isCurrentlyChecked = this.isUserChecked(user.id)
      this.handleUserCheckChange(user, !isCurrentlyChecked)
    },

    handleUserCheckChange(user, checked) {
      const userId = user.id
      const currentIndex = this.checkedUserIds.indexOf(userId)

      if (checked && currentIndex === -1) {
        // 添加到选中列表
        this.checkedUserIds.push(userId)
      } else if (!checked && currentIndex !== -1) {
        // 从选中列表中移除
        this.checkedUserIds.splice(currentIndex, 1)
      }

      // 为了保持与原有提交逻辑的兼容性，我们可能需要同步到userTree
      this.syncUserSelectionToTree()
    },

    // 同步用户选择状态到树组件（如果存在）
    syncUserSelectionToTree() {
      if (this.$refs.userTree && !this.isUserDataFlat) {
        // 如果使用的是树形布局，同步选择状态
        const selectedUsers = this.role_user_list.filter(user =>
          this.checkedUserIds.includes(user.id)
        )
        this.$refs.userTree.setCheckedNodes(selectedUsers)
      }
    },

    // 获取选中的用户（用于提交时）
    getSelectedUsers() {
      if (this.isUserDataFlat) {
        // 横向布局：使用checkedUserIds
        return this.role_user_list.filter(user =>
          this.checkedUserIds.includes(user.id)
        ).map(user => ({ id: user.id }))
      } else if (this.$refs.userTree) {
        // 树形布局：使用原有逻辑
        return this.$refs.userTree.getCheckedNodes().map(user => ({ id: user.id }))
      }
      return []
    },
    update(data) {
      this.functionForm = Object.assign({}, data)
      this.dialogFormVisible = true
    },
    async examine(data, type) {
      // 检查组件是否已销毁
      if (this.isDestroyed) return

      var key = ''
      if (type === '1') {
        key = Object.assign({}, data).id
      } else {
        key = Object.assign({}, data).value
      }

      // 每次打开对话框时重置折叠面板状态，默认展开用户列表
      this.activeNames = ['1']
      this.dialogListVisible = true

      try {
        // 使用Promise.all优化并发请求，但增加错误处理
        const [userResponse, roleResponse] = await Promise.all([
          GetUserListByCondition({ key: key, type: type }),
          GetRoleListByCondition({ key: key, type: type })
        ])

        // 再次检查组件状态
        if (this.isDestroyed) return

        // 处理用户列表
        if (+userResponse.data.res_status_code === 0) {
          this.userList = userResponse.data.res_content
          this.checkedUsers = this.userList.map(element => element.id)
        } else {
          this.$message({
            type: 'error',
            message: userResponse.data.res_message
          })
        }

        // 处理角色列表
        if (+roleResponse.data.res_status_code === 0) {
          this.roleList = roleResponse.data.res_content
          this.checkedRoles = this.roleList.map(element => element.id)

          // 限制并发请求数量，避免内存爆炸
          const batchSize = 5
          const roleUserList = []

          for (let i = 0; i < this.roleList.length; i += batchSize) {
            if (this.isDestroyed) break // 检查组件状态

            const batch = this.roleList.slice(i, i + batchSize)
            const batchPromises = batch.map(element => {
              return ExecuteSearchToolInstance({
                page_size: 100, // 减少数据量 从9999改为100
                page_no: 1,
                search_id: 311,
                role_code: element.role_code
              }).then(response => {
                if (this.isDestroyed) return null // 检查组件状态

                if (+response.data.res_status_code === 0) {
                  const { data_list = [] } = response.data.res_content
                  return {
                    role_name: element.role_name,
                    id: element.role_code,
                    user_list: data_list, // 直接使用，不拷贝
                    role_code: element.role_code
                  }
                }
                return null
              }).catch(error => {
                console.error('获取角色用户失败:', error)
                return null
              })
            })

            const batchResults = await Promise.all(batchPromises)
            roleUserList.push(...batchResults.filter(Boolean))

            // 添加小延时，避免请求过于密集
            if (i + batchSize < this.roleList.length) {
              await new Promise(resolve => setTimeout(resolve, 50))
            }
          }

          this.roleUserList = roleUserList
        } else {
          this.$message({
            type: 'error',
            message: roleResponse.data.res_message
          })
        }
      } catch (error) {
        console.error('获取详情失败:', error)
        this.$message.error('获取详情失败，请重试')
      }
    },
    updatePermission() {
      const list = []
      list.push(this.functionForm)
      this.functionlist.forEach((item, index) => {
        if (item.children.length) {
          item.children.forEach((item1, c) => {
            if (item1.children.length) {
              item1.children.forEach((a, d) => {
                if (a.children.length) {
                  a.children.forEach((b, e) => {
                    if (this.functionForm.id === b.id) {
                      this.$set(
                        this.functionlist[index].children[c].children[d]
                          .children[e],
                        'use_limit_flag',
                        this.functionForm.use_limit_flag
                      )
                      // 触发响应式更新（原自赋值代码已删除）
                      this.$refs.tree.updateKeyChildren(
                        this.functionForm.id,
                        this.functionForm
                      )
                    }
                  })
                }
              })
            }
          })
        }
      })
      list.forEach(element => {
        element.function_id = element.id
        // element.use_limit_flag 保持原值（自赋值代码已删除）
      })
      this.$refs.tree.setCheckedNodes(list)
      this.dialogFormVisible = false
    },
    // 保存
    submitForm(formName) {
      this.$refs[formName].validate(valid => {
        if (valid && !this.submitLoading) {
          this.submitLoading = true

          // 获取选中的功能权限 - 修复父子节点状态冲突问题
          // 使用组合策略：获取所有选中节点，但排除那些只是因为子节点被选中而被自动选中的父节点
          const functionCheckList = this.getActualCheckedNodes(this.$refs.tree)
          var warehouseCheckList = this.getActualCheckedNodes(this.$refs.warehouseTree)
          var priceCheckList = this.getActualCheckedNodes(this.$refs.priceTree)
          var userCheckList = []
          if (this.role_user_list.length > 0) {
            if (this.isUserDataFlat) {
              // 横向布局：使用checkedUserIds
              userCheckList = this.role_user_list.filter(user =>
                this.checkedUserIds.includes(user.id)
              )
            } else {
              // 树形布局：使用同样的策略
              userCheckList = this.getActualCheckedNodes(this.$refs.userTree)
            }
          }

          var functionList = []
          var warehouseList = []
          var priceList = []
          var userList = []

          // 处理功能权限 - 使用master分支逻辑
          functionCheckList.forEach(element => {
            var item = {}
            if (
              element.id !== 's0' &&
              element.id !== 's1' &&
              element.id !== 's2' &&
              element.id !== 's3' &&
              element.levle > 0
            ) {
              item.function_id = element.id
              if (!element.use_limit_flag) {
                item.use_limit_flag = '9'
              } else {
                item.use_limit_flag = element.use_limit_flag
              }
              // 勾选节点为控件时，增加function_id为父节点id
              if (element.is_component === 'Y') {
                let isAdd = true
                functionList.forEach(a => {
                  if (a.function_id === element.parent_id) {
                    isAdd = false
                  }
                })
                if (isAdd) {
                  functionList.push({
                    function_id: element.parent_id,
                    use_limit_flag: '9'
                  })
                }
              }
              // 保存页面+控件并且id大于0
              if ((element.is_group === 'N' && (element.is_component === 'N' || element.is_component === 'Y')) && element.id > 0) {
                functionList.push(item)
              }
            }
          })

          // 处理仓库数据 - 使用master分支逻辑
          warehouseCheckList.forEach(element => {
            var item = {}
            item.warehouse_no = element.warehouse_no
            warehouseList.push(item)
          })

          // 处理价格数据 - 使用master分支逻辑
          priceCheckList.forEach(element => {
            var item = {}
            item.price_type = element.value
            priceList.push(item)
          })

          // 处理用户数据 - 使用master分支逻辑
          if (this.role_user_list.length > 0) {
            userCheckList.forEach(element => {
              var item = {}
              item.role_code = this.id
              item.user_id = element.id
              userList.push(item)
            })
          }

          // 调试输出，确认提交的数据正确性
          console.log('📋 提交功能权限数据:', functionList.length, '项')
          console.log('📋 提交仓库数据:', warehouseList.length, '项')
          console.log('📋 提交价格数据:', priceList.length, '项')
          console.log('📋 提交用户数据:', userList.length, '项')

          // 设置表单数据
          this.formdata.available_function_list = functionList
          this.formdata.available_warehouse_list = warehouseList
          this.formdata.available_price_list = priceList
          if (this.role_user_list.length > 0) {
            this.formdata.avaliable_user_list = userList
          }

          // 提交保存
          SaveRole(this.formdata).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                name: 'roleList',
                query: {
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).catch(error => {
            console.error('保存角色失败:', error)
            this.$message({
              type: 'error',
              message: '保存失败，请重试'
            })
          }).finally(() => {
            this.submitLoading = false
          })
        } else {
          return false
        }
      })
    },

    // 获取真正被用户选中的节点（排除因子节点选中而自动选中的父节点）
    getActualCheckedNodes(treeRef) {
      if (!treeRef) return []

      try {
        // 获取所有选中的节点（包括父节点）
        const allCheckedNodes = treeRef.getCheckedNodes()
        // 获取半选状态的节点（那些因为部分子节点被选中而处于半选状态的父节点）
        const halfCheckedNodes = treeRef.getHalfCheckedNodes()

        // 过滤掉半选状态的节点，它们不应该被提交
        const actualCheckedNodes = allCheckedNodes.filter(node => {
          // 如果这个节点在半选列表中，则排除它
          return !halfCheckedNodes.some(halfNode => {
            const nodeKey = node.id || node.warehouse_no || node.value
            const halfNodeKey = halfNode.id || halfNode.warehouse_no || halfNode.value
            return nodeKey === halfNodeKey
          })
        })

        console.log('🔍 树形节点状态分析:', {
          '所有选中节点': allCheckedNodes.length,
          '半选节点': halfCheckedNodes.length,
          '实际选中节点': actualCheckedNodes.length
        })

        return actualCheckedNodes
      } catch (error) {
        console.error('获取树节点失败:', error)
        // 如果出错，使用备用方案
        return treeRef.getCheckedNodes() || []
      }
    }
  }
}
</script>

<style lang="scss" scoped>
/* Apple风格设计规范 - ERP权限设置界面 */
.role-detail-container {
  min-height: calc(100vh - 140px);
  background: #fafbfc;
  /* 点状背景 */
  background-image: radial-gradient(
    circle,
    #004d9a 1px,
    transparent 1px
  );
  background-size: 20px 20px;
  background-position: 0 0, 10px 10px;
  padding: 20px;
  position: relative;
  padding-bottom: 80px; /* 为底部按钮预留空间 */

  /* 全局输入框高度统一为32px */
  /deep/ .el-input__inner {
    height: 32px !important;
    line-height: 32px !important;
  }

  /deep/ .el-form-item__content {
    line-height: 32px;
  }

  /* 确保所有尺寸的输入框都是32px */
  /deep/ .el-input--mini .el-input__inner {
    height: 32px !important;
    line-height: 32px !important;
  }

  /deep/ .el-input--small .el-input__inner {
    height: 32px !important;
    line-height: 32px !important;
  }

  /deep/ .el-input--medium .el-input__inner {
    height: 32px !important;
    line-height: 32px !important;
  }
}

.role-detail-container .role-main {
  max-width: 1400px;
  margin: 0 auto;

  .role-info-card {
    margin-bottom: 24px;
  }

  .permissions-row {
    margin-bottom: 24px;
  }
}

/* 卡片样式统一 */
.role-detail-container .acl-panel {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border-color: #004d9a;
  }
}

/* 面板头部 - 左对齐布局 */
.role-detail-container .panel-header {
  padding: 16px 20px;
  background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
  border-radius: 8px 8px 0 0;
  color: white;

  .panel-header-left {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .panel-title {
    display: flex;
    align-items: center;
    margin: 0;
    font-size: 16px;
    font-weight: 600;
    color: white;
    flex-shrink: 0;

    i {
      margin-right: 8px;
      font-size: 18px;
      color: #fff;
    }

    .el-tag {
      margin-left: 8px;
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: white;
    }
  }

  .panel-actions {
    flex-shrink: 0;
  }
}

/* 面板内容区域 */
.role-detail-container .panel-content {
  padding: 20px;
  background: white;
  border-radius: 0 0 8px 8px;
}

/* 搜索输入框统一样式 */
.role-detail-container .search-input {
  width: 200px;

  /deep/ .el-input__inner {
    height: 32px;
    line-height: 32px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 6px;
    background: white;
    color: #333;
    font-size: 13px;
    transition: all 0.3s ease;

    &:focus {
      border-color: rgba(255, 255, 255, 0.8);
      background: white;
      box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.2);
    }

    &::placeholder {
      color: #999;
      font-size: 12px;
    }
  }

  /deep/ .el-input__prefix {
    color: #666;
  }

  /deep/ .el-input__suffix {
    color: #666;
  }
}

.role-detail-container .mini-search {
  width: 180px;
}

/* 角色信息表单样式 */
.role-detail-container .role-info-card {
  /deep/ .el-form-item__label {
    color: #004d9a;
    font-weight: 600;
    font-size: 14px;
  }

  .search-input {
    width: 300px;

    /deep/ .el-input__inner {
      height: 32px;
      line-height: 32px;
      border: 2px solid #e4e7ed;
      background: white;

      &:focus {
        border-color: #004d9a;
        box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.1);
      }

      /* 禁用状态样式 - 角色代码输入框 */
      &:disabled {
        background-color: #ebeef5 !important;
        border-color: #c0c4cc !important;
        color: #606266 !important;
        cursor: not-allowed !important;
        opacity: 1 !important;
        font-weight: 500;

        &::placeholder {
          color: #a8abb2 !important;
        }
      }
    }
  }
}

/* 树形控件优化 */
.role-detail-container .tree-node-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 4px 0;
  font-size: 14px;
  color: #333;
}

/* 价格树形节点样式 - 优化查看按钮布局和间距 */
.role-detail-container .price-tree-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 8px; /* 增加上下和左右间距 */
  margin: 2px 0; /* 增加节点间距 */
  border-radius: 6px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 77, 154, 0.02);
  }

  .price-node-content {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0; /* 确保文本可以正确截断 */

    .price-node-label {
      color: #333;
      font-size: 14px;
      font-weight: 500;
      user-select: none;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .price-node-actions {
    display: flex;
    align-items: center;
    margin-left: 16px; /* 增加左边距 */
    flex-shrink: 0; /* 防止按钮被压缩 */

    .view-btn {
      padding: 6px 12px; /* 适中的内边距 */
      font-size: 12px;
      color: #004d9a;
      background: rgba(0, 77, 154, 0.08);
      border: 1px solid rgba(0, 77, 154, 0.2);
      border-radius: 4px;
      transition: all 0.3s ease;
      font-weight: 500;
      min-height: 26px; /* 稍微减小高度 */
      min-width: 50px; /* 设置最小宽度确保按钮不会太小 */
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
        color: white;
        border-color: #004d9a;
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 77, 154, 0.3);
      }

      &:active {
        transform: translateY(0);
        box-shadow: 0 1px 4px rgba(0, 77, 154, 0.2);
      }

      i {
        margin-right: 4px;
        font-size: 12px;
      }
    }
  }
}

/* 优化功能权限查看按钮的布局和间距 */
.role-detail-container .function-tree-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 8px 6px; /* 增加内边距 */
  margin: 1px 0; /* 增加节点间距 */
  border-radius: 4px;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(0, 77, 154, 0.02);

    .node-actions {
      opacity: 1; /* hover时保持完全不透明 */

      .el-button {
        transform: translateY(-1px);
        box-shadow: 0 2px 6px rgba(0, 77, 154, 0.2) !important;
      }
    }
  }

  .node-content {
    display: flex;
    align-items: center;
    flex: 1;
    min-width: 0; /* 确保内容可以正确截断 */

    .node-label {
      margin-right: 8px;
      color: #333;
      font-size: 14px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex: 1;
    }

    .el-tag {
      font-size: 11px;
      height: 20px;
      line-height: 18px;
      margin-left: 8px;
      flex-shrink: 0; /* 防止标签被压缩 */
    }
  }

  .node-actions {
    display: flex;
    align-items: center;
    opacity: 1; /* 修复：默认显示，不隐藏 */
    transition: opacity 0.3s ease;
    margin-left: 12px; /* 增加左边距 */
    flex-shrink: 0; /* 防止按钮被压缩 */

    .el-button {
      padding: 5px 10px !important; /* 统一按钮内边距 */
      font-size: 12px !important;
      margin-left: 6px; /* 按钮之间的间距 */
      min-height: 26px !important; /* 统一按钮高度 */
      min-width: 45px !important; /* 设置最小宽度 */
      border-radius: 4px !important;
      transition: all 0.3s ease !important;

      /* 编辑按钮样式 */
      &.el-button--text {
        color: #004d9a !important;
        background: rgba(0, 77, 154, 0.08) !important;
        border: 1px solid rgba(0, 77, 154, 0.2) !important;

        &:hover {
          background: linear-gradient(
            135deg,
            #004d9a 0%,
            #0066cc 100%
          ) !important;
          color: white !important;
          border-color: #004d9a !important;
          transform: translateY(-1px);
          box-shadow: 0 2px 6px rgba(0, 77, 154, 0.3) !important;
        }

        &:active {
          transform: translateY(0);
        }
      }
    }
  }
}

/* 树形组件全局样式优化 - 适配截图中的系统选择树 */
/deep/ .el-tree {
  background: transparent;

  .el-tree-node {
    &:focus > .el-tree-node__content {
      background-color: rgba(0, 77, 154, 0.08);
      color: #004d9a;
    }
  }

  .el-tree-node__content {
    height: 38px;
    line-height: 38px;
    padding: 0 12px;
    border-radius: 6px;
    transition: all 0.2s ease;
    font-size: 14px;
    color: #333;
    position: relative;

    &:hover {
      background-color: rgba(0, 77, 154, 0.05);
      color: #004d9a;
      box-shadow: 0 2px 4px rgba(0, 77, 154, 0.1);
    }

    &.is-current {
      background-color: rgba(0, 77, 154, 0.1);
      color: #004d9a;
      font-weight: 500;

      &::before {
        content: "";
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 20px;
        background: #004d9a;
        border-radius: 2px;
      }
    }
  }

  .el-tree-node__expand-icon {
    color: #666;
    font-size: 14px;
    margin-right: 8px;
    transition: all 0.2s ease;
    width: 18px;
    height: 18px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 3px;

    &.expanded {
      transform: rotate(90deg);
      background-color: rgba(0, 77, 154, 0.1);
      color: #004d9a;
    }

    &:hover {
      color: #004d9a;
      background-color: rgba(0, 77, 154, 0.08);
    }

    &.is-leaf {
      color: transparent;
      cursor: default;
      background: none;

      &:hover {
        background: none;
      }
    }
  }

  .el-tree-node__label {
    font-size: 14px;
    color: inherit;
    font-weight: inherit;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    flex: 1;
    padding-left: 4px;
    user-select: none;
  }

  .el-checkbox {
    margin-right: 12px;

    .el-checkbox__input {
      &.is-checked .el-checkbox__inner {
        background-color: #004d9a !important;
        border-color: #004d9a !important;

        &:after {
          border-color: #fff !important;
        }
      }

      &.is-indeterminate .el-checkbox__inner {
        background-color: #004d9a !important;
        border-color: #004d9a !important;

        &:before {
          background-color: #fff !important;
        }
      }

      .el-checkbox__inner {
        width: 18px !important;
        height: 18px !important;
        border-radius: 4px !important;
        border: 2px solid #dcdfe6 !important;
        transition: all 0.3s ease !important;
        background: white !important;

        &:hover {
          border-color: #004d9a !important;
          box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.15) !important;
        }

        &:after {
          width: 5px !important;
          height: 9px !important;
          border-width: 2px !important;
          left: 5px !important;
          top: 1px !important;
          border-color: #fff !important;
        }
      }
    }

    .el-checkbox__label {
      color: inherit;
      font-size: 14px;
      font-weight: inherit;
      display: none; /* 隐藏复选框自带的label，使用树节点的label */
    }
  }

  /* 当前页面专用复选框样式覆盖，确保主题色一致性 */
  /deep/ .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: #004d9a !important;
    border-color: #004d9a !important;
  }

  /deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner {
    background-color: #004d9a !important;
    border-color: #004d9a !important;
  }

  /deep/ .el-checkbox__inner:hover {
    border-color: #004d9a !important;
  }

  /* 更强的样式覆盖 - 针对当前角色详情页面 */
  .role-detail-container {
    /deep/ .el-checkbox {
      .el-checkbox__input {
        &.is-checked {
          .el-checkbox__inner {
            background-color: #004d9a !important;
            border-color: #004d9a !important;

            &:after {
              border-color: #ffffff !important;
            }
          }

          + .el-checkbox__label {
            color: #004d9a !important;
          }
        }

        &.is-indeterminate {
          .el-checkbox__inner {
            background-color: #004d9a !important;
            border-color: #004d9a !important;

            &:before {
              background-color: #ffffff !important;
            }
          }
        }

        .el-checkbox__inner {
          border-color: #dcdfe6 !important;

          &:hover {
            border-color: #004d9a !important;
          }
        }
      }

      &:hover .el-checkbox__input:not(.is-checked):not(.is-indeterminate) {
        .el-checkbox__inner {
          border-color: #004d9a !important;
        }
      }
    }
  }

  /* 树形层级缩进优化 */
  .el-tree-node__children {
    overflow: visible;
    padding-left: 0;
  }

  .el-tree-node:first-child > .el-tree-node__content {
    margin-top: 4px;
  }

  .el-tree-node:last-child > .el-tree-node__content {
    margin-bottom: 4px;
  }

  /* 层级指示线（可选） */
  .el-tree-node__children .el-tree-node__content {
    position: relative;

    &:before {
      content: "";
      position: absolute;
      left: 8px;
      top: -19px;
      width: 1px;
      height: 38px;
      background: #e4e7ed;
      z-index: -1;
    }

    &:after {
      content: "";
      position: absolute;
      left: 8px;
      top: 18px;
      width: 12px;
      height: 1px;
      background: #e4e7ed;
      z-index: -1;
    }
  }

  .el-tree-node__children
    .el-tree-node:last-child
    > .el-tree-node__content:before {
    height: 19px;
  }
}

/* 底部操作栏 */
.role-detail-container .acl-footer {
  position: fixed;
  bottom: 10px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: white;
  border-top: 1px solid #e4e7ed;
  box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.1);
  margin: 0 10px 0 10px;
  border-radius: 8px;
  z-index: 1000;

  .el-button {
    height: 42px;
    padding: 12px 24px;
    font-size: 14px;
    font-weight: 600;
    border-radius: 6px;
    transition: all 0.3s ease;

    &.el-button--primary {
      background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
      border: none;

      &:hover {
        background: linear-gradient(135deg, #003d7a 0%, #0052a3 100%);
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0, 77, 154, 0.3);
      }
    }

    &.el-button--default {
      background: white;
      border: 2px solid #e4e7ed;
      color: #666;

      &:hover {
        border-color: #004d9a;
        color: #004d9a;
        transform: translateY(-1px);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      }
    }
  }
}

/* 加载和空状态样式 */
.role-detail-container .loading-container,
.role-detail-container .empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 200px;
  color: #999;
  font-size: 14px;

  i {
    font-size: 48px;
    margin-bottom: 16px;
    color: #ddd;
  }

  .el-icon {
    font-size: 48px;
    margin-bottom: 16px;
    color: #ddd;

    i {
      font-size: 48px;
      margin: 0;
    }
  }

  span {
    color: #999;
    font-size: 14px;
  }
}

.role-detail-container .loading-container {
  i,
  .el-icon {
    color: #004d9a;
    animation: rotating 2s linear infinite;
  }
}

@keyframes rotating {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Element UI 对话框样式优化 - 项目标准方案 */
/deep/ .el-dialog__wrapper {
  background-color: rgba(0, 0, 0, 0.65);
  backdrop-filter: blur(8px);
}

/deep/ .el-dialog {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 30px 100px rgba(0, 0, 0, 0.3);
  max-height: 90vh;
  overflow-y: auto;

  .el-dialog__header {
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
    color: white;
    padding: 28px;
    position: sticky;
    top: 0;
    z-index: 10;
    box-shadow: 0 4px 20px rgba(0, 77, 154, 0.2);

    .el-dialog__title {
      color: white;
      font-weight: 600;
      font-size: 20px;
      display: flex;
      align-items: center;
      letter-spacing: 0.5px;

      &::before {
        content: "🔍";
        margin-right: 12px;
        font-size: 22px;
        filter: brightness(1.2) contrast(1.1);
      }
    }

    .el-dialog__close {
      color: white;
      font-size: 22px;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.15);
      transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: rgba(255, 255, 255, 0.25);
        transform: rotate(90deg) scale(1.05);
        box-shadow: 0 4px 12px rgba(255, 255, 255, 0.2);
      }
    }
  }

  .el-dialog__body {
    padding: 10px;
    max-height: calc(95vh - 160px);
    overflow-y: auto;
    background: #f8f9fa;

  }

  .el-dialog__footer {
    padding: 24px 28px;
    background: #fff;
    border-top: 1px solid #e4e7ed;
    position: sticky;
    bottom: 0;
    z-index: 10;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.05);

    .el-button {
      height: 42px;
      border-radius: 8px;
      font-weight: 500;
      padding: 0 24px;
      font-size: 15px;
      transition: all 0.3s ease;

      &.el-button--primary {
        background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
        border: none;

        &:hover {
          background: linear-gradient(135deg, #003d7a 0%, #0052a3 100%);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 77, 154, 0.3);
        }
      }
    }
  }
}

@keyframes dialogEnhancedSlideIn {
  0% {
    transform: scale(0.85);
    opacity: 0;
  }
  60% {
    transform: scale(1.02);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

/* 新增完美居中动画 */
@keyframes dialogPerfectCenter {
  0% {
    transform: translate(-50%, -50%) scale(0.85);
    opacity: 0;
  }
  60% {
    transform: translate(-50%, -50%) scale(1.02);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

/* 响应式对话框居中 - 适配不同屏幕尺寸 */
@media (max-width: 768px) {
  /deep/ .el-dialog {
    width: 95%;
    max-height: 90vh;
    transform: translate(-50%, -50%) scale(0.9);
    animation: dialogPerfectCenterMobile 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)
      forwards;
  }

  /deep/ .el-dialog__wrapper {
    padding: 10px;
  }
}

@keyframes dialogPerfectCenterMobile {
  0% {
    transform: translate(-50%, -50%) scale(0.8);
    opacity: 0;
  }
  60% {
    transform: translate(-50%, -50%) scale(0.95);
  }
  100% {
    transform: translate(-50%, -50%) scale(0.9);
    opacity: 1;
  }
}

/* 大屏幕优化 */
@media (min-width: 1600px) {
  /deep/ .el-dialog {
    width: 70%;
    max-width: 1200px;
  }
}

/* 折叠面板样式优化 */
.user-el-dialog-div {
  max-height: 60vh;
  overflow: auto;

  /deep/ .el-collapse {
    border: none;
  }

  /deep/ .el-collapse-item {
    margin-bottom: 16px;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  /deep/ .el-collapse-item__header {
    font-weight: 600;
    color: white;
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
    border: none;
    border-radius: 0;
    padding: 16px 20px;
    font-size: 15px;
    transition: all 0.3s ease;

    &:hover {
      background: linear-gradient(135deg, #003d7a 0%, #0052a3 100%);
      transform: translateY(-1px);
    }

    .el-collapse-item__arrow {
      color: white;
      font-weight: bold;
      margin: 0 8px 0 0;
    }
  }

  /deep/ .el-collapse-item__wrap {
    border: none;
    background: white;
  }

  /deep/ .el-collapse-item__content {
    padding: 20px;
    background: white;
    border: none;
    color: #333;
    line-height: 1.6;

    > div {
      padding: 8px 0;
      border-bottom: 1px solid #f0f0f0;
      font-size: 14px;

      &:last-child {
        border-bottom: none;
      }

      &:hover {
        background: #f8f9fa;
        padding: 8px 12px;
        border-radius: 4px;
        transition: all 0.2s ease;
      }
    }

    h4 {
      color: #004d9a;
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 12px 0;
      padding: 0 0 8px 0;
      border-bottom: 2px solid #004d9a;
      position: relative;

      &::after {
        content: "";
        position: absolute;
        bottom: -2px;
        left: 0;
        width: 30px;
        height: 2px;
        background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
      }
    }

    > div > div {
      padding-left: 16px;
      color: #666;
      font-size: 13px;
      position: relative;

      &::before {
        content: "•";
        position: absolute;
        left: 0;
        color: #004d9a;
        font-weight: bold;
      }
    }
  }
}

/* 用户横向布局样式 */
.user-horizontal-layout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px;
  max-height: 280px;
  overflow-y: auto;
}

.user-card {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 160px;
  height: 36px;
  position: relative;

  &:hover {
    border-color: #004d9a;
    box-shadow: 0 2px 8px rgba(0, 77, 154, 0.15);
    transform: translateY(-1px);
    background: rgba(0, 77, 154, 0.02);
  }

  &.user-card--checked {
    border-color: #004d9a;
    background: linear-gradient(
      135deg,
      rgba(0, 77, 154, 0.08) 0%,
      rgba(0, 102, 204, 0.05) 100%
    );
    box-shadow: 0 1px 4px rgba(0, 77, 154, 0.2);

    &:hover {
      background: linear-gradient(
        135deg,
        rgba(0, 77, 154, 0.12) 0%,
        rgba(0, 102, 204, 0.08) 100%
      );
    }

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 3px;
      height: 100%;
      background: linear-gradient(180deg, #004d9a 0%, #0066cc 100%);
      border-radius: 6px 0 0 6px;
    }
  }

  .user-checkbox {
    margin-right: 8px;
    flex-shrink: 0;
  }

  .user-info {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;

    .user-name {
      font-size: 13px;
      font-weight: 600;
      color: #333;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.2;
    }

    .user-id {
      display: none; /* 隐藏用户ID，突出人名 */
    }
  }

  .user-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 8px;
    flex-shrink: 0;

    i {
      color: white;
      font-size: 10px;
    }
  }
}

/* 用户横向布局的复选框样式 */
.user-horizontal-layout .user-checkbox {
  /deep/ .el-checkbox__input {
    .el-checkbox__inner {
      width: 16px !important;
      height: 16px !important;
      border: 2px solid #004d9a !important;

      &:hover {
        border-color: #004d9a !important;
        box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.1) !important;
      }
    }

    &.is-checked .el-checkbox__inner {
      background-color: #004d9a !important;
      border-color: #004d9a !important;
    }
  }
}

/* 角色详情页面专用复选框主题色样式 - 不影响其他界面 */

/* 选中状态 - 最高优先级 */
.role-detail-container
  .role-detail-tree
  .el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner,
.role-detail-container
  .role-detail-checkbox.el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner,
.role-detail-tree
  .el-tree-node
  .el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner {
  background-color: #004d9a !important;
  border-color: #004d9a !important;
}

/* 半选状态 - 最高优先级，确保完全覆盖 Element UI 默认样式 */
.role-detail-container
  .role-detail-tree
  .el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-container
  .role-detail-checkbox.el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-tree
  .el-tree-node
  .el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-container
  .el-tree
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-container
  .user-horizontal-layout
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-container .el-checkbox__input.is-indeterminate .el-checkbox__inner,
.role-detail-container
  *
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner,
.role-detail-tree .el-checkbox__input.is-indeterminate .el-checkbox__inner,
.role-detail-checkbox .el-checkbox__input.is-indeterminate .el-checkbox__inner {
  background: #004d9a !important;
  background-color: #004d9a !important;
  border-color: #004d9a !important;
  /* 额外确保半选标记为白色 */
  &::before {
    background: #ffffff !important;
    background-color: #ffffff !important;
  }
}

/* 确保勾选标记颜色正确 */
.role-detail-container
  .role-detail-tree
  .el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner::after,
.role-detail-container
  .role-detail-checkbox.el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner::after,
.role-detail-tree
  .el-tree-node
  .el-checkbox
  .el-checkbox__input.is-checked
  .el-checkbox__inner::after {
  border-color: #ffffff !important;
}

/* 确保半选状态标记颜色正确 - 扩展覆盖范围 */
.role-detail-container
  .role-detail-tree
  .el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-container
  .role-detail-checkbox.el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-tree
  .el-tree-node
  .el-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-container
  .el-tree
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-container
  .user-horizontal-layout
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-container
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-container
  *
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-tree
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before,
.role-detail-checkbox
  .el-checkbox__input.is-indeterminate
  .el-checkbox__inner::before {
  background-color: #ffffff !important;
  content: "" !important;
  position: absolute !important;
  display: block !important;
  background: #ffffff !important;
  width: 8px !important;
  height: 2px !important;
  border-radius: 1px !important;
  top: 50% !important;
  left: 50% !important;
  transform: translate(-50%, -50%) !important;
}

/* 悬停状态样式 */
.role-detail-container
  .role-detail-tree
  .el-checkbox
  .el-checkbox__input:not(.is-checked):not(.is-indeterminate)
  .el-checkbox__inner:hover,
.role-detail-container
  .role-detail-checkbox.el-checkbox
  .el-checkbox__input:not(.is-checked):not(.is-indeterminate)
  .el-checkbox__inner:hover,
.role-detail-tree
  .el-tree-node
  .el-checkbox
  .el-checkbox__input:not(.is-checked):not(.is-indeterminate)
  .el-checkbox__inner:hover {
  border-color: #004d9a !important;
  box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.15) !important;
}

/* 终极样式覆盖 - 确保所有复选框状态都应用主题色 */
.role-detail-container {
  /* 所有选中状态的复选框 */
  /deep/ .el-checkbox__input.is-checked .el-checkbox__inner {
    background-color: #004d9a !important;
    border-color: #004d9a !important;
  }

  /* 所有半选状态的复选框 */
  /deep/ .el-checkbox__input.is-indeterminate .el-checkbox__inner {
    background: #004d9a !important;
    background-color: #004d9a !important;
    border-color: #004d9a !important;

    &::before {
      background: #ffffff !important;
      background-color: #ffffff !important;
      width: 8px !important;
      height: 2px !important;
      border-radius: 1px !important;
      top: 50% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;
    }
  }

  /* 所有勾选标记 */
  /deep/ .el-checkbox__input.is-checked .el-checkbox__inner::after {
    border-color: #ffffff !important;
  }

  /* 悬停状态 */
  /deep/
    .el-checkbox__input:not(.is-checked):not(.is-indeterminate)
    .el-checkbox__inner:hover {
    border-color: #004d9a !important;
  }
}

/* 弹窗内容区域增强样式 */
.user-el-dialog-div {
  .dialog-section-header {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 16px 20px;
    background: linear-gradient(
      135deg,
      rgba(0, 77, 154, 0.05) 0%,
      rgba(0, 102, 204, 0.02) 100%
    );
    border-radius: 8px;
    margin-bottom: 16px;
    font-weight: 600;
    color: #004d9a;
    font-size: 14px;

    i {
      font-size: 16px;
      color: #004d9a;
    }
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    color: #999;

    i {
      font-size: 48px;
      margin-bottom: 12px;
      color: #ddd;
    }

    p {
      margin: 0;
      font-size: 14px;
      color: #999;
    }
  }
}

/* 弹窗用户卡片网格布局 - 与主界面一致 */
.modal-user-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.modal-user-card {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 8px 12px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  width: 160px;
  height: 36px;
  position: relative;

  &:hover {
    border-color: #004d9a;
    box-shadow: 0 2px 8px rgba(0, 77, 154, 0.15);
    transform: translateY(-1px);
    background: rgba(0, 77, 154, 0.02);
  }

  /* 选中状态样式（为未来扩展预留） */
  &.modal-user-card--checked {
    border-color: #004d9a;
    background: linear-gradient(
      135deg,
      rgba(0, 77, 154, 0.08) 0%,
      rgba(0, 102, 204, 0.05) 100%
    );
    box-shadow: 0 1px 4px rgba(0, 77, 154, 0.2);

    &:hover {
      background: linear-gradient(
        135deg,
        rgba(0, 77, 154, 0.12) 0%,
        rgba(0, 102, 204, 0.08) 100%
      );
    }

    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 3px;
      height: 100%;
      background: linear-gradient(180deg, #004d9a 0%, #0066cc 100%);
      border-radius: 6px 0 0 6px;
    }
  }

  .modal-user-avatar {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 8px;
    flex-shrink: 0;

    i {
      font-size: 10px;
      color: white;
    }
  }

  .modal-user-info {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    height: 100%;

    .modal-user-name {
      font-size: 13px;
      font-weight: 600;
      color: #333;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.2;
    }

    .modal-user-code,
    .modal-user-dept {
      display: none; /* 隐藏次要信息，突出人名 */
    }
  }

  .modal-user-status {
    display: none; /* 隐藏状态标签，简化设计 */
  }
}

/* 角色详情样式 */
.role-details {
  padding: 20px;
  max-height: 400px;
  overflow-y: auto;
}

.role-detail-item {
  background: white;
  border: 1px solid #e4e7ed;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    border-color: #004d9a;
  }

  &:last-child {
    margin-bottom: 0;
  }
}

.role-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;

  .role-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    color: #004d9a;
    margin: 0;

    i {
      font-size: 20px;
      color: #004d9a;
    }
  }
}

.role-users {
  .role-users-header {
    font-size: 14px;
    color: #666;
    margin-bottom: 12px;
    font-weight: 500;
  }

  .role-user-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .role-user-tag {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border-radius: 16px;
    background: rgba(0, 77, 154, 0.08);
    border: 1px solid rgba(0, 77, 154, 0.2);
    color: #004d9a;
    font-size: 13px;

    i {
      font-size: 12px;
    }

    &:hover {
      background: rgba(0, 77, 154, 0.12);
      border-color: rgba(0, 77, 154, 0.3);
    }
  }
}

.no-users {
  padding: 16px 0;
  text-align: center;

  .no-users-text {
    color: #999;
    font-size: 14px;
    font-style: italic;
  }
}

/* 弹窗折叠面板增强 */
.user-el-dialog-div {
  /deep/ .el-collapse-item__header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    &::after {
      content: attr(title);
      display: none;
    }
  }

  /deep/ .el-collapse-item__content {
    padding: 0;
    background: #f8f9fa;

    /* 为嵌套的div元素添加背景色 */
    > div > div {
      background: linear-gradient(
        135deg,
        rgba(0, 77, 154, 0.08) 0%,
        rgba(0, 102, 204, 0.05) 100%
      ) !important;
      border: 1px solid #004d9a !important;
      border-radius: 6px !important;
      padding: 8px 12px !important;
      margin: 4px 8px !important;
      position: relative !important;
      transition: all 0.3s ease !important;

      /* 左侧选中标识 */
      &::before {
        content: "" !important;
        position: absolute !important;
        top: 0 !important;
        left: 0 !important;
        width: 3px !important;
        height: 100% !important;
        background: linear-gradient(180deg, #004d9a 0%, #0066cc 100%) !important;
        border-radius: 6px 0 0 6px !important;
      }

      &:hover {
        background: linear-gradient(
          135deg,
          rgba(0, 77, 154, 0.12) 0%,
          rgba(0, 102, 204, 0.08) 100%
        ) !important;
        box-shadow: 0 2px 8px rgba(0, 77, 154, 0.15) !important;
        transform: translateY(-1px) !important;
      }
    }
  }
}
</style>
