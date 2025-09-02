<template>
  <div class="color_home">
    <!-- 转移fcst弹框 -->
    <el-dialog
      v-if="dialogTransferFcstVisible"
      :visible.sync="dialogTransferFcstVisible"
      :append-to-body="true"
      title="提示"
      width="25%">
      <p class="tip">
        <i class="el-icon-warning" type="warning"></i>
        <span>
          <span class="underline">{{ transferFcstObj.data['goods_no'] }}</span>从<span class="col">{{ form.transferFromWeek }}周</span>的FCST转移到<span class="col">{{ form.transferToWeek }}周</span>！
        </span>
      </p>
      <el-form ref="form" :model="form" :rules="rules" class="form">
        <el-form-item prop="transferNum" label="转移数量" class="form_item">
          <el-input v-model="form.transferNum" onkeyup="this.value=this.value.replace(/[^\-?\d]/g,'')" placeholder="请输入转移数量" class="filter-item wth_220" @change="handleChange"/>
          <!-- 预览 -->
          <span class="preview">{{ form.transferFromWeek }}：{{ form.fromNum }}&nbsp;&nbsp;&nbsp; {{ form.transferToWeek }}：{{ form.toNum }}</span>
        </el-form-item>
        <el-form-item prop="modifyReason" label="转移理由" class="form_item">
          <el-input
            v-model="form.modifyReason"
            :rows="4"
            type="textarea"
            placeholder="请输入转移理由，最多50汉字"
            maxlength="50"
            show-word-limit
            class="filter-item wth_220"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>

export default {
  props: {
    transferFcstObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      dialogTransferFcstVisible: false,
      okLoading: false,
      form: {
        fromNum: '',
        toNum: '',
        transferNum: '',
        modifyReason: '',
        transferToWeek: '',
        transferFromWeek: '',
        goodsNo: ''
      },
      rules: {
        transferNum: [{ required: true, message: '请输入转移数量', trigger: ['blur', 'change'] }],
        modifyReason: [{ required: true, message: '请输入转移理由', trigger: ['blur', 'change'] }]
      }

    }
  },
  methods: {
    /**
     * @description:初始化数据
     * @param {*} row
     * @return {*}
     */

    openHandle() {
      this.dialogTransferFcstVisible = true
      this.form.transferNum = ''
      this.form.modifyReason = ''
      this.form.fromNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['field']}`]
      this.form.toNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['last_key']}`]
      this.form.transferToWeek = this.transferFcstObj.cloumn['last_name']
      this.form.transferFromWeek = this.transferFcstObj.cloumn['headerName']
      this.form.goodsNo = this.transferFcstObj.data['goods_no']
    },

    /**
     * @description:保存
     * @param {*} row
     * @return {*}
     */
    handleSubmit() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          if (Number(this.form.transferNum) === 0) {
            this.$message.error('转移fcst数量不能为0')
            return false
          }
          if (Number(this.form.transferNum) > this.removeThousands_sep(this.transferFcstObj.data[`${this.transferFcstObj.cloumn['field']}`])) {
            this.$message.error('不能超过上一周的全部数量fcst')
            this.form.fromNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['field']}`]
            this.form.toNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['last_key']}`]
            return false
          }
          if (this.removeThousands_sep(this.form.toNum) < 0) {
            this.$message.error('不能超过下一周的全部数量fcst')
            this.form.fromNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['field']}`]
            this.form.toNum = this.transferFcstObj.data[`${this.transferFcstObj.cloumn['last_key']}`]
            return false
          }
          this.form.fromNum = this.removeThousands_sep(this.form.fromNum)
          this.form.toNum = this.removeThousands_sep(this.form.toNum)
          this.okLoading = true
          this.$emit('submit', this.form)
        }
      })
    },

    /**
     * @description:关闭弹框
     * @param {*} row
     * @return {*}
     */
    closeHandle() {
      this.dialogTransferFcstVisible = false
    },

    /**
     * @description:根据输入数据运输
     * @param {*} row
     * @return {*}
     */
    handleChange(val) {
      this.form.fromNum = this.thousands_sep(this.removeThousands_sep(this.transferFcstObj.data[`${this.transferFcstObj.cloumn['field']}`]) - val)
      this.form.toNum = this.thousands_sep(this.removeThousands_sep(this.transferFcstObj.data[`${this.transferFcstObj.cloumn['last_key']}`]) + Number(val))
    },

    /**
     * @description: 处理千字符
     * @param {*} row
     * @return {*}
     */
    thousands_sep(num) {
      if (num == null || num === '') { return '' }
      var reg = /(\d)(?=(?:\d{3})+$)/g
      if (reg.test(num)) {
        num = num.toString().replace(reg, '$1,')
      }
      return num
    },

    /**
     * @description: 去掉千字符
     * @param {*} row
     * @return {*}
     */
    removeThousands_sep(num) {
      const nums = String(num).includes(',') ? Number(String(num).replace(',', '')) : Number(num)
      return nums
    }
  }
}
</script>

<style lang="scss" scoped>
.tip {
 margin-left: 10px;
    margin-top: -5px;
  /deep/.el-icon-warning:before {
 color: #e6a23c;
}
}
.col {
  color: #e6a23c;
}
.underline {
  text-decoration: underline;
}
.form {
  // margin-left: 15px;
}
.form_item {
  /deep/.el-form-item__content{
    display: flex;
  flex-direction: column;
  }

}
.preview  {
  font-size: 12px;
  // transform : scale(.833);
  color: #008080;
}
.wth_220 {
  width: 240px;
}
</style>
