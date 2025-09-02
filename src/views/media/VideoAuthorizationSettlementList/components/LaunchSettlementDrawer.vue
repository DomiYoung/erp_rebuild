<template>
  <el-drawer :visible.sync="dialogVisible" :before-close="handleClose" title="付款申请" size="60%" direction="rtl" class="allmeadia" append-to-body >
    <div class="drawer-content">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-position="top" class="ml_20" >
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="付款类型" >
              <el-input v-model="defaultValue" disabled />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="本次申请付款金额" prop="settle_amount" >
              <el-input v-trim v-model="formdata.settle_amount" placeholder="本次申请付款金额"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="申请备注" prop="remark" >
              <el-input v-trim v-model="formdata.remark" placeholder="申请备注"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <h3 class="popup-title">本次结算信息</h3>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="15">
            <el-form-item label="结算公司" prop="settlement_company_name" >
              <el-input v-trim v-model="formdata.settlement_company_name" disabled placeholder="结算公司"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="6">
            <el-form-item label="付款账户" prop="account_no" >
              <el-input v-trim v-model="formdata.account_no" disabled placeholder="付款账户"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收款账户名" prop="company_body" >
              <el-input v-trim v-model="formdata.company_body" disabled placeholder="收款账户名"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开户行" prop="bank_name" >
              <el-input v-trim v-model="formdata.bank_name" disabled placeholder="开户行"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-table
            :data="formdata.detail_list"
            :header-cell-style="{background:'#f6f7fa'}"
            border
            style="width: 100%"
          >
            <el-table-column prop="apply_no" label="申请单号" align="left" />
            <el-table-column prop="work_no" label="关联推广号" align="left" />
            <el-table-column prop="nick_name" label="博主名称" align="left" />
            <el-table-column prop="celeb_promote_authorize_type" label="授权类型" align="left" />
            <el-table-column prop="celeb_promote_auth_time_type" label="授权期限" align="left" />
            <el-table-column prop="remark" label="授权备注" align="left" width="250px"/>
          </el-table>
        </el-row>
      </el-form>

      <div class="drawer-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit">提交</el-button>
      </div>
    </div>

  </el-drawer>
</template>
<script>
import Apis from '@/api/mediaPromotion/videoAuthorizationSettlementList.js'
import waves from '@/directive/waves'
export default {
  name: 'LaunchSettlementDrawer',
  components: {
  },
  directives: {
    waves
  },
  props: {
    authorize_id: {
      type: Number,
      default: null
    }

  },
  data() {
    return {
      defaultValue: '视频授权采买',
      list: [],
      listLoading: false,
      loading: false,
      dialogVisible: false,
      formdata: {},
      rules: {
        settle_amount: [
          { validator: this.validateSettleAmount, trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {

  },
  created() {

  },
  methods: {

    /**
     * @description: 校验本次申请付款金额规则
     * @param {*} rule
     * @param {*} value
     * @param {*} callback
     * @return {*}
     */
    validateSettleAmount(rule, value, callback) {
      if (value <= 0) {
        callback(new Error('申请付款金额必须大于0'))
      } else if (value > this.formdata.unpaid_amount) {
        callback(new Error('申请付款金额不能大于未结算金额'))
      } else {
        callback()
      }
    },

    /**
     * @description: 打开添加商品弹框
     * @param {*} query
     * @return {*}
     */
    handleOpen() {
      this.dialogVisible = true
      this.getList()
    },

    handleClose(done) {
      this.dialogVisible = false
    },

    /**
     * @description: 查询数据
     * @return {*}
     */
    async getList() {
      this.listLoading = true
      try {
        const res = await Apis.GetSettlementInfoByAuthorizeId({ authorize_id: this.authorize_id })
        if (res.data.res_status_code === '0') {
          this.formdata = res.data.res_content
          this.$set(this.formdata, 'settle_amount', this.formdata.unpaid_amount)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (error) {
        this.$message.error('An error occurred: ' + error.message)
      } finally {
        this.listLoading = false
      }
    },

    /**
      * @description: 提交
      * @return {*}
      */
    async handleSubmit() {
      const isValid = await this.$refs['ruleForm'].validate()
      if (!isValid) return

      this.loading = true
      this.formdata.authorize_id = this.authorize_id

      try {
        const res = await Apis.SubmitVideoAuthorizationSettlement(this.formdata)

        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.dialogVisible = false
          this.$emit('handleSubmit')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
        // You may want to show a general error message to user, or specific message based on error type.
        this.$message({
          type: 'error',
          message: 'Something went wrong, please try again'
        })
      } finally {
        this.loading = false
      }
    }

  }
}
</script>
<style lang="scss" scoped>
.drawer-content {
  display: flex;
  flex-direction: column;
  height: 96%;
  width: 95%;
}

.drawer-footer {
  margin-top: auto;
  text-align: right;
}
.popup-title {
    font-weight: bold;  /* 加粗字体 */
    margin-bottom: 15px;  /* 标题下方的内容距离 10px */
}
</style>

