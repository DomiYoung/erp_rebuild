<template>
  <el-dialog
    title="新增"
    :visible.sync="dialogVisible"
    width="30%"
    :before-close="handleClose"
    :append-to-body="true"
    :close-on-click-modal="false"
  >
    <el-form
      ref="form"
      :model="formData"
      :rules="rules"
      :disabled="detailDisabled"
      label-width="180px"
      size="mini"
      :validate-on-rule-change="false"
    >
      <el-form-item label="业务单据" prop="business_type" required :show-message="shouldValidate">
        <el-select
          v-model="formData.business_type"
          v-trim
          class="w100"
          clearable
          :disabled="editDisabled"
          filterable
          placeholder="请选择"
          @change="handleBusinessDocumentTypeChange"
        >
          <el-option v-for="item in baseInfo.stockio_doctype_config_business_type" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="单据类型编码" prop="type_code" required :show-message="shouldValidate">
        <el-input
          v-model="formData.type_code"
          placeholder="请输入"
          :disabled="editDisabled"
        />
      </el-form-item>
      <el-form-item label="单据类型名称" prop="type_name" required :show-message="shouldValidate">
        <el-input
          v-model="formData.type_name"
          placeholder="请输入"
          :disabled="isDisabled('type_name')"
        />
      </el-form-item>
      <el-form-item label="关联其他入库申请类型" prop="related_stockin_approve_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.related_stockin_approve_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('related_stockin_approve_type')"
        >
          <el-option
            v-for="item in stockinApproveList"
            :key="item.id"
            :label="item.type_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="关联其他出库申请类型" prop="related_stockout_approve_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.related_stockout_approve_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('related_stockout_approve_type')"
        >
          <el-option
            v-for="item in stockoutApproveList"
            :key="item.id"
            :label="item.type_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="关联其他入库类型" prop="related_stockin_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.related_stockin_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('related_stockin_type')"
        >
          <el-option
            v-for="item in stockinList"
            :key="item.id"
            :label="item.type_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="关联其他出库类型" prop="related_stockout_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.related_stockout_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('related_stockout_type')"
        >
          <el-option
            v-for="item in stockoutList"
            :key="item.id"
            :label="item.type_name"
            :value="item.id"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否允许人工创建" prop="is_user_created" required :show-message="shouldValidate">
        <el-select
          v-model="formData.is_user_created"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('is_user_created')"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="+item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否自动下推转单" prop="is_auto_next" :show-message="shouldValidate">
        <el-select
          v-model="formData.is_auto_next"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('is_auto_next')"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="+item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="飞书审批要求" prop="is_need_batch" :show-message="shouldValidate">
        <el-select
          v-model="formData.is_need_batch"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('is_need_batch')"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="+item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否需关联组装或拆卸单" prop="is_need_related_zzcx_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.is_need_related_zzcx_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('is_need_related_zzcx_type')"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="+item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="NC单据类型" prop="nc_bill_type" :show-message="shouldValidate">
        <el-select
          v-model="formData.nc_bill_type"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('nc_bill_type')"
        >
          <el-option
            v-for="item in NcList"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="是否默认" prop="is_default" required :show-message="shouldValidate">
        <el-select
          v-model="formData.is_default"
          v-trim
          class="w100"
          clearable
          filterable
          placeholder="请选择"
          :disabled="isDisabled('is_default')"
        >
          <el-option
            v-for="item in baseInfo.common_bool"
            :key="+item.value"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="单据类型说明" prop="remark" :show-message="shouldValidate">
        <el-input
          v-model="formData.remark"
          type="textarea"
          placeholder="请输入"
          :disabled="isDisabled('remark')"
        />
      </el-form-item>
    </el-form>
    <span v-if="!detailDisabled" slot="footer" class="dialog-footer">
      <el-button @click="handleClose">取消</el-button>
      <el-button type="primary" @click="submitForm">确认</el-button>
    </span>
  </el-dialog>
</template>

<script>
import commonMixin from '@/utils/mixins/commonMixin.js'
import FormApis from '@/api/commonPage/commonForm.js'
import { GetDocTypeList } from '@/api/supplyChain.js'
import { deepClone } from '@/utils/index'
export default {
  name: 'AddTypeConfigCom',
  mixins: [commonMixin],
  props: {
    visible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogVisible: false,
      NcList: [],
      formData: {
        business_type: '',
        type_code: '',
        type_name: '',
        related_stockin_approve_type: null,
        related_stockout_approve_type: null,
        related_stockin_type: null,
        related_stockout_type: null,
        is_need_related_zzcx_type: null,
        is_user_created: null,
        is_auto_next: null,
        is_need_batch: null,
        nc_bill_type: null,
        is_default: null,
        remark: '',
        status: 40
      },
      editDisabled: false,
      detailDisabled: false,
      baseInfo: {},
      // 添加一个变量来控制是否应该显示验证错误
      shouldValidate: false,
      // 添加一个变量存储实际的必填状态，用于验证但不显示
      actualRequiredFields: {
        related_stockin_approve_type: false,
        related_stockout_approve_type: false,
        related_stockin_type: false,
        related_stockout_type: false,
        is_auto_next: false,
        is_need_batch: false,
        is_need_related_zzcx_type: false,
        nc_bill_type: false
      },
      // 定义字段与业务单据的编辑状态关系，根据图2
      fieldEditability: {
        // 商品组装单
        '商品组装单': {
          related_stockin_approve_type: true,
          related_stockout_approve_type: true,
          related_stockin_type: false,
          related_stockout_type: false,
          is_user_created: true,
          is_auto_next: true,
          is_need_batch: false,
          is_need_related_zzcx_type: false,
          nc_bill_type: false,
          is_default: true,
          remark: true
        },
        // 商品拆卸单
        '商品拆卸单': {
          related_stockin_approve_type: true,
          related_stockout_approve_type: true,
          related_stockin_type: false,
          related_stockout_type: false,
          is_user_created: true,
          is_auto_next: true,
          is_need_batch: false,
          is_need_related_zzcx_type: false,
          nc_bill_type: false,
          is_default: true,
          remark: true
        },
        // 其他入库申请
        '其他入库申请': {
          related_stockin_approve_type: false,
          related_stockout_approve_type: false,
          related_stockin_type: true,
          related_stockout_type: false,
          is_user_created: true,
          is_auto_next: true,
          is_need_batch: true,
          is_need_related_zzcx_type: true,
          nc_bill_type: false,
          is_default: true,
          remark: true
        },
        // 其他出库申请
        '其他出库申请': {
          related_stockin_approve_type: false,
          related_stockout_approve_type: false,
          related_stockin_type: false,
          related_stockout_type: true,
          is_user_created: true,
          is_auto_next: true,
          is_need_batch: true,
          is_need_related_zzcx_type: false,
          nc_bill_type: false,
          is_default: true,
          remark: true
        },
        // 其他入库单
        '其他入库单': {
          related_stockin_approve_type: false,
          related_stockout_approve_type: false,
          related_stockin_type: false,
          related_stockout_type: false,
          is_user_created: true,
          is_auto_next: false,
          is_need_batch: false,
          is_need_related_zzcx_type: false,
          nc_bill_type: true,
          is_default: true,
          remark: true
        },
        // 其他出库单
        '其他出库单': {
          related_stockin_approve_type: false,
          related_stockout_approve_type: false,
          related_stockin_type: false,
          related_stockout_type: false,
          is_user_created: true,
          is_auto_next: false,
          is_need_batch: false,
          is_need_related_zzcx_type: false,
          nc_bill_type: true,
          is_default: true,
          remark: true
        }
      },
      // 根据图1定义字段是否必填
      fieldRequiredStatus: {
        business_type: true,
        type_code: true,
        type_name: true,
        related_stockin_approve_type: { type: 'FX' }, // FX意味着根据业务单据类型动态判断
        related_stockout_approve_type: { type: 'FX' },
        related_stockin_type: { type: 'FX' },
        related_stockout_type: { type: 'FX' },
        is_user_created: true,
        is_auto_next: { type: 'FX' },
        is_need_batch: { type: 'FX' },
        is_need_related_zzcx_type: { type: 'FX' },
        nc_bill_type: { type: 'FX' },
        is_default: true,
        remark: false
      },
      rules: {
        business_type: [
          { required: true, message: '请选择业务单据', trigger: 'change' }
        ],
        type_code: [
          { required: true, message: '请输入单据类型编码', trigger: 'blur' },
          { pattern: /^[a-zA-Z0-9]+$/, message: '只支持数字或字母', trigger: 'blur' }
        ],
        type_name: [
          { required: true, message: '请输入单据类型名称', trigger: 'blur' }
        ],
        is_default: [
          { required: true, message: '请选择是否默认', trigger: 'change' }
        ],
        is_user_created: [
          { required: true, message: '请选择是否允许人工创建', trigger: 'change' }
        ]
      },
      stockoutList: [],
      stockinList: [],
      stockoutApproveList: [],
      stockinApproveList: []
    }
  },
  watch: {
    visible(newVal) {
      this.dialogVisible = newVal
    },
    dialogVisible(newVal) {
      if (!newVal) {
        this.$emit('update:visible', false)
      }
    },
    'formData.is_user_created'(newVal) {
      // 当是否允许人工创建的值变化时，可能影响飞书审批要求的必填状态
      if (['其他入库申请', '其他出库申请'].includes(this.formData.business_type)) {
        this.updateFormRules()
      }
    }
  },
  created() {

  },
  mounted() {
    // 移除重写方法，使用 show-message 属性控制错误信息显示
  },
  methods: {
    deepClone,
    // 打开弹框
    open(row, editDisabled = false, detailDisabled = false) {
      this.getInfo()
      this.editDisabled = editDisabled
      this.detailDisabled = detailDisabled
      this.dialogVisible = true
      // 设置验证标志为 false，不显示验证错误
      this.shouldValidate = false
      this.formData = {
        business_type: '',
        type_code: '',
        type_name: '',
        related_stockin_approve_type: null,
        related_stockout_approve_type: null,
        related_stockin_type: null,
        related_stockout_type: null,
        is_need_related_zzcx_type: null,
        is_user_created: null,
        is_auto_next: null,
        is_need_batch: null,
        nc_bill_type: null,
        is_default: null,
        remark: '',
        status: 40
      }
      console.log('row', row, this.formData)
      if (row) {
        this.formData = deepClone(row)
        // 将后端给的related_stockin_approve_type，related_stockout_approve_type，related_stockin_type，related_stockout_type 如果等于0，则设置为null
        if (this.formData.related_stockin_approve_type === 0) {
          this.formData.related_stockin_approve_type = null
        }
        if (this.formData.related_stockout_approve_type === 0) {
          this.formData.related_stockout_approve_type = null
        }
        if (this.formData.related_stockin_type === 0) {
          this.formData.related_stockin_type = null
        }
        if (this.formData.related_stockout_type === 0) {
          this.formData.related_stockout_type = null
        }
      }

      // 最后再打开弹窗
      this.dialogVisible = true
    },

    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('common_bool,stockio_doctype_config_business_type,otherstock_out_billtype,otherstock_in_billtype')
      if (['其他入库单', '其他出库单'].includes(this.formData.business_type)) {
        this.NcList = this.formData.business_type === '其他入库单' ? this.baseInfo.otherstock_in_billtype : this.baseInfo.otherstock_out_billtype
      }
      this.getDocTypeList('其他入库申请', 'stockinApproveList')
      this.getDocTypeList('其他出库申请', 'stockoutApproveList')
      this.getDocTypeList('其他入库单', 'stockinList')
      this.getDocTypeList('其他出库单', 'stockoutList')
    },

    // 获取下拉数据源
    getDocTypeList(businessType, listName) {
      GetDocTypeList({ businessType }).then(res => {
        this[listName] = res.data.res_content
      })
    },
    // 处理业务单据类型变更
    handleBusinessDocumentTypeChange() {
      // 重置表单数据，但保留业务单据类型
      const business_type = this.formData.business_type
      this.$refs.form.clearValidate()
      this.formData.business_type = business_type
      this.formData.is_default = ''
      // 当业务单据为商品组装单/商品拆卸单时，定义自动下推转单为是，且不可修改
      if (['商品组装单', '商品拆卸单'].includes(this.formData.business_type)) {
        this.formData.is_auto_next = 1
      } else {
        this.formData.is_auto_next = null
      }
      // NC单据类型
      if (['其他入库单', '其他出库单'].includes(this.formData.business_type)) {
        this.NcList = this.formData.business_type === '其他入库单' ? this.baseInfo.otherstock_in_billtype : this.baseInfo.otherstock_out_billtype
      }
      // 清除验证信息
      this.shouldValidate = false
      // 动态更新表单验证规则
      this.updateFormRules()
    },
    // 更新表单验证规则
    updateFormRules() {
      const businessType = this.formData.business_type
      if (!businessType) return

      // 更新实际的必填状态
      this.actualRequiredFields = {
        related_stockin_approve_type: this.isFieldRequired('related_stockin_approve_type'),
        related_stockout_approve_type: this.isFieldRequired('related_stockout_approve_type'),
        related_stockin_type: this.isFieldRequired('related_stockin_type'),
        related_stockout_type: this.isFieldRequired('related_stockout_type'),
        is_auto_next: this.isFieldRequired('is_auto_next'),
        is_need_batch: this.isFieldRequired('is_need_batch'),
        is_need_related_zzcx_type: this.isFieldRequired('is_need_related_zzcx_type'),
        nc_bill_type: this.isFieldRequired('nc_bill_type')
      }

      // 动态设置必填字段的验证规则
      const dynamicRules = { ...this.rules }

      // 关联其他入库申请类型
      if (this.actualRequiredFields.related_stockin_approve_type) {
        dynamicRules.related_stockin_approve_type = [
          { required: true, message: '请选择关联其他入库申请类型', trigger: 'change' }
        ]
      } else {
        dynamicRules.related_stockin_approve_type = []
      }

      // 关联其他出库申请类型
      if (this.actualRequiredFields.related_stockout_approve_type) {
        dynamicRules.related_stockout_approve_type = [
          { required: true, message: '请选择关联其他出库申请类型', trigger: 'change' }
        ]
      } else {
        dynamicRules.related_stockout_approve_type = []
      }

      // 关联其他入库类型
      if (this.actualRequiredFields.related_stockin_type) {
        dynamicRules.related_stockin_type = [
          { required: true, message: '请选择关联其他入库类型', trigger: 'change' }
        ]
      } else {
        dynamicRules.related_stockin_type = []
      }

      // 关联其他出库类型
      if (this.actualRequiredFields.related_stockout_type) {
        dynamicRules.related_stockout_type = [
          { required: true, message: '请选择关联其他出库类型', trigger: 'change' }
        ]
      } else {
        dynamicRules.related_stockout_type = []
      }

      // 是否自动下推转单
      if (this.actualRequiredFields.is_auto_next) {
        dynamicRules.is_auto_next = [
          { required: true, message: '请选择是否自动下推转单', trigger: 'change' }
        ]
      } else {
        dynamicRules.is_auto_next = []
      }

      // 飞书审批要求
      if (this.actualRequiredFields.is_need_batch) {
        dynamicRules.is_need_batch = [
          { required: true, message: '请选择飞书审批要求', trigger: 'change' }
        ]
      } else {
        dynamicRules.is_need_batch = []
      }

      // 是否需关联组装或拆卸单
      if (this.actualRequiredFields.is_need_related_zzcx_type) {
        dynamicRules.is_need_related_zzcx_type = [
          { required: true, message: '请选择是否需关联组装或拆卸单', trigger: 'change' }
        ]
      } else {
        dynamicRules.is_need_related_zzcx_type = []
      }

      // NC单据类型
      if (this.actualRequiredFields.nc_bill_type) {
        dynamicRules.nc_bill_type = [
          { required: true, message: '请选择NC单据类型', trigger: 'change' }
        ]
      } else {
        dynamicRules.nc_bill_type = []
      }

      this.rules = dynamicRules
    },
    // 判断字段是否禁用
    isDisabled(field) {
      // 基础字段永远可编辑
      if (['business_type', 'type_code', 'type_name'].includes(field)) {
        return false
      }
      const businessType = this.formData.business_type
      if (!businessType) return true

      // 特殊处理自动下推转单字段
      if (field === 'is_auto_next' && ['商品组装单', '商品拆卸单'].includes(businessType)) {
        return true
      }

      // 查看字段在当前业务单据下的编辑状态
      return !this.fieldEditability[businessType][field]
    },
    // 判断字段是否必填
    isFieldRequired(field) {
      const businessType = this.formData.business_type
      if (!businessType) return false
      // 对于FX类型的字段，需要根据业务单据类型动态判断
      if (this.fieldRequiredStatus[field].type === 'FX') {
        // 对于关联其他入库申请类型，当业务单据=商品组装单/商品拆卸单时，显示且必填
        if (field === 'related_stockin_approve_type') {
          return ['商品组装单', '商品拆卸单'].includes(businessType)
        }
        // 对于关联其他出库申请类型，当业务单据=商品组装单/商品拆卸单时，显示且必填
        if (field === 'related_stockout_approve_type') {
          return ['商品组装单', '商品拆卸单'].includes(businessType)
        }
        // 对于关联其他入库类型，当业务单据=其他入库申请时，显示且必填
        if (field === 'related_stockin_type') {
          return businessType === '其他入库申请'
        }
        // 对于关联其他出库类型，当业务单据=其他出库申请时，显示且必填
        if (field === 'related_stockout_type') {
          return businessType === '其他出库申请'
        }
        // 对于自动下推转单，当业务单据=商品组装单/商品拆卸单/其他入库申请/其他出库申请时，显示且必填
        if (field === 'is_auto_next') {
          return ['商品组装单', '商品拆卸单', '其他入库申请', '其他出库申请'].includes(businessType)
        }
        // 对于飞书审批要求和是否需关联组装或拆卸单，当业务单据=其他入库申请且是否允许人工创建=是时，显示且必填
        if (field === 'is_need_batch' || field === 'is_need_related_zzcx_type') {
          return businessType === '其他入库申请' && this.formData.is_user_created === 1
        }
        return false
      }
      // 对于固定的必填字段，直接返回配置
      return this.fieldRequiredStatus[field]
    },
    // 关闭弹窗
    handleClose() {
      this.$refs.form.resetFields()
      // 重置验证标志
      this.shouldValidate = false
      this.dialogVisible = false
    },
    // 提交表单
    submitForm() {
      // 提交前再次更新验证规则，确保使用最新的验证逻辑
      this.updateFormRules()

      // 设置验证标志为 true，表示应该显示验证错误
      this.shouldValidate = true

      // 清除之前的验证结果
      this.$refs.form.clearValidate()
      // 使用 validate 方法验证表单
      this.$refs.form.validate(valid => {
        if (valid) {
          // 创建单据类型
          const formData = {
            docModel: 'StockIoDocTypeConfig',
            'formData': JSON.stringify({ ...this.formData, ...{ detail_list: [], delete_ids: '' }})
          }
          const params = {
            module: 'erp',
            params: { ...formData }
          }
          FormApis.SaveDocument(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.$emit('refresh')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
          this.handleClose()
        } else {
          // 显示错误提示
          this.$message.error('请填写必填项')
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.el-select {
  width: 100%;
}
.w100 {
  width: 100%;
}
.dialog-footer {
  text-align: right;
}
</style>
