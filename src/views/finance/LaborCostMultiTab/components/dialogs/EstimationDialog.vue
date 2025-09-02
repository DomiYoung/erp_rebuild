<!--
 * @Author: DevCraft AI
 * @Date: 2025-01-28
 * @Description: 成本预估弹窗组件
 * @FilePath: src/views/finance/LaborCostMultiTab/components/dialogs/EstimationDialog.vue
-->
<template>
  <el-dialog
    title="人力成本预估"
    :visible.sync="dialogVisible"
    :close-on-click-modal="false"
    :append-to-body="true"
    width="700px"
    @close="handleCancel"
  >
    <el-form
      ref="estimationForm"
      :model="localFormData"
      :rules="rules"
      label-position="right"
      label-width="200px"
    >
      <el-form-item label="请确认需要预估的会计期间" prop="period">
        <el-date-picker
          v-model="localFormData.period"
          type="month"
          placeholder="选择会计期间"
          format="yyyy-MM"
          value-format="yyyy-MM"
        />
      </el-form-item>
    </el-form>

    <div class="dialog-tip">
      PS: 将根据所选期间的上月计提数据生成本期间预估数据。
    </div>

    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCancel">取消</el-button>
      <el-button
        type="primary"
        :loading="loading"
        @click="handleSubmit"
      >
        确认
      </el-button>
    </div>
  </el-dialog>
</template>

<script>
export default {
  name: 'EstimationDialog',
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    loading: {
      type: Boolean,
      default: false
    },
    formData: {
      type: Object,
      default: () => ({
        period: ''
      })
    },
    rules: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      localFormData: {
        period: ''
      }
    }
  },
  computed: {
    dialogVisible: {
      get() {
        return this.visible
      },
      set(value) {
        if (!value) {
          this.handleCancel()
        }
      }
    }
  },
  watch: {
    visible(newVal) {
      if (newVal) {
        // 同步 prop 数据到本地数据
        this.localFormData = { ...this.formData }
        this.$nextTick(() => {
          if (this.$refs.estimationForm) {
            this.$refs.estimationForm.clearValidate()
          }
        })
      }
    },
    formData: {
      handler(newVal) {
        this.localFormData = { ...newVal }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    /**
     * 处理提交
     */
    async handleSubmit() {
      try {
        const valid = await this.$refs.estimationForm.validate()
        if (!valid) return

        this.$emit('submit', { ...this.localFormData })
      } catch (error) {
        console.error('表单验证失败:', error)
      }
    },

    /**
     * 处理取消
     */
    handleCancel() {
      this.$emit('cancel')
    }
  }
}
</script>

<style scoped>
.dialog-tip {
  text-align: center;
  color: #909399;
  margin-top: -10px;
  margin-bottom: 20px;
  font-size: 14px;
}

.dialog-footer {
  text-align: right;
}
</style>
