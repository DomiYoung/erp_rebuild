<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <el-card class="first-card">
        <el-row type="flex" align="middle" justify="space-between">
         <div class="flex_start_center">
            <div v-show="isLoadFinish" class="mr_20">
              <tag :scene="changeType()[1]">{{ changeType()[0] }}</tag>
              <el-button
                v-if="!detailPage.includes(type)"
                :loading="saveLoading"
                type="primary"
                class="primary-btn"
                @click="saveData()">保存</el-button>
              <el-button
                v-if="!detailPage.includes(type)"
                :loading="saveApprovalLoading"
                type="primary"
                class="primary-btn"
                @click="saveData('approval')">保存并提交审批</el-button>

              <el-button
                v-if="detailPage.includes(type)&&changeType()[0]==='草稿'"
                @click="edit">去编辑</el-button>
              <el-button
                v-if="detailPage.includes(type)&&changeType()[0]==='草稿'"
                :loading="approvalLoading"
                type="primary"
                class="primary-btn"
                @click="createApprovalFlow">提交审批</el-button>
              <el-button
                v-if="detailPage.includes(type)&&changeType()[0]==='已驳回'"
                type="primary"
                class="primary-btn"
                @click="copyDoc">复制</el-button>
              <el-button size="mini" class="hasIcon-btn color333" type="default" @click="back">返回</el-button>
            </div>
          <el-alert
            v-show="type==='addUser'"
            :closable="false"
            title="请员工使用和飞书相同的姓名，审批通过后，用户密码会自动返回到用户的飞书。提交审批后,可在飞书-审批-已发起查看审批进度。"
            class="alert-title"
            type="warning"
            show-icon/>
          <el-alert
            v-show="type==='editUser' "
            :closable="false"
            title="提交审批后,可在飞书-审批-已发起查看审批进度。"
            class="alert-title"
            type="warning"
            show-icon/>
          </div>
        </el-row>
      </el-card>
      <div class="body">
        <el-card>
          <el-form
            ref="userForm"
            :model="formData"
            :inline="true"
            :rules="rules"
            class="role-form">
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="用户姓名" prop="copyuser_name" class="common-item">
                  <el-input
                    v-trim
                    v-model="formData.copyuser_name"
                    :disabled="isDisabled"
                    placeholder="用户姓名"
                  />
                </el-form-item>
              </el-col>
              <el-col v-if="+formData.is_external===0" :span="4">
                <el-form-item
                  label="工号"
                  prop="user_job_number"
                  class="common-item">
                  <el-input
                    v-trim
                    v-model="formData.user_job_number"
                    :disabled="isDisabled"
                    placeholder="工号"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item label="外部人员" class="common-item">
                  <el-checkbox
                    v-trim
                    v-model="formData.is_external"
                    :disabled="isDisabled"
                    label=""
                    true-label="1"
                    false-label="0"/>
                </el-form-item>
              </el-col>
              <el-col v-if="formData.is_external==='1'||isDisabled" :span="4">
                <el-form-item
                  label="是否子账号"
                  class="common-item">
                  <el-checkbox
                    v-trim
                    v-model="formData.login_account_type"
                    :disabled="isDisabled"
                    label=""
                    true-label="1"
                    false-label="0"/>
                </el-form-item>
              </el-col>
              <el-col v-if="formData.is_external==='1'||isDisabled" :span="6">
                <el-form-item
                  label="对应的主账号"
                  class="common-item">
                  <el-select
                    v-trim
                    v-model="formData.main_login_id"
                    :disabled="isDisabled"
                    clearable
                    filterable
                    placeholder="对应的主账号">
                    <el-option v-for="item in primaryUserList" :key="item.id" :label="item.user_name" :value="item.id"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-col :span="6">
              <el-form-item
                v-show="apply_category===1"
                label="复制用户"
                label-width="80px"
                class="common-item copy_user">
                <el-input v-model="formData.new_copy_user_name" placeholder="" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="账号使用截至日期" prop="expiry_date">
                <el-date-picker
                  v-trim
                  v-model="formData.expiry_date"
                  :disabled="type!=='addUser'"
                  type="date"
                  placeholder="账号使用截至日期"
                  value-format="yyyy-MM-dd"/>
              </el-form-item>
            </el-col>
          </el-form>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="10" class="title-area">
              <!-- :class="{'require-flag':!detailPage.includes(type)}" -->
              <div>用户系统权限</div>
              <div v-if="!detailPage.includes(type)">
                <el-button type="primary" @click="delItem('system')">删除</el-button>
                <el-button type="primary" @click="addSystemRole">+新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-table
                v-loading="tableLoading"
                ref="systemTable"
                :data="userSystemList"
                border
                stripe
                style="width: 100%"
                max-height="250"
                @selection-change="selectionChangeSystem">
                <el-table-column
                  v-if="!detailPage.includes(type)"
                  type="selection"
                  width="55"/>
                <el-table-column prop="item_name" label="系统" width="180"/>
                <el-table-column label="变动项" width="180">
                  <template slot-scope="scope">
                    {{ changeTypeMap[scope.row.change_item_type] }}
                  </template>
                </el-table-column>
                <el-table-column label="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="10" class="title-area">
              <div :class="{'require-flag':!detailPage.includes(type)}">用户角色</div>
              <div v-if="!detailPage.includes(type)">
                <el-button type="primary" @click="delItem('user')">删除</el-button>
                <el-button type="primary" @click="addUserRole">+新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-table
                v-loading="tableLoading"
                ref="roleTable"
                :data="userRoleList"
                border
                stripe
                style="width: 100%"
                max-height="250"
                @selection-change="handleSelectionChange">
                <el-table-column
                  v-if="!detailPage.includes(type)"
                  type="selection"
                  width="55"/>
                <el-table-column prop="item_name" label="角色" width="180"/>
                <el-table-column label="变动项" width="180">
                  <template slot-scope="scope">
                    {{ changeTypeMap[scope.row.change_item_type] }}
                  </template>
                </el-table-column>
                <el-table-column label="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="10" class="title-area">
              <div>用户店铺权限</div>
              <div v-if="!detailPage.includes(type)">
                <el-button type="primary" @click="delItem('shop')">删除</el-button>
                <el-button type="primary" @click="openStoreDialog">+新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-table v-loading="tableLoading" ref="storeTable" :data="userShopList" border stripe style="width: 100%" max-height="250" @selection-change="selectionChangeShop">
                <el-table-column v-if="!detailPage.includes(type)" type="selection" width="55"/>
                <el-table-column prop="item_name" label="店铺" width="180"/>
                <el-table-column label="变动项" width="180">
                  <template slot-scope="scope">
                    {{ changeTypeMap[scope.row.change_item_type] }}
                  </template>
                </el-table-column>
                <el-table-column label="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </el-card>
        <el-card class="common-card">
          <el-row>
            <el-col :span="10" class="title-area">
              <div>用户品牌配置</div>
              <div v-if="!detailPage.includes(type)">
                <el-button type="primary" @click="delItem('brand')">删除</el-button>
                <el-button type="primary" @click="openBrandDialog">+新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-table v-loading="tableLoading" ref="brandTable" :data="userBrandList" max-height="250" border stripe style="width: 100%" @selection-change="selectionChangeBrand">
                <el-table-column v-if="!detailPage.includes(type)" type="selection" width="55"/>
                <el-table-column prop="item_name" label="品牌" width="180"/>
                <el-table-column label="变动项" width="180">
                  <template slot-scope="scope">
                    {{ changeTypeMap[scope.row.change_item_type] }}
                  </template>
                </el-table-column>
                <el-table-column label="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </el-card>
        <!-- 角色可用付款公司 -->
        <el-card class="common-card">
          <el-row>
            <el-col :span="10" class="title-area">
              <div>角色可用付款公司</div>
              <div v-if="!detailPage.includes(type)">
                <el-button type="primary" @click="delItem('company')">删除</el-button>
                <el-button type="primary" @click="openCompanyDialog">+新增</el-button>
              </div>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="10">
              <el-table v-loading="tableLoading" ref="companyTable" :data="userCompanyList" max-height="250" border stripe style="width: 100%" @selection-change="selectionChangeCompany">
                <el-table-column v-if="!detailPage.includes(type)" type="selection" width="55"/>
                <el-table-column prop="item_name" label="付款公司" width="180"/>
                <el-table-column label="变动项" width="180">
                  <template slot-scope="scope">
                    {{ changeTypeMap[scope.row.change_item_type] }}
                  </template>
                </el-table-column>
                <el-table-column label="更新时间">
                  <template slot-scope="scope">
                    <span>{{ scope.row.update_time?parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}'):"" }}</span>
                  </template>
                </el-table-column>
              </el-table>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <!-- 用户系统权限 -->
    <Recombination ref="systemRecombination" :icon-flag="false" title="新增系统" top="10vh" width="300" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form ref="systemForm" :model="systemForm" :rules="systemFormRules">
            <el-form-item label="系统" prop="system_code">
              <el-select v-model="systemForm.system_code" :remote-method="remoteSystem" placeholder="请选择系统" filterable remote clearable style="width: 200px;" class="filter-item">
                <el-option v-for="item in systemList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
              </el-select>
            </el-form-item>

            <el-form-item class="btn-area">
              <el-button @click="cancelSystemStore('systemForm')">取消</el-button>
              <el-button type="primary" @click="addSystem('systemForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>

    <Recombination ref="roleRecombination" :icon-flag="false" title="新增角色" top="10vh" width="300" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form ref="roleForm" :model="roleForm" :rules="roleFormRules">
            <el-form-item label="角色" prop="role_code">
              <el-select v-trim v-model="roleForm.role_code" :remote-method="remoteRole" placeholder="请选择角色" filterable remote clearable style="width: 200px;" class="filter-item">
                <el-option v-for="item in roleList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
              </el-select>

            </el-form-item>

            <el-form-item class="btn-area">
              <el-button @click="cancelRcbRole('roleForm')">取消</el-button>
              <el-button type="primary" @click="addRole('roleForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
    <Recombination ref="storeRecombination" :icon-flag="false" title="新增店铺" top="10vh" width="300" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form ref="storeForm" :model="storeForm" :rules="storeFormRules">
            <el-form-item label="店铺" prop="shop_no">

              <el-select v-trim v-model="storeForm.shop_no" :remote-method="remoteShop" placeholder="请选择店铺" filterable remote clearable style="width: 200px;" class="filter-item">
                <el-option v-for="item in shopList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
              </el-select>

            </el-form-item>
            <el-form-item class="btn-area">
              <el-button @click="cancelRcbStore('storeForm')">取消</el-button>
              <el-button type="primary" @click="addStore('storeForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
    <Recombination ref="brandRecombination" :icon-flag="false" title="新增品牌" top="10vh" width="300">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form ref="brandForm" :model="brandForm" :rules="brandFormRules " class="common-form">
            <el-form-item label="品牌" prop="brand_code">
              <div class="filter-container">

                <el-select v-trim v-model="brandForm.brand_code" :remote-method="remoteBrand" class="filter-item" placeholder="请选择品牌" clearable remote filterable>
                  <el-option v-for="item in brandList" :key="item.strKey" :label="item.strKey" :value="item.strValue" />
                </el-select>
              </div>
            </el-form-item>
            <el-form-item v-if="type!=='newUserPermissionDetail'&&type!=='userChangePermissionDetail'" class="btn-area">
              <el-button @click="cancelRcbBrand('brandForm')">取消</el-button>
              <el-button type="primary" @click="addBrand('brandForm')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
    <!-- 角色可用付款公司 -->
    <Recombination ref="companyRecombination" title="新增付款公司" :icon-flag="false" top="10vh" width="350" class="common-form">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <el-form :model="companyFormdata" ref="companyFormdata" :rules="roleFormRules">
            <el-form-item label="付款公司" prop="payment_company_no">

              <el-select
                  v-model="companyFormdata.payment_company_no"
                  :remote-method="remoteCompany"
                  remote
                  style="width: 200px;" class="filter-item"
                  clearable
                  placeholder="请选择"
                  filterable
                >
                  <el-option
                    v-for="item in subjectOrCustomersList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
            </el-form-item>
            <el-form-item class="btn-area">
              <el-button @click="cancelCompany('companyFormdata')">取消</el-button>
              <el-button type="primary" @click="addcompany('companyFormdata')">确定</el-button>
            </el-form-item>
          </el-form>
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import Recombination from '@/components/Recombination'
import {
  GetUserPermissionsByUserId,
  CheckUserName,
  EexcuteDataSource,
  GetPermissionApplyBill,
  GetChangeUserPermissionsByUserId,
  SavePermissionApplyBill,
  CreateApprovalFlow
} from '@/api/system'
import { v4 as uuid } from 'uuid'
import { parseTime} from '@/utils/index'
import { GetBaseDataByCodetype, GetUserList } from '@/api/common'
export default {
  name: 'OakUser',
  components: { Contextmenu, CommonTable, Recombination },
  data() {
    return {
      parseTime,
      items: [
        { type: '', label: '标签一' },
        { type: 'success', label: '标签二' },
        { type: 'info', label: '标签三' },
        { type: 'danger', label: '标签四' },
        { type: 'warning', label: '标签五' }
      ],
      id: 0,
      type: '',
      backPath: '',
      apply_category: '',
      tableLoading: false,
      formData: {
        copyuser_name: '',
        is_external: '0',
        login_account_type: 0,
        main_login_id: '',
        new_copy_user_name: '',
        expiry_date: '',
        status: 0,
        user_job_number: ''
      },
      roleForm: { role_code: '' },
      systemForm: {}, // 用户系统权限
      storeForm: { shop_no: '' },
      brandForm: { brand_code: '' },
      primaryUserList: [],
      saveApprovalLoading: false,
      loading: false,
      saveLoading: false,
      approvalLoading: false,
      roleListLoading: false,
      storeListLoading: false,
      brandListLoading: false,
      isLoadFinish: false,
      changeItemList: [], // 变动项
      roleList: [],
      systemList: [],
      detailList: [],
      initDetailList: [],
      companyFormdata: {
        payment_company_no: ''
      },
      subjectOrCustomersList: [],

      detailPage: [
        'newUserPermissionDetail',
        'userChangePermissionDetail',
        'newUserPermissionDetail'
      ],
      disabledFormType: [
        'newUserPermissionDetail',
        'userChangePermissionDetail',
        'newUserPermissionDetail',
        'editUser',
        'editUserChangePermission'
      ],
      description: '请员工使用自己的真实姓名',
      rules: {
        copyuser_name: {
          required: true,
          message: '请输入用户姓名',
          trigger: 'change'
        },
        user_job_number: {
          required: true,
          message: '请输入用户工号',
          trigger: 'change'
        },
        expiry_date: {
          required: true,
          message: '请选择账户截止日期',
          trigger: 'change'
        },
        payment_company_no: {
          required: true,
          message: '请选择付款公司',
          trigger: 'change'
        }
      },
      systemFormRules: {
        system_code: {
          required: true,
          message: '请选择系统',
          trigger: 'change'
        }
      },
      roleFormRules: {
        role_code: {
          required: true,
          message: '请选择角色',
          trigger: 'change'
        }
      },

      storeFormRules: {
        shop_no: {
          required: true,
          message: '请选择店铺',
          trigger: 'change'
        }
      },
      brandFormRules: {
        brand_code: {
          required: true,
          message: '请选择品牌',
          trigger: 'change'
        }
      },
      shopList: [],
      brandList: [],
      changeTypeMap: {},
      total: 0,

      fieldConf: {},
      listQuery: {
        supplier_flag: '',
        role_code: ''
      }, // 搜索条件
      isCopy: false,
      multipleSelection: [],
      multipleSelectionSystem: [],
      multipleSelectionShop: [],
      multipleSelectionBrand: [],
      multipleSelectionCompany: [],
      detailInfo: {},
      styleMap: {
        0: 'info',
        1: 'warning',
        2: 'success',
        3: 'danger'
      },
      statusMap: {
        0: '草稿',
        1: '进行中',
        2: '审批通过',
        3: '审批驳回'
      }
    }
  },
  computed: {
    isDisabled() {
      return this.disabledFormType.includes(this.type)
    },
    // 用户角色列表
    userRoleList() {
      return this.detailList
        ? this.detailList.filter((item) => item.item_type === 1)
        : []
    },
    // 用户店铺列表
    userShopList() {
      return this.detailList
        ? this.detailList.filter((item) => item.item_type === 2)
        : []
    },
    // 用户品牌列表
    userBrandList() {
      return this.detailList
        ? this.detailList.filter((item) => item.item_type === 3)
        : []
    },
    // 用户系统权限
    userSystemList() {
      return this.detailList
        ? this.detailList.filter((item) => item.item_type === 7)
        : []
    },

    // 用户付款公司列表
    userCompanyList() {
      return this.detailList.filter((item) => item.item_type === 99)
    },
  },

  mounted() {
    this.detailList = []
    const { id = 0, type, backPath, isCopy, apply_category } = this.$route.query
    this.id = id
    this.type = type
    this.isCopy = isCopy
    this.backPath = backPath
    this.apply_category = apply_category
    this.getTypeObj()
    // 查看用户详情
    if (this.id) {
      this.getPermissionApplyBill(this.id)
    } else {
      this.isLoadFinish = true
    }
  },
  beforeDestroy() {
    this.id = ''
    this.apply_category = ''
    this.detailList = []
  },
  methods: {
    formatDetailList() {
      this.detailList.forEach((item) => {
        if (item.id) {
          item.uuid = item.id
        } else {
          item.uuid = uuid()
        }
      })
      this.initDetailList.forEach((item) => {
        if (item.id) {
          item.uuid = item.id
        } else {
          item.uuid = uuid()
        }
      })
    },
    changeType() {
      const returnVal = []
      const status_name = this.formData.status_name || '草稿'
      const status_style = this.formData.status_style || 'start'
      returnVal.push(status_name)
      returnVal.push(status_style)
      return returnVal
    },
    initInfo() {
      this.formData.new_copy_user_name = this.$store.getters.userinfo.user_name
      this.GetUserList()
    },
    // 去编辑
    edit() {
      const type =
        this.type === 'newUserPermissionDetail'
          ? 'editAddUserPermission'
          : 'editUserChangePermission'
      this.type = type
      this.$refs['userForm'].clearValidate() // 清除验证
    },
    GetUserList() {
      GetUserList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.primaryUserList = response.data.res_content
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 查询用户权限信息
    getChangeUserPermissionsByUserId() {
      GetChangeUserPermissionsByUserId({
        user_id: this.$store.getters.userinfo.id
      }).then((res) => {
        this.tableLoading = false
        if (res.data.res_status_code == 0) {
          const {
            userinfo: {
              status,
              user_name,
              is_external,
              main_login_id,
              expiry_date,
              user_job_number,
              login_account_type
            },
            detailList: detaillist
          } = res.data.res_content.result
          this.detailList = detaillist
          this.initDetailList = detaillist.concat()
          this.formatDetailList()
          this.formData = {
            ...this.formData,
            copyuser_name: user_name,
            is_external: String(is_external),
            expiry_date,
            status,
            main_login_id,
            user_job_number,
            login_account_type: String(login_account_type)
          }
          if (this.formData.main_login_id === 0) {
            this.formData.main_login_id = ''
          }
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 查询申请信息
    getPermissionApplyBill(id) {
      this.tableLoading = true

      GetPermissionApplyBill({ serviceType: 'UserPermissionApply', id }).then(
        (res) => {
          this.tableLoading = false
          if (+res.data.res_status_code === 0) {
            const {
              status,
              copyuser_name,
              is_external,
              main_login_id,
              expiry_date,
              status_name,
              status_style,
              detailList,
              user_job_number,
              login_account_type
            } = res.data.res_content
            this.detailInfo = res.data.res_content
            this.detailList = detailList
            this.initDetailList = detailList.concat()
            this.formatDetailList()
            this.formData = {
              ...this.formData,
              copyuser_name,
              is_external: String(is_external),
              expiry_date,
              status,
              main_login_id,
              status_name,
              status_style,
              user_job_number,
              login_account_type: String(login_account_type)
            }
            if (this.formData.main_login_id === 0) {
              this.formData.main_login_id = ''
            }
            this.$nextTick(() => {
              this.$refs['userForm'].clearValidate() // 清除验证
            })
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.isLoadFinish = true
        }
      )
    },

    // 复制单据
    copyDoc() {
      const type =
        this.type === 'newUserPermissionDetail' ? 'addUser' : 'editUser'
      this.formData.status_name = ''
      this.formData.status_style = ''
      this.type = type
      this.isCopy = true
    },
    // 输入框失去焦点效验用户名
    checkUserName() {
      const params = { user_name: this.formData.copyuser_name }
      CheckUserName(params).then((response) => {
        if (response.data.res_status_code == 0) {
          const { isSuccess, message } = response.data.res_content
          if (!isSuccess && message) {
            this.$message({
              type: 'error',
              message
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取变动项 code_type
    async getTypeObj() {
      await GetBaseDataByCodetype({ codetype: 'OperateChangeItemType' }).then(
        (response) => {
          if (response.data.res_status_code === '0') {
            const list = response.data.res_content
            list.forEach((item) => {
              this.changeTypeMap[item.value] = item.name
            })
            if (
              this.type !== 'editUserChangePermission' &&
              this.type !== 'editUser' &&
              !this.id
            ) {
              this.getUserInfo()
            }
            if (this.type === 'editUser' && !this.id) {
              this.getChangeUserPermissionsByUserId()
            }
            this.initInfo()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    selectionChangeBrand(val) {
      this.multipleSelectionBrand = val
    },
    selectionChangeShop(val) {
      this.multipleSelectionShop = val
    },
    selectionChangeSystem(val) {
      this.multipleSelectionSystem = val
    },
    // 付款公司
    selectionChangeCompany(val) {
      this.multipleSelectionCompany = val
    },
    

    // 获取用户权限信息
    getUserInfo() {
      const params = { user_id: this.$store.getters.userinfo.id }
      GetUserPermissionsByUserId(params).then((response) => {
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.result.detailList
          this.initDetailList =
            response.data.res_content.result.detailList.concat()
          this.formatDetailList()
          if (this.type === 'editUser') {
            this.formData = {
              ...this.formData,
              ...response.data.res_content.result.userinfo
            }
            if (this.formData.main_login_id === 0) {
              this.formData.main_login_id = ''
            }
            this.formData.copyuser_name = this.formData.user_name
          }
          this.$nextTick(() => {
            this.$refs['userForm'].clearValidate() // 清除验证
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 下拉框-新增一个店铺-远程搜索
    remoteShop(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetShopListForRemote',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.shopList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    /**
     * @description: 用户权限系统
     * @param {*} query
     * @return {*}
     */
    remoteSystem(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'ids_client_tbl',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.systemList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    /**
     * @description: 角色远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteRole(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetRoleList',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.roleList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetBrandListForRemote',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.brandList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    back() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: '/system/myRoleList',
        query: { refreshType: 'userPermissionList' }
      })
    },
    // 取消添加角色
    cancelRcbRole(formName) {
      this.$refs[formName].resetFields()
      this.$refs.roleRecombination.handleClose()
    },
    // 添加用户系统权限
    addSystem(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const system = this.systemList.find(
            (item) => item.strValue === this.systemForm.system_code
          )
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === this.systemForm.system_code
          )
          let flag = false
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('用户系统已存在，请重新选择')
            return
          }
          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 7,
            change_item: 1,
            change_item_type: '1',
            item_id: system.strValue,
            item_name: system.strKey,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 7,
            change_item: 1,
            change_item_type: '1',
            item_id: system.strValue,
            item_name: system.strKey,
            update_time: ''
          })
          this.cancelSystemStore('systemForm')
        } else {
          return false
        }
      })
    },

    addRole(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const role = this.roleList.find(
            (item) => item.strValue === this.roleForm.role_code
          )
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === this.roleForm.role_code
          )
          console.log('filterItems22', filterItems)
          let flag = false
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('角色已存在，请重新选择')
            return
          }
          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 1,
            change_item: 1,
            change_item_type: '1',
            item_id: role.strValue,
            item_name: role.strKey,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 1,
            change_item: 1,
            change_item_type: '1',
            item_id: role.strValue,
            item_name: role.strKey,
            update_time: ''
          })
          this.cancelRcbRole('roleForm')
        } else {
          return false
        }
      })
    },
    openStoreDialog(formName) {
      this.$refs.storeRecombination.handleOpenDialog()
    },
    addStore(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const store = this.shopList.find(
            (item) => item.strValue === this.storeForm.shop_no
          )
          let flag = false
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === store.strValue
          )
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('店铺已存在，请重新选择')
            return
          }
          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 2,
            change_item: 1,
            change_item_type: '1',
            item_id: store.strValue,
            item_name: store.strKey,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 2,
            change_item: 1,
            change_item_type: '1',
            item_id: store.strValue,
            item_name: store.strKey,
            update_time: ''
          })
          this.cancelRcbStore('storeForm')
        } else {
          return false
        }
      })
    },
    // 删除项
    delItem(type) {
      let selection = []
      switch (type) {
        case 'system':
          selection = this.multipleSelectionSystem
          break
        case 'user':
          selection = this.multipleSelection
          break
        case 'shop':
          selection = this.multipleSelectionShop
          break
        case 'company':
          selection = this.multipleSelectionCompany
          break
        default:
          selection = this.multipleSelectionBrand
      }
      console.log('selection', selection)
      selection.forEach((item) => {
        const findIndex = this.initDetailList.findIndex(
          (initItem) => initItem.uuid === item.uuid
        )
        const findNowIndex = this.detailList.findIndex(
          (nowItem) => nowItem.uuid === item.uuid
        )
        console.log('findIndex', findIndex,findNowIndex)
        if (findIndex > -1 && findNowIndex > -1) {
          this.detailList[findNowIndex].change_item_type = '2'
          this.changeItemList.push(this.detailList[findNowIndex])
        } else {
          this.detailList.splice(findNowIndex, 1)
        }
      })
      switch (type) {
        case 'user':
          this.$refs.roleTable.clearSelection()
          break
        case 'system':
          this.$refs.systemTable.clearSelection()
          break
        case 'shop':
          this.$refs.storeTable.clearSelection()
          break
        case 'company':
          this.$refs.companyTable.clearSelection()
          break
        default:
          this.$refs.brandTable.clearSelection()
      }
    },

    // 品牌对话框
    openBrandDialog() {
      this.$refs.brandRecombination.handleOpenDialog()
    },
    // 添加品牌
    addBrand(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const brand = this.brandList.find(
            (item) => item.strValue === this.brandForm.brand_code
          )
          let flag = false
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id === brand.strValue
          )
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('品牌已存在，请重新选择')
            return
          }
          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 3,
            change_item: 1,
            change_item_type: '1',
            item_id: brand.strValue,
            item_name: brand.strKey,
            update_time: ''
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 3,
            change_item: 1,
            change_item_type: '1',
            item_id: brand.strValue,
            item_name: brand.strKey,
            update_time: ''
          })
          this.cancelRcbBrand('brandForm')
        } else {
          return false
        }
      })
    },

    // 取消添加用户系统
    cancelSystemStore(formName) {
      this.$refs[formName].resetFields()
      this.$refs.systemRecombination.handleClose()
    },

    // 取消添加店铺
    cancelRcbStore(formName) {
      this.$refs[formName].resetFields()
      this.$refs.storeRecombination.handleClose()
    },
    // 取消添加品牌
    cancelRcbBrand(formName) {
      this.$refs[formName].resetFields()
      this.$refs.brandRecombination.handleClose()
    },
    // 取消添加付款公司
    cancelCompany(formName) {
      this.$refs[formName].resetFields()
      this.$refs.companyRecombination.handleClose()
    },
    // 用户角色必须要有一项更改
    checkValidate() {
      if (this.userRoleList.length === 0) {
        this.$message.error('请选择用户角色变动项')
      }
    },
    getParams(approvalType) {
      if (!this.formData.is_external) {
        this.formData.is_external = 0
      }
      if (!this.formData.main_login_id) {
        this.formData.main_login_id = 0
      }
      // 新增并且不是变更用户
      if (!this.id) {
        this.changeItemList = this.detailList
      }
      // 复制
      if (this.id && this.isCopy) {
        this.changeItemList = this.detailList
        this.changeItemList.forEach((item) => {
          item.id = 0
          item.master_id = 0
        })
      }
      this.changeItemList.forEach((item) => {
        delete item.uuid
      })
      this.formData.is_external = parseInt(this.formData.is_external)
      let params = {
        serviceType: 'UserPermissionApply',
        id: this.isCopy ? 0 : parseInt(this.id) || 0,
        apply_category: parseInt(this.apply_category),
        isSubmitApproval: !!approvalType,
        apply_user_id: this.$store.getters.userinfo.id,
        detailList: this.changeItemList,
        ...this.formData,
        login_account_type: parseInt(this.formData.login_account_type)
      }

      params = { ...this.detailInfo, ...params }
      return params
    },
    createApprovalFlow() {
      this.approvalLoading = true
      CreateApprovalFlow({
        serviceType: 'UserPermissionApply',
        id: Number(this.id)
      }).then((response) => {
        this.approvalLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
          this.$store.dispatch('delView', this.$route)
          this.$router.push({
            path: '/system/myRoleList',
            query: { refreshType: 'userPermissionList' }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    saveData(approvalType) {
      this.$refs['userForm'].validate((valid) => {
        if (valid) {
          this.checkValidate()
          const params = this.getParams(approvalType)
          if (approvalType) {
            this.saveApprovalLoading = true
          } else {
            this.saveLoading = true
          }
          SavePermissionApplyBill(params).then((response) => {
            if (approvalType) {
              this.saveApprovalLoading = false
            } else {
              this.saveLoading = false
            }
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: response.data.res_message
              })
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                path: '/system/myRoleList',
                query: {
                  refreshType: 'userPermissionList',
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                }
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: '表单校验不通过'
          })
        }
      })
    },
    // 用户系统权限
    addSystemRole() {
      this.$refs.systemRecombination.handleOpenDialog()
    },

    // 添加用户角色
    addUserRole() {
      this.$refs.roleRecombination.handleOpenDialog()
    },

    // -------------------- 角色可用付款公司方法

     /**
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
     remoteCompany(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetUserCompanyDropDownList',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            // 将strValue转化为string
            response.data.res_content.forEach((item) => {
              item.strValue = String(item.strValue)
            })
            this.subjectOrCustomersList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    
    // 新增付款公司
    openCompanyDialog() {
      this.$refs.companyRecombination.handleOpenDialog()
    },
    // 弹框保存
    addcompany(){
      this.$refs['companyFormdata'].validate((valid) => {
        if (valid) {
          const company = this.subjectOrCustomersList.find(
            (item) => item.strValue === this.companyFormdata.payment_company_no
          )
          let flag = false
          const filterItems = this.detailList.filter(
            (findItem) => findItem.item_id  === company.strValue
          )
          filterItems.forEach((item) => {
            if (item.change_item_type !== '2') {
              flag = true
            }
          })
          if (flag) {
            this.$message.error('付款公司已存在，请重新选择')
            return
          }
          this.detailList.push({
            uuid: uuid(),
            id: 0,
            item_type: 99,
            change_item: 1,
            change_item_type: '1',
            item_id: company.strValue,
            item_name: company.strKey,
            user_id : this.$store.getters.userinfo.id,
            update_time: null
          })
          this.changeItemList.push({
            uuid: uuid(),
            id: 0,
            item_type: 99,
            change_item: 1,
            change_item_type: '1',
            item_id: company.strValue,
            item_name: company.strKey,
            user_id : this.$store.getters.userinfo.id,
            update_time: null
          })
          this.cancelCompany('companyFormdata')
        } else {
          return false
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.btn-area {
  text-align: right;
}
.common-detail {
  font-size: 14px;

  .alert-title {
    width: auto;
  }

  .role-form {
    padding-top: 15px;
    padding-left: 15px;
  }
  /deep/ .el-form {
    .el-form-item {
      display: flex;
      align-items: center;
    }
    .common-item {
      .el-form-item__content {
        padding-left: 24px;
      }
    }
  }
  .first-card {
    padding: 10px;
    height: 50px;
  }
}
//远程搜索无下拉标志
.require-flag::before {
  content: '*';
  color: #f56c6c;
  margin-right: 4px;
}
.description-area {
  display: flex;
}
.el-icon-question {
  font-size: 20px;
  padding-right: 10px;
}
.common-card {
  padding: 15px;
  .title-area {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 15px;
  }
}
</style>
