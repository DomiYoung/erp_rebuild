<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-model.trim="listQuery.project_name" placeholder="项目名称" class="filter-item" disabled clearable filterable style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-select v-model.trim="listQuery.executor_id" :remote-method="(query)=>remoteGetUser(query,'executorList')" class="filter-item" style="width: 100px" remote placeholder="执行人" clearable filterable @keyup.enter.native="handleFilter" >
            <el-option v-for="(item) in executorList " :key="item.id" :label="item.user_name" :value="+item.id"/>
          </el-select>
          <el-select v-model.trim="listQuery.director_id" :remote-method="(query)=>remoteGetUser(query,'directorList')" class="filter-item" style="width: 100px" remote placeholder="负责人" clearable filterable @keyup.enter.native="handleFilter" >
            <el-option v-for="(item) in directorList " :key="item.id" :label="item.user_name" :value="+item.id"/>
          </el-select>
          <el-select v-model.trim="listQuery.execution_status" class="filter-item" style="width: 150px" placeholder="状态" multiple collapse-tags clearable filterable @keyup.enter.native="handleFilter" >
            <el-option v-for="item in baseInfo.PMS_Task_Execution_Status" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-date-picker v-model.trim="listQuery.estimated_start_start" class="filter-item" type="date" value-format="yyyy-MM-dd" placeholder="预计开始时间起" style="width:160px"/>
          <el-date-picker v-model.trim="listQuery.estimated_start_end" class="filter-item" type="date" value-format="yyyy-MM-dd" placeholder="预计开始时间止" style="width:160px"/>
          <el-date-picker v-model.trim="listQuery.estimated_finish_start" class="filter-item" type="date" value-format="yyyy-MM-dd" placeholder="预计结束时间起" style="width:160px"/>
          <el-date-picker v-model.trim="listQuery.estimated_finish_end" class="filter-item" type="date" value-format="yyyy-MM-dd" placeholder="预计结束时间止" style="width:160px"/>
          <el-select v-model.trim="listQuery.expand_level" class="filter-item" style="width: 100px" placeholder="展开层级" filterable @keyup.enter.native="handleFilter" >
            <el-option v-for="item in baseInfo.PMS_GanttChar_Expand_Level" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton" style="margin-left: 10px">
          <el-button :loading="listLoading" type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter" />
          <el-button v-waves v-if="$route.query.is_project_manager==1" class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate()">新建任务</el-button>
        </div>
      </AdvancedSearch>
    </div>
    <div v-loading="listLoading" class="gantt-container">
      <gantt ref="gantt" :tasks="tasks" :scroll="scroll" class="left-container" @getChildrenList="getChildrenList" @getScrollTop="getScrollTop" />
    </div>
  </div>
</template>

<script>
import gantt from '@/components/Gantt/index.vue'
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import { GetUserList } from '@/api/system'
import { GetGanttChartData } from '@/api/system'
import { deepClone } from '@/utils/index'

export default {
  name: 'GanttNeed',
  directives: { waves },
  components: { gantt, AdvancedSearch },
  data() {
    return {
      listLoading: false,
      listQuery: {
        project_name: this.$route.query.project_name,
        execution_status: [
          '0',
          '10',
          '20'
        ],
        expand_level: '1'
      },
      baseInfo: {},
      executorList: [],
      directorList: [],
      tasks: {
        data: [],
        links: []
      },
      current_task_id: undefined,
      scroll: {
        left: null,
        top: null
      }
    }
  },
  watch: {
    current_task_id: {
      handler: function(val) {
        if (val) {
          this.getList1(val)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    deepClone,
    // 高级搜索
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 搜索按钮
    handleFilter() {
      this.listLoading = true
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'PMS_Task_Execution_Status,PMS_GanttChar_Expand_Level'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // GetUserList().then(response => {
      //   if (+response.data.res_status_code === 0) {
      //     this.userList = response.data.res_content
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: response.data.res_message
      //     })
      //   }
      // })
    },
    async remoteGetUser(query, arr) {
      if (query !== '') {
        await this.getUserName(query, arr)
      } else {
        this[arr] = []
      }
    },
    getUserName(query, arr) {
      // 调用后台接口方法
      GetUserList({ user_name: query, page_size: 999999, page_no: 1 }).then(response => {
        if (response.data.res_status_code === '0') {
          this[arr] = [...response.data.res_content.data_list]
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getList() {
      this.current_task_id = undefined
      this.listLoading = true
      let listQuery = listQuery = Object.assign({}, this.listQuery)
      listQuery.executor_id = this.listQuery.executor_id ? this.listQuery.executor_id : undefined
      listQuery.director_id = this.listQuery.director_id ? this.listQuery.director_id : undefined
      GetGanttChartData(listQuery).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.tasks = deepClone(res.data.res_content.tasks)
          if (this.tasks.data && this.tasks.data.length > 0) {
            this.$nextTick(() => {
              this.initData()
              this.$refs.gantt.getGanttInit()
            })
          } else {
            this.$refs.gantt.clearAll()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 异步加载子任务
    getList1(id) {
      this.listLoading = true
      let listQuery = listQuery = Object.assign({}, this.listQuery)
      listQuery.executor_id = this.listQuery.executor_id ? this.listQuery.executor_id : undefined
      listQuery.director_id = this.listQuery.director_id ? this.listQuery.director_id : undefined
      listQuery.task_id = +id || undefined
      delete listQuery.expand_level
      GetGanttChartData(listQuery).then(res => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          const childTasks = deepClone(res.data.res_content.tasks)
          this.tasks.data = [...this.tasks.data, ...childTasks.data]
          this.tasks.links = [...this.tasks.links, ...childTasks.links]
          if (this.tasks.data && this.tasks.data.length > 0) {
            this.$nextTick(() => {
              this.initData()
              this.$refs.gantt.getGanttInit()
            })
          } else {
            this.$refs.gantt.clearAll()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleCreate() {
      this.$router.push({
        path: '/pms/addTaskListDetail/PmsProjectTaskOrder',
        query: {
          project_id: this.$route.query.project_id,
          task_sub_type: '3',
          flag: 1, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    initData() {
      this.tasks.data = this.tasks.data.map(current => {
        let newObj = {}
        newObj = deepClone(current)
        if (current.task_sub_type != 3) {
          // task_sub_type字段:3集合任务，1,2普通任务 设置不同颜色
          // has_child 子任务的数量
          this.$set(newObj, 'color', '#3db9d3')
        } else { // 集合任务是绿色的
          this.$set(newObj, 'color', '#65c16f')
        }
        if (current.type == 'milestone') {
          this.$set(newObj, 'color', '#b835ac')
        }
        if (current.id == this.current_task_id) {
          this.$set(newObj, 'open', true)
        }
        return newObj
      })
      // 过滤重复
      this.tasks.data = this.tasks.data.reduce((list, item) => {
        if (!list.some(res => res.id == item.id)) {
          list.push(item)
        }
        return list
      }, [])
      this.tasks.links = this.tasks.links.reduce((list, item) => {
        if (!list.some(res => res.id == item.id)) {
          list.push(item)
        }
        return list
      }, [])
    },
    getChildrenList(id) {
      this.current_task_id = +id
    },
    getScrollTop(scroll) {
      this.scroll = scroll
    }
  }
}
</script>

<style lang='scss'>
.gantt-container{
  width: 100%;
}
.left-container {
  height: 75vh;
  margin-top: 5px;
}
</style>
