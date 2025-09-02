<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/media/PromoteVidoAuthorizeApplyModule"
      @getDocumentByIdData="getDocumentByIdData"
      @handleInitCb="handleInitCb">
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" label-width="110px" class="form">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="申请单号" prop="apply_no">
                <el-input v-model.trim="formdata.apply_no" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="关联推广号" prop="work_no">
                <p class="auth_time_type top" ><i class="el-icon-warning"></i>点击右侧“...”关联推广</p>
                <el-input v-model.trim="formdata.work_no" disabled clearable placeholder="关联推广号" style="width:87%"/>
                <el-button :disabled="detailDisabled" icon="el-icon-more" style="padding:7px 5px;" @click="handleOpen"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="合同签署方式" prop="contract_sign_type">
                <el-select v-trim v-model="formdata.contract_sign_type" :disabled="detailDisabled" filterable placeholder="合同签署方式" style="width:100%;" @change="handleSignType">
                  <el-option v-for="item in baseInfo.celeb_promote_authorize_contract_sign_type" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="博主名称" prop="nick_name">
                <el-input v-model.trim="formdata.nick_name" clearable disabled/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="推广平台" prop="cele_plateform_name">
                <el-input v-model.trim="formdata.cele_plateform_name" clearable disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="推广商品" prop="goods_name">
                <el-input v-model.trim="formdata.goods_name" clearable disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="发布链接" prop="publish_link">
                <el-input v-model.trim="formdata.publish_link" clearable disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="合同编号" prop="contract_no">
                <el-input v-model.trim="formdata.contract_no" clearable disabled/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="授权期限(月)" prop="auth_time">
                <el-input
                  v-trim
                  v-model="formdata.auth_time"
                  :disabled="detailDisabled"
                  onkeyup="this.value=this.value.replace(/^[^1-9]*$|[^0-9]/g,'')"
                  placeholder="请输入授权期限"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="授权金额" prop="auth_amount">
                <el-input v-model.trim="formdata.auth_amount" :disabled="detailDisabled" clearable />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input v-model.trim="formdata.remark" :disabled="detailDisabled" clearable />
              </el-form-item>
            </el-col>

          </el-row>
          <p class="brder_title"></p>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="结算公司" prop="settlement_company_name">
                <!-- <el-input v-model.trim="formdata.settlement_company_name" clearable disabled/> -->
                <el-select v-model="formdata.settlement_company_id" :disabled="detailDisabled" clearable filterable placeholder="结算公司" style="width: 100%;" class="filter-item" @change="getCompanyIdList">
                  <el-option
                    v-for="item in companyList"
                    :key="item.organ_id"
                    :label="item.name"
                    :value="item.id"
                  />
              </el-select></el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款账户" prop="company_fund_account_id">
                <el-select v-trim v-model="formdata.company_fund_account_id" :disabled="detailDisabled" filterable placeholder="收款账户" style="width:100%;" @change="handleChange">
                  <el-option v-for="item in companyFundAccountList" :key="item.companyFundAccountId" :label="item.companyFundAccount" :value="item.companyFundAccountId"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="收款账户名" prop="company_fund_account_name">
                <el-input v-model.trim="formdata.company_fund_account_name" disabled clearable />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="开户行" prop="company_fund_bank">
                <el-input v-model.trim="formdata.company_fund_bank" clearable disabled/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
    <!-- 关联合同弹框 -->
    <RelatedCom ref="RelatedCom" @submit="handleSubmit"/>
  </div>

</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import RelatedCom from './components/RelatedCom.vue'
import waves from '@/directive/waves' // Waves directive
import { GetBaseDataInt } from '@/api/common'
import Api from '@/api/mediaPromotion/promoteImplementation'
import {
  GetLastCelebCompanyFundInfo, GetCompanyFundAccountList
} from '@/api/media'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    RelatedCom
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        contract_sign_type: 0,
        settlement_company_id: null,
        company_fund_bank: '',
        company_fund_account_name: '',
        company_fund_account_id: ''
      },
      rules: {
        auth_time: [{ required: true, message: '授权期限', trigger: ['blur', 'change'] }],
        auth_amount: [{ required: true, message: '授权金额', trigger: ['blur', 'change'] }],
        work_no: [{ required: true, message: '关联推广号', trigger: ['blur', 'change'] }]
      },
      docModel: 'PromoteVidoAuthorizeApplyModule',
      flagType: this.$route.query.type,
      detailDisabled: +this.$route.query.type === 3,
      baseInfo: {},
      companyFundAccountList: [],
      contract_no: '',
      companyList: []
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      GetBaseDataInt({
        codetypes: 'celeb_promote_auth_time_type,celeb_promote_authorize_contract_sign_type'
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
      Api.GetCelebArchiveCompany().then(res => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content.company_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        this.getCompanyFundAccountList()
        this.$refs.commonPage && this.$refs.commonPage.GetPageTurningId(this.formdata.id, 0)
      }
    },

    /**
     * @description: 关联推广弹框
     * @param {type}
     * @return {type}
     */
    handleOpen() {
      this.$refs.RelatedCom.openHandle()
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 弹框保存
     * @param {type}
     * @return {type}
     */
    handleSubmit(data) {
      this.formdata = {
        ...this.formdata,
        nick_name: data.nickName,
        apply_no: data.contractNo,
        work_no: data.workNo,
        cele_plateform_name: data.celePlateformName,
        publish_link: data.publishLink,
        goods_name: data.goodsName,
        contract_no: data.contractNo,
        launch_id: data.launchId
      }
      this.contract_no = data.contractNo
      this.getLastCelebCompanyFundInfo(data.celebId)
    },

    /**
     * @description: 信息同步
     * @param {type}
     * @return {type}
     */
    getLastCelebCompanyFundInfo(celebId) {
      const params = {
        celebId: celebId
      }
      GetLastCelebCompanyFundInfo(params).then(response => {
        if (+response.data.res_status_code === 0) {
          const { companyFundAccountName, companyFundAccountId, settlementCompanyId, settlementCompanyName, companyFundBank } = response.data.res_content
          this.formdata = {
            ...this.formdata,
            settlement_company_name: settlementCompanyName,
            company_fund_account_id: companyFundAccountId,
            company_fund_account_name: companyFundAccountName,
            company_fund_bank: companyFundBank,
            settlement_company_id: settlementCompanyId
          }
          this.getCompanyFundAccountList()
        }
      })
    },

    /**
     * @description: 收款账号下拉数据源
     * @param {type}
     * @return {type}
     */
    getCompanyFundAccountList() {
      const params = {
        settlementCompanyId: this.formdata.settlement_company_id || 21710
      }
      GetCompanyFundAccountList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.companyFundAccountList = response.data.res_content
        }
      })
    },

    /**
     * @description: 收款账号下拉数据源
     * @param {type}
     * @return {type}
     */
    getCompanyIdList() {
      const params = {
        settlementCompanyId: this.formdata.settlement_company_id || 21710
      }
      GetCompanyFundAccountList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.companyFundAccountList = response.data.res_content
          this.formdata.company_fund_account_id = ''
          this.formdata.company_fund_account_name = ''
          this.formdata.company_fund_bank = ''
        }
      })
    },

    /**
     * @description: 收款账号下拉改变
     * @param {type}
     * @return {type}
     */
    handleChange(val) {
      const list = this.companyFundAccountList.filter(v => v.companyFundAccountId === val)
      this.formdata.company_fund_bank = list[0].companyFundBank
      this.formdata.company_fund_account_name = list[0].companyFundAccountName
    },

    /**
     * @description: 合同签署方式
     * @param {type}
     * @return {type}
     */
    handleSignType(val) {
      this.formdata.contract_no = val ? '' : this.contract_no
    },

    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'approval_status', 0)
        data.formValue = this.formdata
      }
    }
  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  padding: 10px;
  position: relative;
}

.brder_title::before {
  content: "收款账户信息确认";
  position: absolute;
  top: -10px;
  left: 10%;
  transform: translateX(-50%);
  background-color: white;
  padding: 0 10px;
}
.auth_time_type {
  font-size: 12px;
  color: #FF9501;
}
.top {
  margin-top: -25px;
  margin-bottom: 5px;
}
.form{
  margin-top: 20px;
}
</style>
