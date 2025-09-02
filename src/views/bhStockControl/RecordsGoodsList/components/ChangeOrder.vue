<template>
  <div class="form_container">
    <el-form ref="ruleForm" :model="formdata" :rules="rules">
      <el-form-item prop="out_sort_no">
        <el-input-number
          v-trim v-model="formdata.out_sort_no"
          :controls="false"
          :min="0"
          :precision="0"
          clearable
          style="width: 100%;"
          placeholder="出库顺序"
          filterable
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
        @click="submit('ruleForm')"
      >确认</el-button
      >
    </div>
  </div>
</template>

<script>
import {
  ChangeGoodsOutSortNo
} from '@/api/bhStockControl/recordsGoodsList'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'ChangeOrder',
  components: {},
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      formdata: {
        out_sort_no: ''
      },
      rules: {
        out_sort_no: [{ required: true, message: '请输入出库顺序', trigger: ['change', 'blur'] }]
      },
      loading: false
    }
  },
  computed: {},
  watch: {
    objData: {
      handler(val) {
        if (val) {
          this.$set(this.formdata, 'out_sort_no', val.out_sort_no)
        }
      },
      deep: true,
      immediate: true
    }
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
    submit(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.loading = true
          ChangeGoodsOutSortNo({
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
    height: 50px;
    padding: 20px 0;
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
