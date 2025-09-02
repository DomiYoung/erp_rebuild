<!-- 工作移交列表 -->
<template>
  <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" :close-on-click-modal="false" title="工作移交" width="600px">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.user_name" placeholder="请输入员工名称" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :list="list"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      field-conf-method="ERPAssistant.Api.Controllers.CelebPromoteController GetMediaCrewByLeader"
      is-show-index
      selection
      table-class-name="tableStyle2"
      header-cell-class-name="headerstyle2"
      height="40vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"
    />
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogTableVisible = false">取消</el-button>
      <el-button type="primary" @click="submitApply">确定</el-button>
    </div>
  </el-dialog>
</template>
<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import waves from '@/directive/waves' // Waves directive
import { parseTime, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'

export default {
  name: 'HandoverWork',
  components: {
    AdvancedSearch,
    CommonTable
  },
  directives: { waves },
  props: {
    package_ids: {
      type: String,
      default: ''
    },
    create_user_ids: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        user_name: ''
      }, // 搜索条件
      list: [],
      total: 0,
      fieldConf: {},
      listLoading: false,
      baseInfo: {},
      activeTableRow: {},
      multipleSelection: {}
    }
  },
  watch: {
    acceptObj: {
      handler(val) {
        if (val) {
          this.$set(this.listQuery, 'celeb_id', val.celeb_id)
        }
      },
      deep: true,
      immediate: true
    },
    create_user_ids: {
      handler(val) {
        if (val) {
          this.$set(this.listQuery, 'create_user_ids', val)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {},
  methods: {
    parseTime,
    deepClone,
    handleOpen() {
      this.dialogTableVisible = true
      this.$nextTick(() => {
        this.getList()
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      Api.GetMediaCrewByLeader({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          // this.total = response.data.res_content.total_count
          this.$nextTick(() => {
            this.$refs['commonTable'].doLayout()
          })
        } else {
          this.list = []
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSelectionChangeAll(data) {
      this.getSelectionData(data)
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      this.multipleSelection = []
      if (data.length > 1) {
        this.$refs.commonTable.tableclearSelection()
        this.$refs.commonTable.$refs.table.toggleRowSelection(data.pop())
      } else {
        this.multipleSelection = data.pop()
      }
    },
    submitApply() {
      const arr = Object.keys(this.multipleSelection)
      if (!arr.length) {
        return this.$message({
          type: 'error',
          message: '请先勾选要移交处理人方案的行前复选框'
        })
      }

      Api.HandoverWork({ work_name: 'CelebPromote', work_key: this.package_ids, work_value: this.multipleSelection.user_id }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.dialogTableVisible = false
          this.$emit('handoverSuccess')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
