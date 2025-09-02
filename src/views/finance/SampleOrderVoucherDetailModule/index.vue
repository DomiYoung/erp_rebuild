<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-06-06 18:25:15
-->
<template>
  <div>
    <div>
      <CommonList ref="commonList" :module-prop="module" doc-model-prop="SampleOrderVoucherDetailModule">
        <template slot="listTopRightOprSlots">
          <el-button type="primary" round class="filter-item primary-btn hasIcon-btn" @click="handleCreateOrder(1)">数据生成</el-button>
          <el-button type="primary" round class="filter-item primary-btn hasIcon-btn" @click="handleCreateOrder(2)">打包</el-button>
        </template>
      </CommonList>
    </div>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleSetSettlement" :append-to-body="true" title="生成账单" width="400px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="对账月份" prop="begin_time">
          <el-date-picker
            v-model.trim="formdata.begin_time"
            type="month"
            placeholder="选择月"
            style="width:100%;"
            value-format="yyyy-MM" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleSetSettlement = false">取消</el-button>
        <el-button :loading="setSettlementBtnLoading" type="primary" @click="dataHandle">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  CreateSampleNcPostdataAll,
  PackageSampleNcPostdataVoucher
} from '@/api/sampleOrderTax/sampleOrderTax'
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'SampleOrderVoucherDetailModule',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      module: 'nc',
      optype: 1, // 1 生成 2 打包
      dialogVisibleSetSettlement: false,
      setSettlementBtnLoading: false,
      ruleForm: {
        begin_time: [{ required: true, message: '请选择', trigger: ['blur', 'change'] }]
      },
      formdata: {},
      apiList: {
        1: CreateSampleNcPostdataAll,
        2: PackageSampleNcPostdataVoucher
      }
    }
  },
  methods: {
    /**
     * @description: 打开生成账单弹框
     */
    handleCreateOrder(type) {
      this.dialogVisibleSetSettlement = true
      this.formdata = {
        begin_time: undefined
      }
      this.type = type
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    /**
     * @description: 数据处理表单提交
     */
    dataHandle() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.setSettlementBtnLoading = true
          this.apiList[this.type]({ ...this.formdata }).then(res => {
            const { res_status_code, res_content, res_message } = res.data
            if (res_status_code === '0') {
              this.dialogVisibleSetSettlement = false
              this.$message({
                type: 'success',
                message: res_content || '操作成功！'
              })
            } else {
              this.$message({
                type: 'error',
                message: res_message
              })
            }
          }).finally(() => {
            this.setSettlementBtnLoading = false
          })
        }
      })
    }
  }
}
</script>
