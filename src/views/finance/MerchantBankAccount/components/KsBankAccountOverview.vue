<template>
  <!-- 物料详情组件 -->
  <el-form ref="ruleForm" :model="formData" :rules="rules" :disabled="operation_type === 'view' && type === '2'" label-width="140px">
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item
          :class="calssCom('biz_customer_id')"
          label="客户主体"
          prop="biz_customer_id"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('biz_customer_id')"
            @mouseleave="mouseleaveType('biz_customer_id')"
          >
            <div v-if="showFn('biz_customer_id')" class="tips">
              {{ changeObj["biz_customer_id"] }}
            </div>
            <ChooseMain :nc-id.sync="formData.biz_customer_id" :nc-name.sync="formData.company_name" :nc-code.sync="formData.company_code" :is-check-link="false" />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('acc_name')" label="账户名称" prop="acc_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('acc_name')"
            @mouseleave="mouseleaveType('acc_name')"
          >
            <div v-if="showFn('acc_name')" class="tips">
              {{ changeObj["acc_name"] }}
            </div>
            <el-input
              v-model="formData.acc_name"
              v-trim
              :disabled="Object.keys(changeObj).includes('acc_name')"
              placeholder="请输入账户名称"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('is_relation')" label="和主体关系" prop="is_relation">
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_relation')"
            @mouseleave="mouseleaveType('is_relation')"
          >
            <div v-if="showFn('is_relation')" class="tips">
              {{ changeObj["is_relation"] }}
            </div>
            <el-select
              v-model="formData.is_relation"
              :disabled="Object.keys(changeObj).includes('is_relation')"
              placeholder="和主体关系"
              filterable
              clearable
            >
              <el-option
                v-for="item in baseInfo.company_relation"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('currency')" label="币种" prop="currency_list">
          <div
            class="max-width"
            @mouseenter="mouseoverType('currency')"
            @mouseleave="mouseleaveType('currency')"
          >
            <div v-if="showFn('currency')" class="tips">
              {{ changeObj["currency"] }}
            </div>
            <el-select
              v-model="formData.currency_list"
              :disabled="Object.keys(changeObj).includes('currency')"
              placeholder="币种"
              filterable
              multiple
            >
              <el-option
                v-for="item in baseInfo.currency"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('open_bank_name')" label="银行名称" prop="open_bank_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('open_bank_name')"
            @mouseleave="mouseleaveType('open_bank_name')"
          >
            <div v-if="showFn('open_bank_name')" class="tips">
              {{ changeObj["open_bank_name"] }}
            </div>
            <el-select
              v-model="formData.open_bank_name"
              :remote-method="(query)=>{getAjaxOptions(query)}"
              remote
              class="w100"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option v-for="item in baseInfo.company_fund_bank_tbl" :key="item.strValue" :label="item.strKey" :value="item.strValue" />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('bank_branch_name')" label="开户行支行" prop="bank_branch_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('bank_branch_name')"
            @mouseleave="mouseleaveType('bank_branch_name')"
          >
            <div v-if="showFn('bank_branch_name')" class="tips">
              {{ changeObj["bank_branch_name"] }}
            </div>
            <el-input
              v-model="formData.bank_branch_name"
              v-trim
              :disabled="Object.keys(changeObj).includes('bank_branch_name')"
              placeholder="请输入开户行支行"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('account_no')" label="账号" prop="account_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('account_no')"
            @mouseleave="mouseleaveType('account_no')"
          >
            <div v-if="showFn('account_no')" class="tips">
              {{ changeObj["account_no"] }}
            </div>
            <el-input
              v-model="formData.account_no"
              v-trim
              :disabled="Object.keys(changeObj).includes('account_no')"
              placeholder="请输入账号"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>

      <el-col :span="8">
        <el-form-item :class="calssCom('source_code')" label="来源系统" prop="source_code">
          <div
            class="max-width"
            @mouseenter="mouseoverType('source_code')"
            @mouseleave="mouseleaveType('source_code')"
          >
            <div v-if="showFn('source_code')" class="tips">
              {{ changeObj["source_code"] }}
            </div>
            <!-- :disabled="Object.keys(changeObj).includes('source_code')" -->
            <el-select
              v-model="formData.source_code"
              disabled
              placeholder="来源系统"
            >
              <el-option
                v-for="item in baseInfo.DataSource"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('swift_code')" label="swiftCode" prop="swift_code">
          <div
            class="max-width"
            @mouseenter="mouseoverType('swift_code')"
            @mouseleave="mouseleaveType('swift_code')"
          >
            <div v-if="showFn('swift_code')" class="tips">
              {{ changeObj["swift_code"] }}
            </div>
            <el-input
              v-model="formData.swift_code"
              v-trim
              :disabled="Object.keys(changeObj).includes('swift_code')"
              placeholder="请输入swiftCode"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('bank_address')" label="银行地址" prop="bank_address">
          <div
            class="max-width"
            @mouseenter="mouseoverType('bank_address')"
            @mouseleave="mouseleaveType('bank_address')"
          >
            <div v-if="showFn('bank_address')" class="tips">
              {{ changeObj["bank_address"] }}
            </div>
            <el-input
              v-model="formData.bank_address"
              v-trim
              :disabled="Object.keys(changeObj).includes('bank_address')"
              placeholder="请输入银行地址"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('company_address')" label="公司地址" prop="company_address">
          <div
            class="max-width"
            @mouseenter="mouseoverType('company_address')"
            @mouseleave="mouseleaveType('company_address')"
          >
            <div v-if="showFn('company_address')" class="tips">
              {{ changeObj["company_address"] }}
            </div>
            <el-input
              v-model="formData.company_address"
              v-trim
              :disabled="Object.keys(changeObj).includes('company_address')"
              placeholder="请输入公司地址"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('is_domestic_bank')" label="境内/境外" prop="is_domestic_bank">
          <div
            class="max-width"
            @mouseenter="mouseoverType('is_domestic_bank')"
            @mouseleave="mouseleaveType('is_domestic_bank')"
          >
            <div v-if="showFn('is_domestic_bank')" class="tips">
              {{ changeObj["is_domestic_bank"] }}
            </div>
            <el-select
              v-model="formData.is_domestic_bank"
              v-trim
              :disabled="Object.keys(changeObj).includes('is_domestic_bank')"
              placeholder="请选择境内/境外"
            >
              <el-option
                v-for="item in baseInfo.is_domestic_bank"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('bank_corporate_direct')" label="是否直连" prop="bank_corporate_direct">
          <div
            class="max-width"
            @mouseenter="mouseoverType('bank_corporate_direct')"
            @mouseleave="mouseleaveType('bank_corporate_direct')"
          >
            <div v-if="showFn('bank_corporate_direct')" class="tips">
              {{ changeObj["bank_corporate_direct"] }}
            </div>
            <el-select
              v-model="formData.bank_corporate_direct"
              v-trim
              :disabled="Object.keys(changeObj).includes('bank_corporate_direct')"
              placeholder="请选择是否直连"
              clearable
              filterable
            >
              <el-option
                v-for="item in baseInfo.bank_corporate_direct"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('account_type')" label="账号性质" prop="account_type">
          <div
            class="max-width"
            @mouseenter="mouseoverType('account_type')"
            @mouseleave="mouseleaveType('account_type')"
          >
            <div v-if="showFn('account_type')" class="tips">
              {{ changeObj["account_type"] }}
            </div>
            <el-select
              v-model="formData.account_type"
              v-trim
              :disabled="Object.keys(changeObj).includes('account_type')"
              placeholder="账号性质"
              clearable
              filterable
            >
              <el-option
                v-for="item in baseInfo.bank_account_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('account_status')" label="账号状态" prop="account_status">
          <div
            class="max-width"
            @mouseenter="mouseoverType('account_status')"
            @mouseleave="mouseleaveType('account_status')"
          >
            <div v-if="showFn('account_status')" class="tips">
              {{ changeObj["account_status"] }}
            </div>
            <el-select
              v-model="formData.account_status"
              v-trim
              :disabled="Object.keys(changeObj).includes('account_status')"
              placeholder="请输入公司地址"
              clearable
              filterable
            >
              <el-option
                v-for="item in baseInfo.account_status"
                :key="item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('attribute_name')" label="属性名称" prop="attribute_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('attribute_name')"
            @mouseleave="mouseleaveType('attribute_name')"
          >
            <div v-if="showFn('attribute_name')" class="tips">
              {{ changeObj["attribute_name"] }}
            </div>
            <el-select
              v-model="formData.attribute_name"
              v-trim
              :disabled="Object.keys(changeObj).includes('attribute_name')"
              placeholder="请选择属性名称"
              clearable
              filterable
            >
              <el-option
                v-for="item in baseInfo.attribute_name"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('reg_date')" label="开户时间" prop="reg_date">
          <div
            class="max-width"
            @mouseenter="mouseoverType('reg_date')"
            @mouseleave="mouseleaveType('reg_date')"
          >
            <div v-if="showFn('reg_date')" class="tips">
              {{ changeObj["reg_date"] }}
            </div>
            <el-date-picker
              v-model="formData.reg_date"
              :disabled="Object.keys(changeObj).includes('reg_date')"
              type="date"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              style="width: 100%;"
              placeholder="请选择开户时间"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="8">
        <el-form-item :class="calssCom('end_date')" label="销户时间" prop="end_date">
          <div
            class="max-width"
            @mouseenter="mouseoverType('end_date')"
            @mouseleave="mouseleaveType('end_date')"
          >
            <div v-if="showFn('end_date')" class="tips">
              {{ changeObj["end_date"] }}
            </div>
            <el-date-picker
              v-model="formData.end_date"
              type="date"
              format="yyyy-MM-dd"
              value-format="yyyy-MM-dd"
              style="width: 100%;"
              placeholder="请选择销户时间"
              :disabled="Object.keys(changeObj).includes('company_address')"
              clearable
              filterable
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="8">
        <el-form-item :class="calssCom('account_usage_list')" label="账号用途" prop="account_usage_list">
          <div
            class="max-width"
            @mouseenter="mouseoverType('account_usage_list')"
            @mouseleave="mouseleaveType('account_usage_list')"
          >
            <div v-if="showFn('account_usage_list')" class="tips">
              {{ changeObj["account_usage_list"] }}
            </div>
            <el-select
              v-model="formData.account_usage_list"
              v-trim
              :disabled="Object.keys(changeObj).includes('account_usage_list')"
              placeholder="请选择"
              multiple
              collapse-tags
              clearable
              filterable
            >
              <el-option
                v-for="item in baseInfo.account_usage"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="16">
        <el-form-item :class="calssCom('memo')" label="备注" prop="memo">
          <div
            class="max-width"
            @mouseenter="mouseoverType('memo')"
            @mouseleave="mouseleaveType('memo')"
          >
            <div v-if="showFn('memo')" class="tips">
              {{ changeObj["memo"] }}
            </div>
            <el-input
              v-model="formData.memo"
              v-trim
              :disabled="Object.keys(changeObj).includes('memo')"
              :rows="3"
              placeholder="请输入备注"
              clearable
              filterable
              type="textarea"
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="24">
        <el-form-item label="附件" prop="file_list">
          <UploadFile
            id="logo"
            :files="formData.file_list"
            :version="2"
            :accepted-files="'.xlsx,.xls,.pdf,.png,.jpg'"
            :max-files="10"
            :is-allow="true"
            @changeFileList="changeFileList"
          />
        </el-form-item>
      </el-col>
    </el-row>
  </el-form>
</template>
<script>
import { mouseoverType, mouseleaveType, filterObjKeys, getMasterBaseData, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import { EexcuteDataSource } from '@/api/system'
import UploadFile from '@/components/UploadFile'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import { GetBaseDataInt, GetBaseData } from '@/api/common'
export default {
  name: 'CmtMaterialDetail',
  components: {
    UploadFile,
    ChooseMain
  },
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    operation_type: {
      type: [String],
      default: ''
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      formData: {
        source_code: 0,
        currency_list: []
      },
      visible: {}, // 用于存储哪些字段应当显示
      rules: {
        biz_customer_id: [
          { required: true, message: '请选择客户主体', trigger: 'blur' }
        ],
        acc_name: [
          { required: true, message: '请填写客户名称', trigger: 'blur' }
        ],
        is_relation: [
          { required: true, message: '请选择和主体关系', trigger: 'change' }
        ],

        currency_list: [
          { required: true, message: '请选择币种', trigger: 'change' }
        ],

        open_bank_name: [
          { required: true, message: '请填写银行名称', trigger: 'blur' }
        ],

        bank_branch_name: [
          { required: true, message: '请填写开户支行', trigger: 'blur' }
        ],

        account_no: [
          { required: true, message: '请填写账号', trigger: 'blur' }
        ],

        source_code: [
          { required: true, message: '请选择来源系统', trigger: 'change' }
        ],

        attribute_name: [
          { required: true, message: '请选择属性名称', trigger: 'change' }
        ],

        account_status: [
          { required: true, message: '请选择账号状态', trigger: 'change' }
        ],

        account_type: [
          { required: true, message: '请选择账号性质', trigger: 'change' }
        ],

        bank_corporate_direct: [
          { required: true, message: '请选择是否直连', trigger: 'change' }
        ],

        is_domestic_bank: [
          { required: true, message: '请选择境内/境外', trigger: 'change' }
        ]
      },
      arrTransferInt: []

    }
  },
  computed: {

    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }
  },

  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && this.type === '2') {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
          console.log('this.changeObj', this.changeObj)
        }
      },
      immediate: true,
      deep: true
    }
  },

  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getMasterBaseData,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type, status) {
      return this.visible[type] || false
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    initInfo() {
      const codeTypeStr = 'company_relation,currency'
      this.getMasterBaseData(codeTypeStr)
      this.GetBaseData()
      this.GetBaseDataInt()
    },
    GetBaseData() {
      GetBaseData({ codetypes: 'is_domestic_bank,bank_corporate_direct,bank_account_type,account_status,attribute_name,account_usage' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = {
            ...this.baseInfo,
            ...response.data.res_content
          }
        }
      })
    },
    /**
     * @description: 初始化数据Int类型
     * @return {*}
     */
    GetBaseDataInt() {
      GetBaseDataInt({ codetypes: 'DataSource' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = {
            ...this.baseInfo,
            ...response.data.res_content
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
     * @description: 获取下拉或者复选框组数据源
     * @param {*}
     * @return {*}
     */
    getAjaxOptions(query) {
      EexcuteDataSource({ data_source_code: 'company_fund_bank_tbl', keyword_value: query || '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          const listData = response.data.res_content
          this.$set(this.baseInfo, 'company_fund_bank_tbl', [...listData])
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 上传文件附件
     * @param {*} arr
     * @return {*}
     */
    changeFileList(arr) {
      this.$set(this.formData, 'file_list', arr)
    },

    async initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 8).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                this.changeObjRed[key] = item.title
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              if (this.formData.currency) {
                this.formData.currency_list = JSON.parse(this.formData.currency)
              }
              this.formatData()
            }).catch(function(err) {
              console.log(err)
            })
        } else {
          this.formData = formData
          this.formatData()
        }
      })
    },

    formatData() {
      this.$emit('finish')
    },

    /**
     * @description: 保存
     * @return {*}
     */
    submitForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('saveCmtDetail', this.formData)
        } else {
          return false
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.yellow {
  ::v-deep .el-textarea.is-disabled .el-textarea__inner {
    border-color: #f59a23 !important;
    & .el-textarea.is-disabled .el-textarea__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
</style>
