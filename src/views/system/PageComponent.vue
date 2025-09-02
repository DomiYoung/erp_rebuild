<template>
  <div v-loading="listLoading" class="app-container pageComponent-container">
    <!-- 系统选择按钮组 -->
    <div class="system-tabs">
      <el-button
        v-for="item in supplier_flag"
        :key="item.value"
        :type="listQuery.supplier_flag === item.value ? 'primary' : 'default'"
        :icon="getSystemIcon(item.value)"
        class="system-btn"
        @click="switchSystem(item.value)"
      >
        {{ item.label }}
      </el-button>

      <!-- 搜索输入框 -->
      <el-input
        v-model="searchText"
        placeholder="搜索菜单名称..."
        prefix-icon="el-icon-search"
        clearable
        class="pageComponent-search-input"
        @input="handleSearch"
        @focus="onSearchFocus"
        @blur="onSearchBlur"
      />
    </div>

    <div class="content-wrapper">
      <!-- 左侧树结构 -->
      <div class="tree-container">
        <el-tree
          v-if="filteredList.length > 0"
          ref="tree"
          :data="filteredList"
          :highlight-current="true"
          :default-expand-all="true"
          :expand-on-click-node="false"
          :props="defaultProps"
          :filter-node-method="filterNode"
          node-key="id"
          name="系统架构"
          class="custom-tree"
        >
          <span slot-scope="{ node, data }" class="custom-tree-node">
            <span class="node-content">
              <i :class="getNodeIcon(data)" class="node-icon"></i>
              <span class="node-label">{{ node.label }}</span>
              <el-tag v-if="data.is_group === 'Y'" size="mini" type="success">页面</el-tag>
              <el-tag v-else-if="data.is_component === 'Y'" size="mini" type="info">组件</el-tag>
            </span>
            <span class="node-actions">
              <el-button v-if="data.levle === -1" type="primary" icon="el-icon-plus" size="small" @click="() => appendMenu(data)">
                新增/编辑大菜单
              </el-button>
              <el-button v-if="data.is_group ==='Y'" type="primary" icon="el-icon-plus" size="small" @click="() => appendPage(data)">
                新增/编辑子菜单
              </el-button>
              <el-button v-if="data.is_group==='N' && data.is_component === 'N'" type="primary" icon="el-icon-plus" size="small" @click="() => append(data)">
                新增
              </el-button>
              <el-button v-if="data.is_group==='N' && data.is_component === 'N'" type="danger" icon="el-icon-delete" size="small" @click="() => deletePage(data)">
                删除子菜单
              </el-button>
              <el-button v-if="data.is_group==='N' && data.is_component === 'Y'" type="primary" icon="el-icon-edit" size="small" @click="() => update(data)">
                编辑
              </el-button>
              <el-button v-if="(data.is_group==='N' && data.is_component === 'Y') || data.is_group==='Y'" type="danger" icon="el-icon-delete" size="small" @click="() => remove(data)">
                删除
              </el-button>
            </span>
          </span>
        </el-tree>
      </div>

      <!-- 右侧统计信息面板 -->
      <div class="statistics-panel">
        <div class="stats-header">
          <i class="el-icon-pie-chart"></i>
          <span>统计信息</span>
        </div>

        <div class="stats-overview">
          <div class="stat-item">
            <div class="stat-label">页面总数</div>
            <div class="stat-value primary">{{ statistics.pageCount }}</div>
          </div>
          <div class="stat-item">
            <div class="stat-label">组件总数</div>
            <div class="stat-value success">{{ statistics.componentCount }}</div>
          </div>
        </div>

        <div class="system-distribution">
          <div class="section-title">
            <i class="el-icon-s-data"></i>
            系统分布
          </div>
          <div class="distribution-list">
            <div
              v-for="item in systemDistribution"
              :key="item.system"
              class="distribution-item"
            >
              <span class="system-name">{{ item.label }}</span>
              <el-tag :type="getTagType(item.system)" size="mini">{{ item.count }}</el-tag>
            </div>
          </div>
        </div>

        <div class="level-distribution">
          <div class="section-title">
            <i class="el-icon-menu"></i>
            层级分布
          </div>
          <div class="level-list">
            <div class="level-item">
              <span>一级菜单</span>
              <span class="level-count">{{ statistics.level0 }}</span>
            </div>
            <div class="level-item">
              <span>二级页面</span>
              <span class="level-count">{{ statistics.level1 }}</span>
            </div>
            <div class="level-item">
              <span>三级组件</span>
              <span class="level-count">{{ statistics.level2 }}</span>
            </div>
            <div class="level-item">
              <span>四级页面</span>
              <span class="level-count">{{ statistics.level3 }}</span>
            </div>
            <div class="level-item">
              <span>五级组件</span>
              <span class="level-count">{{ statistics.level4 }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <el-dialog :title="type == 1 ? '新增' : '修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="500px" custom-class="pageComponent-dialog">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="组件name" prop="controller_label">
          <el-input v-model="formdata.controller_label" v-trim placeholder="组件name 如：add" />
        </el-form-item>
        <el-form-item label="组件label" prop="function_name">
          <el-input v-model="formdata.function_name" v-trim placeholder="组件label 如：新增按钮" />
        </el-form-item>
        <el-form-item label="组件icon" prop="icon">
          <el-select v-model="formdata.icon" v-trim filterable placeholder="选择icon">
            <el-option v-for="item in iconsMap" :key="item" :label="item" :value="item">
              <svg-icon :class-name="item" :icon-class="item" class="fz-ll" />
              <span>{{ item }}</span>
            </el-option>
          </el-select>
          <svg-icon v-if="formdata.icon" :class-name="formdata.icon" :icon-class="formdata.icon" class="fz-ll color444" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'编辑菜单'" :visible.sync="dialogPageVisible" :close-on-click-modal="false" :append-to-body="true" width="65%" custom-class="pageComponent-dialog">
      <div>
        <el-button class="fr" type="primary" @click="addNewPage">新增</el-button>
      </div>
      <el-table key="1" ref="table" :data="detailList" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label="页面名称" min-width="150" align="center" prop="function_name">
          <template slot-scope="scope">
            <el-input v-model="scope.row.function_name" v-trim type="text" />
          </template>
        </el-table-column>
        <el-table-column label="路由地址" min-width="300" align="left" prop="router_url">
          <template slot-scope="scope">
            <el-input v-model="scope.row.router_url" v-trim type="text" @input="scope.row.path = scope.row.router_url" />
          </template>
        </el-table-column>
        <el-table-column label="排序" min-width="120" sortable prop="order_by" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.order_by" v-trim type="text" />
          </template>
        </el-table-column>
        <el-table-column label="添加菜单/页面" prop="hidden" min-width="150" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.is_group" v-trim true-label="Y" false-label="N">是否添加菜单</el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="是否在侧边栏隐藏" prop="hidden" min-width="150" align="center">
          <template slot-scope="scope">
            <el-checkbox v-model="scope.row.hidden" v-trim :true-label="1" :false-label="0">是否在侧边栏隐藏</el-checkbox>
          </template>
        </el-table-column>
        <el-table-column label="组件名称" prop="name" min-width="250" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.name" v-trim type="text" />
          </template>
        </el-table-column>
        <el-table-column label="路由icon" prop="icon" min-width="150" align="center">
          <template slot-scope="scope">
            <el-select v-model="scope.row.icon" v-trim filterable placeholder="选择icon">
              <el-option v-for="item in iconsMap" :key="item" :label="item" :value="item">
                <svg-icon v-if="item" :class-name="item" :icon-class="item" class="fz-ll" />
                <span>{{ item }}</span>
              </el-option>
            </el-select>

          </template>
        </el-table-column>
        <el-table-column label="低代码配置" prop="low_code_config" min-width="150" align="center">
          <template slot-scope="scope">
            <!-- 1.5版本新增：低代码配置入口 -->
            <el-button
              v-waves
              class="filter-item"
              type="success"
              icon="el-icon-magic-stick"
              round
              @click="openLowCodeEditor(scope.row)"
            >
              json配置
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogPageVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplyDetailList()">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'编辑菜单'" :visible.sync="dialogMenuVisible" :close-on-click-modal="false" :append-to-body="true" width="65%" custom-class="pageComponent-dialog">
      <div>
        <el-button class="fr" type="primary" @click="appendNewMenu">新增</el-button>
      </div>
      <el-table key="1" ref="table" :data="detailList" border fit stripe highlight-current-row height="500" style="width: 100%;" header-cell-class-name="headerstyle">
        <el-table-column label="页面名称" min-width="150" align="center" prop="function_name">
          <template slot-scope="scope">
            <el-input v-model="scope.row.function_name" v-trim type="text" />
          </template>
        </el-table-column>

        <el-table-column label="组件名称" prop="name" min-width="250" align="center">
          <template slot-scope="scope">
            <el-input
              v-model="scope.row.name"
              v-trim
              type="text"
              @input="
                (scope.row.router_url = '/' + scope.row.name),
                (scope.row.path = '/' + scope.row.name)
              "
            />
          </template>
        </el-table-column>

        <el-table-column label="排序" min-width="120" sortable prop="order_by" align="center">
          <template slot-scope="scope">
            <el-input v-model="scope.row.order_by" v-trim type="text" />
          </template>
        </el-table-column>

        <el-table-column label="路由icon" prop="icon" min-width="150" align="center">
          <template slot-scope="scope">
            <el-select v-model="scope.row.icon" v-trim filterable placeholder="选择icon">
              <el-option v-for="item in iconsMap" :key="item" :label="item" :value="item">
                <svg-icon v-if="item" :class-name="item" :icon-class="item" class="fz-ll" />
                <span>{{ item }}</span>
              </el-option>
            </el-select>
          </template>
        </el-table-column>
      </el-table>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogMenuVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplyDetailList()">保存</el-button>
      </div>
    </el-dialog>

    <!-- 1.5版本新增：低代码配置对话框 -->
    <el-dialog
      :visible.sync="lowCodeDialogVisible"
      :close-on-click-modal="false"
      fullscreen
      :append-to-body="true"
      class="lowcode-dialog"
      :show-close="true"
      custom-class="fullscreen-clean-dialog pageComponent-lowcode-dialog"
    >
      <ConfigEditor v-if="lowCodeDialogVisible" :route-data="activeRouteItem" />
    </el-dialog>
  </div>
</template>
<script>
import {
  GetAllFunctions,
  AddPageFunction,
  UpdatePageFunction,
  DeletePageFunction,
  GetFunctionByParentID,
  SaveFunctionInfo,
  DeleteFunction
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import permission from '@/directive/permission/index.js' // 权限判断指令
// import checkPermission from '@/utils/permission' // 权限判断函数 - 暂未使用
import icons from './requireIcons'
import ConfigEditor from '@/components/LowCodeComponents/v1.5/core/ConfigEditor.vue' // 1.5版本低代码配置编辑器
export default {
  name: 'PageComponent',
  directives: { permission, waves },
  components: {
    ConfigEditor
  },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      iconsMap: icons,
      listLoading: false,
      supplier_flag: [
        { label: 'coco', value: '3' },
        { label: 'oak', value: '2' },
        { label: 'poplar', value: '1' },
        { label: 'maple', value: '4' },
        { label: 'MCN', value: '5' },
        { label: 'ChatGPT', value: '6' },
        { label: 'BI', value: '7' }
      ],
      list: [],
      filteredList: [],
      searchText: '',
      listQuery: {
        supplier_flag: '2',
        role_code: ''
      },
      defaultProps: {
        children: 'children',
        label: 'function_name'
      },
      type: 1,
      filterText: '',
      dialogFormVisible: false,
      formdata: {},
      parent: {},
      detailList: [],
      dialogPageVisible: false,
      dialogMenuVisible: false,
      activeItem: {},
      lowCodeDialogVisible: false,
      activeRouteItem: {}
    }
  },
  computed: {
    rules: function() {
      const rules = {}
      return rules
    },
    statistics() {
      const stats = {
        pageCount: 0,
        componentCount: 0,
        level0: 0,
        level1: 0,
        level2: 0,
        level3: 0,
        level4: 0
      }

      const countNodes = (nodes) => {
        nodes.forEach(node => {
          if (node.is_group === 'Y') {
            stats.pageCount++
          } else if (node.is_component === 'Y') {
            stats.componentCount++
          }

          switch (node.levle) {
          case 0:
            stats.level0++
            break
          case 1:
            stats.level1++
            break
          case 2:
            stats.level2++
            break
          case 3:
            stats.level3++
            break
          case 4:
            stats.level4++
            break
          }

          if (node.children && node.children.length > 0) {
            countNodes(node.children)
          }
        })
      }

      countNodes(this.filteredList)
      return stats
    },
    systemDistribution() {
      const distribution = {}

      this.supplier_flag.forEach(system => {
        distribution[system.value] = {
          system: system.value,
          label: system.label,
          count: 0
        }
      })

      const countBySystem = (nodes, currentSystem) => {
        nodes.forEach(node => {
          const nodeSystem = node.supplier_flag || currentSystem
          if (distribution[nodeSystem]) {
            distribution[nodeSystem].count++
          }

          if (node.children && node.children.length > 0) {
            countBySystem(node.children, nodeSystem)
          }
        })
      }

      countBySystem(this.filteredList, this.listQuery.supplier_flag)
      return Object.values(distribution).filter(item => item.count > 0)
    }
  },
  watch: {
    list: {
      handler(newList) {
        // 当数据源发生变化时，重新执行搜索过滤
        this.handleSearch()
      },
      immediate: true,
      deep: true
    }
  },

  created() {
    this.getList()
  },
  mounted() {
    // 初始化搜索框状态
    this.updateSearchInputState()
  },
  methods: {
    getList() {
      this.listLoading = true
      GetAllFunctions(this.listQuery).then(response => {
        this.listLoading = false
        if (Number(response.data.res_status_code) === 0) {
          this.list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSearch() {
      // 清除之前的选中状态
      if (this.$refs.tree) {
        this.$refs.tree.setCurrentKey(null)
      }

      // 如果没有数据源，直接返回
      if (!this.list || this.list.length === 0) {
        this.filteredList = []
        this.updateSearchInputState()
        return
      }

      // 如果没有搜索关键词，显示全部数据
      if (!this.searchText || this.searchText.trim() === '') {
        this.filteredList = this.list
        this.updateSearchInputState()
        return
      }

      // 用于收集匹配的节点ID
      const matchedNodeIds = []

      // 执行过滤逻辑
      const filterNodes = (nodes) => {
        return nodes.reduce((filtered, node) => {
          const nodeMatches = node.function_name && node.function_name.toLowerCase().includes(this.searchText.toLowerCase())
          let filteredChildren = []

          if (node.children && node.children.length > 0) {
            filteredChildren = filterNodes(node.children)
          }

          if (nodeMatches || filteredChildren.length > 0) {
            // 如果当前节点匹配，记录其ID
            if (nodeMatches && node.id) {
              matchedNodeIds.push(node.id)
            }

            filtered.push({
              ...node,
              children: filteredChildren
            })
          }

          return filtered
        }, [])
      }

      this.filteredList = filterNodes(this.list)
      this.updateSearchInputState()

      // 如果有匹配的节点，自动定位到第一个匹配项
      if (matchedNodeIds.length > 0) {
        this.$nextTick(() => {
          this.highlightFirstMatch(matchedNodeIds[0])
        })
      }
    },
    updateSearchInputState() {
      // 更新搜索框状态
      this.$nextTick(() => {
        const searchInput = document.querySelector('.pageComponent-search-input')
        if (searchInput) {
          if (this.searchText && this.searchText.trim()) {
            searchInput.classList.add('has-content')
          } else {
            searchInput.classList.remove('has-content')
          }
        }
      })
    },
    onSearchFocus() {
      // 搜索框获得焦点时的动效处理
      const searchInput = document.querySelector('.pageComponent-search-input')
      if (searchInput) {
        searchInput.classList.add('search-focused')
      }
    },
    onSearchBlur() {
      // 搜索框失去焦点时的动效处理和查询执行
      const searchInput = document.querySelector('.pageComponent-search-input')
      if (searchInput) {
        searchInput.classList.remove('search-focused')
      }
      // 在失去焦点时执行搜索
      this.handleSearch()
    },
    highlightFirstMatch(nodeId) {
      // 自动定位到第一个匹配的节点
      if (this.$refs.tree && nodeId) {
        try {
          // 设置当前选中的节点
          this.$refs.tree.setCurrentKey(nodeId)

          // 滚动到可视区域
          const targetNode = this.$refs.tree.getNode(nodeId)
          if (targetNode && targetNode.$el) {
            targetNode.$el.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            })
          }
        } catch (error) {
          console.warn('自动定位节点失败:', error)
        }
      }
    },
    switchSystem(systemValue) {
      this.listQuery.supplier_flag = systemValue
      this.getList()
    },
    getSystemIcon(systemValue) {
      const iconMap = {
        '1': 'el-icon-s-platform',
        '2': 'el-icon-menu',
        '3': 'el-icon-coordinate',
        '4': 'el-icon-connection',
        '5': 'el-icon-share',
        '6': 'el-icon-chat-dot-round',
        '7': 'el-icon-data-analysis'
      }
      return iconMap[systemValue] || 'el-icon-menu'
    },
    getNodeIcon(data) {
      if (data.is_group === 'Y') {
        return 'el-icon-folder'
      } else if (data.is_component === 'Y') {
        return 'el-icon-document'
      } else {
        return 'el-icon-files'
      }
    },
    getTagType(systemValue) {
      const typeMap = {
        '1': 'warning',
        '2': 'primary',
        '3': 'success',
        '4': 'info',
        '5': 'danger',
        '6': 'warning',
        '7': 'success'
      }
      return typeMap[systemValue] || 'info'
    },
    filterNode(value, data) {
      if (!value) return true
      return data.function_name && data.function_name.toLowerCase().indexOf(value.toLowerCase()) !== -1
    },
    append(data) {
      this.parent = data
      this.dialogFormVisible = true
      this.type = 1
    },
    update(data) {
      this.formdata = Object.assign(data, {})
      this.dialogFormVisible = true
      this.type = 2
    },
    remove(data) {
      this.formdata = Object.assign(data, {})
      this.formdata.function_id = this.formdata.id
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeletePageFunction(this.formdata).then(response => {
            if (Number(response.data.res_status_code) === 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    submitApply() {
      if (Number(this.type) === 1) {
        this.formdata.parent_id = this.parent.id
      }
      this.formdata.supplier_flag = this.listQuery.supplier_flag
      this.$refs['send'].validate(valid => {
        if (valid) {
          if (Number(this.type) === 1) {
            AddPageFunction(this.formdata).then(response => {
              if (Number(response.data.res_status_code) === 0) {
                this.dialogFormVisible = false
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            this.formdata.function_id = this.formdata.id
            UpdatePageFunction(this.formdata).then(response => {
              if (Number(response.data.res_status_code) === 0) {
                this.dialogFormVisible = false
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        }
      })
    },
    appendPage(data) {
      this.activeItem = data
      GetFunctionByParentID({
        parent_id: data.id,
        supplier_flag: this.listQuery.supplier_flag
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.dialogPageVisible = true
          this.detailList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    appendMenu(data) {
      this.activeItem = data
      GetFunctionByParentID({
        parent_id: 0,
        supplier_flag: this.listQuery.supplier_flag
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.dialogMenuVisible = true
          this.detailList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    addNewPage() {
      const item = {
        function_name: '',
        levle: 1,
        parent_id: this.activeItem.id,
        router_url: '',
        is_group: 'N',
        order_by: '',
        is_component: 'N',
        path: '',
        component: null,
        redirect: null,
        alwaysShow: false,
        hidden: false,
        name: '',
        icon: '',
        noCache: false,
        supplier_flag: this.listQuery.supplier_flag,
        delete_flag: '0',
        id: 0,
        deleted: 0
      }
      this.detailList.push(item)
    },
    appendNewMenu() {
      const item = {
        function_name: '',
        levle: 0,
        parent_id: 0,
        router_url: '',
        is_group: 'Y',
        order_by: '',
        is_component: 'N',
        path: '',
        component: 'Layout',
        redirect: 'noredirect',
        alwaysShow: '1',
        hidden: '0',
        name: '',
        icon: '',
        noCache: false,
        supplier_flag: this.listQuery.supplier_flag,
        delete_flag: '0',
        id: 0,
        deleted: 0
      }
      this.detailList.push(item)
    },
    submitApplyDetailList() {
      let flag = false
      this.detailList.forEach(element => {
        if (
          element.function_name === '' ||
          element.router_url === '' ||
          element.order_by === '' ||
          element.name === '' ||
          element.icon === ''
        ) {
          flag = true
        }
      })
      if (flag) {
        return this.$message({
          type: 'error',
          message: '请填写完整'
        })
      }
      SaveFunctionInfo(this.detailList).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          this.dialogPageVisible = false
          this.dialogMenuVisible = false
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    deletePage(data) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteFunction({ id: data.id }).then(response => {
            if (Number(response.data.res_status_code) === 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },

    // 1.5版本新增：智能打开最适合的低代码组件
    openLowCodeEditor(routeData) {
      this.activeRouteItem = routeData

      // 当前：直接打开ConfigManager
      this.lowCodeDialogVisible = true
    },

    // 智能组件推荐（预留接口）
    getSmartComponentRecommendation(routeData) {
      try {
        // 这里可以集成智能组件选择器
        // import smartComponentSelector from '@/utils/lowcode/SmartComponentSelector.js'

        // const userContext = {
        //   permissions: this.getUserPermissions(),
        //   experience: this.getUserExperience(),
        //   preferences: this.getUserPreferences()
        // }

        // const actionContext = {
        //   action: 'edit',
        //   hasExistingConfig: this.hasExistingConfigForRoute(routeData),
        //   configCount: this.getConfigCount(),
        //   routeData: routeData
        // }

        // 如果启用智能推荐，可以返回：
        // return smartComponentSelector.getSmartRecommendation(userContext, actionContext)

        // 当前返回 null 表示未启用智能推荐
        // return
      } catch (error) {
        // eslint-disable-next-line no-unreachable
        console.error('[PageComponent] 智能推荐失败:', error)
      }
    },

    // 辅助方法
    getUserPermissions() {
      // 从用户信息获取权限
      return ['developer'] // 示例
    },

    getUserExperience() {
      // 从用户行为分析获取经验等级
      return 'medium' // 示例
    },

    getUserPreferences() {
      // 从用户设置获取偏好
      return { interface: 'standard' } // 示例
    },

    hasExistingConfigForRoute(routeData) {
      // 检查是否已有配置
      return false // 示例
    },

    getConfigCount() {
      // 获取配置总数
      return 0 // 示例
    }
  }
}
</script>

<style scoped>
.pageComponent-container.app-container {
  min-height: 100vh;
  padding: 20px;
  background: #fafbfc;
    background-image: radial-gradient(circle, #004d9a 1px, transparent 1px);
    background-size: 20px 20px;
    background-position: 0 0, 10px 10px;
}

/* 搜索容器样式 */
.pageComponent-container .search-container {
  margin-bottom: 20px;
  display: flex;
  justify-content: center;
}

.pageComponent-container .search-input {
  width: 400px;
  max-width: 100%;
}

.pageComponent-container .search-input .el-input__inner {
  border-radius: 25px;
  height: 40px;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e4e7ed;
}

.pageComponent-container .search-input .el-input__inner:focus {
  border-color: #409eff;
  box-shadow: 0 2px 12px rgba(64, 158, 255, 0.2);
}

/* 系统选择按钮组样式 */
.pageComponent-container .system-tabs {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.pageComponent-container .system-btn {
  border-radius: 20px;
  padding: 8px 20px;
  font-weight: 500;
  transition: all 0.3s ease;
  border: 2px solid #dcdfe6;
}

.pageComponent-container .system-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.pageComponent-container .system-btn.el-button--primary {
  background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
  border: none;
  color: white;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
}

/* 搜索框样式和动效 */
.pageComponent-container {
  .pageComponent-search-input {
    width: 200px;
    margin-left: 8px;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

    .el-input__inner {
      height: 32px !important;
      line-height: 32px !important;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.8);
      border: 2px solid #004d9a;
      font-size: 13px;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      padding-left: 35px;
      padding-right: 12px;
    }

    /deep/.el-input__prefix {
      left: 8px;
      top: 50%;
      transform: translateY(-50%);

      .el-input__icon {
        color: #666;
        font-size: 16px;
        transition: all 0.3s ease;
      }
    }

    /deep/ .el-input__suffix {
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
    }

    /* 悬停状态 - 添加主题色变色效果 */
    &:hover {
      width: 260px;

      /deep/ .el-input__inner {
        background: white;
        border-color: #004d9a;
        box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.1);

        &::placeholder {
          color: #999;
        }
      }

      /deep/ .el-input__prefix .el-input__icon {
        color: #004d9a;
        transform: scale(1.1);
      }
    }

    /* 聚焦状态 */
    &.search-focused {
      width: 260px;

      /deep/ .el-input__inner {
        background: white;
        border-color: #004d9a;
        box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.15);

        &::placeholder {
          color: #999;
        }
      }

      /deep/ .el-input__prefix .el-input__icon {
        color: #004d9a;
        transform: scale(1.1);
      }
    }
  }

  /* 当输入框有内容时保持展开状态 */
  .pageComponent-search-input.has-content {
    width: 260px;

    /deep/ .el-input__inner {
      background: white;
      border-color: #004d9a;

      &::placeholder {
        color: #999;
      }
    }

    /deep/ .el-input__prefix .el-input__icon {
      color: #004d9a;
    }
  }
}

/* 内容包装器 */
.pageComponent-container .content-wrapper {
  display: flex;
  gap: 24px;
  align-items: flex-start;
}

/* 树容器样式 */
.pageComponent-container .tree-container {
  flex: 1;
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e7ed;
}

/* 自定义树样式 */
.pageComponent-container .custom-tree {
  font-size: 14px;
}

.pageComponent-container .custom-tree .el-tree-node__content {
  height: 40px;
  border-radius: 8px;
  margin-bottom: 4px;
  transition: all 0.3s ease;
}

.pageComponent-container .custom-tree .el-tree-node__content:hover {
  background: #f0f9ff;
  transform: translateX(4px);
}

.pageComponent-container .custom-tree-node {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  font-size: 14px;
}

.pageComponent-container .node-content {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pageComponent-container .node-icon {
  font-size: 16px;
  color: #909399;
}

.pageComponent-container .node-label {
  font-weight: 500;
  color: #303133;
}

.pageComponent-container .node-actions {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.pageComponent-container .custom-tree-node:hover .node-actions {
  opacity: 1;
}

.pageComponent-container .node-actions .el-button {
  margin-left: 4px;
  padding: 4px 8px;
  font-size: 12px;
}

/* 统计面板样式 */
.pageComponent-container .statistics-panel {
  width: 320px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border: 1px solid #e4e7ed;
  overflow: hidden;
}

.pageComponent-container .stats-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
}

.pageComponent-container .stats-header i {
  font-size: 18px;
}

/* 概览统计 */
.pageComponent-container .stats-overview {
  padding: 20px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  border-bottom: 1px solid #f0f0f0;
}

.pageComponent-container .stat-item {
  text-align: center;
  padding: 16px;
  border-radius: 8px;
  background: #f8f9fa;
  transition: all 0.3s ease;
}

.pageComponent-container .stat-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.pageComponent-container .stat-label {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}

.pageComponent-container .stat-value {
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.pageComponent-container .stat-value.primary {
  color: #409eff;
}

.pageComponent-container .stat-value.success {
  color: #67c23a;
}

/* 分布统计 */
.pageComponent-container .system-distribution,
.pageComponent-container .level-distribution {
  padding: 20px;
}

.pageComponent-container .system-distribution {
  border-bottom: 1px solid #f0f0f0;
}

.pageComponent-container .section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.pageComponent-container .section-title i {
  color: #909399;
}

.pageComponent-container .distribution-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pageComponent-container .distribution-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  background: #fafafa;
  transition: background-color 0.3s ease;
}

.pageComponent-container .distribution-item:hover {
  background: #f0f9ff;
}

.pageComponent-container .system-name {
  font-size: 13px;
  color: #606266;
}

.pageComponent-container .level-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.pageComponent-container .level-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  background: #fafafa;
  font-size: 13px;
}

.pageComponent-container .level-item:hover {
  background: #f0f9ff;
}

.pageComponent-container .level-count {
  background: #e1f3d8;
  color: #529b2e;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  min-width: 24px;
  text-align: center;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .pageComponent-container .content-wrapper {
    flex-direction: column;
  }

  .pageComponent-container .statistics-panel {
    width: 100%;
  }

  .pageComponent-container .stats-overview {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  }
}

@media (max-width: 768px) {
  .pageComponent-container .system-tabs {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 8px;
  }

  .pageComponent-container .system-btn {
    flex-shrink: 0;
  }

  .pageComponent-container .search-input {
    width: 100%;
  }

  .pageComponent-container .tree-container {
    padding: 16px;
  }
}

/* 1.5版本低代码对话框样式 */
.pageComponent-container .lowcode-dialog {
  .el-dialog__header {
    background: linear-gradient(90deg, #409eff 0%, #67c23a 100%);
    color: white;
  }

  .el-dialog__title {
    color: white;
    font-weight: 600;
  }

  .el-dialog__headerbtn .el-dialog__close {
    color: white;
  }

  .el-dialog__body {
    padding: 0;
    height: calc(100vh - 60px);
  }

  .CodeMirror {
    height: calc(100vh - 260px)
  }
}

/* 全屏清洁对话框样式 */
.pageComponent-container :deep(.fullscreen-clean-dialog) {
  .el-dialog__header {
    display: none;
  }

  .el-dialog__body {
    padding: 0;
    height: 100vh;
  }
}

/* 动画效果 */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.pageComponent-container .tree-container,
.pageComponent-container .statistics-panel {
  animation: fadeInUp 0.6s ease-out;
}

/* 滚动条样式 */
.pageComponent-container ::-webkit-scrollbar {
  width: 6px;
}

.pageComponent-container ::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.pageComponent-container ::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.pageComponent-container ::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>

<!-- 主题色样式和优化 -->
<style lang="scss" scoped>
/* 主题色定义 */
:root {
  --theme-color: #004d9a;
  --theme-color-light: rgba(0, 77, 154, 0.1);
  --theme-color-lighter: rgba(0, 77, 154, 0.05);
}

/* 树组件展开箭头优化 */
.pageComponent-container {
  .custom-tree {
    /deep/ .el-tree-node__expand-icon {
      font-size: 16px !important;
      color: #004d9a !important;
      font-weight: bold;
      transition: all 0.3s ease;

      &:hover {
        color: #0066cc !important;
        transform: scale(1.2);
      }

      &.expanded {
        transform: rotate(90deg) !important;
        color: #004d9a !important;
      }

      &.is-leaf {
        color: transparent !important;
      }
    }

    /* 树节点样式优化 */
    /deep/ .el-tree-node__content {
      height: 40px;
      line-height: 40px;
      border-radius: 6px;
      margin: 2px 0;
      transition: all 0.3s ease;

      &:hover {
        background-color: rgba(0, 77, 154, 0.08) !important;
        box-shadow: 0 2px 8px rgba(0, 77, 154, 0.15);
        transform: translateY(-1px);

        /* 树节点文字在悬停时变为主题色 */
        .custom-tree-node {
          .node-content {
            .node-label {
              color: #004d9a !important;
              font-weight: 500;
            }

            .node-icon {
              color: #004d9a !important;
            }
          }
        }
      }
    }

    /* 当前选中节点 */
    /deep/ .el-tree-node__content.is-current {
      background-color: rgba(0, 77, 154, 0.1) !important;
      color: #004d9a !important;
      font-weight: 600;
    }
  }

  /* 自定义树节点样式增强 */
  .custom-tree-node {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;

    .node-content {
      display: flex;
      align-items: center;
      flex: 1;

      .node-icon {
        margin-right: 8px;
        font-size: 16px;
        color: #666;
        transition: color 0.3s ease;
      }

      .node-label {
        margin-right: 8px;
        font-size: 14px;
        color: #333;
        transition: all 0.3s ease;
      }

      .el-tag {
        margin-left: 4px;
        font-size: 11px;
        height: 20px;
        line-height: 18px;
      }
    }
  }
  .node-actions {
    display: flex;
    gap: 4px;
    align-items: center;

    .el-button {
      padding: 4px 8px !important;
      border-radius: 4px !important;
      font-size: 12px !important;
      font-weight: 500 !important;

      &.el-button--primary {
        background: #004d9a !important;
        border-color: #004d9a !important;
        color: white !important;

        &:hover {
          background: #0066cc !important;
          border-color: #0066cc !important;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 77, 154, 0.3);
        }
      }

      &.el-button--danger {
        background: #f56c6c !important;
        border-color: #f56c6c !important;
        color: white !important;

        &:hover {
          background: #f78989 !important;
          border-color: #f78989 !important;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(245, 108, 108, 0.3);
        }
      }
    }
  }

  /* 系统选择按钮组优化 */
  .system-tabs {
    .el-button {
      &.el-button--primary {
        background: #004d9a !important;
        border-color: #004d9a !important;

        &:hover {
          background: #0066cc !important;
          border-color: #0066cc !important;
        }
      }
    }
  }

  /* 搜索输入框样式 */
  .search-input {
    /deep/ .el-input__inner {
      height: 32px !important;
      line-height: 32px !important;
      border: 2px solid #e4e7ed;
      border-radius: 6px;
      transition: all 0.3s ease;

      &:focus {
        border-color: #004d9a !important;
        box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.1) !important;
      }
    }
  }
}

/* 弹窗样式优化 - 只作用于PageComponent页面的弹窗 */
/deep/ .pageComponent-dialog {
  border-radius: 8px;
  box-shadow: 0 8px 32px rgba(0, 77, 154, 0.15);

  .el-dialog__header {
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%) !important;
    color: white;
    border-radius: 8px 8px 0 0;
    padding: 16px 20px;

    .el-dialog__title {
      color: white !important;
      font-weight: 600;
      font-size: 16px;
    }

    .el-dialog__headerbtn {
      .el-dialog__close {
        color: white !important;
        font-size: 18px;

        &:hover {
          color: rgba(255, 255, 255, 0.8) !important;
          transform: rotate(90deg);
          transition: all 0.3s ease;
        }
      }
    }
  }

  .el-dialog__body {
    background: #fafbfc;
    padding: 20px;

    /* 弹窗头部新增按钮样式 */
    .fr {
      margin-bottom: 16px;

      &.el-button {
        padding: 10px 20px !important;
        font-size: 14px !important;
        font-weight: 600 !important;
        border-radius: 6px !important;

        &.el-button--primary {
          background: #004d9a !important;
          border-color: #004d9a !important;
          box-shadow: 0 2px 4px rgba(0, 77, 154, 0.2);

          &:hover {
            background: #0066cc !important;
            border-color: #0066cc !important;
            box-shadow: 0 4px 12px rgba(0, 77, 154, 0.3);
            transform: translateY(-1px);
          }
        }
      }
    }

    /* 表单样式优化 */
    .el-form {
      .el-form-item {
        margin-bottom: 20px;

        .el-form-item__label {
          color: #004d9a !important;
          font-weight: 600;
          font-size: 14px;
        }

        .el-form-item__content {
          .el-input {
            .el-input__inner {
              height: 32px !important;
              line-height: 32px !important;
              border: 2px solid #e4e7ed;
              border-radius: 6px;
              transition: all 0.3s ease;
              font-size: 13px;

              &:focus {
                border-color: #004d9a !important;
                box-shadow: 0 0 0 2px rgba(0, 77, 154, 0.1) !important;
              }

              &::placeholder {
                color: #999;
                font-size: 12px;
              }
            }
          }

          .el-select {
            width: 100%;

            .el-input__inner {
              height: 32px !important;
              line-height: 32px !important;
            }
          }
        }
      }
    }

    /* 表格样式优化 */
    .el-table {
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);

      .el-table__header {
        th {
          background: linear-gradient(135deg, rgba(0, 77, 154, 0.08) 0%, rgba(0, 102, 204, 0.05) 100%) !important;
          color: #004d9a !important;
          font-weight: 600;
          font-size: 13px;
          border-bottom: 2px solid #004d9a;
        }
      }

      .el-table__body {
        tr {
          &:hover {
            background-color: rgba(0, 77, 154, 0.02) !important;
          }

          td {
            padding: 8px 0;

            .el-input {
              .el-input__inner {
                height: 28px !important;
                line-height: 28px !important;
                font-size: 12px;
                border: 1px solid #e4e7ed;

                &:focus {
                  border-color: #004d9a !important;
                }
              }
            }

            .el-select {
              .el-input__inner {
                height: 28px !important;
                line-height: 28px !important;
              }
            }

            .el-checkbox {
              .el-checkbox__label {
                font-size: 12px;
              }
            }

            /* 表格内按钮样式 */
            .el-button {
              padding: 6px 12px !important;
              font-size: 12px !important;
              border-radius: 4px !important;

              &.el-button--success {
                background: #67c23a !important;
                border-color: #67c23a !important;

                &:hover {
                  background: #85ce61 !important;
                  border-color: #85ce61 !important;
                  transform: translateY(-1px);
                  box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
                }
              }
            }
          }
        }
      }
    }
  }

  .el-dialog__footer {
    background: #fafbfc;
    padding: 16px 20px;
    text-align: right;
    border-radius: 0 0 8px 8px;
    border-top: 1px solid #e4e7ed;

    .dialog-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;

      .el-button {
        padding: 10px 20px !important;
        font-size: 14px !important;
        font-weight: 500 !important;
        border-radius: 6px !important;
        min-width: 80px;
        transition: all 0.3s ease;

        &:not(.el-button--primary) {
          background: #f5f5f5;
          border-color: #d9d9d9;
          color: #666;

          &:hover {
            background: #e6e6e6;
            border-color: #b3b3b3;
            color: #333;
          }
        }

        &.el-button--primary {
          background: #004d9a !important;
          border-color: #004d9a !important;
          box-shadow: 0 2px 4px rgba(0, 77, 154, 0.2);

          &:hover {
            background: #0066cc !important;
            border-color: #0066cc !important;
            box-shadow: 0 4px 12px rgba(0, 77, 154, 0.3);
            transform: translateY(-1px);
          }
        }
      }
    }

    /* 直接作用于弹窗底部按钮 */
    .el-button {
      padding: 10px 20px !important;
      font-size: 14px !important;
      font-weight: 500 !important;
      border-radius: 6px !important;
      min-width: 80px;
      transition: all 0.3s ease;

      &:not(.el-button--primary) {
        background: #f5f5f5;
        border-color: #d9d9d9;
        color: #666;

        &:hover {
          background: #e6e6e6;
          border-color: #b3b3b3;
          color: #333;
        }
      }

      &.el-button--primary {
        background: #004d9a !important;
        border-color: #004d9a !important;
        box-shadow: 0 2px 4px rgba(0, 77, 154, 0.2);

        &:hover {
          background: #0066cc !important;
          border-color: #0066cc !important;
          box-shadow: 0 4px 12px rgba(0, 77, 154, 0.3);
          transform: translateY(-1px);
        }
      }
    }
  }
}

/* 低代码对话框特殊样式 */
/deep/ .pageComponent-lowcode-dialog {
  .el-dialog__header {
    background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%) !important;
  }

  .el-dialog__wrapper {
    background: rgba(0, 77, 154, 0.1);
  }
}

/* 下拉选择框选项中的图标 */
.pageComponent-container {
  /deep/ .el-select-dropdown {
    .el-option {
      display: flex;
      align-items: center;
      gap: 8px;

      .svg-icon {
        color: #004d9a !important;
        font-size: 14px;
      }
    }
  }
}

/* 低代码对话框特殊样式 */
.pageComponent-container {
  /deep/ .lowcode-dialog {
    .el-dialog__header {
      background: linear-gradient(135deg, #004d9a 0%, #0066cc 100%) !important;
    }
  }
}

/* 全屏对话框优化 */
.pageComponent-container {
  /deep/ .fullscreen-clean-dialog {
    .el-dialog__wrapper {
      background: rgba(0, 77, 154, 0.1);
    }
  }
}
</style>
