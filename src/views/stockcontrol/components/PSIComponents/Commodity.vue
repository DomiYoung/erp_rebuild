<template>
  <div class="color_home">
    <!-- 备注弹框 -->
    <el-dialog
      v-if="dialogCommodityVisible"
      :visible.sync="dialogCommodityVisible"
      :append-to-body="true"
      title="可输入多个商品编码进行筛选"
      width="40%">
      <p class="title">分隔符【回车换行】【英文逗号】【中文逗号】</p>
      <el-input
        v-model="remark"
        :autosize="{ minRows: 5, maxRows: 10 }"
        type="textarea"
        placeholder="请输入" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>

export default {
  data() {
    return {
      dialogCommodityVisible: false,
      remark: '',
      okLoading: false
    }
  },
  methods: {
    // 备注弹框
    openHandle() {
      this.dialogCommodityVisible = true
    },
    // 保存处理
    handleSubmit() {
      let str = this.remark.replaceAll('，', ',')
      str = str.replace(/\n/g, ',')
      this.$emit('submit', str)
    },
    closeHandle() {
      this.remark = ''
      this.dialogCommodityVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
.title {
 color: #e6a23c;
 margin-top: -10px;
}
</style>
