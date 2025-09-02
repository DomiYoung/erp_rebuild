<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/platformRecharge/BalanceAdjustmentModule"
      @getDocumentByIdData="getDocumentByIdData">
      <!-- 下拉菜单项 -->
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="+formdata.status === 20"
          icon="el-icon-close"
          @click.native="handleOperate('void')"
        >作废</el-dropdown-item
        >
        <el-dropdown-item
          v-if="+formdata.status === 0"
          icon="el-icon-delete"
          @click.native="handleOperate('delete')"
        >删除</el-dropdown-item
        >
      </template>
      <!-- 表单项插槽 -->
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" :disabled="flagType === 3" label-width="110px" class="form">
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="调整单号" prop="adjust_no">
                <el-input v-model.trim="formdata.adjust_no" disabled clearable placeholder="待生成"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据状态" prop="status">
                <el-input v-model.trim="formdata.status_name" disabled clearable placeholder="草稿"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="系统账户名" prop="status_value">
                <ChooseSystemAccount :nc-id="formdata.system_account_no" :is-check-link="false" :nc-name="formdata.system_account_name" type-com="PlatformAccount" @select="selectHandle"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="单据类型" prop="doc_type">
                <el-select
                  v-model="formdata.doc_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                  @change="changeDocType"
                >
                  <el-option v-for="item in orderTypes" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="调整内容" prop="adjust_type">
                <el-select
                  v-model="formdata.adjust_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                  @blur="validateAdjustTypeOnBlur"
                >
                  <el-option v-for="item in filteredTypes" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="对账月份" prop="adjust_date">
                <el-date-picker
                  v-model="formdata.adjust_date"
                  type="month"
                  value-format="yyyy-MM"
                  placeholder="选择月"/>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-model="formdata.currency"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                >
                  <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="收支类型" prop="fun_type">
                <el-select
                  v-model="formdata.fun_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width:100%"
                >
                  <el-option v-for="item in flowTyps" :key="item.value" :label="item.name" :value="+item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="调整金额" prop="adjust_amount">
                <el-input-number
                  :controls="false"
                  :precision="2"
                  :step="0.01"
                  v-model="formdata.adjust_amount"
                  :min="0"
                  class="text-left w100"
                  clearable
                  placeholder="请填写"/>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  type="textarea"
                  rows="4"
                  clearable
                  placeholder="请填写"/>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
  </div>

</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import ChooseSystemAccount from '../component/ChooseSystemAccount' // 管理系统账户
import APIS from '@/api/platformRecharge/index'
export default {
  name: 'BalanceAdjustmentModuleDetail',
  components: {
    CommonPage,
    ChooseSystemAccount
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        currency: 'CNY',
        status: 0
      },
      rules: {
        system_account_no: [{ required: true, message: '请选择系统账户', trigger: ['blur', 'change'] }],
        adjust_amount: [{ required: true, message: '请输入调整金额', trigger: ['blur', 'change'] }],
        doc_type: [{ required: true, message: '请选择单据类型', trigger: ['blur', 'change'] }],
        adjust_type: [{ required: true, message: '请选择调整内容', trigger: ['blur', 'change'] }],
        currency: [{ required: true, message: '请选择币种', trigger: ['blur', 'change'] }],
        fun_type: [{ required: true, message: '请选择收支类型', trigger: ['blur', 'change'] }],
        adjust_date: [{ required: true, message: '请选择对账月份', trigger: ['blur', 'change'] }]
      },
      docModel: 'BalanceAdjustmentModule',
      flagType: +this.$route.query.type,
      baseInfo: {}
    }
  },
  computed: {
    // 根据文档类型筛选调整内容
    filteredTypes() {
      if ([6, 7].includes(+this.formdata.doc_type)) {
        return this.baseInfo.celeb_plateform_adjust_type.filter(
          item => item.memo === String(this.formdata.doc_type)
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
    this.getInfo()
  },
  methods: {
    /**
    * @description: 初始化表单数据和加载下拉列表信息
    */
    getInfo() {
      GetBaseData({
        codetypes: 'FlowInorOutType,celeb_plateform_adjust_type,celeb_plateform_adjust_status,FlowTransactionType,currency'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
    * @description: 系统平台选择
    * @param {Object} val - 选择的账户详情。
    */
    selectHandle(val) {
      const keys = ['system_account_name', 'system_account_no', 'account_type', 'brand_name', 'brand_code', 'provider_name', 'tool_name', 'provider_no', 'tool_no']
      keys.forEach(key => {
        this.$set(this.formdata, key, val[key])
      })
      this.$set(this.formdata, 'spu_no', '')
      this.$set(this.formdata, 'spu_name', '')
    },

    /**
    * @description: 根据ID获取并填充表单数据
    * @param {Object} data - 显示在表单中的文档数据。
    */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
      }
    },

    /**
    * @description: 表格验证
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
     * @description: 当单据类型更改时，清除调整类型的验证状态。
     */
    changeDocType() {
      this.$set(this.formdata, 'adjust_type', '')
      this.$nextTick(() => {
        this.$refs.formSlots.clearValidate(['adjust_type'])
      })
    },

    /**
     * @description: 操作 执行表单数据上的操作（如作废、删除）。
     * @param {string} action - 要执行的操作。
     */
    handleOperate(action) {
      this.$confirm('确认执行该操作吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        APIS.EditBalanceAdjustment({ id: this.formdata.id, action }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$message.success('操作成功！')
            const formInstance = this.$refs['commonPage']
            formInstance.closeCurrentPage()
          } else {
            this.$message.error(res.data.res_message)
            this.operateLoading = false
          }
        })
      }).catch(() => {
        this.$message.info('操作已取消')
      })
    },

    /**
     * @description: adjust_type的el-select失焦时触发校验
     * @param {string} action - 要执行的操作。
     */
    validateAdjustTypeOnBlur() {
      this.$refs.formSlots.validateField('adjust_type')
    }
  }
}
</script>
