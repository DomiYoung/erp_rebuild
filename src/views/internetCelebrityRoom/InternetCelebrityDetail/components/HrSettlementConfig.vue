<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-02-07 15:29:23
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-08 09:46:17
-->
<template>
  <el-dialog
    :visible.sync="dialogVisible"
    :close-on-click-modal="false"
    :append-to-body="true"
    title="结算配置"
    top="10vh"
    width="500px">
    <el-form
      ref="ruleForm"
      :rules="rules"
      :model="formData"
      label-width="120px"
      label-position="right"
    >
      <el-form-item label="税金是费用项" prop="isTaxAmountExpend">
        <el-radio-group v-trim v-model="formData.isTaxAmountExpend">
          <el-radio :label="1">是</el-radio>
          <el-radio :label="0">否</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item v-if="formData.isTaxAmountExpend === 1" class="rateData2" label="税点" prop="taxRate">
        <el-input-number
          v-model.trim="formData.taxRate"
          :controls="false"
          :min="0"
          :max="100"
          :precision="2"
          style="width:85%"
          class="inputRate text-left"
          clearable
          placeholder="请输入"
        />
        <span class="rateAppend">%</span>
      </el-form-item>
      <el-form-item label="商务" prop="directorId">
        <el-select v-model="formData.directorId" :loading="remoteLoading" :remote-method="remoteHrDirectorList" clearable class="w100" placeholder="请选择商务" remote filterable >
          <el-option v-for="item in hrDirectorList" :key="item.directorId+item.directorName" :label="item.directorName" :value="item.directorId"/>
        </el-select>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button :loading="btnLoading" type="primary" @click="handleSubmit()">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import {
  GetHrDirectorList,
  SaveHrSettlementConfig
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
export default {
  name: 'HrSettlementConfig',
  data() {
    return {
      dialogVisible: false,
      formData: {},
      btnLoading: false,
      hrDirectorList: [],
      remoteLoading: false,
      rules: {
        isTaxAmountExpend: [{ required: true, message: '请选择税金是否为费用项', trigger: 'change' }],
        taxRate: [{ required: true, message: '请输入税点', trigger: 'change' }],
        directorId: [{ required: true, message: '请选择商务', trigger: 'change' }]
      }
    }
  },
  methods: {
    handleDiaOpen(params, hrId) {
      this.dialogVisible = true
      this.$set(this, 'formData', params)
      this.$set(this.formData, 'hrId', hrId)
      this.remoteHrDirectorList(this.formData.directorName)
    },
    remoteHrDirectorList(query) {
      if (query !== '') {
        this.remoteLoading = true
        GetHrDirectorList({
          directorName: query
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.remoteLoading = false
            const arr = res.data.res_content
            this.hrDirectorList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.hrDirectorList = []
      }
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.btnLoading = true
          SaveHrSettlementConfig({
            ...this.formData
          }).then(res => {
            this.btnLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogVisible = false
              this.$emit('saveCallBack')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    }
  }
}
</script>
