<template>
  <div v-loading="formLoading" class="custom-account">
    <el-form
      ref="ruleForm"
      :model="ruleForm"
      :rules="rules"
      class="ruleForm"
      label-position="right"
      label-width="120px"
    >
      <el-row>
        <el-col :span="12" class="customer-choosemain">
          <!-- company_code 传到后台 -->
          <el-form-item label="客户主体" prop="biz_customer_id" style="margin-bottom:0">
            <!-- <span v-if="flag===3">{{ ruleForm.company_name }}</span> -->
            <ChooseMain :nc-id.sync="ruleForm.biz_customer_id" :nc-name.sync="ruleForm.company_name" :nc-code.sync="ruleForm.company_code" :is-check-link="false" :is-can-edit="flag===1" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="账户名称" prop="company_body">
            <el-input v-trim :disabled="flag!==1" v-model="ruleForm.company_body" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
          </el-form-item>
        </el-col>
        <!-- <el-col :span="12">
                    <el-form-item label="账户类型" prop="account_category">
                        <el-select :disabled="flag===3" v-trim v-model='ruleForm.account_category' class="w100" clearable filterable placeholder='请选择' >
                            <el-option v-for="item in account_type_list" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                            </el-option>
                        </el-select>
                    </el-form-item>
                </el-col> -->
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="和主体关系" prop="is_relation">
            <el-select v-trim :disabled="ruleForm.is_edit<1 || flag===3" v-model="ruleForm.is_relation" class="w100" clearable filterable placeholder="请选择" >
              <el-option v-for="item in relationships_list" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="币种" prop="currency_list">
            <el-select v-trim ref="selectDom" :disabled="flag===3" v-model="ruleForm.currency_list" class="w100" value-key="value" clearable placeholder="币种" multiple @keyup.enter.native="handleFilter" >
              <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item
            :rules="{required: true, message: '请输入银行名称', trigger: 'change'}"
            prop="open_bank_name"
            label="银行名称">
            <el-select
              v-trim
              v-model="ruleForm.open_bank_name"
              :remote-method="(query)=>{getAjaxOptions(query,a)}"
              remote
              class="w100"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option v-for="item in baseInfo.company_fund_bank_tbl" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item prop="bank_branch_name" label="开户行支行" :rules="{required: true, message: '请输入开户行支行', trigger: 'blur'}">
            <el-input v-trim v-model="ruleForm.bank_branch_name" type="text" placeholder="请输入开户行支行" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>

        <el-col :span="12">
          <el-form-item label="账号" prop="account_no">
            <el-input v-trim :disabled="flag!==1" v-model="ruleForm.account_no" placeholder="请输入" clearable filterable @keyup.enter.native="handleFilter" />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备注" prop="memo">
            <el-input v-trim :disabled="flag===3" :rows="3" v-model="ruleForm.memo" type="textarea"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="附件" prop="file_list">
            <span v-if="!ruleForm.file_list&&flag===3">无附件</span>
            <UploadFile id="logo" :files="ruleForm.file_list" :disabled="true" :is-allow="flag !== 3" :accepted-files="'.jpg,.png'" :max-files="9999" @changeFile="changeFile"/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="flag!==1&&flag!==4">
        <el-col :span="12">
          <el-form-item label="创建人" prop="create_user_id">
            <span>{{ ruleForm.create_user_name }}</span>
            <!-- <el-input :disabled="flag===3" placeholder='请输入' v-trim v-model='ruleForm.create_user_id' clearable filterable  /> -->
            <!-- <el-select v-trim v-model='ruleForm.create_user_id' class="w100" clearable filterable placeholder='请选择建单人' @keyup.enter.native="handleFilter" >
                            <el-option v-for="item in create_user_list" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                            </el-option>
                        </el-select> -->
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="修改人" prop="update_user_id">
            <span>{{ ruleForm.update_user_name }}</span>
            <!-- <el-input placeholder='请输入' v-trim v-model='ruleForm.update_user_id' clearable filterable  /> -->
            <!-- <el-select v-trim v-model='ruleForm.update_user_id' class="w100" clearable filterable placeholder='请选择最近更新人' @keyup.enter.native="handleFilter" >
                            <el-option v-for="item in updateUserList" :key="item.user_id" :label="item.user_name" :value="item.user_id">
                            </el-option>
                        </el-select> -->
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="flag!==1&&flag!==4" >
        <el-col :span="12" style="margin-top:-16px;">
          <el-form-item label="创建日期" prop="create_time">
            <span>{{ parseTime(ruleForm.create_time) }}</span>
            <!-- <el-date-picker value-format="yyyy-MM-dd"  v-trim v-model="ruleForm.update_time" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期">
                        </el-date-picker> -->
          </el-form-item>
        </el-col>
        <el-col :span="12" style="margin-top:-16px;">
          <el-form-item label="修改日期" prop="update_time">
            <span>{{ parseTime(ruleForm.update_time) }}</span>
            <!-- <el-date-picker value-format="yyyy-MM-dd"  v-trim v-model="ruleForm.update_time" style="width: 100%;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期">
                        </el-date-picker> -->
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <!-- <el-button type="text" v-if="flag !== 3" @click="clearForm('ruleForm')">清 空</el-button> -->
      <!-- <el-button icon="el-icon-circle-close" @click="handlerClose">取 消</el-button> -->
      <!-- <el-button icon="el-icon-folder-delete" :loading="setInvalidLoading" v-if="flag === 3" type="text" @click="handleSettingInvalid">作 废</el-button> -->
      <!-- <el-button icon="el-icon-edit" v-if="isAllowEdit && flag === 3&&(+ruleForm.activity_approval_state === 10 ||
              +ruleForm.activity_approval_state === 40)" @click="gotoEditActivity">去修改</el-button> -->
      <el-button v-if="flag === 3" icon="el-icon-edit" @click="gotoEditAccount">去修改</el-button>
      <el-button v-if="flag !== 3" :loading="saveDraftLoading" icon="el-icon-edit" type="primary" @click="handlerSaveDraft">保存</el-button>
      <!-- <el-button
            icon="el-icon-check"
                :loading="approveLoading"
                v-if="+ruleForm.HasPower!==0&&checkPermissionByMeta('busOperation',this.$route.meta.page_functions) == '9' &&
                    +flag !== 1 &&
                    +ruleForm.activity_approval_state === 20
                "
                type="primary"
                @click="handleAudit(ruleForm)"
            >审批</el-button> -->
      <!-- <el-button
            icon="el-icon-check"
            :loading="approveLoading"
            v-if="
            +ruleForm.HasPower!==0&&
            checkPermissionByMeta(
                'busOperation',
                this.$route.meta.page_functions
            ) == '9' &&
                +flag !== 1 &&
                +ruleForm.activity_approval_state === 20
            "
            type="primary"
            @click="handleCencelAudit(ruleForm)"
            >撤销审核</el-button> -->
      <!-- <el-button
            icon="el-icon-position"
            :loading="submitApproveLoading"
            v-if="
            checkPermissionByMeta(
                'busOperation',
                this.$route.meta.page_functions
            ) == '9' &&
                +flag !== 1 &&
                (+ruleForm.activity_approval_state === 10 ||
                +ruleForm.activity_approval_state === 40)
            "
            type="primary"
            @click="handlerSaveDraft(1)"
            >提交审核</el-button> -->
    </span>
    <el-dialog v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" title="审核" width="600px">
      <el-form ref="ruleForm" :model="ruleCheckForm" label-position="right" label-width="120px">
        <el-form-item label="审核状态" prop="approval_result">
          <el-radio-group v-trim v-model="approval_state">
            <el-radio label="1">通过</el-radio>
            <el-radio label="2">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="原因" prop="reason">
          <el-input v-trim :rows="4" v-model="ruleForm.reason" type="textarea" placeholder="请输入原因"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="adoptLoading" type="primary" @click="handleApprove(approval_state)">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, validateIsEmpty } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  EexcuteDataSource
} from '@/api/system'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import ChooseMain from '@/components/ChooseMain' // 客户主体
import CusNetName from '@/components/CusNetName' // 客户网名
import UploadFile from '@/components/UploadFile'
import {
  SubmitFundAccount,
  SettingInvalid
} from '@/api/finance'

export default {
  name: 'CustomerAccountInfo',
  components: {
    ChooseMain,
    CusNetName,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    flag: {
      type: Number,
      default: 1 // 区分新增修改查看 3 查看
    },
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      baseInfo: {},
      ruleForm: { // 表单数据

      },
      ruleCheckForm: { // 审核

      },
      rules: {
        biz_customer_id: [
          { required: true, message: '请选择客户主体', trigger: 'change' }
        ],
        is_relation: [
          { required: true, message: '和主体关系', trigger: 'change' }
        ],
        currency_list: [
          { required: true, message: '币种', trigger: 'change' }
        ],
        account_no: [
          { required: true, message: '账号', trigger: 'blur' }
        ],
        company_body: [
          { required: true, message: '账户名称', trigger: 'blur' }
        ],
        file_list: [
          {
            required: true,
            message: '请上传附件',
            trigger: 'change'
          }
        ]
      }, // 表单规则
      setInvalidLoading: false, // 作废 loading
      saveDraftLoading: false, // 保存草稿的loading效果
      shop_list: [], // 店铺
      account_type_list: [], // 账户类型
      relationships_list: [], // 与主体关系
      currencyList: [], // 币种
      create_user_list: [], // 创建人
      updateUserList: [], // 更新人
      dialogVisible: false, // 审核弹框容器
      formLoading: false //
    }
  },
  computed: {
    isAllowEdit() {
      // 查看详情是否允许 修改 只有在 10 草稿 40 驳回状态可以
      return (
        this.ruleForm.activity_approval_state === '10' ||
            this.ruleForm.activity_approval_state === '40'
      )
    }
  },
  watch: {
    flag: {
      handler: function(newVal, oldVal) {
        // init data when it is not added
        // 不是新增的情况 执行初始化
        if (+newVal === 1) {
          this.$nextTick(() => {
            this.clearForm('ruleForm')
          })

          return
        } else {
          // this.$refs.ruleForm && this.$refs.ruleForm.resetFields();
        }
        // 复制
        if (+newVal === 4) {

        }
      },
      deep: true,
      immediate: true
    },
    objData: {
      handler: function(newValue, oldValue) {
        this.getInitInfo(id)
        const { id } = newValue
        if (id) {
          const {
            ...data
          } = newValue
          this.ruleForm = data
          const _currencyList = data.currency_list.map((item) => {
            return {
              value: item.currency
            }
          })
          const _file_list = data.file_list.join(',')
          this.$set(this.ruleForm, 'currency_list', _currencyList)
          this.$set(this.ruleForm, 'file_list', _file_list)
          this.$nextTick(() => {
            this.formLoading = false
            this.$refs.ruleForm.clearValidate()
          })
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.formLoading = true
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  destroyed() {},
  methods: {
    parseTime,
    amountFormat,
    validateIsEmpty,
    checkPermissionByMeta,
    /**
         * @description: 查看时点击去修改按钮
         * @param {type}
         * @return {type}
         */
    gotoEdit() {
      this.$emit('update:flag', 2)
    },
    /**
         * @description: get init data
         * @param {type}
         * @return:
         */
    async getInitInfo(type) {
      // 币种
      await GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 与主体关系
      await GetBaseDataByCodetype({ codetype: 'company_relation' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.relationships_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 提交审核
         * @param {type}
         * @return {type}
         */
    handleSubmitAudit(row) {
      this.handleCommonUpdateType('提交审核', {
        id: this.ruleForm.id,
        state: 20
      })
    },
    /**
         * @description: 审核
         * @param {type}
         * @return {type}
         */
    handleAudit(row) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['aduitruleForm'].resetFields()
      })
    },
    /**
         * @description: 撤销审核
         * @param {type}
         * @return {type}
         */
    handleCencelAudit() {
      this.handleCommonUpdateType('撤销审核', { id: this.ruleForm.id, state: 10 })
    },
    /**
         * @description: 审核确定
         * @param {type}
         * @return {type}
         */
    handleApprove(type) {
      if (+type > 1) {
        this.handleSaveReject()
      } else {
        this.adoptLoading = true
        this.handleSaveAdopt()
      }
    },
    /**
         * @description: 审核确定
         * @param {type}
         * @return {type}
         */
    handleSaveAdopt() {
      this.handleCommonUpdateType('审核', {
        id: this.ruleForm.id,
        state: 100,
        reason: this.aduitruleForm.reason
      })
    },
    /**
         * @description: 驳回确定
         * @param {type}
         * @return {type}
         */
    handleSaveReject() {
      if (!this.aduitruleForm.reason) {
        return this.$message({
          type: 'error',
          message: '请输入驳回原因'
        })
      }
      this.adoptLoading = true
      this.handleCommonUpdateType('驳回', {
        id: this.ruleForm.id,
        state: 100,
        reason: this.aduitruleForm.reason
      })
    },
    /**
         * @description: 修改活动状态公用
         * @param {type}
         * @return {type}
         */
    handleCommonUpdateType(text, obj) {
      this.$confirm(`确定${text}活动?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        if (text + '' === '提交审核') {
          this.submitApproveLoading = true
        } else if (text + '' === '审核') {
          this.adoptLoading = true
        } else if (text + '' === '驳回') {
          this.rejectLoading = true
        }
        SubmitActivityState(obj).then((res) => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: `${text}成功!`
            })
            this.dialogVisible = false
            this.submitApproveLoading = false
            this.adoptLoading = false
            this.rejectLoading = false
            this.handlerClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
            this.submitApproveLoading = false
            this.adoptLoading = false
            this.rejectLoading = false
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: `已取消${text}`
        })
        this.submitApproveLoading = false
        this.adoptLoading = false
        this.rejectLoading = false
      })
    },
    /**
         * @description: close the modal 关闭窗口
         * @param {type}
         * @return:
         */
    handlerClose() {
      this.clearForm('ruleForm')
      this.ruleForm = {}
      this.$emit('handleCloseThat', true)
    },
    /**
         * @description: 作废
         * @param {type}
         * @return {type}
         */
    handleSettingInvalid() {
      this.setInvalidLoading = true
      SettingInvalid({
        id: this.ruleForm.id
      }).then((response) => {
        this.setInvalidLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '提交成功！'
          })
          // 如果选择了保存创建下一条
          if (this.saveAfterCheck) {
            this.clearForm('ruleForm')
          } else {
            this.handlerClose()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 提交草稿 save draft
         * @param type {String} 1 审批
         * @return:
         */
    handlerSaveDraft: function(type = '') {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        const formdata = JSON.parse(JSON.stringify(this.ruleForm))
        const _file_list = formdata.file_list
        formdata.file_list = _file_list.split(',')
        const state = formdata.activity_approval_state
        // when state is 10 or 40
        // 10 草稿 40 已驳回
        // let stateIsAllowChange = +state === 10 || +state === 40;
        // if (+state === 10 || +state === 40) {
        // if (+type === 1) {
        //     // 20 审批中
        //     formdata.activity_approval_state = "20";
        // }
        // }
        const params = {
          ...formdata
        };
        // 如果是复制清空id
        +this.flag === 4 ? (params.id = '') : ''
        if (+type === 1) {
          this.submitApproveLoading = true
        } else {
          this.saveDraftLoading = true
        }
        params.currency_list = params.currency_list.map((item) => {
          return {
            master_id: 0,
            currency: item.value,
            currency_name: item.name
          }
        })
        SubmitFundAccount(params).then((response) => {
          this.saveDraftLoading = false
          this.submitApproveLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '提交成功！'
            })
            // 如果选择了保存创建下一条
            if (this.saveAfterCheck) {
              this.clearForm('ruleForm')
            } else {
              this.handlerClose()
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
         * @description: 去修改操作
         * @param {type}
         * @return {type}
         */
    gotoEditAccount() {
      this.$emit('update:flag', 2)
    },
    /**
         * @description: 客户网名 子组件数据返还，（客户主体 地址等）
         * @param {type}
         * @return {type}
         */
    handleBackMainCb(cbData) {
      const cbDataAddress = cbData.receiver_address
      this.$set(this.formdata, 'company_id', '')
      this.$set(this.formdata, 'company_name', '')
      this.$set(this.formdata, 'company_id', cbDataAddress.company_id)
      this.$set(this.formdata, 'company_name', cbDataAddress.company_name)
    },
    /**
         * @description: clear form
         * @param formRef {type}
         * @param excludeFields
         * @return:
         */
    clearForm: function(formRef, ...excludeFields) {
      this.$refs[formRef].resetFields()
      const obj1 = this.$data
      const obj2 = this.$options.data.call(this)
      if (!excludeFields || excludeFields.length === 0) {
        excludeFields = ['rules']
      }
      for (const attrName in obj1) {
        if (excludeFields && excludeFields.includes(attrName)) {
          continue
        }
        obj1[attrName] = obj2[attrName]
      }
    },
    // 上传附件
    changeFile(i) {
      this.$set(this.ruleForm, 'file_list', i)
    },
    /**
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query, item) {
      EexcuteDataSource({ data_source_code: 'company_fund_bank_tbl', keyword_value: query || '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          const listData = response.data.res_content
          this.$set(this.baseInfo, 'company_fund_bank_tbl', [...listData])
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
    .dialog-footer {
        width: 100%;
        float: left;
        text-align: right;
    }
    .customer-choosemain {
        /deep/ .el-select {
            width: 88%;
        }
    }
    .custom-account {
        padding: 20px;
        box-sizing: border-box;
        /deep/ .el-form-item--mini .el-form-item__content, /deep/ .el-form-item--mini .el-form-item__label {
            line-height: 28px;
        }
    }

</style>
