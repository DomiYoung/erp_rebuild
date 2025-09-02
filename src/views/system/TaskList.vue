
<template>
  <div class="">
    <!-- 任务列表 -->
    <CommonList ref="commonList" module-prop="pms" doc-model-prop="PmsProjectTaskOrder" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.execution_status!=100&&+activeTableRow.project_execution_status!=100&&activeTableRow.is_director&&activeTableRow.task_sub_type==3" size="mini" icon="el-icon-plus" @click.native="handleAddTask(activeTableRow)">
          <span>添加子任务</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'ProjectTaskList',
  directives: {
    waves
  },
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      loading: false,
      multipleSelection: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
    },
    async handleGetBaseDataByCodetype(codetype, arr) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (+res.data.res_status_code === 0) {
          this[arr] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$router.push({
        path: '/pms/viewTaskListDetail/PmsProjectTaskOrder',
        query: {
          id: row.id,
          flag: 3, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/taskList/PmsProjectTaskOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 添加子任务
    handleAddTask(row) {
      this.$router.push({
        path: '/pms/addTaskListDetail/PmsProjectTaskOrder',
        query: {
          id: row.id,
          task_id: row.task_id,
          project_id: row.project_id,
          flag: 1, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/taskList/PmsProjectTaskOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>

</style>
