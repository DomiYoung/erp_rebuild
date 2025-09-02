
<template>
  <div class="">
    <!-- 项目列表 -->
    <CommonList ref="commonList" module-prop="pms" doc-model-prop="PmsProjectOrder" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuListSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenGanttDetail(activeTableRow)">
          <span>查看甘特图</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-copy-document" @click.native="handleCopy(activeTableRow)">
          <span>复制</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.execution_status!=100&&activeTableRow.is_project_manager" size="mini" icon="el-icon-plus" @click.native="handleAddTask(activeTableRow)">
          <span>添加任务</span>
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
  name: 'ProjectList',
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
        path: '/pms/viewProjectList/PmsProjectOrder',
        query: {
          id: row.id,
          flag: 3, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/projectList/PmsProjectOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 复制
    handleCopy(row) {
      this.$router.push({
        path: '/pms/addProjectList/PmsProjectOrder',
        query: {
          id: row.id,
          flag: 4, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/projectList/PmsProjectOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 添加任务
    handleAddTask(row) {
      this.$router.push({
        path: '/pms/addTaskListDetail/PmsProjectTaskOrder',
        query: {
          id: row.id,
          project_id: row.project_id,
          flag: 1, // 1 新增, 2 编辑 3查看 4复制
          backPath: '/pms/projectList/PmsProjectOrder',
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    handleOpenGanttDetail(row) {
      this.$router.push({
        path: '/system/gantt',
        query: {
          id: row.id,
          project_id: row.project_id,
          project_name: row.project_name,
          is_project_manager: row.is_project_manager,
          backPath: '/pms/projectList/PmsProjectOrder',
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
