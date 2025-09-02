<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <!-- 账期下拉列表 -->
          <el-select v-model="listQuery.period" class="filter-item" style="width: 180px;" placeholder="请选择账期">
            <el-option v-for="item in periodList" :key="item" :label="item" :value="item"/>
          </el-select>

          <!-- 任务分类文本框 -->
          <el-input v-trim v-model="listQuery.category_name" placeholder="请输入任务分类" clearable class="filter-item" style="width: 180px;" />

          <!-- 任务名称文本框 -->
          <el-input v-trim v-model="listQuery.name" placeholder="请输入任务名称" clearable class="filter-item" style="width: 180px;" />

          <!-- 状态下拉 -->
          <el-select v-model="listQuery.status" class="filter-item" clearable style="width: 180px;" placeholder="请选择任务状态">
            <el-option v-for="item in taskstatuslist" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>

          <!-- 是否启用下拉 -->
          <el-select v-model="listQuery.enabled_control" class="filter-item" clearable style="width: 180px;" placeholder="请选择任务启用状态">
            <el-option v-for="item in enabled_controlList" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>


        </div>
        <!-- <div slot="searchList" class="filter-container">
          <el-form ref="form" :model="form" label-position="right" label-width="100px"/>
        </div> -->
        <div slot="searchButton" style="margin-left: 10px">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 数据表格容器 -->
    <div style="overflow: hidden; height: calc(100vh - 120px); margin-top: 10px;">
      <el-table
        v-loading="listLoading"
        :data="listData"
        element-loading-text="加载中"
        border
        fit
        style="width: 100%"
        row-key="code"
        :expand-row-keys="expands"
        @expand-change="handleExpandChange"
        :row-class-name="getRowClassName"
        height="100%"
      >
      <!-- 展开行模板 - 通过CSS控制只有exec_type为2的行才显示展开箭头 -->
      <el-table-column
      type="expand"
      :resizable="false">
        <template slot-scope="props">
          <div v-if="props.row.exec_type === 2" style="padding: 10px;padding-left: 50px;">
            <el-table
              :data="props.row.detail"
              border
              size="small"
              style="width: 100%"
            >
              <el-table-column prop="taskDetailName" label="子任务名称" width="180" />
              <el-table-column prop="start_time" label="开始时间" width="180" />
              <el-table-column prop="end_time" label="结束时间" width="180" />
              <el-table-column prop="status_str" label="状态" width="100" />
              <el-table-column prop="progress" label="进度" width="100" />
              <el-table-column label="操作">
                <template slot-scope="scope">
                  <el-button size="small" @click="handleSetDetailStatus(scope.row)">设置状态</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <div v-else style="padding: 10px;">
            暂无子任务数据
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="category_name" label="任务分类" width="120" />
      <el-table-column prop="name" label="任务名称" width="180" />
      <el-table-column prop="start_time" label="开始时间" width="180" />
      <el-table-column prop="end_time" label="结束时间" width="180" />
      <el-table-column prop="completion_typestr" label="完成类型" width="180" />
      <el-table-column prop="enabled_controlstr" label="是否启用" width="180" />
      <el-table-column prop="status_str" label="状态" width="100" />
      <el-table-column prop="progress" label="进度" width="100" />
      <el-table-column label="操作">
        <template slot-scope="scope">

          <el-button v-if="scope.row.enabled_control === 1" size="small" @click="handleSetStatus(scope.row)">设置状态</el-button>

        </template>
      </el-table-column>
      </el-table>
    </div>
    
    <!-- 状态设置对话框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="30%"
      :before-close="handleClose"
      :modal="false"
    >
      <el-form :model="statusForm" ref="statusForm" label-width="80px" :rules="rules">
        <el-form-item label="状态" prop="status">
          <el-select v-model="statusForm.status" placeholder="请选择状态">
            <el-option v-for="item in taskstatuslist" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取 消</el-button>
        <el-button type="primary" @click="handleConfirm">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Apis from '@/api/sopinstance/sopinstancetask.js'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'instancetasklist',
  components: { AdvancedSearch },
  directives: {
    waves
  },
  data() {
    return {
      listQuery: {
        period: '',
        category_name: '',
        name: '',
        status: '',
        enabled_control: '1'
      },
      enabled_controlList: [
        { label: '未启动', value: '0' },
        { label: '已启动', value: '1' }
      ],
      taskstatuslist:[
        { label: '未开始', value: '0' },
        { label: '处理中', value: '1' },
        { label: '结束', value: '2' }
      ],
      periodList: [],
      listData: [],
      listLoading: false,
      expands: [], // 存储展开行的ID
      // 状态设置对话框相关
      dialogVisible: false,
      dialogTitle: '',
      currentRow: null,
      isDetail: false,
      statusForm: {
        status: ''
      },
      rules: {
        status: [
          { required: true, message: '请选择状态', trigger: 'blur' }
        ]
      }
    }
  },
  created() {
    // 初始化加载账期列表
    this.getPeriodList()
    // 初始加载数据列表
    //this.handleFilter()
  },
  methods: {
    // 控制行的样式
    getRowClassName({ row }) {
      const res = []
      if (row.exec_type !== 2) {
        res.push('no-expand')
      } else {
        res.push('has-expand')
      }
      return res
    },
    // 获取账期下拉列表
    getPeriodList() {
      Apis.GetInstancePeriod().then(res => {
        if (res.data.res_status_code == 0) {
          // 从res_content中提取period数据
          this.periodList = res.data.res_content
          this.listQuery.period = res.data.res_content[0]
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    
    // 处理查询
    handleFilter() {
      // 验证账期是否已选择
      if (!this.listQuery.period) {
        return this.$message({
          type: 'warning',
          message: '请选择账期'
        })
      }
      
      this.listLoading = true
      Apis.GetInstanceTask(this.listQuery).then(res => {
        this.listLoading = false
        if (res && res.data.res_status_code == 0) {
          this.listData = res.data.res_content || []
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(() => {
        this.listLoading = false
      })
    },
    
    // 清除查询条件
    clearQuery() {
      this.listQuery = {
        period: this.periodList[0] || '',
        name: '',
        category_name: '',
        status: '',
        enabled_control: '1'
      }
      this.expands = [] // 清除展开状态
      this.handleFilter()
    },
    
    // 处理展开/折叠事件 - 只有exec_type为2的行才允许展开
    handleExpandChange(row, expandedRows) {
      // 重置expands数组
      this.expands = []
      
      // 只有当行的exec_type为2时，才允许展开
      if (expandedRows.length > 0 && expandedRows[expandedRows.length - 1].exec_type === 2) {
        this.expands = [expandedRows[expandedRows.length - 1].code]
      } else if (expandedRows.length > 0 && expandedRows[expandedRows.length - 1].exec_type !== 2) {
        // 如果用户尝试展开exec_type不为2的行，则不进行任何操作
        // 这种情况下，Element UI会自动处理展开状态的取消
      }
    },
    
    // 打开主任务状态设置对话框
    handleSetStatus(row) {
      this.dialogTitle = '设置任务状态'
      this.currentRow = row
      this.isDetail = false
      this.statusForm.status = row.status.toString() || '0'
      this.dialogVisible = true
    },
    
    // 打开子任务状态设置对话框
    handleSetDetailStatus(row) {
      this.dialogTitle = '设置子任务状态'
      this.currentRow = row
      this.isDetail = true
      this.statusForm.status = row.status.toString() || '0'
      this.dialogVisible = true
    },
    
    // 关闭对话框
    handleClose() {
      this.dialogVisible = false
      this.$nextTick(() => {
        this.$refs.statusForm.resetFields()
      })
    },
    
    // 确认设置状态
    handleConfirm() {
      this.$refs.statusForm.validate(valid => {
        if (valid) {
          // 准备请求数据
          const data = {
            id: this.currentRow.id,
            status: this.statusForm.status
          }
          
          // 根据是否为子任务调用不同的API
          const apiMethod = this.isDetail ? Apis.SetInstanceTaskDetailStatus : Apis.SetInstanceTaskStatus
          
          // 调用API设置状态
          apiMethod(data).then(res => {
            if (res && res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '状态设置成功'
              })
              this.dialogVisible = false
              // 刷新数据列表
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message || '状态设置失败'
              })
            }
          }).catch(() => {
            this.$message({
              type: 'error',
              message: '网络错误，请重试'
            })
          })
        }
      })
    }
  }
}

</script>

<style scoped>
::v-deep{
/* 隐藏非exec_type为2的行的展开箭头 */
tr.no-expand td.el-table__expand-column .el-table__expand-icon {
    display: none !important;
}

/* 确保exec_type为2的行的展开箭头正常显示 */
.has-expand .el-table__expand-icon {
  display: inline-block !important;
}
}
</style>

