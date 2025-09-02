<template>
  <div class="form_container">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-position="top" label-width="100" >
      <el-form-item :label="lockType===1?'解除锁定事由':'锁定事由'" prop="record_reason">
        <el-input
          v-trim v-model="formdata.record_reason"
          :placeholder="lockType===1?'解除锁定事由':'锁定事由'"
          clearable
          style="width: 100%;"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="handleCloseThat">取消</el-button>
      <el-button
        :loading="loading"
        type="primary"
        size="mini"
        class="primary-btn"
        @click="submit()"
      >确认</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  ChangeGoodsLockStatus
} from '@/api/bhStockControl/recordsGoodsList'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'ChangeLock',
  components: {},
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    lockType: {
      type: [Number, String],
      default: 1 // 0锁定 1解除锁定
    }
  },
  data() {
    return {
      formdata: {
        record_reason: ''
      },
      rules: {
        record_reason: [{ required: true, message: `${+this.lockType === 1 ? '请输入解除锁定事由' : '请输入锁定事由'}`, trigger: ['change', 'blur'] }]
      },
      loading: false
    }
  },
  computed: {},
  watch: {
    // objData: {
    //   handler(val) {
    //     if (val) {
    //     }
    //   },
    //   deep: true,
    //   immediate: true
    // }
  },
  methods: {
    handleCloseThat() {
      this.$emit('handleCloseThat', false)
    },
    /**
     * @description: 确认
     * @param {*}
     * @return {*}
     */
    submit() {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          this.loading = true
          ChangeGoodsLockStatus({
            ...this.formdata,
            id: this.objData.id
          }).then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.handlerSuccess()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    /**
     * @description: 成功后的回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.$emit('handlerSuccess', true)
    }
  }
}
</script>
<style lang="scss" scoped>
.form_container {
  .el-form {
    box-sizing: border-box;
  }
}
/deep/ .el-form-item--mini .el-form-item__label,
/deep/ .el-form-item--mini .el-form-item__content {
  font-weight: normal;
  line-height: 28px;
  .el-input__inner {
    padding: 0 8px;
  }
}
/deep/ .el-input-number .el-input__inner{
  text-align: left;
}
</style>
