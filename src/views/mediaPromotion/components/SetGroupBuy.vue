<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-25 13:51:46
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-26 14:53:02
-->
<template>
  <el-dialog
    :close-on-click-modal="false"
    :visible.sync="dialogFormVisibleSetCost"
    :append-to-body="true"
    title="团购类型设置"
    width="400px">
    <span style="color:#F59A23">推广监控结算为店铺后台转链+智能落地页的合作模式，推广合作类型仅可选择推广监控结算与优惠券结算两者其一。</span>
    <el-form
      ref="costForm"
      :rules="costRules"
      :model="formData"
      label-position="right"
      label-width="0">
      <el-form-item
        label=""
        prop="group_purchase_type">
        <el-radio-group
          v-model="formData.group_purchase_type">
          <el-radio
            v-for="(item,index) in baseInfo.celeb_promote_adunit_type"
            :key="index"
            :label="+item.value">{{ item.name }}
          </el-radio>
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
import {
  GetBaseData
} from '@/api/common'
import { cloneDeep } from 'lodash'
export default {
  name: 'SetGroupBuy',
  data() {
    return {
      dialogFormVisibleSetCost: false,
      can_set_cost: false, // 当前行可编辑时保存时传给后端，不可编辑时直接调接口
      record_id: null,
      formData: {},
      costBtnLoading: false,
      costRules: {
        group_purchase_type: [
          { required: true, message: '请设置团购类型', trigger: 'change' }
        ]
      },
      baseInfo: {}
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      await GetBaseData({
        codetypes:
          'celeb_promote_adunit_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
          sessionStorage.setItem('celeb_promote_adunit_type', JSON.stringify(response.data.res_content['celeb_promote_adunit_type']))
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    openDialog(item, group_purchase_type) {
      this.dialogFormVisibleSetCost = true
      this.$set(this.formData, 'group_purchase_type', group_purchase_type)
      this.$nextTick(() => {
        this.$refs['costForm'] && this.$refs['costForm'].clearValidate()
      })
    },
    // 设置价格隐藏
    costSubmitForm() {
      this.$refs['costForm'].validate(valid => {
        if (valid) {
          this.$emit('handleSetGroupBuy', this.formData)
          this.dialogFormVisibleSetCost = false
        }
      })
    }
  }
}
</script>
