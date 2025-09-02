<template>
  <!-- 运费规则 -->
  <div class="redMan-accountBrandConf-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-input v-trim v-model="listQuery.rule_name" placeholder="规则名称" clearable filterable style="width: 200px;margin-right:10px" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate">新增</el-button>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :total="total" :list-query="listQuery" :list="list" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="create_time" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.create_time, '{y}-{m}-{d}') }}</span>
      </template>
      <template slot="update_time" slot-scope="slotProps">
        <span>{{ parseTime(slotProps.row.update_time, '{y}-{m}-{d}') }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <FreightRules ref="FreightRules" :rule-type="type" :rule-id="activeTableRow.id"/>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import FreightRules from './components/FreightRules'
import { parseTime } from '@/utils/index'
import { GetPostFeeRuleList } from '@/api/onlineCelebrity/redManAccountConf'
export default {
  name: 'RedManAccountFreightRules',
  components: { AdvancedSearch, Contextmenu, CommonTable, FreightRules },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      type: 'create'
    }
  },
  created() {
    // 获取信息
    this.getList()
  },
  methods: {
    parseTime,
    // 获取列表
    getList() {
      this.listLoading = true
      GetPostFeeRuleList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            if (this.$refs.commonTable) {
              this.$refs.commonTable.doLayout()
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    handleCreate() {
      this.type = 'create'
      this.$refs.FreightRules.handleVisible()
    },
    handleEdit(row) {
      this.type = 'edit'
      this.$refs.FreightRules.handleVisible()
    }
  }
}
</script>
