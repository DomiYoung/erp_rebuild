<!--
 * @Descripttion: 授权调试码列表页
 * @Author: etong
 * @Date: 2022-02-18 17:23:03
 * @LastEditors: your name
 * @LastEditTime: 2023-10-12 14:27:49
-->
<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.AuthorizerName" clearable placeholder="授权人" class="filter-item wth_200" @keyup.enter.native="handleFilter"/>
      <el-input v-trim v-model="listQuery.AuthorizationCode" clearable placeholder="授权码" class="filter-item wth_200" @keyup.enter.native="handleFilter"/>
      <el-select v-trim v-model="listQuery.AuthorizationStatus" multiple clearable filterable placeholder="授权状态" class="filter-item wth_200" @keyup.enter.native="handleFilter">
        <el-option v-for="item in baseInfo.LoginAuthorizationStatus" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.DebuggerName" clearable placeholder="创建人" class="filter-item wth_200" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
      <el-button v-waves class="filter-item primary-btn hasIcon-btn fr" round type="primary" icon="el-icon-plus" @click="handleCreateAuthorizationLink">新增</el-button>

    </div>
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.authorizationStatus!==0 || activeTableRow.createUserId!==userinfo.id " size="mini" icon="el-icon-view" @click.native="lookAuthorizationLink(activeTableRow)">
          <span>查看链接</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.authorizationStatus!==10 || activeTableRow.createUserId!==userinfo.id" size="mini" icon="el-icon-s-promotion" @click.native="handleCreateDebug(activeTableRow)">
          <span>调试</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.authorizationStatus!==10 || activeTableRow.createUserId!==userinfo.id" size="mini" icon="el-icon-circle-close" @click.native="handleEndDebug(activeTableRow)">
          <span>结束调试</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleDebugLog(activeTableRow)">
          <span>调试记录</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <IframeDialog ref="iframeDialog" />
    <!-- 授权链接 -->
    <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="500px">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="80px" class="rateData">
        <el-form-item label="授权时长" prop="authorizationHours">
          <el-input-number v-trim v-model="formdata.authorizationHours" :min="1" :precision="0" :controls="false" placeholder="请输入授权时长" clearable style="width:90%" class="inputNum inputRate"/>
          <span class="rateAppend">小时</span>
        </el-form-item>
        <el-input
          v-model="formdata.link"
          :autosize="{ minRows: 4, maxRows: 6}"
          disabled
          type="textarea"
          placeholder="授权链接"/>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitAndCopy()">保存并复制</el-button>
      </div>
    </el-dialog>
    <!-- 调试记录 -->
    <el-dialog v-if="dialogVisibleLog" :visible.sync="dialogVisibleLog" :append-to-body="true" :close-on-click-modal="false" title="调试记录" width="900px">
      <CommonTable
        ref="table1"
        :list-qurey="logListQuery"
        :total="debugLogtotal"
        :list="debugLogList"
        :offset-y="80"
        :field-conf="field_conf_log"
        :list-loading="debugLogListLoading"
        height="500px"
        @refresh="getDebugLogList"
      />
    </el-dialog>
  </div>
</template>
<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { number_format, deepClone } from '@/utils/index'
import IframeDialog from '../components/IframeDialog'
import Api from '@/api/loginAuthorization'
import { mapGetters } from 'vuex'

export default {
  name: 'AuthorizationToDebug',
  components: {
    IframeDialog,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      total: 0,
      debugLogtotal: 0,
      activeTableRow: {},
      debugUrl: '',
      parentTokenValue: '',
      listQuery: {
        page_size: 50,
        page_no: 1,
        AuthorizationStatus: ['0', '10']
      },
      logListQuery: {
        page_size: 50,
        page_no: 1
      },
      list: [],
      debugLogList: [],
      listLoading: false,
      debugLogListLoading: false,
      field_conf: {
        function_method: 'LoginAuthorizationList'
      },
      field_conf_log: {
        function_method: 'AuthorizationDebugLogList'
      },
      baseInfo: {},
      dialogVisible: false,
      dialogVisibleLog: false,
      formdata: {},
      btnLoading: false,
      rules: {
        authorizationHours: [{ required: true, message: '请填写授权时长', trigger: 'blur' }]
      }
    }
  },
  computed: {
    ...mapGetters(['userinfo'])
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    number_format,
    getInfo() {
      GetBaseData({
        codetypes:
          'LoginAuthorizationStatus'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList(data = {}) {
      this.listLoading = true
      const { tableListQuery = {}} = data
      // 授权状态
      const listQuery = deepClone(this.listQuery)
      this.listQuery['AuthorizationStatus'] && (listQuery['AuthorizationStatus'] = this.listQuery['AuthorizationStatus'].join(','))
      Api.QueryLoginAuthorizationList({ ...listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 生成授权链接
    handleCreateAuthorizationLink() {
      this.dialogVisible = true
      // 获取授权码
      Api.CreateAuthorizationLink({}).then(response => {
        if (response.data.res_status_code === '0') {
          const code = response.data.res_content
          const params = {
            authorizationHours: 2,
            authorizationCode: code // 授权码
          }
          this.getAuthorizationLink(params)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    lookAuthorizationLink(row) {
      this.dialogVisible = true
      const params = {
        authorizationHours: row.authorizationHours,
        authorizationCode: row.authorizationCode
      }
      this.getAuthorizationLink(params)
    },
    // 获取授权链接
    getAuthorizationLink(params) {
      const formdata = Object.assign({}, params)
      formdata.routeUrl = `${location.origin}/#/loginAuthorization/${params.authorizationCode}?t=${new Date().getTime()}`
      formdata.link = '请复制以下链接，打开登录系统的浏览器，进行授权操作' + '\n' + formdata.routeUrl
      this.$set(this, 'formdata', formdata)
    },
    // 生成调试
    handleCreateDebug(row) {
      const data = {}
      data.authorizationCode = row.authorizationCode
      data.issueLink = row.issueLink
      data.authorizationEndTime = row.authorizationEndTime
      this.$refs.iframeDialog.openDialog(data)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 结束调试
    handleEndDebug(row) {
      Api.EndDebug({
        authorizationCode: row.authorizationCode
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 调试记录
    handleDebugLog() {
      this.getDebugLogList()
      this.dialogVisibleLog = true
      this.debugLogListLoading = true
    },
    getDebugLogList(data = {}) {
      const { tableListQuery = {}} = data
      Api.GetDebugLog({
        authorizationCode: this.activeTableRow.authorizationCode,
        ...this.logListQuery,
        ...tableListQuery
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.debugLogList = response.data.res_content.data_list
          this.debugLogtotal = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.debugLogListLoading = false
      })
    },
    submitAndCopy() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          Api.UpdateAuthorizationLink({
            authorizationHours: this.formdata.authorizationHours,
            authorizationCode: this.formdata.authorizationCode
          }).then(response => {
            this.btnLoading = false
            if (response.data.res_status_code === '0') {
              this.dialogVisible = false
              this.getList()
              this.handleCopy(this.formdata.link)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    // 复制授权链接信息
    handleCopy(data) {
      const url = data
      const oInput = document.createElement('input')
      oInput.value = url
      document.body.appendChild(oInput)
      oInput.select() // 选择对象;
      document.execCommand('Copy') // 执行浏览器复制命令
      this.$message({
        message: '保存并复制成功',
        type: 'success'
      })
      oInput.remove()
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
