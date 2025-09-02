<template>
  <div style="position:relative;display:inline">
    <!-- Log_button -->
    <el-button
      v-if="inDialog&&showType!=='icon'"
      :class="showType=='button'?'filter-item':'Log_text'"
      :round="showType=='button'"
      :type="showType"
      size="mini"
      @click="open()"
    >
      <svg-icon
        v-if="showType=='button'"
        style="margin:0 5px 0 0"
        icon-class="documentation"
      />{{ defaulttitle }}</el-button>
    <el-button
      v-if="showType=='icon'"
      type="text"
      class="Log_icon"
      icon="el-icon-document"
      @click="open()"
    />
    <el-dialog :title="defaulttitle" :visible.sync="dialogTableVisible" :append-to-body="true" width="60%">
      <el-table
        ref="table"
        :key="tableKey"
        :loading="listLoading"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        :data="list"
        stripe
        row-key="id"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        height="400"
        class="tableStyle2"
        header-cell-class-name="headerstyle2"
      >
        <el-table-column v-if="isShowMore" label="序号" type="index" prop="id" align="center" />
        <el-table-column v-if="isShowMore" label="操作员" width="100" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log }}</span>
            <span v-if="!isShowMore">【操作人：{{ scope.row.user_name }}】</span>
            <span v-if="!isShowMore">【操作时间：{{ parseTime(scope.row.operation_date_time) }}】</span>
          </template>
        </el-table-column>
        <el-table-column v-if="isShowMore" label="操作时间" width="150" align="left" prop="operation_date_time" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.operation_date_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </el-dialog>
    <div v-if="!inDialog">
      <el-table
        ref="table"
        :key="tableKey"
        :loading="listLoading"
        :tree-props="{children: 'children', hasChildren: 'hasChildren'}"
        :data="list"
        :height="height"
        stripe
        row-key="id"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        class="tableStyle3"
        header-cell-class-name="headerstyle3"
      >
        <el-table-column v-if="isShowMore" label="序号" type="index" prop="id" align="center" />
        <el-table-column v-if="isShowMore" label="操作员" width="80" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left" min-width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log }}</span>
            <span v-if="!isShowMore">【操作人：{{ scope.row.user_name }}】</span>
            <span v-if="!isShowMore">【操作时间：{{ parseTime(scope.row.operation_date_time) }}】</span>
          </template>
        </el-table-column>
        <el-table-column v-if="isShowMore" label="操作时间" width="150" align="left" prop="operation_date_time" sortable>
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.operation_date_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total>0"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        @pagination="getList"
      />
    </div>

  </div>
</template>

<script>
import { logList, GetDocumentHistory, GetMainHistory, BusinessLog, DiffDealLog } from '@/api/log'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'Log',
  components: { Pagination },
  props: {
    title: {
      type: String, // 文件列表
      default: '操作记录'
    },
    type: {
      // 获取日志参数
      type: [String, Number]
    },
    // 获取日志明细参数
    detailType: {
      type: [String, Number]
    },
    id: {
      type: [String, Number]
    },
    showType: {
      // 已什么形式展现，button?text?icon
      type: String,
      default: 'button'
    },
    inDialog: {
      // 是否在模态框中展示
      type: Boolean,
      default: true
    },
    height: {
      type: [Number, String]
    },
    // 是否自定义传入 新的接口 新的参数
    isCustom: {
      type: Boolean,
      default: false
    },
    // 在低代码右键查看操作日志，因为要自己拼接参数，不能每次打开的时候都查询一次
    isLowCodeTablelist: {
      type: Boolean,
      default: false
    },

    // 支持自定义后 传入的接口 接口参数
    customData: {
      type: Object,
      default: () => {}
    },
    // 自定义后接口参数传入不同的接口
    ApiLogType: {
      type: String,
      default: 'GetMainHistory'
    },
    isShowMore: {
      type: Boolean,
      default: true
    },
    // 是否是低代码模式
    isLowCodeType: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogTableVisible: false,
      listLoading: true,
      listQuery: {
        page_size: 20,
        page_no: 1
      },
      list: [],
      tableKey: 0,
      defaulttitle: '',
      total: 0
    }
  },
  watch: {
    id: {
      handler: function(val, oldVal) {
      // 普通的watch监听
        this.$nextTick(() => {
          this.listQuery.key = this.id
          if (!this.isCustom && this.id && (this.dialogTableVisible || !this.inDialog)) {
            this.getList()
          }
        })
      },
      deep: true,
      immediate: true
    },
    customData: {
      handler: function(val, oldVal) {
        if (this.isCustom && val && 'listQuery' in val) {
          this.getList()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.defaulttitle = this.title
    if (!this.isCustom && !this.inDialog && this.id) this.getList()
  },
  methods: {
    parseTime,
    open() {
      this.dialogTableVisible = true
      // 在低代码列表的右键点开，需要自己组装参数才能查询
      if (!(this.isCustom && this.isLowCodeTablelist)) {
        this.getList()
      }
    },
    getList() {
      this.listLoading = true
      if (this.isCustom) {
        if (this.customData.hasOwnProperty('listQuery')) {
          const { method = '', listQuery } = this.customData
          this.listQuery = { ...this.listQuery, ...listQuery }
        } else {
          this.listQuery = { ...this.listQuery, ...this.customData }
        }
        if (this.isLowCodeType) {
          BusinessLog(this.listQuery).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.list = response.data.res_content.data_list
              this.total = response.data.res_content.total_count
              setTimeout(() => {
                this.$nextTick(() => {
                  if (this.$refs.table) {
                    this.$refs.table.doLayout()
                  }
                })
              }, 200)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else if (this.ApiLogType === 'GetMainHistory') {
          GetMainHistory(this.listQuery).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.list = response.data.res_content.data_list
              this.total = response.data.res_content.total_count
              setTimeout(() => {
                this.$nextTick(() => {
                  if (this.$refs.table) {
                    this.$refs.table.doLayout()
                  }
                })
              }, 200)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else if (this.ApiLogType === 'DiffDealLog') {
          // 库存台账一览 ==> 中台/旺店通库存对比日志

          DiffDealLog(this.listQuery).then(response => {
            this.listLoading = false
            if (response.data.res_status_code === '0') {
              this.list = response.data.res_content.data_list
              this.total = response.data.res_content.total_count
              setTimeout(() => {
                this.$nextTick(() => {
                  if (this.$refs.table) {
                    this.$refs.table.doLayout()
                  }
                })
              }, 200)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }

        return
      } else {
        this.listQuery.key = this.id
        if (!this.detailType) {
          this.listQuery.operation_name = this.type
          logList(this.listQuery).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.list = response.data.res_content.data_list
              this.total = response.data.res_content.total_count
              setTimeout(() => {
                this.$nextTick(() => {
                  if (this.$refs.table) {
                    this.$refs.table.doLayout()
                  }
                })
              }, 200)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          this.listQuery.main_operation_name = this.type
          this.listQuery.detail_operation_name = this.detailType
          GetDocumentHistory(this.listQuery).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.list = response.data.res_content.data_list
              this.total = response.data.res_content.total_count
              setTimeout(() => {
                this.$nextTick(() => {
                  if (this.$refs.table) {
                    this.$refs.table.doLayout()
                  }
                })
              }, 200)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      }
    }
  }
}
</script>

<style scoped>
.Log_button {
  margin: 0 0 0 10px;
}
.Log_text {
  color: #606266;
  padding: 0;
  margin: 0 0 0 2px;
  position: absolute;
  width: 130px;
  height: 30px;
  text-align: left;
  top: -9px;
  left: -30px;
  padding: 0 0 0 30px;
}
</style>
