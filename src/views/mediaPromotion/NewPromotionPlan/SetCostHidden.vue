<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-25 13:51:46
 * @LastEditors: WangQi
 * @LastEditTime: 2022-11-28 09:54:56
-->
<template>
  <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisibleSetCost" :append-to-body="true" title="推广价格隐藏设置" width="400px">
    <p>仅有价格敏感的推广才可设置推广价格隐藏，隐藏后主管级别以下将无法查看该推广的价格</p>
    <el-form ref="costForm" :rules="costRules" :model="costFormdata" label-position="right" label-width="0">
      <el-form-item label=" " prop="cost_hidden">
        <el-radio-group v-model="costFormdata.cost_hidden">
          <el-radio :label="0">显示</el-radio>
          <el-radio :label="1">隐藏</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogFormVisibleSetCost = false">取消</el-button>
      <el-button :loading="costBtnLoading" type="primary" @click="costSubmitForm">确认</el-button>
    </div>
  </el-dialog>
</template>
<script>
import Api from '@/api/mediaPromotion/newPromotionPlan'
export default {
  name: 'SetCostHidden',
  data() {
    return {
      dialogFormVisibleSetCost: false,
      can_set_cost: false, // 当前行可编辑时保存时传给后端，不可编辑时直接调接口
      record_id: null,
      costFormdata: {},
      costBtnLoading: false,
      costRules: {
        cost_hidden: [
          { required: true, message: '请设置价格是否隐藏', trigger: 'change' }
        ]
      }

    }
  },
  methods: {
    openDialog(item, record_id, cost_hidden) {
      this.dialogFormVisibleSetCost = true
      this.can_set_cost = item.can_edit
      this.record_id = record_id
      // 默认勾选显示
      if (cost_hidden === '' || cost_hidden === undefined || cost_hidden === null) {
        this.$set(this.costFormdata, 'cost_hidden', 0)
      } else {
        this.$set(this.costFormdata, 'cost_hidden', cost_hidden)
      }
    },
    // 设置价格隐藏
    costSubmitForm() {
      this.$refs['costForm'].validate(valid => {
        if (valid) {
          if (!this.can_set_cost) {
            this.costBtnLoading = true
            Api.CelebWorkSetCostHidden({
              record_id: this.record_id,
              cost_hidden: this.costFormdata.cost_hidden
            }).then((response) => {
              this.costBtnLoading = false
              if (response.data.res_status_code !== '0') {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
          this.$emit('handleSetCostHiddenFunc', this.costFormdata)
          this.dialogFormVisibleSetCost = false
        }
      })
    }
  }
}
</script>
