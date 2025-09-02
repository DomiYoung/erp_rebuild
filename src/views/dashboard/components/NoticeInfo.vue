<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-08-11 11:00:17
 * @LastEditors: your name
 * @LastEditTime: 2023-11-23 11:15:23
-->
<template>
  <div class="container">
    <div class="left-container">
      <div class="left-top-container">
        <div class="titleContainer">
          <div class="btn-area">
            <el-badge :value="todoMsgNums" :max="99" :hidden="todoMsgNums<=0" class="item">
              <svg-icon class-name="approval-icon" icon-class="approvalCenter " />
              <span class="color-4B909C ft14">审批中心</span>
            </el-badge>
          </div>
          <div class="btn-area">
            <el-tooltip v-if="approvalForm.approval_type==='1' || approvalForm.approval_type==='3'" class="item" effect="dark" content="汇总" placement="left-end">
              <div :class="{'summary-svg':true,'active-tag':listType==='summary'}" @click="changeListType('summary')">
                <svg-icon class-name="summary" icon-class="summary" />
              </div>
            </el-tooltip>
            <el-tooltip class="item" effect="dark" content="明细" placement="right-start">
              <div :class="{'detail-svg':true,'active-tag':listType==='detailed'}" @click="changeListType('detailed')">
                <svg-icon class-name="detailed" icon-class="detailed" />
              </div>
            </el-tooltip>
          </div>
        </div>
        <div>
          <el-select v-model="approvalForm.approval_type" placeholder="请选择" @change="changeApprovalType">
            <el-option
              v-for="item in baseInfo.ApproveType"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-button type="primary" icon="el-icon-search" class="filter-item primary-btn hasIcon-btn" @click="changeListType(listType)" />
          <CommonTable
            v-if="listType==='summary'"
            :is-show-index="true"
            :list="myTodoList.list"
            :list-query="myTodoList.listQuery"
            :field-conf="myTodoList.field_conf"
            :total="myTodoList.total"
            :list-loading="myTodoList.todoListLoading"
            class="wait-page-list"
            style="padding-top: 10px"
            height="65vh"
            @rowClick="rowClickTodoList"
            @refresh="getMyTodoList"
          >

            <template slot="count" slot-scope="scope">
              <el-row class="count">
                {{ scope.row.count }}

              </el-row>
            </template>
          </CommonTable>
          <CommonTable
            v-if="listType==='detailed'"
            :list="myTodoListDetail.list"
            :list-query="myTodoListDetail.listQuery"
            :field-conf="myTodoListDetail.field_conf"
            :total="myTodoListDetail.total"
            :list-loading="myTodoListDetail.todoListLoading"
            class="wait-list"
            style="padding-top: 10px"
            height="65vh"
            @rowClick="rowClickTodoListDetail"
            @refresh="getMyTodoListDetail"
          >
            <template slot="start_user_name" slot-scope="scope">
              <el-row>
                <el-col :span="3"> {{ scope.row.start_user_name }}</el-col>
                <el-col :span="3"> 提交的</el-col>
                <el-col :span="12">{{ scope.row.modular_name }}</el-col>
              </el-row>
            </template>
            <template slot="node_name" slot-scope="scope">
              <el-row>
                {{ formatNodeName(scope.row.node_name) }}

              </el-row>
            </template>
            <template slot="update_time" slot-scope="scope">
              <el-row>
                <span>已等待</span>
                <span class="wait-time">{{ ` ${timeAgo2(scope.row.update_time)}` }}</span>
              </el-row>
            </template>
          </CommonTable>
        </div>
      </div>

    </div>
    <div class="right-container">
      <div class="titleContainer">
        <i class="el-icon-s-comment color-4B909C"></i>
        <el-badge :value="total" :max="99" class="item">
          <span class="color-4B909C ft14">消息中心</span>
        </el-badge>
        <div class="flex1 textRight">
          <el-button type="primary" class="messageCenter-right-search-container primary-btn" @click="linkToVisualizaton">数据大屏</el-button>
        </div>
      </div>

      <div class="messageCenter-search-container">
        <div class="messageCenter-left-search-container">
          <el-select v-model="messageListQuery.message_type" v-trim clearable class="filter-item" placeholder="消息分类" style="width:240px;" @keyup.enter.native="handleMessageFilter" @change="handleMessageFilter">
            <el-option v-for="item in messageItemList" :key="item.message_type" :label="item.message_type_name" :value="item.message_type" />
          </el-select>
          <el-button type="primary" icon="el-icon-search" class="filter-item primary-btn hasIcon-btn" @click="handleMessageFilter" />
        </div>
        <div class="flex1 messageCenter-right-search-container">
          <el-button size="mini" type="primary" class="primary-btn" round @click="handleReadAll()">全部已读</el-button>
        </div>
      </div>
      <el-table
        key="message"
        v-loading="messageListLoading"
        :data="tableList"
        fit
        highlight-current-row
        stripe
        border
        class="tableStyle2"
        header-cell-class-name="headerstyle"
        height="65vh"
        size="mini"
      >
        <el-table-column align="center" label="" width="30" type="index" />
        <el-table-column align="left" label="消息分类" width="150" prop="message_type_name" />
        <el-table-column :show-overflow-tooltip="true" align="left" label="消息提醒" prop="message_text">
          <template slot-scope="scope">
            <span class="textOverFlow text-left">
              {{ scope.row.message_text }}
            </span>
          </template>
        </el-table-column>
        <el-table-column align="center" label="消息状态" width="70" prop="is_read">
          <template slot-scope="scope">
            <span :class="[scope.row.is_read>0?'u195':'u159 status-word']">{{ scope.row.is_read>0?'已读':'未读' }}</span>
            <el-button v-if="scope.row.is_read<=0" class="u-btn u159" type="text" size="mini" @click="handleToRead(scope.row)">设置已读</el-button>
          </template>
        </el-table-column>
        <el-table-column align="left" label="发布时间" width="130" prop="create_time">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-if="total>0" :total="total" :page.sync="messageListQuery.page_no" :limit.sync="messageListQuery.page_size" @pagination="getMessageList" />
    </div>
  </div>
</template>

<script>
import {
  GetMessageByTypeName,
  SetMessageToRead,
  SetAllMessagesToRead,
  SearchUserUndoTasks, // 查询指定用户各类别汇总统计
  GetTypeForCountTask, // 统计的待办条目
  GetMessageTypeName, // 消息分类
  GetMyTodoList, // 获取指定用户的待办任务-汇总
  GetMyTodoListDetail, // 获取指定用户的待办任务-详情
  GetMyTodoListCount // 首页待办-汇总页 待办的总数
} from '@/api/message'
import { parseTime, formatTime } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'NoticeInfo',
  components: {
    Pagination,
    CommonTable
  },
  directives: {},
  mixins: [commonMixin],
  props: {},
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      tableList: [], // 消息列表数据
      todoTableList: [], // 待办列表数据
      messageListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: 'create_time',
        direction: 'desc'
      }, // 消息搜索条件

      myTodoListDetail: {
        listQuery: {
          page_size: 50,
          page_no: 1,
          order_by: '',
          direction: ''
        },
        todoListLoading: true, // 待办加载loading
        total: 0,
        list: [],
        field_conf: {}
      },
      myTodoList: {
        listQuery: {
          page_size: 50,
          page_no: 1,
          order_by: '',
          direction: ''
        },
        todoListLoading: true, // 待办加载loading
        total: 0,
        sumCount: 0,
        list: [],
        field_conf: {}
      },
      update_time: '2022-08-01T16:47:13',
      listType: 'summary',
      anailyParams: {
        start_count_date: '',
        finish_count_date: '',
        user_id: '',
        task_type: ''
      }, // 统计搜索条件
      list: [],
      total: 0, // 消息列表总数
      todoTotal: 0, // 待办消息列表总数
      monthlyRange: '', // 月份范围
      days: '',
      taskItem: {
        task_type: ''
      },
      messageListLoading: true, // 消息中心加载loading

      undoTasksLoading: true, // 统计消息
      taskLiList: [], // 任务统计条目选项列表
      messageItemList: [], // 消息分类
      finishPercent: 0, // 已处理进度
      costTime: 0, // 处理平均耗时
      baseInfo: {},
      approvalForm: { approval_type: '1' } // 审批类型
    }
  },
  computed: {
    todoMsgNums() {
      if (this.listType === 'summary') {
        return this.myTodoList.sumCount
      } else {
        return this.myTodoListDetail.total
      }
    },
    timeDefault() {
      const date = new Date()
      // 通过时间戳计算
      let defalutStartTime = date.getTime() // 转化为时间戳
      let defalutEndTime = date.getTime()
      const startDateNs = new Date(defalutStartTime)
      const endDateNs = new Date(defalutEndTime)
      // 月，日 不够10补0
      defalutStartTime =
        startDateNs.getFullYear() +
        '-' +
        (startDateNs.getMonth() + 1 >= 10
          ? startDateNs.getMonth() + 1
          : '0' + (startDateNs.getMonth() + 1)) +
        '-' +
        '01'
      defalutEndTime =
        endDateNs.getFullYear() +
        '-' +
        (endDateNs.getMonth() + 1 >= 10
          ? endDateNs.getMonth() + 1
          : '0' + (endDateNs.getMonth() + 1)) +
        '-' +
        (endDateNs.getDate() >= 10
          ? endDateNs.getDate()
          : '0' + endDateNs.getDate())
      return [defalutStartTime, defalutEndTime]
    },
    taskType() {
      return this.taskItem.task_type
    }
  },
  watch: {
    taskType: function(newVal, oldVal) {
      if (newVal) {
        // todo
        this.searchUserUndoTasks()
      }
    },
    monthlyRange: function(newVal, oldVal) {
      this.$set(this.anailyParams, 'start_count_date', newVal[0])
      this.$set(this.anailyParams, 'finish_count_date', newVal[1])
    },
    finishPercent: function(newVal, oldVal) {
      this.finishPercentFill(parseInt(newVal * 100) + '%')
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.initInfo()
    this.getMessageTypeName()
    this.getMessageList()
    this.getMyTodoList()
    this.searchUserUndoTasks()
    // this.socketApi.createWebSocket()
    // this.socketApi.getSock(this.getConfigResult)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.monthlyRange = this.timeDefault // 展示使用
    this.$set(this.anailyParams, 'start_count_date', this.timeDefault[0])
    this.$set(this.anailyParams, 'finish_count_date', this.timeDefault[1])
    this.finishPercentFill()
  },
  beforeDestroy() {
    // this.socket.close()
  }, // 生命周期 - 销毁之前
  destroyed() {
    // this.socket.close()
  },
  methods: {
    parseTime,
    formatTime,
    // 获取baseInfo
    initInfo() {
      GetBaseData({
        codetypes: 'ApproveType'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 更改审批类型
    changeApprovalType(value) {
      // 我提交的审批时默认进入明细列表
      if (value === '2') {
        this.changeListType('detailed')
      }
      if (value === '1' || value === '3') {
        // 当前在汇总
        if (this.listType === 'summary') {
          this.changeListType('summary')
        } else {
          this.changeListType('detailed')
        }
      }
    },

    // 获取抄送数据
    async getMyReadList() {
      const params = {
        module: 'celeb',
        docModel: 'JjFlowMyUnReadMoudel',
        queryName: 'GetMyReadList',
        Query: {}
      }

      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list, field_conf, total_count } = res
        this.myTodoList.list = data_list
        this.myTodoList.field_conf = field_conf
        this.myTodoList.total = total_count
        // 汇总列表消息总数后端单独接口
        this.getMyTodoListCount()
      }
    },

    // 格式化等待时间
    timeAgo2(time) {
      var approvalTime = new Date(this.parseTime(time))
      const between = Date.now() / 1000 - Number(approvalTime) / 1000
      if (between < 3600) {
        return this.pluralize(~~(between / 60), ' 分钟')
      } else if (between < 86400) {
        return this.pluralize(~~(between / 3600), ' 小时')
      } else {
        return this.pluralize(~~(between / 86400), ' 天')
      }
    },

    formatNodeName(node_name) {
      if (node_name) {
        const arr = node_name.split(',')
        if (arr.length > 1) {
          return `${arr[0]}等${arr.length}人审批`
        } else {
          return `${node_name}审批`
        }
      } else {
        return null
      }
    },

    pluralize(time, label) {
      if (time === 1) {
        return time + label
      }
      return time + label
    },

    changeListType(listType) {
      this.listType = listType
      if (listType === 'summary') {
        this.approvalForm.approval_type === '3' ? this.getMyReadList() : this.getMyTodoList()
      } else {
        this.approvalForm.approval_type === '3' ? this.GetMyReadDetailList() : this.getMyTodoListDetail()
      }
    },

    // 抄送详情
    async GetMyReadDetailList() {
      this.myTodoListDetail.todoListLoading = true
      const params = {
        module: 'celeb',
        docModel: 'JjFlowMyUnReadMoudel',
        queryName: 'GetMyReadDetailList',
        Query: {}
      }

      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list, field_conf, total_count } = res
        this.myTodoListDetail.list = data_list
        this.myTodoListDetail.field_conf = field_conf
        this.myTodoListDetail.total = total_count
        this.myTodoListDetail.todoMsgNums = total_count
        this.$forceUpdate()
        this.myTodoListDetail.todoListLoading = false
      }
    },

    // 审批待办汇总行点击
    rowClickTodoList({ row }) {
      const { page_route, page_parameter_key, route_name } = row

      var t = new Date().getTime()
      const newRoute = `${page_route}?t=${t}&${page_parameter_key}`
      // 清除列表页缓存
      if (sessionStorage.getItem(route_name)) {
        sessionStorage.removeItem(route_name)
      }
      this.$router.push({
        path: newRoute
      })
    },

    // 审批待办明细行点击
    rowClickTodoListDetail({ row }) {
      const { detail_page_route, detail_page_parameter_key } = row
      var t = new Date().getTime()
      const newRoute = `${detail_page_route}?t=${t}&${detail_page_parameter_key}`
      this.$router.push({
        path: newRoute
      })
    },

    tableRowClassName({ row, rowIndex }) {
      if (rowIndex % 2 !== 1) {
        return 'row-primary'
      }
      return ''
    },

    handleMessageFilter() {
      this.messageListQuery.page_no = 1
      this.getMessageList()
    },

    getConfigResult(res) {
      this.sendMsg(res)
    },

    /**
     * @description: 汇总消息 条目
     * @param {type}
     * @return {type}
     */
    getTypeForCountTask() {
      GetTypeForCountTask({
        user_id: ''
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.taskLiList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 汇总消息 统计
     * @param {type}
     * @return {type}
     */
    async searchUserUndoTasks() {
      this.undoTasksLoading = true
      await this.getTypeForCountTask()
      SearchUserUndoTasks(this.anailyParams).then((response) => {
        this.undoTasksLoading = false
        if (+response.data.res_status_code === 0) {
          this.finishPercent = response.data.res_content.finish
          this.costTime = response.data.res_content.time
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取审批待办汇总列表数据
     * @param {type}
     * @return {type}
     */
    getMyTodoList() {
      const params = { ...this.myTodoList.listQuery }
      this.myTodoList.todoListLoading = true
      GetMyTodoList(params).then((response) => {
        this.myTodoList.todoListLoading = false

        if (response.data.res_status_code === '0') {
          this.myTodoList.list = response.data.res_content.data_list
          this.myTodoList.field_conf = response.data.res_content.field_conf
          this.myTodoList.total = response.data.res_content.total_count
          this.myTodoList.todoMsgNums = response.data.res_content.sum
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 汇总列表消息总数后端单独接口
      this.getMyTodoListCount()
    },

    // 获取汇总列表消息总数
    getMyTodoListCount() {
      GetMyTodoListCount().then((response) => {
        if (response.data.res_status_code === '0') {
          this.myTodoList.sumCount = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取汇总明细列表数据
     * @param {type}
     * @return {type}
     */
    getMyTodoListDetail() {
      const params = { ...this.myTodoListDetail.listQuery, approval_type: this.approvalForm.approval_type }
      this.myTodoListDetail.todoListLoading = true
      GetMyTodoListDetail(params).then((response) => {
        this.myTodoListDetail.todoListLoading = false
        if (response.data.res_status_code === '0') {
          this.myTodoListDetail.list = response.data.res_content.data_list
          this.myTodoListDetail.field_conf =
            response.data.res_content.field_conf
          this.myTodoListDetail.total = response.data.res_content.total_count
          this.myTodoListDetail.todoMsgNums = response.data.res_content.sum
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取消息分类
     * @param {type}
     * @return {type}
     */
    getMessageTypeName() {
      GetMessageTypeName({}).then((response) => {
        if (+response.data.res_status_code === 0) {
          const messageItemList = response.data.res_content
          this.messageItemList = messageItemList
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取通知消息列表
     * @param {type}
     * @return {type}
     */
    getMessageList() {
      this.messageListLoading = true
      GetMessageByTypeName(this.messageListQuery).then((response) => {
        this.messageListLoading = false
        if (+response.data.res_status_code === 0) {
          this.tableList = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.$store.dispatch(
            'setMessageNum',
            response.data.res_content.sum_data
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 设置全部已读
     * @param {type}
     * @return {type}
     */
    handleReadAll() {
      SetAllMessagesToRead().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.getMessageList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleToRead(item) {
      if (item.url) this.$router.push({ path: item.url })
      SetMessageToRead(item).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.getMessageList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    addActive(item) {
      this.taskItem = item
      this.$set(this.anailyParams, 'task_type', item.task_type)
      this.searchUserUndoTasks()
    },

    /**
     * @description: 点击待办 有url跳转
     * @param {type}
     * @return {type}
     */
    overallClick(item) {
      if (item.url) this.$router.push({ path: item.url })
    },

    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    finishPercentFill(content) {
      // 进度条dom 渲染后 修改内容
      this.$nextTick(() => {
        const el = document.querySelector('.el-progress__text')
        if (!el || (el && el.length <= 0)) {
          return
        }
        const val = content || (el && el.innerHTML)
        const thTemplateStr = `<div>
                                        <p class="ft12">已处理</p>
                                        <p class="ft28">${val}</p>
                                    </div>`
        el.innerHTML = thTemplateStr
      })
    },

    sendMsg(item) {
      var newNotify = () => {
        var notification = new Notification('系统通知:', {
          dir: 'auto',
          requireInteraction: true,
          icon:
            this.BASE_CDN_API +
            '/erpapi/Uploads/20190828/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20190828112814_9e497e8b-5286-40f4-9aa8-d916cca520cb.jpg',
          body: item.message_text
        })
        notification.onclick = (event) => {
          // 回到发送此通知的页面
          window.focus()
          this.$router.push({ path: item.url })
          this.handleToRead(item)
          notification.close()
        }
        notification.onclose = () => {
          this.handleToRead(item)
        }
      }
      // 权限判断
      if (Notification.permission === 'granted') {
        setTimeout(() => {
          newNotify()
        }, 1000)
      } else {
        // 请求权限
        Notification.requestPermission((perm) => {
          if (perm === 'granted') {
            setTimeout(() => {
              newNotify()
            }, 1000)
          } else {
            setTimeout(() => {
              this.$notify({
                title: '通知',
                message: item.message_text,
                position: 'bottom-left',
                onClick: () => {
                  this.handleToRead(item)
                  if (item.url) this.$router.push({ path: item.url })
                }
              })
            }, 100)
          }
        })
      }
    },

    /**
     * @description: 点击数据大屏 有url跳转
     * @param {type}
     * @return {type}
     */
    linkToVisualizaton() {
      const { href } = this.$router.resolve({
        path: `/dataVisualization`
      })
      window.open(href, '_blank')
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
@mixin displayFlex {
  display: flex;
}
@mixin ft12 {
  font-size: 12px;
}
@mixin ft18 {
  font-size: 18px;
}
@mixin ft28 {
  font-size: 28px;
}
@mixin commonFlex {
  display: flex;
  align-items: center;
}
.ft12 {
  font-size: 12px;
}
.ft14 {
  font-size: 14px;
}
.ft18 {
  font-size: 18px;
}
.ft28 {
  font-size: 28px;
}
.color-4B909C {
  color: #4b909c;
}
.u159 {
  color: #0eafc0;
}
.u195 {
  color: #7f7f7f;
}
.color-8c {
  color: #8c8c8c;
}
.color-0ff {
  color: #0000ff;
}
.u-btn {
  display: none;
  margin-left: 6px;
}
.status-word {
  display: inline;
}
.approval-refresh {
  margin-left: 40px;
}
.wait-tips {
  margin-right: 30px;
}
.wait-time {
  color: red;
}
//   ::v-deep .tableStyle2 .el-table__row {
//       background-color: rgba(225, 237, 239, 0.4) !important;
// }
.wait-page-list {
  .count {
    color: #0000ff;
  }

}

.el-table__body tr:hover {
  .status-word {
    display: none;
  }
  .u-btn {
    display: inline;
  }
}
.btn-area {
  display: flex;
  align-items: center;
  margin-left: 10px;
}
.single-detail {
  @include commonFlex;
  justify-content: space-between;
}
.detail-svg,
.summary-svg {
  width: 30px;
  height: 30px;
  margin-left: 5px;
  align-items: center;
  text-align: center;
}
.active-tag {
  background-color: aliceblue;
}
.detailed,
.summary {
  width: 20px;
  height: 20px;
}
.summary {
  margin-right: 5px;
  margin-left: 5px;
}
/deep/.el-tabs--border-card > .el-tabs__content {
  padding-top: 0;
}
.tableHeader {
  background-color: #f4f4f4;
}
/deep/ .el-tabs__nav .el-tabs__item {
  padding: 10px 32px;
  height: 100%;
}

.container {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
}
.left-container {
  width: 45%;
  margin-right: 10px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  .left-top-container {
    flex: 1;
  }
  .left-bottom-container {
    flex-shrink: 0; /**不能缩放 */
    flex-grow: 0; /**不能伸展 */
  }
}
.right-container {
  flex: 1;
  position: relative;
  .el-table-container {
    position: absolute;
    width: 100%;
  }
}
.processTitle {
  margin-bottom: 10px;
}

.messageCenter-search-container {
  margin-bottom: 10px;
  @include displayFlex;
  .messageCenter-left-search-container {
    min-width: 30%;
  }
  .messageCenter-right-search-container {
    text-align: right;
  }
}
.titleContainer {
  @include displayFlex;
  height: 46px;
  line-height: 36px;
  border: 1px solid rgba(242, 242, 242, 1);
  border-radius: 6px;
  padding: 4px 6px;
  margin-bottom: 6px;
  box-sizing: border-box;
  vertical-align: middle;
  align-items: center;
  justify-content: space-between;
  i {
    display: inline-block;
    font-size: 24px;
    margin-right: 6px;
  }
}
/deep/.el-progress__text {
  /deep/ .ft12 {
    @include ft12;
  }
  /deep/ .ft28 {
    @include ft28;
  }
  /deep/ p {
    display: block;
    padding: 2px 0;
    -webkit-margin-before: 0em;
    -webkit-margin-after: 0em;
    -webkit-margin-start: 0px;
    -webkit-margin-end: 0px;
  }
  font-size: 16px;
}
.flex1 {
  flex: 1;
}
.textRight {
  text-align: right;
}

/deep/.el-badge__content.is-fixed {
  top: 6px;
  right: 2px;
}
.nav {
  padding-left: 0;
  margin-bottom: 0;
  list-style: none;
  margin-top: 0;
}
.nav-stacked {
  overflow: auto;
  max-height: 220px;
}
.nav-secondary > li {
  position: relative;
}
a {
  text-decoration: none;
  cursor: pointer;
}
.nav > li > a {
  display: block;
  padding: 8px 15px;
}
.text-primary {
  color: #0c64eb;
}
.nav-stacked.nav-secondary > li > a {
  border: 0;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 4px;
}
.nav-secondary > li > a {
  font-size: 14px;
  color: #838a9d;
  position: relative;
  box-shadow: none;
  padding-left: 20px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
  transition: all 0.2s;
}
.nav-secondary > li > a:first-child {
  padding-right: 36px;
}
.nav-secondary > li.active > a:first-child {
  color: #3c4353;
  background: transparent;
  box-shadow: none;
  &::before {
    content: ' ';
    display: block;
    left: -1px;
    top: 10px;
    bottom: 10px;
    width: 4px;
    background: #006af1;
    position: absolute;
  }
}
.nav-secondary > li.active > a,
.nav-secondary > li.active > a:focus,
.nav-secondary > li.active > a:hover {
  color: #0c64eb;
  border-bottom-color: #0c64eb;
}
.nav-secondary > li:hover {
  background: #f5f5f5;
}
.nav-stacked.nav-secondary > li.active > a,
.nav-stacked.nav-secondary > li.active > a:focus,
.nav-stacked.nav-secondary > li.active > a:hover {
  background-color: #f5f5f5;
}
.nav-secondary > li > a.btn-view {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  padding: 8px;
  width: 36px;
  text-align: center;
  opacity: 0;
  background: rgba(0, 0, 0, 0.05);
  i {
    font-weight: bold;
  }
}
.nav-secondary > li:hover > a.btn-view {
  opacity: 1;
}
.nav-secondary > li.active > a.btn-view {
  opacity: 1;
  box-shadow: none;
}
.col-nav {
  border-right: 1px solid #ebf2fb;
  width: 260px;
  padding: 0;
}
.nav-secondary > li.active > a.btn-view:hover {
  cursor: pointer;
  background: rgba(0, 0, 0, 0.1);
}
.nav-secondary > li.switch-icon > a:hover {
  background: rgba(0, 0, 0, 0.07);
}
.nav-secondary > li.active > a:hover {
  cursor: default;
  background: none;
}
.table-row {
  display: table;
  width: 100%;
  table-layout: fixed;
}
.table-row > .col {
  display: table-cell;
  float: none;
  vertical-align: top;
}
.text-middle {
  vertical-align: middle !important;
}
.text-center {
  text-align: center;
}
.text-left {
  text-align: left;
}
.vertical-middle {
  vertical-align: middle;
}
.contentContainer {
  display: inline-block;
  width: 98%;
  padding: 30px;
  border: 1px solid rgba(215, 215, 215, 1);
  border-radius: 6px;
  box-sizing: border-box;
}
.left-top-container,
.left-bottom-container,
.right-container {
  padding: 6px;
  box-sizing: border-box;
  border: 1px solid #f2f2f2;
  border-radius: 6px;
}
.textOverFlow {
  width: 200px;
  white-space: nowrap; /* 使文本不可换行 */
  overflow: hidden; /* 隐藏溢出部分 */
  text-overflow: ellipsis; /* 显示省略符号来代表被隐藏的文本 */
  display: inline-block;
  vertical-align: middle;
}
/deep/.el-table .row-primary {
  background-color: rgba(225, 237, 239, 0.4);
}
/deep/ .el-table__body {
  cursor: pointer;
}
</style>
