<template>
  <!-- 页面列表 -->
  <div>
    <div class="app-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          :is-show-more="false"
          class="filter-item"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.function_name"
              placeholder="页面名称"
              clearable
              filterable
              class="filter-item"
              style="width: 180px;"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.create_user_name"
              placeholder="创建人"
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
            <div>
              <el-button
                v-waves
                class="filter-item primary-btn hasIcon-btn"
                round
                type="primary"
                icon="el-icon-plus"
                @click="handleCreater"
              >新建</el-button>
            </div>
          </div>
          <!-- 表格得查询条件 -->
          <div slot="searchList" class="filter-container"></div>
        </AdvancedSearch>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        key="0"
        :data="list"
        :tree-props="{
          children: 'combPagedetails',
          hasChildren: 'hasChildren'
        }"
        :row-key="getRowKey"
        :height="tableHeight"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        default-expand-all
        header-cell-class-name="headerstyle2"
        @row-contextmenu="openMenu"
        @header-dragend="handleDragent"
      >
        <el-table-column label="页面名称" prop="function_name" min-width="180"/>
        <el-table-column
          label="路由地址"
          prop="router_url"
          min-width="100"
        />
        <el-table-column label="icon" prop="icon" min-width="100">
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
        <el-table-column label="排序号" prop="order_by" width="60"/>
        <el-table-column
          label="创建人"
          prop="create_user_name"
          width="90"
        />
        <el-table-column label="创建时间" prop="create_time" width="150">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="更新人"
          prop="update_user_name"
          width="90"
        />
        <el-table-column label="更新时间" prop="update_time" width="150">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />

      <Contextmenu
        ref="menu"
        :offset-y="0"
        :offset-x="0"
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
  </div>
</template>

<script>
import icons from './requireIcons'
import {
  GetCombPageFunctionList,
  DeleteCombPageFunction
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { deepClone, parseTime } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'PageList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Pagination
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      list: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
      },
      activeTableRow: {},
      fieldConf: {},
      iconsMap: icons,
      baseInfo: {},
      type: 0
    }
  },
  watch: {
  },
  mounted() {
    this.getList()
    this.getInfo()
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
      row.is_master && this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetCombPageFunctionList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {},
    // 新增
    handleCreater() {
      this.$router.push({
        path: 'createPage',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backUrl: 'pageList'
        }
      })
    },
    // 编辑
    handleEdit(row) {
      this.$router.push({
        path: 'createPage',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          backUrl: 'pageList'
        }
      })
    },
    // 删除
    handleDel(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(async() => {
          const response = await DeleteCombPageFunction({ id: row.id })
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '删除成功!'
            })
            this.getList()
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
    getRowKey(row) {
      if (row.is_master) {
        return row.id
      } else {
        return row.function_name + row.comb_id
      }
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
</style>
