 <!-- eslint-disable --> <!-- 放在文件最顶部 -->
<template>
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <tag v-if="flag == 3" :scene="filterTag(formdata)[1]">{{ filterTag(formdata)[0] }}</tag>
                  <el-button
                    v-show="flag != 3"
                    v-waves
                    v-preventReClick
                    :loading="saveLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="createOrUpdatePromotion(0)"
                  >保存</el-button>
                  <el-button
                    v-show="flag != 3"
                    v-waves
                    v-preventReClick
                    :loading="saveAndPushLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="createOrUpdatePromotion(1)"
                  >保存并提交审批</el-button>
                  <el-button
                    v-show="flag != 3"
                    v-waves
                    v-preventReClick
                    size="mini"
                    class="color333"
                    @click="closeCurrentPage"
                  >取消</el-button>
                  <el-button
                    v-show="flag == 3 && formdata.status == '0'"
                    v-waves
                    v-preventReClick
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit(2)"
                  >编辑</el-button>
                  <el-button
                    v-show="flag == 3 && formdata.status == '0' "
                    v-waves
                    v-preventReClick
                    :loading="pushLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    icon="el-icon-s-promotion"
                    @click="onSubmitCheck"
                  >提交审批</el-button>
                  <el-button
                    v-show="flag == 3 && approvePermissionData.is_revoke && formdata.status == '10'"
                    v-waves
                    v-preventReClick
                    size="mini"
                    type="default"
                    class="color333"
                    @click="revokeCheck"
                  >撤回</el-button>
                  <el-button
                    v-show="flag == 3"
                    v-waves
                    v-preventReClick
                    size="mini"
                    type="default"
                    class="color333"
                    @click="toEdit(4)"
                  >复制</el-button>
                  <el-button
                    v-show="flag == 3 && formdata.status == '20' && formdata.status != '100' && checkPermissionByMeta('invalid',$route.meta.page_functions)=='9'"
                    v-waves
                    v-preventReClick
                    :loading="invalidLoading"
                    size="mini"
                    type="default"
                    class="color333"
                    @click="handleInvalid"
                  >作废</el-button>
                </el-col>
                <!-- <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                  </div>
                </el-col> -->
                <el-col v-if="flag==3" :span="8">
                  <div class="flex_end_center pd0_5">
                    <div
                      v-if="flag == 3 && formdata.status == '10'"
                    >
                      <el-alert
                        v-if="isBlack && approvePermissionData.is_reciew"
                        :closable="false"
                        show-icon
                        class="black-item"
                        type="error"
                      >
                        <template slot="title">客户已加入黑名单</template>
                      </el-alert>
                      <span
                        v-else-if="next_approval_user"
                        class="fz-13 mr_20"
                      >
                        待{{ approvePermissionData.is_reciew ? '您' : next_approval_user }}审批：
                      </span>
                    </div>
                    <ApproveBtnGroup
                      ref="approveBtnGroup"
                      :is-show-btn="flag == 3 && formdata.status == '10' && approvePermissionData.is_reciew"
                      :approve-btn-disable="isBlack"
                      :is-approve-show-top-slot="true"
                      parent-component-name="BrandAuthorizationInformation"
                      @spBtnOprFunc="spBtnOprFunc"
                    >
                      <div v-if="shopNames" slot="approve_header_content">
                        <div class="mg_bom_10">
                          <span>客户以下品牌</span>
                          <span class="red">授权期限超过3个月</span>
                        </div>
                        <div class="mg_bom_10">{{ shopNames }}</div>
                      </div>
                    </ApproveBtnGroup>
                  </div>
                </el-col>
              </el-row>
            </el-col>
            <el-col
              v-if="flag>1"
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="right-align-center"
            />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form
                ref="ruleForm"
                :model="formdata"
                :rules="rules"
                :disabled="flag==3"
                class="pd10"
                label-width="100px"
              >
                <div v-if="+flag == 3 && formdata.chapter_type == 2 && (formdata.in_channel == 'DF' || ['QD18','QD19','QD35'].includes(formdata.in_channel))">
                  <el-divider content-position="left">合同信息</el-divider>
                  <el-row>
                    <el-col v-for="item in htInfoList" :key="item.country_type_name" :span="12">
                      <el-form-item :label="item.country_type_name">
                        <div v-for="i in item.ht_list" :key="i.id">
                          <a :href="i.filepath" target="_blank" rel="noopener noreferrer" class="back_url_color bold underline ht-hover">{{ i.contract_no }}</a>
                          <span class="color7f ml_10">{{ `[${i.start_sign_time_yyyymmdd} ~ ${i.expire_time_yyyymmdd}]` }}</span>
                        </div>
                      </el-form-item>
                    </el-col>
                  </el-row>

                </div>
                <el-divider content-position="left">基础信息</el-divider>
                <el-row :gutter="50">
                  <el-col :span="12">
                    <el-row class="form-main-body-class">
                      <el-row :gutter="20">
                        <el-col>
                          <el-form-item label="签章类型" prop="chapter_type">
                            <el-radio-group v-model="formdata.chapter_type" v-trim>
                              <el-radio key="1" label="1">电子签章</el-radio>
                              <el-radio key="2" label="2">鲜章</el-radio>
                            </el-radio-group>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="12">
                          <el-form-item label="内部渠道" prop="in_channel">
                            <el-select
                              v-model="formdata.in_channel"
                              v-trim
                              filterable
                              clearable
                              placeholder="内部渠道"
                              class="w100"
                              @change="changeInChannel"
                            >
                              <el-option
                                v-for="item in internalChannelList"
                                :key="item.sales_channel"
                                :label="item.sales_channel_name"
                                :value="item.sales_channel"
                              />
                            </el-select>
                          </el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item label="店铺" prop="shop">
                            <el-select
                              v-if="['QD18','QD19','QD35'].includes(formdata.in_channel)"
                              v-model="formdata.shop"
                              v-trim
                              :remote-method="remoteShop"
                              remote
                              filterable
                              clearable
                              placeholder="店铺"
                              class="w100"
                              @change="changeShop"
                            >
                              <el-option
                                v-for="item in fxShopList"
                                :key="item.seller_id"
                                :label="item.seller_shop"
                                :value="item.shop_no"
                              />
                            </el-select>
                            <el-select
                              v-else
                              v-model="formdata.shop"
                              v-trim
                              :remote-method="remoteShop"
                              remote
                              filterable
                              clearable
                              placeholder="店铺"
                              class="w100"
                              @change="changeShop"
                            >
                              <el-option
                                v-for="item in shopList"
                                :key="item.shop_no"
                                :label="item.shop_name"
                                :value="item.shop_no"
                              />
                            </el-select>
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="12">
                          <el-form-item
                            label="授权店铺"
                            prop="authorization_shop"
                          >
                            <el-input
                              v-model="formdata.authorization_shop"
                              v-trim
                              clearable
                              placeholder="授权店铺"
                            />
                          </el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item
                            label="外部渠道"
                            prop="out_channel"
                          >
                            <el-input
                              v-model="formdata.out_channel"
                              v-trim
                              clearable
                              placeholder="外部渠道"
                            />
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="12">
                          <el-form-item label="旺旺ID" prop="wangwang_id">
                            <el-input
                              v-model="formdata.wangwang_id"
                              v-trim
                              placeholder="旺旺ID"
                              clearable
                            />
                          </el-form-item>
                        </el-col>
                        <el-col :span="12">
                          <el-form-item label="公司" prop="company_name">
                            <el-input
                              v-model="formdata.company_name"
                              v-trim
                              placeholder="公司"
                              clearable
                            />
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row :gutter="20">
                        <el-col :span="24">
                          <el-form-item label="链接" prop="client_url">
                            <el-input
                              v-model="formdata.client_url"
                              v-trim
                              placeholder="链接"
                              clearable
                            />
                          </el-form-item>
                        </el-col>
                      </el-row>
                      <el-row class="import-opr-container">
                        <!-- 查看状态 以及 完善状态时不可修改 -->
                      </el-row>
                    </el-row>
                  </el-col>
                  <el-col v-if="+flag != 3" :span="11">
                    <el-button
                      type="primary"
                      class="hasIcon-btn primary-btn"
                      icon="el-icon-d-arrow-left"
                      @click="handleSmartFill"
                    >智能填充</el-button>
                    <div class="fill-container">
                      <el-form ref="fillForm" :model="fillData" label-position="left">
                        <el-form-item prop="authorization_shop" label="授权店铺：" label-width="70px">
                          <el-input v-model="fillData.authorization_shop" v-trim />
                        </el-form-item>
                        <el-form-item prop="out_channel" label="外部渠道：" label-width="70px">
                          <el-input v-model="fillData.out_channel" v-trim />
                        </el-form-item>
                        <el-form-item prop="wangwang_id" label="旺旺ID：" label-width="56px">
                          <el-input v-model="fillData.wangwang_id" v-trim />
                        </el-form-item>
                        <el-form-item prop="company_name" label="公司：" label-width="42px">
                          <el-input v-model="fillData.company_name" v-trim />
                        </el-form-item>
                        <el-form-item prop="client_url" label="链接：" label-width="42px">
                          <el-input v-model="fillData.client_url" v-trim />
                        </el-form-item>
                      </el-form>
                    </div>
                  </el-col>
                </el-row>
                <el-divider content-position="left">授权信息</el-divider>
                <AuthorizationInfo ref="AuthorizationInfo" :refresh="isRefreshJJflow" :check-form="checkForm" :obj-info="formdata" :auth-info-list="authInfoList" :flag="flag" @getAuthorizationInfo="getAuthorizationInfo" @getIeleteIds="getIeleteIds" @getDetail="getDetail(detailId, 0)" />
              </el-form>
            </el-col>
            <el-col
              v-if="+flag === 3"
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="border-left"
            >
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :status="formdata.status"
                :is-custom="true"
                :is-low-code-type="true"
                :log-data="logData"
                :modular_key="modular_key"
                :is-show-tabs="true"
                :active-name="activeName"
                :is-approve-show-top-slot="true"
                :is-show-sp-btn="flag == 3 && formdata.status == '10' && approvePermissionData.is_reciew"
                :approve-btn-disable="isBlack"
                parent-component-name="BrandAuthorizationInformation"
                @spBtnOprFunc="spBtnOprFunc"
                @nextApproval="nextApproval"
              >
                <div v-if="shopNames" slot="approve_header_content">
                  <div class="mg_bom_10">
                    <span>客户以下品牌</span>
                    <span class="red">授权期限超过3个月</span>
                  </div>
                  <div class="mg_bom_10">{{ shopNames }}</div>
                </div>
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>

        </el-card>
      </div>
      <div class="footer"></div>
    </div>
  </div>
</template>

<script>
/* eslint-disable*/
import { mapGetters } from 'vuex'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { CheckUserPower, GetBaseData } from '@/api/common'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Apis from '@/api/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone, addClac } from '@/utils/index'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import '@/styles/activitySetpriceManagement/index.scss'
import AuthorizationInfo from './components/AuthorizationInfo'
import {
  GetSellerInfoWithFilter,
  GetSalesChannelList,
  GetShopName, GetDetailForCopy,
  GetContractInfo,
  BlackListCheck,
  AuthorizedTimeCheck,
  BecomeInvalid
} from '@/api/brand'

export default {
  name: 'BrandAuthorizationInformation',
  components: {
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    AuthorizationInfo
  },
  directives: {
    waves
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow

    }
  },
  props: {},
  data() {
    return {
      loading: false,
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      flag: +this.$route.query.type, // 1 新增 2 修改 3 查看 4 复制 5 续签
      baseInfo: {},
      formdata: {
        chapter_type: '1',
        in_channel: '',
        shop: '',
        authorization_shop: '',
        out_channel: '',
        wangwang_id: '',
        company_name: '',
        client_url: '',
        status: ''
      },
      rules: {
        in_channel: [
          { required: true, message: '请选择内部渠道', trigger: 'change' }
        ],
        chapter_type: [
          { required: true, message: '请选择签章类型', trigger: 'change' }
        ],
        shop: [
          { required: true, message: '请选择店铺', trigger: 'change' }
        ]
      },
      saveLoading: false, // 保存
      saveAndPushLoading: false, // 保存并递交
      pushLoading: false, // 提交审核
      detailId: +this.$route.query.id,
      activeName: 'approveAndComment',
      logData: {},
      btnPrev: false,
      btnNext: false,
      isCreate: 0, // 0 创建 1 创建并提交 2 继续提交
      modular_key: 'brand_authorization',
      fxShopList: [], // 分销店铺
      shopList: [], // 非分销店铺
      internalChannelList: [], // 内部渠道
      backPath: this.$route.query.backPath,
      fillData: {
        authorization_shop: '',
        out_channel: '',
        wangwang_id: '',
        company_name: '',
        client_url: ''
      }, // 智能填充数据
      docModel: 'BrandAuthApplicationOrder',
      htInfoList: [], // 合同信息
      authInfoList: [], // 点击复制 授权信息
      approvePermissionData: {}, // 获取当前人员的审批权限
      isRefreshJJflow: false, // 是否刷新审批流
      isBlack: false, // 是否黑名单
      shopNames: '', // 授权区间超过六个月店铺名
      flowOperationData: {
        docModel: 'BrandAuthApplicationOrder',
        id: +this.$route.query.id
      },
      delIds: [], // 删除的明细的id
      next_approval_user: '',
      invalidLoading: false,
      module: 'brdms'
    }
  },
  computed: {
    ...mapGetters(['jjflowModalIsShow']),
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }
  },
  watch: {
    formdata: {
      handler: function(newVal, oldVal) {
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // 新增时 重置数据源
    if (this.detailId) {
      this.checkUserPermission()
      this.handleWarning()
      if (this.flag !== 4) this.getDetail(this.detailId, 0)
    }
    this.resetOpr()
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.flag === 4 && this.getDetailforCopy()
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    amountFormat,
    parseTime,
    addClac,
    /**
     * @description: 获取初始化基础拓展数据
     * @param {*}
     * @return {*}
     */
    getInfo() {
      // 内部渠道
      GetSalesChannelList().then(response => {
        if (response.data.res_status_code === '0') {
          this.internalChannelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes: 'brand_authorized_status'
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
    },
    getShopList(e, query) {
      // 查询店铺名称(非分销渠道) ['QD18','QD19','QD35']
      if (e !== 'QD18' && e !== 'QD19' && e !== 'QD35') {
        GetShopName({ channel: e, name: query }).then(response => {
          if (response.data.res_status_code === '0') {
            this.shopList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        // 查询分销店铺名称
        GetSellerInfoWithFilter({ name: query }).then(response => {
          if (response.data.res_status_code === '0') {
            this.fxShopList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    filterTag(row) {
      const returnVal = []
      this.baseInfo.brand_authorized_status &&
        this.baseInfo.brand_authorized_status.forEach((element) => {
          if (element.value === row.status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    checkForm(formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate(valid => {
          if (valid) {
            resolve()
          } else reject()
        })
      })
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    createOrUpdatePromotion(type) {
      this.isCreate = type

      const list = []
      list.push(this.checkForm('ruleForm'))
      if (this.$refs.AuthorizationInfo) {
        list.push(this.$refs.AuthorizationInfo.submitForm())
      }
      Promise.all(list).then(() => {
        if (this.flag == 1 || this.flag == 4) {
          this.formdata.operation_type = 'create'
        }
        if (this.flag == 2) {
          this.formdata.operation_type = 'edit'
        }
        const formData = {
          'DocModel': this.docModel,
          'FormData': JSON.stringify({ ...this.formdata })
        }
        this[`${type === 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
        const params = {
          module: this.module,
          params: { ...formData }
        }
        Apis[type === 0 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval']({ ...params }).then(res => {
          this[`${type === 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '保存成功！'
            })
            this.$router.push({
              path: '/brand/brandAuthorizationInformation',
              query: {
                id: res.data.res_content,
                t: +new Date(),
                parent_t: this.$route.query.t,
                type: 3, // 1 新增 2 修改 3 查看 4 复制
                backPath: this.backPath
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 5000
            })
          }
        })
      }
      ).catch(e => {
        return e
      })
    },
    /**
     * @description: 获取当前操作人的权限
     * @param {*}
     * @return {*}
     */
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async response => {
        if (+response.data.res_status_code === 0) {
          const { res_content } = response.data
          this.$set(this, 'approvePermissionData', res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.getDetail(this.detailId, 1)
    },
    /**
     * @description: 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      this.loading = true
      // this.setJJflowData([]) // 清空审批流数据
      const queryData = {
        DocModel: this.docModel,
        id
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      Apis.GetDocumentById({
        ...params
      }).then(response => {
        this.loading = false
        this.$nextTick(() => {
          if (+response.data.res_status_code === 0) {
            if (this.detailId !== response.data.res_content.info.id) {
              this.editRoute(response.data.res_content.info.id)
            }
            const res_content = Object.freeze(response.data.res_content)
            this.formdata = { ...res_content.info }
            if (this.flag === 5) {
              const form = {
                chapter_type: this.formdata.chapter_type,
                in_channel: this.formdata.in_channel,
                shop: this.formdata.shop,
                authorization_shop: this.formdata.authorization_shop,
                out_channel: this.formdata.out_channel,
                wangwang_id: this.formdata.wangwang_id,
                company_name: this.formdata.company_name,
                client_url: this.formdata.client_url,
                status: '',
                shop_name: this.formdata.shop_name
              }
              this.formdata = deepClone(form)
            }
            this.logData = {
              listQuery: {
                key: res_content.info.id,
                table: 'product_authorization_tbl',
                serviceCode: 'doc'
              }
            }
            if (+this.flag === 3 && +this.formdata.chapter_type === 2 && (this.formdata.in_channel === 'DF' || ['QD18','QD19','QD35'].includes(formdata.in_channel))) {
              this.getContractInfo()
            }
            this.getShopList(this.formdata.in_channel, this.formdata.shop_name)
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    // 查询合同信息
    getContractInfo() {
      GetContractInfo({
        sales_channel: this.formdata.in_channel,
        shop_no: this.formdata.shop
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.htInfoList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 更新路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      if (this.backPath) {
        route.query = {
          backPath: this.backPath,
          flag: this.flag,
          id: Id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      } else {
        route.query = {
          flag: this.flag,
          id: Id,
          t: this.$route.query.t
        }
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      const params = {
        module: this.module,
        params: { ...this.flowOperationData }
      }
      Apis.commonApprove({
        ...params
        // remark: this.flowOperationData['reason']
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack()
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(res.data.res_message + '，确定后将自动驳回', '黑名单客户', {
            confirmButtonText: '确定',
            callback: action => {
              if (action && action === 'confirm') {
                this.rejectCheck()
              } else if (action && action === 'cancel') {
                this.spCallBack()
              }
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
        // remark: this.flowOperationData['reason']
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      Apis.commonReject({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 提交审核
     * @param {type}
     * @return {type}
     */
    onSubmitCheck() {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: this.detailId
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.pushLoading = true
      Apis.CreateJJFlow({ ...paramsData }).then(
        (res) => {
          this.pushLoading = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '已提交！'
            })
            this.spCallBack()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    toEdit(type) {
      this.$router.push({
        path: 'brandAuthorizationInformation',
        query: {
          id: this.detailId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: type, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.backPath
        }
      })
    },
    /**
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    resetOpr() {
      if (this.$refs['ruleForm']) {
        this.$refs['ruleForm'].resetFields()
      }
      if (this.$refs['fillForm']) {
        this.$refs['fillForm'].resetFields()
      }
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    // 切换内部渠道
    changeInChannel(val) {
      this.formdata.shop = ''
      this.formdata.authorization_shop = ''
      this.formdata.out_channel = ''
      this.formdata.wangwang_id = ''
      this.formdata.company_name = ''
      this.formdata.client_url = ''
    },
    remoteShop(query) {
      if (query) {
        this.getShopList(this.formdata.in_channel, query)
      } else {
        this.fxShopList = []
        this.shopList = []
      }
    },
    changeShop(val) {
      // 店铺为分销店铺，授权店铺，外部渠道，旺旺ID等自动带出
      if (['QD18','QD19','QD35'].includes(this.formdata.in_channel) && val) {
        const obj = this.fxShopList.find(item => item.shop_no === val)
        this.$set(this.formdata, 'authorization_shop', obj.seller_shop)
        this.$set(this.formdata, 'out_channel', obj.fx_customers_chanel_name)
        this.$set(this.formdata, 'wangwang_id', obj.wwid)
        this.$set(this.formdata, 'company_name', obj.company_name)
        this.$set(this.formdata, 'client_url', obj.seller_shop_shop_link)
        this.$set(this.formdata, 'shop_name', obj.seller_shop)
      } else {
        const obj = this.shopList.find(item => item.shop_no === val)
        obj && this.$set(this.formdata, 'shop_name', obj.shop_name)
      }
    },
    // 操作：同意/驳回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      // const temp = null
      const { reason: remark } = spBtnFormData
      this.flowOperationData = Object.assign(this.flowOperationData, { remark })
      spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    // 撤回
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: { ...this.flowOperationData }
            }
            Apis.commonReCall({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.spCallBack()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(err => {
          console.log('撤回', err)
        })
    },
    handleWarning() {
      // 校验是否在黑名单
      BlackListCheck({ id: this.detailId }).then(response => {
        if (response.data.res_status_code === '0') {
          this.isBlack = response.data.res_content.is_exist
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 校验授权区间是否大于6个月
      AuthorizedTimeCheck({ id: this.detailId }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shopNames = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    spCallBack() {
      this.isShowSpModal = true
      this.isRefreshJJflow = true // 是否刷新审批流程
      // this.flowOperationData = null
      this.getDetail(this.detailId, 0)
      this.checkUserPermission()
    },
    // 复制
    getDetailforCopy() {
      this.loading = true
      GetDetailForCopy({ id: this.detailId }).then(response => {
        if (response.data.res_status_code === '0') {
          this.formdata = response.data.res_content
          this.getShopList(this.formdata.in_channel, this.formdata.shop_name)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.loading = false
      })
    },
    // 智能填充
    handleSmartFill() {
      this.formdata = Object.assign(this.formdata, this.fillData)
    },
    // 获取授权信息
    getAuthorizationInfo(value) {
      this.formdata.detail_list = deepClone(value)
    },
    // 获取删除的明细id
    getIeleteIds(value) {
      if (value) {
        this.delIds.push(value)
      }
      const ids = [...new Set(this.delIds)] // 去重
      const delete_ids = ids.join(',') // 拼接为字符串
      this.$set(this.formdata, 'delete_ids', delete_ids)
    },
    nextApproval(val) {
      if (val && val.emp_list) {
        this.next_approval_user = (val.emp_list.map(item => item.user_name)).join(',')
      }
    },
    handleInvalid() {
      this.invalidLoading = true
      BecomeInvalid({ id: this.detailId }).then(response => {
        this.invalidLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '已作废'
          })
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang='scss' scoped>
/deep/ {
  .el-divider--horizontal{
    width: 98%;
    margin: 24px auto;
  }
  .el-divider__text{
    font-size: 16px;
  }
}
.fill-container{
  border: 1px solid #ccc;
  padding: 0 10px;
  margin-top: 10px;
  /deep/ {
    input{
      border: none;
      padding: 0;
    }
    .el-form-item__label{
      padding: 0;
      font-weight: 400;
    }
    .el-form-item--mini.el-form-item{
      margin-bottom: 0;
    }
  }
}

.padding-10-container.app-container {
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
/deep/ .text-align-left .el-input__inner {
  text-align: left;
}

/deep/.el-form-item .el-form-item__label {
  line-height: 28px !important;
}

>>> .el-tabs__content {
  overflow: visible;
}
.ht-hover{
  &:hover,&:focus{
    color:#027db4;
    text-decoration: underline;
  }
}
.black-item{
  padding: 0 5px;
  margin-right: 10px;
  width:150px;
  /deep/ .el-alert__title,span{
    color:#F56C6C !important;
  }
}
.red{
  color: red;
}
</style>
