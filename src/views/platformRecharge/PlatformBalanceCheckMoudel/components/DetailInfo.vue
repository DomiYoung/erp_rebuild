<!--
 * @Author: yangtao yangtao@shjinjia.com.cn
 * @Date: 2024-03-28 21:18:56
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-04-16 17:55:31
 * @FilePath: \oak\src\views\platformRecharge\AccountBalanceStatement\components\CmtProductRangeDetail.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
 <!-- eslint-disable -->
<template>
  <div>
    <!-- 系统账户余额对账单详情组件 -->
    <el-form
      ref="ruleForm"
      :model="formData"
      label-width="100px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item
            label="对账单号"
            prop="check_no"
          >
            <el-input
              v-model="formData.check_no"
              v-trim
              placeholder=""
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="单据状态"
            prop="status_name"
          >
            <el-input
              v-model="formData.status_name"
              v-trim
              placeholder="单据状态"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="对账月份"
            prop="check_date"
          >
            <el-input
              v-model="formData.check_date"
              v-trim
              placeholder="对账月份"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="系统账户编号"
            prop="system_account_no"
          >
            <el-input
              v-model="formData.system_account_no"
              v-trim
              placeholder="系统账户编号"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item
            label="系统账户名"
            prop="system_account_name"
          >
            <el-input
              v-model="formData.system_account_name"
              v-trim
              placeholder="系统账户名"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="付款公司"
            prop="pay_comppany_name"
          >
            <el-input
              v-model="formData.pay_comppany_name"
              v-trim
              placeholder="付款公司"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="供应商"
            prop="provider_name"
          >
            <el-input
              v-model="formData.provider_name"
              v-trim
              placeholder="供应商"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            label="负责人"
            prop="leader_user_name"
          >
            <el-input
              v-model="formData.leader_user_name"
              v-trim
              placeholder="负责人"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-divider content-position="left">账户余额对账</el-divider>
      <el-row>
        <el-col :span="8">
          <el-form-item
            label="期初账户余额"
            prop="begin_balance"
          >
            <el-input
              v-model="formData.begin_balance"
              v-trim
              placeholder="期初账户余额"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="账户充值金额"
            prop="recharge_balance"
          >
            <el-input
              v-model="formData.recharge_balance"
              v-trim
              placeholder="账户充值金额"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-col :span="+formData.status === 0 ? 20:24">
            <el-form-item
              label="账户消耗金额"
              prop="deplete_balance"
            >
              <el-input
                v-model="formData.deplete_balance"
                v-trim
                placeholder="账户消耗金额"
                clearable
                filterable
                disabled
                class="wh180"
              />
            </el-form-item>
          </el-col>
          <el-col v-if="+formData.status === 0" :span="3" :push="1">
            <el-button type="text" class="" @click="adjustAmount(1)">
              调整消耗
            </el-button>
          </el-col>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-col :span="+formData.status === 0 ? 20:24">
            <el-form-item
              label="账户余额调整"
              prop="adjustment_balance"
            >
              <el-input
                v-model="formData.adjustment_balance"
                v-trim
                placeholder="账户余额调整"
                clearable
                filterable
                disabled
                class="wh180"
              />
            </el-form-item>
          </el-col>
          <el-col v-if="+formData.status === 0" :span="3" :push="1">
            <el-button type="text" class="wh180" @click="adjustAmount(2)">
              调整余额
            </el-button>
          </el-col>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="本期账户余额"
            prop="end_balance"
          >
            <el-input
              v-model="formData.end_balance"
              v-trim
              placeholder="本期账户余额"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item
            label="平台账户余额"
            prop="platform_balance"
          >
            <el-input
              v-model="formData.platform_balance"
              v-trim
              placeholder="平台账户余额"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item
            label="账户余额差异"
            prop="difference_balance"
          >
            <el-input
              v-model="formData.difference_balance"
              v-trim
              placeholder="账户余额差异"
              clearable
              filterable
              disabled
              class="wh180"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 调整单弹框 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleNoClaim" :append-to-body="true" :title="modalType==1?'账户消耗调整':'账户余额调整'" width="400px">
      <el-form ref="noclaim" :rules="modalRules" :model="modalFormdata" label-position="right" label-width="80px">
        <el-form-item label="调整内容" prop="adjust_type">
          <el-select
            v-model="modalFormdata.adjust_type"
            filterable
            clearable
            placeholder="请选择"
            class="filter-item"
            style="width:100%"
          >
            <el-option v-for="item in filteredTypes" :key="item.value" :label="item.name" :value="+item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="收支类型" prop="fun_type">
          <el-select
            v-model="modalFormdata.fun_type"
            filterable
            clearable
            placeholder="请选择"
            class="filter-item"
            style="width:100%"
          >
            <el-option v-for="item in flowTyps" :key="item.value" :label="item.name" :value="+item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="调整金额" prop="adjust_amount">
          <el-input-number
            v-model="modalFormdata.adjust_amount"
            :controls="false"
            :precision="2"
            :step="0.01"
            :min="0"
            class="text-left w100"
            clearable
            placeholder="请填写"
          />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model.trim="modalFormdata.remark"
            type="textarea"
            rows="4"
            clearable
            placeholder="请填写"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleNoClaim = false">取消</el-button>
        <el-button :loading="btnLoading" class="filter-item saveBtn ml_10 hasIcon-btn primary-btn" type="primary" @click="submitForm">保存并提交</el-button>
      </div>
    </el-dialog>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>

</template>
<script>
import {
  parseTime
} from '@/utils/index'
import { GetBaseData } from '@/api/common'
import FormApis from '@/api/commonPage/commonForm.js'
import Approvedepartment from '@/components/Approvedepartment'
export default {
  name: 'PlatformBalanceCheckMoudelDetailInfo',
  components: {
    Approvedepartment
  },
  props: {
    // 页面状态 编辑 新增 查看
    type: {
      type: [String, Number],
      default: ''
    },
    // 详情表单数据
    formData: {
      type: Object,
      default: () => {
        return {}
      }
    }

  },
  data() {
    return {
      docModel: 'BalanceAdjustmentModule',
      btnLoading: false,
      dialogFormVisibleNoClaim: false,
      modalType: '',
      modalFormdata: {},
      modalRules: {
        adjust_amount: [{ required: true, message: '请输入调整金额', trigger: ['blur', 'change'] }],
        adjust_type: [{ required: true, message: '请选择调整内容', trigger: ['blur', 'change'] }],
        fun_type: [{ required: true, message: '请选择收支类型', trigger: ['blur', 'change'] }]
      },
      baseInfo: {},
      FlowForm: {},
      modules: 'celeb',
      id: ''
    }
  },
  computed: {
    // 根据单据类型筛选调整内容
    filteredTypes() {
      if ([6, 7].includes(+this.modalFormdata.doc_type)) {
        return this.baseInfo.celeb_plateform_adjust_type && this.baseInfo.celeb_plateform_adjust_type.filter(
          item => item.memo === String(this.modalFormdata.doc_type)
        )
      }
      // 默认返回全部
      return this.baseInfo.celeb_plateform_adjust_type
    },

    // 筛选出单据类型为 6 或 7 的数据
    orderTypes() {
      return this.baseInfo.FlowTransactionType
        ? this.baseInfo.FlowTransactionType.filter(item => [6, 7].includes(+item.value))
        : []
    },

    // 收支类型
    flowTyps() {
      return this.baseInfo.FlowInorOutType && this.baseInfo.FlowInorOutType.filter(item => item.value > 0)
    }
  },
  created() {
    const { id } = this.$route.query
    this.id = id
    this.getInfo()
  },
  methods: {
    parseTime,
    /**
    * @description: 获取下拉框数据。
    */
    getInfo() {
      GetBaseData({
        codetypes: 'FlowInorOutType,FlowTransactionType,celeb_plateform_adjust_type'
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

    /**
    * @description: 提交表单数据。
     */
    submitForm() {
      this.$refs['noclaim'].validate(valid => {
        const { check_date } = this.formData
        if (valid) {
          const formData = {
            docModel: 'BalanceAdjustmentModule',
            'formData': JSON.stringify({ ...this.modalFormdata, ...this.formData, id: 0, adjust_date: parseTime(check_date, '{y}-{m}') })
          }
          // 若其他参数为空则不传递
          Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
          const params = {
            module: 'celeb',
            params: { ...formData }
          }
          this.btnLoading = true
          FormApis.SaveDocumentAndSubmitApproval(params).then(res => {
            if (res.data.res_status_code === '0') {
              // this.$message({
              //   type: 'success',
              //   message: '操作成功！'
              // })
              this.dialogFormVisibleNoClaim = false
              this.$emit('refresh')
            } else if (+res.data.res_status_code === 99099) {
              this.getDepartmentList()
            } else {
              this.$message.error(res.data.res_message)
            }
          }).finally(() => {
            this.btnLoading = false
          })
        }
      })
    },

    /**
     * @description: 调整账户余额或消耗。
     * @param {number} type - 调整类型：1代表消耗，2代表余额调整
     */
    adjustAmount(type) {
      this.dialogFormVisibleNoClaim = true
      this.modalFormdata = {}
      this.modalType = type
      this.$emit('isClickBtn')
      this.$set(this.modalFormdata, 'doc_type', type > 1 ? 7 : 6)
      this.$nextTick(() => {
        this.$refs['noclaim'] && this.$refs['noclaim'].clearValidate()
      })
    },

    /**
     * @description: 单据类型改变
     */
    changeDocType() {
      this.$set(this.modalFormdata, 'adjust_type', '')
    },

    /**
     * @description: 选择部门后提交审批
     * @param { Object } data - 选择的部门信息。
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      // 多部门选择
      this.submitForm() // 选择的部门id
    },

    /**
     * @description: 获取部门列表
     */
    getDepartmentList() {
      this.$refs.approvedepartment.getDepartmentList()
    }
  }
}
</script>
<style lang="scss" scoped>

</style>
