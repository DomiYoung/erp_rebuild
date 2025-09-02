<template>
  <!-- 管理端详情 -->
  <div
    v-loading="detailLoading"
    class="padding-10-container app-container hlDetail-card-class"
  >

    <sticky
      :sticky-top="104"
      :z-index="10"
      :position="'fixed'"
      style="height: 36px; width: 100%"
    >
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <el-button
                  v-if="
                    operation_type === 'view'
                  "
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="editForm"
                >编辑</el-button
                >
                <el-button
                  v-if="operation_type != 'view' || +type !== 3"
                  :loading="submitLoading"
                  size="mini"
                  type="primary"
                  class="filter-item saveBtn ml_10 hasIcon-btn primary-btn"
                  @click="submitForm()"
                >保存</el-button
                >
                <el-button
                  class="filter-item ml_10 hasIcon-btn color333"
                  size="mini"
                  type="default"
                  @click="returnPage"
                >返回</el-button
                >
              </el-col>

            </el-row>
          </el-col>
        </div>
      </el-row>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="common-height pd10">

              <el-form ref="ruleForm" :model="formData" :rules="rules" :disabled="operation_type === 'view' && +type === 3" label-position="right" label-width="160px">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="客户端名称" prop="clientName">
                      <el-input v-trim v-model="formData.clientName" style="width: 100%"/>
                    </el-form-item>
                  </el-col>

                  <el-col :span="6">
                    <el-form-item label="客户端ID" prop="clientId">
                      <el-input v-trim v-model="formData.clientId" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="是否需要秘钥" prop="requireClientSecret">
                      <el-select v-trim v-model="formData.requireClientSecret" clearable filterable style="width: 100%" >
                        <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item
                      :rules="formData.requireClientSecret?[
                      { required: true, message: '请填写客户端秘钥', trigger: 'blur' }]:null"
                      label="客户端密钥"
                      prop="clientSecrets">
                      <el-popover
                        v-model="visible"
                        placement="bottom"
                        width="500"
                        trigger="click"
                      >

                        <div v-for="(item,index) in formData.clientSecrets " :key="index"> <i class="el-icon-document-copy cp" @click="copy(item)"></i>
                        <i class="el-icon-refresh-right mr-4" @click="refresh(index)"></i>{{ item.contentAfterEncrypt }}</div>
                        <el-link slot="reference" type="primary" @click="visible = !visible">查看密钥</el-link>
                      </el-popover>
                      <el-button icon="el-icon-plus" class="add-btn" @click="RefreshClientSecrets()"/>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="授权类型" prop="allowedGrantTypes">
                      <el-select v-model="formData.allowedGrantTypes" clearable filterable placeholder="授权类型" style="width: 100%" >
                        <el-option v-for="item in baseInfo.ids_grant_type" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="权限范围" prop="allowedScopes">
                      <el-select
                        v-model="formData.allowedScopes"
                        :remote-method="remoteScope"
                        multiple

                        clearable
                        placeholder=""
                        remote
                        filterable
                        style="width: 100%"

                      >
                        <el-option v-for="item in scopeList" :key="item.code" :label="item.name" :value="item.code"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="是否需要使用PKCE协议" prop="requirePkce">
                      <el-select v-model="formData.requirePkce" clearable filterable style="width: 100%">
                        <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="身份Token的生命周期" prop="identityTokenLifetime" >
                      <el-input-number v-trim v-model="formData.identityTokenLifetime" :min="0" :controls="false" placeholder="" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                </el-row>

                <el-row v-show="formData.allowedGrantTypes!=='authorization_code'" :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="Access Token的生命周期" prop="accessTokenLifetime">
                      <el-input-number v-trim v-model="formData.accessTokenLifetime" :min="0" :controls="false" placeholder="" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="AuthorizationCode的生命周期" prop="authorizationCodeLifetime" >
                      <el-input-number v-trim v-model="formData.authorizationCodeLifetime" :min="0" :controls="false" placeholder="" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="刷新Token的生命周期" prop="absoluteRefreshTokenLifetime" >
                      <el-input-number v-trim v-model="formData.absoluteRefreshTokenLifetime" :min="0" :controls="false" placeholder="" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="可滑动刷新Token的生命周期" prop="slidingRefreshTokenLifetime" >
                      <el-input-number v-trim v-model="formData.slidingRefreshTokenLifetime" :min="0" :controls="false" placeholder="" style="width: 100%"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="12">
                    <el-col :span="12">
                      <el-form-item label="刷新时间类型" prop="refreshTokenExpiration">
                        <el-select v-model="formData.refreshTokenExpiration" clearable filterable style="width: 100%">
                          <el-option v-for="item in baseInfo.ids_refresh_token_expiration" :key="item.value" :label="item.name" :value="item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item
                        v-show="formData.allowedGrantTypes==='client_credentials'"
                        :rules="formData.allowedGrantTypes==='client_credentials'?[
                        { required: true, message: '请选择绑定用户', trigger: 'change' }]:null"
                        label="绑定用户"
                        prop="bindUserIds">
                        <!-- <el-input v-trim v-model="formData.bindUserIds" /> -->
                        <el-select v-model="formData.bindUserIds" clearable filterable placeholder="绑定用户" class="w100" >
                          <el-option v-for="item in erpa_user_tbl_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                        </el-select>
                      </el-form-item>
                    </el-col>

                  </el-col>

                  <el-col :span="6">
                    <el-form-item label="系统地址" prop="systemUri">
                      <el-input v-trim v-model="formData.systemUri" />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="是否外部系统" prop="externalSystem">
                      <el-select v-model="formData.externalSystem" clearable filterable style="width: 100%" >
                        <el-option v-for="item in baseInfo.common_bool" :key="item.value" :label="item.name" :value="item.value" />
                      </el-select>
                    </el-form-item>
                  </el-col>

                </el-row>
                <el-row>
                  <el-col :span="6">
                    <el-form-item
                      :rules="formData.externalSystem=== 1 ?[
                      { required: true, message: '请选择系统管理员', trigger: 'change' }]:null"
                      label="系统管理员"
                      prop="systemAdminUser"
                    >
                      <el-select v-model="formData.systemAdminUser" clearable filterable placeholder="系统管理员" class="w100" >
                        <el-option v-for="item in erpa_user_tbl_list" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="备注" >
                      <el-input v-trim v-model="formData.description" type="textarea"/>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="系统图标" prop="logoUri">
                      <UploadFile id="logo" :files="formData.logoUri" :accepted-files="'.jpg,.gif,.png'" :is-allow="operation_type!=='view'" :max-files="1" @changeFile="changeFile"/>
                    </el-form-item>
                  </el-col>
                </el-row>

              </el-form>
              <el-row style="margin-bottom:20px" >
                <el-col :span="18">  <el-button
                  :disabled="operation_type==='view'"
                  class="filter-item"
                  round
                  type="default"
                  icon="el-icon-close"
                  @click="delTableRow()"
                >删除   <span
                  v-if="multipleSelection.length"
                >( {{ multipleSelection.length }} )</span
                ></el-button>
                </el-col>
                <el-col :span="6">
                  <el-button
                    v-waves
                    :disabled="operation_type==='view'"
                    class="filter-item hasIcon-btn "
                    round
                    type="default"
                    icon="el-icon-plus"
                    @click="addUrl"
                  >新建</el-button
                  >
                </el-col>

              </el-row>
              <el-table
                ref="multipleTable"
                :data="tableData"
                header-cell-class-name="headerstyle2"
                class="tableStyle2  "
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%"
                @selection-change="handleSelectionChange">
                <el-table-column
                  v-show="operation_type!=='view'"
                  type="selection"
                  width="55"/>
                <el-table-column
                  type="index"
                  width="50"/>

                <el-table-column
                  prop="content"
                  label="回调地址"
                >
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.content" :disabled="operation_type==='view'"/>
                  </template>
                </el-table-column>
              </el-table>

            </el-col>
          </el-row
        ></el-card>
      </div>
    </sticky>
    <el-dialog :visible.sync="dialogVisible" title="确认是否刷新密钥？" append-to-body>
      <span>刷新后原始密钥会失效，请谨慎操作</span>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="RefreshClientSecrets(refresh)">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import Sticky from '@/components/Sticky'
import CommonPage from '@/views/commonPage/commonForm'
import { GetBaseDataInt, GetBaseData } from '@/api/common'
import { EexcuteDataSource } from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import {
  GetSpecifyApiScopes, GenerateSercetKey, AddOrUpdateClient, GetClientDetail
} from '@/api/systemApi/orderChangeWarehouseMark'
import UploadFile from '@/components/UploadFile'
import { deepClone } from '@/utils/index'
import _ from 'lodash'
export default {
  name: 'ProductRangeDetail',
  components: {
    CommonPage,
    Sticky,
    UploadFile
  },
  directives: {
    waves
  },
  data() {
    return {
      visible: false,
      detailLoading: false,
      dialogVisible: false,
      backPath: '/product/productSeriesList',
      operation_type: 'view',
      submitLoading: false,
      docModel: 'IdsClient',
      scopeList: [],
      formData: {
        clientName: '',
        id: 0,
        clientSecrets: [],
        allowedScopes: 'api1',
        requirePkce: 1,
        identityTokenLifetime: 300,
        allowedGrantTypes: '',
        accessTokenLifetime: 3600,
        authorizationCodeLifetime: 300,
        absoluteRefreshTokenLifetime: 2592000,
        slidingRefreshTokenLifetime: 1296000,
        refreshTokenExpiration: '1'
      },
      id: '',
      type: '',
      module: 'sso',
      logData: {},
      baseInfo: {},
      multipleSelection: [],
      activeIndex: null,
      tableData: [
      ],
      erpa_user_tbl_list: [],
      rules: {
        clientName: [
          { required: true, message: '请填写客户端名称', trigger: 'blur' }
        ],
        clientId: [
          { required: true, message: '请填写客户端ID', trigger: 'blur' }
        ],
        requireClientSecret: [
          { required: true, message: '请选择是否需要秘钥', trigger: 'blur' }
        ],
        allowedGrantTypes: [
          { required: true, message: '请填写授权类型', trigger: 'blur' }
        ],
        allowedScopes: [
          { required: true, message: '请选择权限范围', trigger: 'blur' }
        ],
        systemUri: [
          { required: true, message: '请输入系统地址', trigger: 'blur' }
        ],
        logoUri: [
          { required: true, message: '请上传系统图标', trigger: 'blur' }
        ],
        requirePkce: [
          { required: true, message: '请选择是否需要使用PKCE协议', trigger: 'blur' }
        ],
        externalSystem: [
          { required: true, message: '请选择是外部系统', trigger: 'change' }
        ],
        refreshTokenExpiration: [
          { required: true, message: '请选择刷新时间类型', trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {
    const { type, id, backPath } = this.$route.query
    this.id = id
    this.type = type
    this.backPath = backPath
    this.getInfo()
    if (this.id) {
      this.getDetail()
      this.operation_type = 'view'
    } else {
      this.remoteScope('api1')
      this.operation_type = 'edit'
    }
  },
  methods: {
    deepClone,
    refresh(index) {
      this.activeIndex = index
      this.dialogVisible = true
    },
    copy(item) {
      const oInput = document.createElement('input')
      oInput.value = item.content
      document.body.appendChild(oInput)
      oInput.select() // 选择对象;
      document.execCommand('Copy') // 执行浏览器复制命令
      this.$message({
        message: '复制成功',
        type: 'success'
      })
      oInput.remove()
    },

    /**
     * @description:权限远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteScope(query) {
      if (query) {
        this.remoteDebounce(query)
      } else {
        this.scopeList = []
      }
    },
    remoteDebounce: _.debounce(function(query) {
      GetSpecifyApiScopes({ keyword: query }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.scopeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }, 400),

    // 生成密钥
    RefreshClientSecrets(itemSpl) {
      GenerateSercetKey().then(response => {
        if (+response.data.res_status_code === 0) {
          if (!itemSpl) {
            this.formData.clientSecrets = this.formData.clientSecrets || []
            this.formData.clientSecrets.push(response.data.res_content)
          } else {
            this.formData.clientSecrets.splice(this.activeIndex, 1, response.data.res_content)
            this.dialogVisible = false
          }
          this.$message({
            type: 'success',
            message: '刷新/生成密钥成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const _list = this.tableData.filter(item => item.content)
          if (_list.length === 0) {
            this.$message.error('请填写系统回调地址')
            return
          }
          this.formData.redirectUris = []
          _list.forEach((item) => {
            this.formData.redirectUris.push(item.content)
          })
          const csArr = this.formData.clientSecrets.map(item => item.content)
          const params = { ...this.formData, clientSecrets: csArr }
          this.submitLoading = true
          AddOrUpdateClient(params).then(response => {
            this.submitLoading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: response.data.res_message
              })
              this.returnPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    addUrl() {
      this.tableData.push({ content: null })
    },
    /**
     * @description: 页面 假删除
     * @param {*}
     * @return {*}
     */
    delTableRow() {
      this.tableData.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const _list = [...this.tableData]
      const newArr = []
      _list.forEach((item, index) => {
        if (indexList.indexOf(index) < 0) {
          newArr.push(item)
        }
      })
      this.tableData = newArr
    },

    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 系统图标上传
    changeFile(i) {
      this.$set(this.formData, 'logoUri', i)
    },
    getInfo() {
      GetBaseDataInt({
        codetypes:
          'common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ... response.data.res_content }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes:
          'ids_grant_type,ids_scope,ids_refresh_token_expiration'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = { ...this.baseInfo, ... response.data.res_content }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      EexcuteDataSource({
        data_source_code: 'erpa_user_tbl'
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.erpa_user_tbl_list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    returnPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.backPath,
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    editForm() {
      this.operation_type = 'edit'
    },
    getDetail() {
      const params = { id: this.id }
      this.detailLoading = true
      GetClientDetail({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.formData = { ...this.formData, ...res.data.res_content }
          this.tableData = this.formData.redirectUris
          this.formData.refreshTokenExpiration = this.formData.refreshTokenExpiration.toString()
          this.remoteScope(this.formData.allowedScopes)
          this.$forceUpdate()
          this.detailLoading = false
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
<style lang="scss" scoped>
.add-btn{
  position:absolute;
  right:0
}
/deep/.el-input-number input{
  text-align:left
}

.mr-4{
      margin-right: 4px;
}
</style>
