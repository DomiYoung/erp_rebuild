<template>
  <!-- 选择查询 -->
  <div>
    <div class="app-container">
      <div v-if="(multipleSelection && multipleSelection.length < 1) || referenceType" class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim
              v-model="listQuery.param_name"
              placeholder="组名"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.param_code"
              placeholder="查询code"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.tips"
              placeholder="tips"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            />
            <div v-if="referenceType < 2">
              <el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                icon="el-icon-plus"
                @click="handleCreater(0)"
              >新建</el-button
              ><el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                icon="el-icon-plus"
                @click="handleCreater(1)"
              >新建子级</el-button
              >
            </div>
          </div>
          <!-- 表格得查询条件 -->
          <div slot="searchList" class="filter-container"></div>
        </AdvancedSearch>
      </div>
      <el-row v-if="multipleSelection && multipleSelection.length > 0 && !referenceType" type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="left-choose-container">
            <i class="el-icon-close cp" @click="closeFloatHeader"></i>
          </div>
          <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
          <div class="opr-button-container">
            <el-button v-waves size="mini" class="hasIcon-btn" round type="default" icon="el-icon-s-promotion" @click="createPage">创建页面</el-button>
          </div>
        </el-col>
      </el-row>
      <el-table
        v-loading="listLoading"
        ref="groupTable"
        key="0"
        :data="list"
        :height="referenceType ? '50vh' : '72vh'"
        :tree-props="{
          children: 'categorylists',
          hasChildren: 'hasChildren'
        }"
        :row-class-name="rowClassNameFun"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        row-key="category_code"
        default-expand-all
        header-cell-class-name="headerstyle2"
        @row-contextmenu="openMenu"
        @header-dragend="handleDragent"
        @header-contextmenu="openHeaderMenu"
        @select-all="selectAllFun"
        @select="selectFun"
        @selection-change="handleSelectionChange"
      >
        <el-table-column
          :selectable="selectable"
          type="selection"
          width="35"
        />
        <template v-for="(item,index) in fieldConf.field_list">
          <el-table-column
            v-if="item.field_code=='icon'"
            :label="item.field_name"
            :key="index"
            :prop="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width?item.field_width:''"
            sortable>
            <template slot-scope="scope">
              <div class="fx">
                <span>{{ scope.row.icon }}</span>
                <svg-icon
                  v-if="scope.row.icon"
                  :class-name="scope.row.icon"
                  :icon-class="scope.row.icon"
                  class="fz-ll color444"
                />
              </div>
            </template>
          </el-table-column>
          <el-table-column v-else :label="item.field_name" :sortable="item.is_sort> 0" :fixed="item.freeze_type == '' ? false : item.freeze_type" :show-overflow-tooltip="item.show_tooltip > 0" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span v-if="item.field_type=='time'">{{ parseTime(scope.row[item.field_code]) }}</span>
              <span v-else>{{ scope.row[item.field_code] }}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <HeaderContextmenu
        ref="headerMenu"
        :method="fieldConf.function_method"
        @refresh="getList"
      />
      <pagination
        v-if="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
      <Contextmenu
        ref="menu"
        :offset-x="0"
        :offset-y="referenceType ? -20 : 0"
      >
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-edit"
            @click.native="handleEdit(activeTableRow)"
          >
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item
            size="mini"
            icon="el-icon-delete"
            @click.native="handleDel(activeTableRow)"
          >
            <span>删除</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <!-- 新增父级弹窗 -->
    <el-dialog
      :title="title"
      :visible.sync="dialogFormVisible1"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="500px"
    >
      <el-form
        ref="send"
        :model="formdata"
        :rules="rules"
        label-position="right"
        label-width="90px"
      >
        <el-form-item label="组件name" prop="category_code">
          <el-input
            v-trim
            v-model="formdata.category_code"
            placeholder="组件name 如：add"
          />
        </el-form-item>
        <el-form-item label="组件label" prop="category_label">
          <el-input
            v-trim
            v-model="formdata.category_label"
            placeholder="组件label 如：新增按钮"
          />
        </el-form-item>
        <el-form-item label="组件icon" prop="icon">
          <el-select
            v-trim
            v-model="formdata.icon"
            filterable
            placeholder="选择icon"
          >
            <el-option
              v-for="item in iconsMap"
              :key="item"
              :label="item"
              :value="item"
            >
              <svg-icon :class-name="item" :icon-class="item" class="fz-ll" />
              <span>{{ item }}</span>
            </el-option>
          </el-select>
          <svg-icon
            v-if="formdata.icon"
            :class-name="formdata.icon"
            :icon-class="formdata.icon"
            class="fz-ll color444"
          />
        </el-form-item>
        <el-form-item label="排序号" prop="category_sort">
          <el-input
            v-trim
            v-model="formdata.category_sort"
            type="number"
            placeholder="排序号"
          />
        </el-form-item>
        <el-form-item label="tips" prop="tips">
          <el-input
            v-trim
            v-model="formdata.tips"
            :autosize="{ minRows: 2, maxRows: 4 }"
            type="textarea"
            placeholder="tips"
            clearable
          />
        </el-form-item>
        <!-- <el-form-item>
          <el-checkbox v-trim v-model="formdata.is_roletoIT"
            >默认给IT部-开发配上权限</el-checkbox
          >
        </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button
          :loading="subLoading"
          type="primary"
          @click="submitApply1()"
        >保存</el-button
        >
      </div>
    </el-dialog>
    <!-- 新增子级 -->
    <el-dialog
      :title="title"
      :visible.sync="dialogFormVisible2"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="500px"
    >
      <el-form
        ref="childForm"
        :model="formdata1"
        :rules="rules1"
        label-position="right"
        label-width="90px"
      >
        <el-form-item label="分组" prop="category_id">
          <el-select
            v-trim
            v-model="formdata1.category_id"
            placeholder="分组"
            filterable
            class="w100"
          >
            <el-option
              v-for="item in grouplist"
              :key="item.id"
              :label="item.category_label"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="组件name" prop="function_name">
          <el-input
            v-trim
            v-model="formdata1.function_name"
            placeholder="组件name 如：add"
          />
        </el-form-item>
        <el-form-item label="组件label" prop="controller_label">
          <el-input
            v-trim
            v-model="formdata1.controller_label"
            placeholder="组件label 如：新增按钮"
          />
        </el-form-item>
        <el-form-item label="组件icon" prop="icon">
          <el-select
            v-trim
            v-model="formdata1.icon"
            filterable
            placeholder="选择icon"
          >
            <el-option
              v-for="item in iconsMap"
              :key="item"
              :label="item"
              :value="item"
            >
              <svg-icon :class-name="item" :icon-class="item" class="fz-ll" />
              <span>{{ item }}</span>
            </el-option>
          </el-select>
          <svg-icon
            v-if="formdata1.icon"
            :class-name="formdata1.icon"
            :icon-class="formdata1.icon"
            class="fz-ll color444"
          />
        </el-form-item>
        <el-form-item label="排序号" prop="function_sort">
          <el-input
            v-trim
            v-model="formdata1.function_sort"
            type="number"
            placeholder="排序号"
          />
        </el-form-item>
        <el-form-item label="tips" prop="tips">
          <el-input
            v-trim
            v-model="formdata1.tips"
            :autosize="{ minRows: 2, maxRows: 4 }"
            type="textarea"
            placeholder="tips"
            clearable
          />
        </el-form-item>
        <el-form-item>
          <el-checkbox
            v-trim
            v-model="formdata1.is_roletoIT"
          >默认给IT部-开发配上权限</el-checkbox
          >
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button
          :loading="subLoading"
          type="primary"
          @click="submitApply2()"
        >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import icons from './requireIcons'
import {
  GetSearchViewChartList,
  GetCategoryCollectionList,
  AddReportCategory,
  AddReportCategoryDetail,
  UpdateReportCategory,
  DeleteReportCategory,
  UpdateReportCategoryDetail,
  DeleteReportCategoryDetail,
  GetReportCategoryDetail,
  GetCategoryMasterDataList
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { deepClone, parseTime } from '@/utils/index'
import HeaderContextmenu from '@/components/HeaderContextmenu'

export default {
  name: 'Subgroup',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Pagination,
    HeaderContextmenu
  },
  directives: {
    waves
  },
  props: {
    dialogFormVisible: {
      type: Boolean,
      default: false
    },
    referenceType: {
      type: [String, Number],
      default: 0 // 0分组查询页面 1自定义配置选择查询 2引用分组
    },
    combId: {
      type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      activeTableRow: {},
      fieldConf: {},
      iconsMap: icons,
      dialogFormVisible1: false,
      dialogFormVisible2: false,
      formdata: {
        category_label: '',
        category_code: Math.random()
          .toString(36)
          .substr(2),
        icon: '',
        category_sort: '',
        tips: ''
      },
      formdata1: {
        category_id: '',
        controller_label: '',
        function_name: Math.random()
          .toString(36)
          .substr(2),
        icon: '',
        is_roletoIT: true,
        function_sort: '',
        tips: ''
      },
      rules: {
        category_label: [
          {
            required: true,
            message: '请输入组件label',
            trigger: ['change', 'blur']
          }
        ],
        category_code: [
          {
            required: true,
            message: '请输入组件name',
            trigger: ['change', 'blur']
          }
        ],
        category_sort: [
          {
            required: true,
            message: '请输入排序号',
            trigger: ['change', 'blur']
          }
        ]
      },
      rules1: {
        category_id: [
          { required: true, message: '请选择分组', trigger: 'change' }
        ],
        icon: [{ required: true, message: '请选择icon', trigger: 'change' }],
        controller_label: [
          {
            required: true,
            message: '请输入组件label',
            trigger: ['change', 'blur']
          }
        ],
        function_name: [
          {
            required: true,
            message: '请输入组件name',
            trigger: ['change', 'blur']
          }
        ],
        function_sort: [
          {
            required: true,
            message: '请输入排序号',
            trigger: ['change', 'blur']
          }
        ]
      },
      baseInfo: {},
      addType: null,
      subLoading: false,
      title: '',
      multipleSelection: [],
      grouplist: [],
      type: 0
    }
  },
  watch: {
    dialogFormVisible: {
      handler(val) {
        if (val) {
          this.listQuery = {}
          this.listQuery.page_no = 1
          this.getList()
        }
      }
    }
  },
  mounted() {
    this.getList()
    this.referenceType < 2 && this.getInfo()
  },
  methods: {
    parseTime,
    deepClone,
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      this.referenceType != 2 && this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    selectable(row, index) {
      if (this.referenceType == 1) {
        if (row.categorylists) {
          return false
        } else {
          return true
        }
      } else {
        return true
      }
    },
    // 初始化数据
    initData(data) {
      data.forEach((item) => {
        item.isSelect = false // 默认为不选中
        if (item.categorylists && item.categorylists.length) {
          item.categorylists.forEach(c => {
            this.$set(c, 'parentId', item.category_code)
            this.$set(c, 'tab_name', item.category_label)
          })
          this.initData(item.categorylists)
        }
      })
    },
    selectFun(selection, row) {
      this.setRowIsSelect(row)
    },
    setRowIsSelect(row) {
      // 当点击父级点复选框时，当前的状态可能为未知状态，所以当前行状态设为false并选中，即可实现子级点全选效果
      if (row.isSelect === '') {
        row.isSelect = false
        this.$refs.groupTable.toggleRowSelection(row, true)
      }
      row.isSelect = !row.isSelect
      const that = this

      function selectAllChildrens(data) {
        data && data.forEach((item) => {
          item.isSelect = row.isSelect
          that.$refs.groupTable.toggleRowSelection(item, row.isSelect)
          if (item.categorylists && item.categorylists.length) {
            selectAllChildrens(item.categorylists)
          }
        })
      }

      function getSelectStatus(selectStatuaArr, data) {
        data && data.forEach((childrenItem) => {
          selectStatuaArr.push(childrenItem.isSelect)
          if (childrenItem.categorylists && childrenItem.categorylists.length) {
            getSelectStatus(selectStatuaArr, childrenItem.categorylists)
          }
        })
        return selectStatuaArr
      }
      function getLevelStatus(row) {
        // 如果当前节点的parantId =0 并且有子节点，则为1
        // 如果当前节点的parantId !=0 并且子节点没有子节点 则为3
        if (!row.parentId) {
          if (row.categorylists && row.categorylists.length) {
            return 1
          } else {
            return 4
          }
        } else {
          if (!row.categorylists || !row.categorylists.length) {
            return 3
          } else {
            return 2
          }
        }
      }
      let result = {}
      // 获取明确的节点
      function getExplicitNode(data, parentId) {
        data && data.forEach((item) => {
          if (item.category_code == parentId) {
            result = item
          }
          if (item.categorylists && item.categorylists.length) {
            getExplicitNode(item.categorylists, parentId)
          }
        })
        return result
      }
      function operateLastLeve(row) {
        // 操作的是子节点  1、获取父节点  2、判断子节点选中个数，如果全部选中则父节点设为选中状态，如果都不选中，则为不选中状态，如果部分选择，则设为不明确状态
        let selectStatuaArr = []
        const item = getExplicitNode(that.list, row.parentId)
        selectStatuaArr = getSelectStatus(selectStatuaArr, item.categorylists)
        if (
          selectStatuaArr.every((selectItem) => {
            return selectItem == true
          })
        ) {
          item.isSelect = true
          that.$refs.groupTable && that.$refs.groupTable.toggleRowSelection(item, true)
        } else if (
          selectStatuaArr.every((selectItem) => {
            return selectItem == false
          })
        ) {
          item.isSelect = false
          that.$refs.groupTable && that.$refs.groupTable.toggleRowSelection(item, false)
        } else {
          item.isSelect = ''
        }
        // 则还有父级
        if (item.parentId) {
          operateLastLeve(item)
        }
      }
      // 判断操作的是子级点复选框还是父级点复选框，如果是父级点，则控制子级点的全选和不全选

      // 1、只是父级 2、既是子集，又是父级 3、只是子级
      const levelSataus = getLevelStatus(row)
      if (levelSataus == 1) {
        selectAllChildrens(row.categorylists)
      } else if (levelSataus == 2) {
        selectAllChildrens(row.categorylists)
        operateLastLeve(row)
      } else if (levelSataus == 3) {
        operateLastLeve(row)
      }
    },
    checkIsAllSelect() {
      this.oneProductIsSelect = []
      this.list.forEach((item) => {
        this.oneProductIsSelect.push(item.isSelect)
      })
      // 判断一级产品是否是全选.如果一级产品全为true，则设置为取消全选，否则全选
      const isAllSelect = this.oneProductIsSelect.every((selectStatusItem) => {
        return selectStatusItem == true
      })
      return isAllSelect
    },
    selectAllFun(selection) {
      const isAllSelect = this.checkIsAllSelect()
      this.list.forEach((item) => {
        item.isSelect = isAllSelect
        this.$refs.groupTable.toggleRowSelection(item, !isAllSelect)
        this.selectFun(selection, item)
      })
    },
    rowClassNameFun({ row }) {
      if (row.isSelect === '' && this.referenceType != 1) {
        return 'indeterminate'
      }
    },
    headerRowClassName({ row }) {
      const oneProductIsSelect = []
      this.list.forEach((item) => {
        oneProductIsSelect.push(item.isSelect)
      })
      if (oneProductIsSelect.includes('') && this.referenceType != 1) {
        return 'indeterminate'
      }
      return ''
    },

    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // let response
      // if (this.referenceType == 2) {
      //   // 引用分组 接口只查父级
      //   response = await GetCategoryMasterDataList({
      //     ...listQuery,
      //     ...tableListQuery,
      //     comb_id: this.combId,
      //     category_ids: this.ids
      //   })
      // } else {
      const response = await GetCategoryCollectionList({
        ...listQuery,
        ...tableListQuery
      })
      // }
      this.listLoading = false
      if (response.data.res_status_code == 0) {
        this.list = response.data.res_content.data_list
        this.initData(this.list)
        this.total = response.data.res_content.total_count
        this.fieldConf = response.data.res_content.field_conf || {}
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message
        })
      }
    },
    getInfo() {
      GetSearchViewChartList({}).then(response => {
        if (response.data.res_status_code == 0) {
          this.grouplist = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSelectionChangeAll(data) {
      // data && this.callbackData(data)
    },
    handleSelectionChange(data) {
      if (this.referenceType == 1) {
        if (data.length > 1) {
          this.$refs.groupTable.clearSelection()
          this.$refs.groupTable.toggleRowSelection(data[data.length - 1])
        }
        this.multipleSelection = [data[data.length - 1]]
      } else {
        data && this.callbackData(data)
      }
      this.$emit('getMulData', this.multipleSelection)
    },
    callbackData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      cpData.forEach(item => {
        if (item.categorylists && item.categorylists.length > 0) {
          item.categorylists.forEach(c => this.initMutipleSelection(c))
        } else {
          this.initMutipleSelection(item)
        }
      }
      )
      this.multipleSelection = this.unique(this.multipleSelection)
    },
    initMutipleSelection(item) {
      if (item.isSelect && item.parentId) {
        this.multipleSelection.push(item)
      }
    },
    // 数组去重
    unique(arr) {
      const res = new Map()
      return arr.filter(arr => !res.has(arr.category_code) && res.set(arr.category_code, 1))
    },
    // 新增
    handleCreater(type) {
      // type 0新增父级，1新增子级
      this.addType = type
      this.title = '新增'
      this.type = 0 // 新增
      if (this.addType == 0) {
        this.dialogFormVisible1 = true
      } else {
        this.dialogFormVisible2 = true
      }
      if (this.$refs['send']) {
        this.$refs['send'].resetFields()
        this.formdata = {
          category_label: '',
          category_code: Math.random()
            .toString(36)
            .substr(2),
          icon: '',
          category_sort: ''
        }
      }
      if (this.$refs['childForm']) {
        this.$refs['childForm'].resetFields()
        this.formdata1 = {
          category_id: '',
          controller_label: '',
          function_name: Math.random()
            .toString(36)
            .substr(2),
          icon: '',
          is_roletoIT: true,
          function_sort: ''
        }
      }
    },
    // 编辑
    handleEdit(row) {
      this.title = '编辑'
      this.type = 1 // 编辑
      if (row.categorylists) {
        this.addType = 0
        this.dialogFormVisible1 = true
        this.formdata = deepClone(row)
      } else {
        this.addType = 1
        this.dialogFormVisible2 = true
        GetReportCategoryDetail({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.formdata1 = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    // 删除
    handleDel(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(async() => {
          let response
          if (!row.categorylists) {
            // 删除子级
            response = await DeleteReportCategoryDetail({ id: row.id })
          } else {
            // 删除父级
            response = await DeleteReportCategory({ id: row.id })
          }

          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getList()
            this.getInfo()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    submitApply1() {
      this.$refs['send'].validate(async valid => {
        if (valid) {
          this.subLoading = true
          let response
          if (this.type == 0) {
            // 调用新增父级接口
            response = await AddReportCategory(this.formdata)
          } else if (this.type == 1) {
            // 编辑父级
            response = await UpdateReportCategory(this.formdata)
          }
          if (response.data.res_status_code == 0) {
            this.dialogFormVisible1 = false
            this.getList()
            this.getInfo()
            this.$message.success('保存成功')
          } else {
            this.$message.error(response.data.res_message)
          }
          this.subLoading = false
        }
      })
    },
    submitApply2() {
      this.$refs['childForm'].validate(async valid => {
        if (valid) {
          this.subLoading = true
          let response
          if (this.type == 0) {
            // 调用新增子级接口
            response = await AddReportCategoryDetail(this.formdata1)
          } else if (this.type == 1) {
            // 编辑子级
            response = await UpdateReportCategoryDetail(this.formdata1)
          }
          if (response.data.res_status_code == 0) {
            this.dialogFormVisible2 = false
            this.getList()
            this.getInfo()
            this.$message.success('保存成功')
          } else {
            this.$message.error(response.data.res_message)
          }
          this.subLoading = false
        }
      })
    },
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.multipleSelection = []
      this.$refs.groupTable.clearSelection()
    },
    createPage() {
      const ids = (this.multipleSelection.map(item => item.id)).join(',')
      this.$router.push({
        path: 'createPage',
        query: {
          ids: ids,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'customQuery'
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.fx {
  display: flex;
  justify-content: space-between;
}
.color8a {
  color: #8a8a8a;
}
/deep/ .el-table__body tr.current-row > td {
  background-color: #b8cfce !important;
}
/deep/ .indeterminate .el-checkbox__input .el-checkbox__inner {
  background-color: #4D939F !important;
  border-color: #4D939F !important;
  color: #fff !important;
}

/deep/ .indeterminate .el-checkbox__input.is-checked .el-checkbox__inner::after {
  transform: scale(0.5);
}

/deep/ .indeterminate .el-checkbox__input .el-checkbox__inner {
  background-color: #f2f6fc;
  border-color: #dcdfe6;
}
/deep/ .indeterminate .el-checkbox__input .el-checkbox__inner::after {
  border-color: #4D939F !important;
  background-color: #4D939F;
}
/deep/ .indeterminate th .el-checkbox__inner {
  display: none !important;
}

/deep/ .indeterminate .el-checkbox__input .el-checkbox__inner::after {
  content: "";
  position: absolute;
  display: block;
  background-color: #fff;
  height: 2px;
  transform: scale(0.5);
  left: 0;
  right: 0;
  top: 5px;
  width: auto !important;
}
/deep/ .indeterminate .el-checkbox__inner {
  display: block !important;
}

/deep/ .indeterminate .el-checkbox {
  display: block !important;
}

</style>
