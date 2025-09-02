<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2025-04-16 13:21:30
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-05-26 15:24:45
 * @FilePath: /oak/src/views/finance/TobSalesOrder/components/DifferenceProcessDialog.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="差异处理" width="800px" top="20vh">
    <el-form ref="differenceForm" :model="form" label-width="120px">
      <el-form-item label="损失承担方">
        <el-select
          v-model="form.process_result"
          class="w100"
          placeholder="损失承担方"
          filterable
        >
          <el-option
            v-for="item in baseInfo.jd_process_result"
            :key="item.value"
            :disabled="+item.value=== 1 || +item.value=== 0"
            :label="item.name"
            :value="+item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="请填处理备注">
        <el-input
          v-model="form.remarks"
          type="textarea"
          :rows="4"
          placeholder="请填写处理备注"
        />
      </el-form-item>
    </el-form>
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisable = false">取消</el-button>
      <el-button type="primary" @click="handleSubmit">确定</el-button>
    </div>
  </el-dialog>
</template>

<script>
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'DifferenceProcessDialog',
  mixins: [commonMixin],
  props: {},
  data() {
    return {
      form: {
        process_result: '',
        remarks: ''
      },
      dialogVisable: false,
      baseInfo: {}
    }
  },
  computed: {

  },
  watch: {

  },
  created() {
    this.getInfo()
  },
  methods: {
    /**
     * @description: 打开添加商品弹框
     * @param {type} data - 主表数据
     * @return {type}
     */
    openDialog(data) {
      this.form = { ...data }
      this.dialogVisable = true
    },

    /**
     * @description: 获取初始化
     * @return {*}
     */
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('jd_process_result') || {} // 使用混入方法并处理返回结果
    },

    /**
     * @description: 提交表单
     */
    handleSubmit() {
      if (!this.form.process_result) {
        this.$message.warning('请选择损失承担方')
        return
      }

      // 提交表单数据
      this.$emit('submit', {
        ...this.form
      })

      // 关闭弹窗
      this.dialogVisable = false
    }
  }
}
</script>
