<template>
  <div>
    <el-dialog
      v-if="dialogFormVisible"
      ref="ruleForm"
      :close-on-click-modal="false"
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      title="新增"
      width="443px"
    >
      <el-form ref="form" :model="form" :rules="rules" label-position="right" label-width="80px" >
        <el-form-item label="品牌编码">
          <el-input
            :disabled="true"
            placeholder="品牌编码"
          />
        </el-form-item>
        <el-form-item label="品牌名称" prop="newbrandname">
          <el-input v-trim v-model="form.newbrandname"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          :loading="loading"
          type="primary"
          @click="addhandleSure()"
        >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  postKeepbrandinformation // 保存品牌信息=
} from '@/api/media'
export default {
  data() {
    return {
      form: {
        newbrandname: ''
      },
      loading: false,
      dialogFormVisible: false,
      rules: {
        newbrandname: [
          { required: true, message: '请输入品牌名称', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 控制弹框显示
    openDialog() {
      this.form.newbrandname = ''
      this.dialogFormVisible = true
    },
    // 新增保存
    addhandleSure() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.loading = true
          var add = {
            brand_name: this.form.newbrandname
          }
          postKeepbrandinformation(add).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              this.form.newbrandname = ''
              this.dialogFormVisible = false
              this.$emit('brandHandle')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/ .el-form-item__label {
  padding: 6px 12px 0 0;
}
</style>
