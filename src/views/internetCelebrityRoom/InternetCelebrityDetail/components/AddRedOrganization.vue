<!--
 * @Descripttion: 红人结算公司
 * @Author: etong
 * @Date: 2022-03-14 14:56:03
 * @LastEditors: your name
 * @LastEditTime: 2023-07-13 22:50:08
-->
<template>
  <div>
    <el-dialog
      :title="operateType == 0 ? '新增结算公司' : '编辑结算公司'"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      class="h60"
      top="2vh"
      width="50%"
    >
      <el-form
        ref="formdata"
        :model="formdata"
        :rules="orgRule"
        label-width="110px"
        label-position="right"
      >
        <el-row :gutter="10">
          <el-col :span="12" >
            <el-form-item label="客商" prop="biz_customer_id">
              <ChooseMain :nc-id.sync="formdata.biz_customer_id" :is-check-link="false" :nc-name.sync="formdata.name" @select="selectHandle"/>
            </el-form-item>
          </el-col>
          <el-col :span="12" >
            <el-form-item label="结算币种" prop="currency">
              <el-select v-trim v-model="formdata.currency" placeholder="结算币种" class="w100">
                <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col :span="12" >
            <el-form-item label="汇率日期" prop="rate_date">
              <el-date-picker v-trim v-model="formdata.rate_date" type="date" placeholder="汇率日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12" >
            <el-form-item label="结算业务类型" prop="bill_type">
              <el-select v-trim v-model="formdata.bill_type" placeholder="结算业务类型" class="w100">
                <el-option v-for="item in baseInfo.organ_bill_type" :key="+item.value" :label="item.name" :value="+item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row v-if="checkPermissionByMeta('showPayCompany',this.$route.meta.page_functions)=='9'" :gutter="10">
          <el-col :span="12">
            <el-form-item label="付款方" prop="pay_company">
              <el-select v-trim v-model="formdata.pay_company" placeholder="付款方" class="w100">
                <el-option v-for="item in baseInfo.paid_account_kol" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="" prop="organ_status">
              <el-checkbox v-trim v-model="formdata.organ_status" :true-label="1" :false-label="0">是否默认结算公司</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="10">
          <el-col v-if="formdata.pay_company=='001'" :span="12" >
            <el-form-item label="" prop="is_third_party">
              <el-checkbox v-trim v-model="formdata.is_third_party" :true-label="1" :false-label="0">为服务公司</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">银行账户信息</el-divider>
        <!-- sr银行表格 -->
        <CommonTable
          ref="commonTable"
          :list-loading="CommonListLoading"
          :list="formdata.account_list"
          :total="0"
          field-conf-method="NoPlatformAccount"/>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button v-waves :loading="saveOrgLoading" type="primary" @click="submitSaveOrg()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :title="editType == 0 ? '新增银行账户' : '编辑银行账户'"
      :visible.sync="dialogBankFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="35%">
      <el-form
        ref="bankinfodata"
        :model="bankinfodata"
        :rules="bankRule"
        label-width="100px"
        label-position="right" >
        <el-form-item label="开户名" prop="company_body">
          <el-input v-trim v-model="bankinfodata.company_body" type="text" placeholder="开户名"/>
        </el-form-item>
        <el-form-item label="开户银行" prop="open_bank_name">
          <el-select
            v-trim
            v-model="bankinfodata.open_bank_name"
            :remote-method="(query)=>{getAjaxOptions(query)}"
            style="width: 100%"
            remote
            filterable
            clearable
            placeholder="请选择"
          >
            <el-option v-for="item in baseInfo.company_fund_bank_tbl" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
        </el-form-item>
        <el-form-item label="开户行支行" prop="bank_branch_name">
          <el-input v-trim v-model="bankinfodata.bank_branch_name" type="text" placeholder="开户行支行"/>
        </el-form-item>
        <el-form-item label="账号" prop="account_no">
          <el-input v-trim v-model="bankinfodata.account_no" type="text" placeholder="账号"/>
        </el-form-item>
        <el-form-item label="开户行地址" prop="bank_address">
          <el-input v-trim v-model="bankinfodata.bank_address" type="text" placeholder="开户行地址"/>
        </el-form-item>
        <el-form-item label="企业地址" prop="company_address">
          <el-input v-trim v-model="bankinfodata.company_address" type="text" placeholder="企业地址"/>
        </el-form-item>
        <el-form-item label="SWIFTCODE" prop="swift_code">
          <el-input v-trim v-model="bankinfodata.swift_code" type="text" placeholder="SWIFTCODE"/>
        </el-form-item>
        <el-form-item label="" prop="is_default">
          <el-checkbox v-trim v-model="bankinfodata.is_default" :true-label="1" :false-label="0">是否默认</el-checkbox>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogBankFormVisible = false">取消</el-button>
        <el-button v-waves type="primary" @click="submitSaveBank()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetCompanyArchiveDetails,
  EditHrOrgan, // 编辑回显
  SaveHrOrgan // 保存
} from '@/api/media'
import {
  EexcuteDataSource
} from '@/api/system'
import { GetBaseData } from '@/api/common'
import { deepClone } from '@/utils/index'
import ChooseMain from '@/components/ChooseMain' // 客户主体
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'AddRedOrganization',
  components: { ChooseMain, CommonTable },
  directives: { waves },
  props: {
    operateType: {
      type: Number,
      default: 0 // 0代表新增,1代表编辑
    },
    detail_id: {
      type: Number,
      default: 0
    },
    celebrity_id: {
      type: Number || String,
      default: 0
    }
  },
  data() {
    return {
      dialogFormVisible: false,
      dialogBankFormVisible: false,
      baseInfo: {},
      formdata: {
        biz_customer_id: '',
        name_short: '',
        currency: '',
        rate_date: '',
        pay_company: '',
        bill_type: undefined,
        organ_status: 0,
        is_third_party: 0,
        account_list: [],
        deleted_account_list: []
      },
      bankinfodata: {
        bank_name: '',
        open_bank_name: '',
        bank_branch_name: '',
        company_body: '',
        account_no: '',
        company_address: '',
        bank_address: '',
        swift_code: '',
        is_default: 0
      },
      saveOrgLoading: false,
      CommonListLoading: false,
      editType: 0,
      orgRule: {
        biz_customer_id: [{ required: true, message: '请选择客商', trigger: 'change' }],
        bill_type: [{ required: true, message: '请选择结算业务类型', trigger: 'change' }]
      },
      bankRule: {
        company_body: [{ required: true, message: '请输入开户名', trigger: ['change', 'blur'] }],
        open_bank_name: [{ required: true, message: '请选择开户银行名称', trigger: 'change' }],
        bank_branch_name: [{ required: true, message: '请输入开户支行', trigger: 'blur' }],
        account_no: [{ required: true, message: '请输入账号', trigger: ['change', 'blur'] }]
      }
    }
  },
  created() {},
  methods: {
    deepClone,
    checkPermissionByMeta,
    async getInfo() {
      await GetBaseData({
        codetypes: 'paid_account_kol,currency,organ_bill_type'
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
    // 客商选择
    selectHandle(val) {
      this.getCompanyArchiveDetails(val)
    },
    // 获取银行信息接口
    getCompanyArchiveDetails(val) {
      this.CommonListLoading = true
      GetCompanyArchiveDetails({
        biz_customer_id: val
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.formdata.account_list = response.data.res_content.bank_account_list
        }
      }).finally(() => {
        this.CommonListLoading = false
      })
    },
    handleDiaOpen() {
      this.dialogFormVisible = true
      this.getInfo()
      this.$nextTick(() => {
        if (this.operateType == 0) {
          this.$refs.formdata && this.$refs.formdata.resetFields()
          this.formdata.account_list = []
          this.formdata.deleted_account_list = []
        } else {
          this.getFormData()
        }
      })
    },
    // 编辑当前行
    editCurrentBankInfo(row) {
      this.editType = 1
      this.bankinfodata = deepClone(row)
      this.$nextTick(() => {
        this.dialogBankFormVisible = true
        this.$refs.bankinfodata && this.$refs.bankinfodata.clearValidate()
      })
    },
    // 删除当前行
    deleteCurrentBankInfo(row, i) {
      this.$confirm('确认删除', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.formdata.account_list.splice(i, 1)
          if (row.id) this.formdata.deleted_account_list.push(row)
          this.bankAttrCode()
        })
        .catch(() => {
        })
    },
    // 编辑/查看
    getFormData(val) {
      EditHrOrgan({
        id: this.detail_id,
        hr_ids: this.celebrity_id
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.formdata = Object.assign(
            this.formdata,
            response.data.res_content
          )
          this.formdata.deleted_account_list = []
          this.bankAttrCode()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 新建银行账号
    handleAddAccount() {
      this.editType = 0
      this.bankinfodata = {
        bank_name: '',
        company_body: '',
        account_no: '',
        company_address: '',
        bank_address: '',
        swift_code: '',
        is_default: 0
      }
      this.$nextTick(() => {
        this.dialogBankFormVisible = true
        this.$refs['bankinfodata'] && this.$refs['bankinfodata'].clearValidate()
      })
    },
    // 保存结算公司
    submitSaveOrg() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          const formdata = deepClone(this.formdata)
          formdata.hr_ids = this.celebrity_id
          formdata.action_type = 1
          this.saveOrgLoading = true
          SaveHrOrgan({ ...formdata }).then(response => {
            this.saveOrgLoading = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.$emit('refreshList')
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
    // 保存银行账号
    submitSaveBank() {
      this.$refs['bankinfodata'].validate(valid => {
        if (valid) {
          const list = []
          let newList = []
          const { open_bank_name, bank_branch_name } = this.bankinfodata
          this.$set(this.bankinfodata, 'bank_name', open_bank_name + bank_branch_name)
          const flag = this.formdata.account_list.length > 0 && this.formdata.account_list.some(item => {
            if (this.editType === 1) {
              return item.id !== this.bankinfodata.id && item.account_no == this.bankinfodata.account_no
            } else {
              return item.account_no == this.bankinfodata.account_no
            }
          })
          if (flag) {
            return this.$message({
              type: 'error',
              message: '已存在相同银行账户，请确认后重试'
            })
          }
          if (this.editType === 1) {
            this.formdata.account_list.forEach((element, index) => {
              if (element.$index === this.bankinfodata.$index) {
                this.formdata.account_list[index] = this.bankinfodata
              }
            })
          } else {
            this.bankinfodata.$index = this.formdata.account_list.length
            list.push(this.bankinfodata)
          }
          newList = [...this.formdata.account_list, ...list]
          // 如设置当前账户为默认结算公司，其他置为否
          newList.forEach((item, j) => {
            if (this.bankinfodata.is_default === 1 && this.bankinfodata.$index != j) {
              this.$set(item, 'is_default', 0)
            }
          })
          this.formdata.account_list = [...newList]
          this.bankAttrCode()
          this.dialogBankFormVisible = false
        }
      })
    },
    // 添加唯一标识
    bankAttrCode() {
      this.formdata.account_list && this.formdata.account_list.forEach((Element, index) => {
        Element['$index'] = index
      })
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
  }
}
</script>
<style lang="scss" scoped>
.h60 {
  /deep/ .el-dialog__body {
    height: 60vh;
    overflow: hidden;
    overflow-y: auto;
  }
}
</style>

