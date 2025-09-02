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

        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" @click="handleAdd()">新增配置</el-button>
        </div>
        <div slot="searchList" class="filter-container">

        </div>
      </AdvancedSearch>

      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        style="margin-top:10px"
        height="72vh"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"

      />
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleEdit(row)">
            <span>编辑</span>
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
      <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="500px">
        <el-form ref="formdata" :model="formdata" :rules="rules" label-position="right" label-width="120px">
          <el-form-item label="环境" prop="environment">
            <el-select
              v-model="formdata.environment"
              filterable
              clearable
              placeholder="请选择环境"
              style="width: 300px;"
              class="filter-item"
              @change="changeEnvironment">
              <el-option v-for="item in envDropList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
          </el-form-item>
          <el-form-item label="源主机" prop="sourceHost">
            <el-select
              v-model="formdata.sourceHost"
              filterable
              clearable
              placeholder="请选择源主机"
              style="width: 300px;"
              class="filter-item"
              @change="changeSourceHost"
            >
              <el-option v-for="item in sourceHostList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
          </el-form-item>
          <el-form-item label="源队列" prop="sourceQueue">
            <el-select
              v-model="formdata.sourceQueue"
              filterable
              clearable
              placeholder="请选择源队列"
              style="width: 300px;"
              class="filter-item">
              <el-option v-for="item in sourceQueueList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
          </el-form-item>
          <el-form-item label="目标主机" prop="destinationHost">
            <el-select
              v-model="formdata.destinationHost"
              filterable
              clearable
              placeholder="请选择目标主机"
              style="width: 300px;"
              class="filter-item"
              @change="changeDestinationHost">
              <el-option v-for="item in sourceHostList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
          </el-form-item>
          <el-form-item label="目标队列" prop="destinationQueue">
            <el-select
              v-model="formdata.destinationQueue"
              filterable
              clearable
              placeholder="请选择目标队列"
              style="width: 300px;"
              class="filter-item">
              <el-option v-for="item in destinationQueueList" :label="item.name" :key="item.value" :value="item.value"/>
            </el-select>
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
import { ServerConfigs, QueueInfos, serverQueueInfos, ServerQueueMapping, QueueMapping, ServerQueueMappingList } from '@/api/underlyingService'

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
    return {
      listQuery: {
        page_size: 50,
        page_no: 1

      },
      envDropList: [],
      VhostDropList: [],
      sourceHostList: [],
      sourceQueueList: [],
      destinationQueueList: [],
      title: '',
      loading: false,
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      row: {},
      logData: {},
      isCustom: true,
      dialogUploadVisible: false,
      formdata: {
        environment: '',
        sourceHost: '',
        sourceQueue: '',
        destinationHost: '',
        destinationQueue: ''

      },
      isWatchFlag: false,
      rules: {
        environment: [{
          required: true,
          message: '请选择环境',
          trigger: 'blur'
        }],
        sourceHost: [{
          required: true,
          message: '请选择源主机',
          trigger: 'blur'
        }],

        sourceQueue: [{
          required: true,
          message: '请选择源队列',
          trigger: 'blur'
        }],

        destinationHost: [{
          required: true,
          message: '请选择目标主机',
          trigger: 'blur'
        }],
        destinationQueue: [{
          required: true,
          message: '请选择目标队列',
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
        if (val) {
          this.QueueInfos(val)
          // this.$set(this.listQuery, 'Vhost', '')
        } else {
          this.VhostDropList = []
          this.$set(this.listQuery, 'Vhost', '')
        }
      },
      deep: true
    },
    // 新增弹框内环境
    'formdata.environment': {
      handler: function(val, oldVal) {
      // 普通的watch监听
        if (val) {
          this.QueueInfoHost(val)
          // this.$set(this.formdata, 'sourceHost', '')
          // this.$set(this.formdata, 'destinationHost', '')
        } else {
          this.sourceHostList = []
          this.$set(this.formdata, 'sourceHost', '')
          this.$set(this.formdata, 'destinationHost', '')
        }
      },
      deep: true
    },
    // 监听源主机
    'formdata.sourceHost': {
      handler: function(val, oldVal) {
        console.log(val, oldVal)

        // 普通的watch监听
        if (val) {
          this.SourceQuery(val)
          // this.$set(this.formdata, 'sourceQueue', '')
        } else {
          this.$set(this.formdata, 'sourceQueue', '')
          this.sourceQueueList = []
        }
      },
      deep: true
    },
    // 监听目标主机，获取目标队列下拉

    'formdata.destinationHost': {
      handler: function(val, oldVal) {
      // 普通的watch监听
        if (val) {
          this.ServerQueueMapping(val)
          // this.$set(this.formdata, 'destinationQueue', '')
        } else {
          this.$set(this.formdata, 'destinationQueue', '')
          this.destinationQueueList = []
        }
      },
      deep: true
    }

  },
  created() {

  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getList()
    this.ServerConfigs()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {

  },
  methods: {
    // 方法
    /**
     * @description: 新增配置
     * @param {type}
     * @return {type}
     */
    handleAdd() {
      this.dialogUploadVisible = true
      this.title = '新增配置'
      this.$nextTick(() => {
        this.formdata = {}
        this.$refs['formdata'].resetFields()
      })
    },

    /**
     * @description: 修改配置
     * @param {type}
     * @return {type}
     */

    handleEdit(row) {
      this.dialogUploadVisible = true
      this.title = '修改配置'
      this.formdata = deepClone(row)
      this.$nextTick(() => {
        this.$refs['formdata'].clearValidate()
      })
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
     * @description: 弹框内队列下拉
     * @param {type}
     * @return {type}
     */

    SourceQuery(val) {
      const params = {
        Env: this.formdata.environment,
        Vhost: val
      }
      serverQueueInfos(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.sourceQueueList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 弹框内主机下拉
     * @param {type}
     * @return {type}
     */

    QueueInfoHost(val) {
      QueueInfos({ Env: val }).then(res => {
        if (res.data.res_status_code === '0') {
          this.sourceHostList = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 获取目标队列下拉
     * @param {type}
     * @return {type}
     */

    ServerQueueMapping(val) {
      ServerQueueMapping({ Env: this.formdata.environment, DesVhost: val }).then(res => {
        if (res.data.res_status_code === '0') {
          this.destinationQueueList = res.data.res_content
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
     * @description: 环境选择框发生变化
     * @param {type}
     * @return {type}
     */
    changeEnvironment(val) {
      if (val) {
        this.$set(this.formdata, 'sourceHost', '')
        this.$set(this.formdata, 'destinationHost', '')
      }
    },

    /**
     * @description: 源主机选择框发生变化
     * @param {type}
     * @return {type}
     */
    changeSourceHost(val) {
      if (val) {
        this.$set(this.formdata, 'sourceQueue', '')
      }
    },

    /**
     * @description: 目标主机选择框发生变化
     * @param {type}
     * @return {type}
     */
    changeDestinationHost(val) {
      if (val) {
        this.$set(this.formdata, 'destinationQueue', '')
      }
    },

    /**
     * @description: 查询
     * @param {type}
     * @return {type}
     */

    getList() {
      this.listLoading = true
      ServerQueueMappingList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 新增配置
     * @param {type}
     * @return {type}
     */

    handleSubmit() {
      this.$refs['formdata'].validate((valid) => {
        if (valid) {
          this.$confirm('请务必再三确认配置的队列, 防止误转发', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.loading = true
              QueueMapping(this.formdata).then(res => {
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
            })
            .catch(err => { console.log(err) })
        }
      })
    },

    /**
     * @description: 右键操作日志
     * @param {type}
     * @return {type}
     */

    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'rabbitmq_forward_mapping_tbl',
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
