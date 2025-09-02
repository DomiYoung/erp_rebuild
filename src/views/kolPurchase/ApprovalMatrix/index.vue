<template>
  <div class="app-container padding-tabs kol_home">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item search">
        <div slot="searchHeader" class="promotion-date">
          <el-select
            v-model="listQuery.status"
            v-trim
            class="filter-item"
            clearable
            style="width: 150px;"
            placeholder="状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.action_flag"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-model="listQuery.matrix_code"
            v-trim
            placeholder="矩阵编号"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.matrix_name"
            v-trim
            placeholder="矩阵名称"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-model="listQuery.description"
            v-trim
            placeholder="备注"
            clearable
            filterable
            class="filter-item"
            style="width: 150px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" style="margin-left: 10px" class="searchButton">
          <div class="button">
            <el-button
              class="filter-item primary-btn"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            />
          </div>
          <div>
            <el-button
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-plus"
              @click="handleCreate"
            >
              创建
            </el-button>
          </div>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :height="tableHeight"
      :list="list"
      :total="total"
      :field-conf="fileConfig"
      :list-loading="listLoading"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="action" slot-scope="scope">
        <el-button
          size="mini"
          type="text"
          @click="handleView(scope.row)"
        >
          查看详情
        </el-button>
      </template>
    </CommonTable>

    <!-- 右键菜单 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item
          size="mini"
          icon="el-icon-view"
          @click.native="handleView(activeTableRow)"
        >
          <span>查看详情</span>
        </el-dropdown-item> -->
        <el-dropdown-item
          size="mini"
          icon="el-icon-setting"
          @click.native="handleFieldManagement(activeTableRow)"
        >
          <span>字段管理</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-data-analysis"
          @click.native="handleDataManagement(activeTableRow)"
        >
          <span>数据管理</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import commonMixin from '@/utils/mixins/commonMixin.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { parseTime } from '@/utils/index'
import { GetFlowMatrixPageList } from '@/api/shortcut'

export default {
  name: 'ApprovalMatrix',
  components: {
    AdvancedSearch,
    CommonTable,
    Contextmenu
  },
  mixins: [commonMixin, resizableTableMixin],
  data() {
    return {
      listQuery: {
        matrix_name: '',
        matrix_code: '',
        type: '',
        status: '',
        description: '',
        create_user_name: '',
        update_user_name: '',
        create_time_start: '',
        create_time_end: '',
        update_time_start: '',
        update_time_end: '',
        page_no: 1,
        page_size: 50
      },
      baseInfo: {
        statusOptions: [],
        typeOptions: []
      },
      exportFlag: false,
      list: [],
      total: 0,
      listLoading: false,
      fileConfig: {},
      activeTableRow: {} // 当前右键点击的行数据
    }
  },
  created() {
    // 获取列表
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    // 初始数据
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('action_flag,FlowMatrixFieldType,FlowMatrixFieldDatasourceType') || {}
    },

    // 获取列表
    async getList() {
      const res = await GetFlowMatrixPageList(this.listQuery)
      const { res_status_code, res_content } = res.data
      if (res_status_code === '0') {
        const { data_list, total_count, field_conf } = res_content
        this.list = data_list || []
        this.fileConfig = field_conf || {}
        this.total = total_count || 0
        this.listLoading = false
      } else {
        this.listLoading = false
      }
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 创建
    handleCreate() {
      this.$router.push({
        name: 'ApprovalMatrixDetail',
        query: {
          type: 1, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          backPath: this.$route.path
        }
      })
    },

    // 查看详情
    handleView(row) {
      this.$router.push({
        name: 'ApprovalMatrixDetail',
        query: {
          id: row.id,
          type: 3, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          backPath: this.$route.path
        }
      })
    },

    // 字段管理
    handleFieldManagement(row) {
      this.$router.push({
        name: 'ApprovalMatrixDetail',
        query: {
          id: row.id,
          type: 3,
          t: +new Date()
        }
      })
    },

    // 数据管理
    handleDataManagement(row) {
      this.$router.push({
        name: 'ApprovalBusinessDetail',
        query: {
          id: row.id,
          type: 2,
          t: +new Date()
        }
      })
    },

    // 右键菜单操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

<style lang="scss" scoped>
.loading-div {
  width: 97.5%;
  position: absolute;
}

::v-deep .cell .el-button+.el-button {
  margin-left: 4px;
}
</style>
