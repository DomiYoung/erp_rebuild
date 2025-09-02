<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-model="listQuery.Env"
            filterable
            clearable
            placeholder="环境"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in envDropList" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.Vhost"
            filterable
            clearable
            placeholder="主机"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in VhostDropList" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.QueueName"
            filterable
            clearable
            placeholder="队列"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in QueueDropList" :label="item.name" :key="item.name" :value="item.value"/>
          </el-select>

          <el-select
            v-model="listQuery.Status"
            filterable
            clearable
            placeholder="状态"
            style="width: 200px;"
            class="filter-item">
            <el-option v-for="item in rabbitmqPushStatusArr" :label="item.name" :key="item.value" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.Properties" placeholder="属性" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.Payload" placeholder="荷载" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.PayloadEncoding" placeholder="荷载类型" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />

          <el-date-picker
            v-trim
            v-model="time_data"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="更新开始"
            end-placeholder="更新结束"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />

        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
        </div>
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>
      <el-row type="flex" align="middle">
        <el-col :span="24" class="listChoose-floatHeader-container">
          <div class="opr-button-container">
            <el-button :loading="confirmLoading" :disabled="!multipleSelection.length" trpe="primary" round @click="handelPush()" >推送</el-button>
            <el-button v-waves :disabled="!multipleSelection.length" :loading="delLoading" round @click="handelDelete()">删除</el-button>
            <el-button v-waves :disabled="!listQuery.QueueName" :loading="PushAllLoading" round @click="handlePushAll()">一键推送</el-button>
          </div>
        </el-col>
      </el-row>

      <CommonTable
        v-if="list.length"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :selection="true"
        :select-init="selectInit"
        :total="total"
        :list-loading="listLoading"
        height="72vh"
        @getSelectionData="getSelectionData"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"

      >
        <template slot="push_status" slot-scope="scope">
          <span v-if="scope.row.push_status === 0">待处理</span>
          <span v-if="scope.row.push_status === 10">待推送</span>
          <span v-if="scope.row.push_status === 20">推送成功</span>
          <span v-if="scope.row.push_status === 30">推送失败</span>
          <span v-if="scope.row.push_status === 40">已删除</span>
        </template>

      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleEdit(row)">
            <span>修改</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(row)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="修改消息" width="500px">
        <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="100px">
          <el-form-item label="属性" prop="properties">
            <el-input v-trim v-model="formdata.properties" :row="3" type="textarea"/>
          </el-form-item>
          <el-form-item label="荷载" prop="payload">
            <el-input v-trim v-model="formdata.payload" :row="5" type="textarea"/>
          </el-form-item>
          <el-form-item label="荷载类型" prop="payload_encoding">
            <el-input v-trim v-model="formdata.payload_encoding" :row="3" type="textarea"/>
          </el-form-item>

        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible = false">取消</el-button>
          <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
        </div>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import { deepClone } from '@/utils/index'
import { parseTime } from '@/utils/index'

import { ServerConfigs, QueueInfos, serverQueueInfos, QueueMessages, editQueueMessages, DeleteMessages, PushAllMessages, PushQueueMessages } from '@/api/underlyingService'

import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'CompensationTrack',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    var newdate = parseTime(new Date(), '{y}-{m}-{d}')

    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        StartUpdateTime: newdate + ' 00:00:00',
        EndUpdateTime: newdate + ' 23:59:59'
      },
      envDropList: [],
      VhostDropList: [],
      QueueDropList: [],
      dialogUploadVisible: false,
      formdata: {

      },
      rabbitmqPushStatusArr: [],
      multipleSelection: [],
      confirmLoading: false,
      delLoading: false,
      PushAllLoading: false,
      loading: false,
      time_data: [newdate, newdate],
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      logData: {},
      isCustom: true,
      row: {},
      rules: {
        properties: [{
          required: true,
          message: '属性不能为空',
          trigger: 'blur'
        }],
        payload: [{
          required: true,
          message: '荷载不能为空',
          trigger: 'blur'
        }],
        payload_encoding: [{
          required: true,
          message: '荷载类型不能为空',
          trigger: 'blur'
        }]
      }
    }
  },
  computed: {

  },

  watch: {
    'listQuery.Env': {
      handler: function(val, oldVal) {
      // 普通的watch监听
        console.log(val)
        if (val) {
          this.QueueInfos(val)
          this.$set(this.listQuery, 'Vhost', '')
        } else {
          this.VhostDropList = []
          this.$set(this.listQuery, 'Vhost', '')
        }
      }
      // deep: true
    },
    'listQuery.Vhost': {
      handler: function(val, oldVal) {
      // 普通的watch监听
        if (val) {
          this.SourceQuery(val)
          this.$set(this.listQuery, 'QueueName', '')
        } else {
          this.$set(this.listQuery, 'QueueName', '')
          this.QueueDropList = []
        }
      }
      // deep: true
    }
  },
  created() {

  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    // this.getList()
    this.ServerConfigs()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // this.getList()
  },
  methods: {
    // 方法
    selectInit(row, index) {
      return true
    },
    /**
     * @description: 勾选数据
     * @param {type}
     * @return {type}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },
    /**
     * @description: 环境下拉菜单
     * @param {type}
     * @return {type}
     */

    ServerConfigs() {
      ServerConfigs().then(res => {
        if (res.data.res_status_code === '0') {
          this.envDropList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 主机下拉
     * @param {type}
     * @return {type}
     */

    QueueInfos(val) {
      QueueInfos({ Env: val }).then(res => {
        if (res.data.res_status_code === '0') {
          this.VhostDropList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 队列下拉
     * @param {type}
     * @return {type}
     */

    SourceQuery(val) {
      const params = {
        Env: this.listQuery.Env,
        Vhost: val
      }
      serverQueueInfos(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.QueueDropList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查询
     * @param {type}
     * @return {type}
     */

    getList() {
      this.listLoading = true
      for (var key in this.listQuery) {
        if (this.listQuery[key] == '') {
          delete this.listQuery[key]
        }
      }
      QueueMessages(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
          this.list = []
          this.total = 0
        }
      })
    },

    /**
     * @description: 右键修改
     * @param {type}
     * @return {type}
     */

    handleEdit(row) {
      this.dialogUploadVisible = true
      // this.formdata = deepClone(row)
      this.$set(this.formdata, 'id', row.id)
      this.$set(this.formdata, 'properties', row.properties)
      this.$set(this.formdata, 'payload', row.payload)
      this.$set(this.formdata, 'payload_encoding', row.payload_encoding)
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
    },

    /**
     * @description: 右键修改点击保存
     * @param {type}
     * @return {type}
     */

    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.loading = true
          const params = {
            modifyList: []
          }
          params.modifyList.push(this.formdata)
          editQueueMessages(params).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.dialogUploadVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
          })
        }
      })
    },

    /**
     * @description: 点击推送
     * @param {type}
     * @return {type}
     */

    handelPush() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.pushSubmit(id_list)
    },

    pushSubmit(id_list) {
      this.$confirm('确定推送吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.confirmLoading = true
          const params = {
            pushIds: id_list
          }
          PushQueueMessages(params).then(res => {
            this.confirmLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 批量删除
     * @param {type}
     * @return {type}
     */
    handelDelete() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push({ id: item.id })
      })
      this.delSubmit(id_list)
    },

    delSubmit(id_list) {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.delLoading = true
          const params = {
            deleteList: id_list
          }

          DeleteMessages(params).then(res => {
            this.delLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 一键推送所有未成功信息
     * @param {type}
     * @return {type}
     */

    handlePushAll() {
      this.$confirm('确定一键推送所有的未成功信息吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.PushAllLoading = true
          const params = {
            env: this.listQuery.Env,
            vhost: this.listQuery.Vhost,
            queueName: this.listQuery.QueueName

          }
          PushAllMessages(params).then(res => {
            this.PushAllLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '一键推送成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    changeTime() {
      this.$set(this.listQuery, 'StartUpdateTime', (this.time_data && this.time_data[0] + ' 00:00:00') || '')
      this.$set(this.listQuery, 'EndUpdateTime', (this.time_data && this.time_data[1] + ' 23:59:59') || '')
    },

    async getInfo() {
      await this.handleGetBaseDataByCodetype('rabbitmq_push_status', 'rabbitmqPushStatusArr')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 右键点击打开操作日志
     * @param {type}
     * @return {type}
     */

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'rabbitmq_message_tbl',
          serviceCode: 'doc'
        }
      }
    },

    /**
     * @description: 右键点击打开菜单
     * @param {type}
     * @return {type}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.row = row
    }

  }
}
</script>
<style scoped lang="scss"></style>
