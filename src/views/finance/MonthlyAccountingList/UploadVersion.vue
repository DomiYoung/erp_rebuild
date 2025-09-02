<template>
  <div>
    <el-dialog :append-to-body="true" :close-on-click-modal="false" :visible.sync="visible" :modal="modalObj.modal" :before-close="handleClose" title="确定为最终版本" width="464px" >
      <el-form ref="ruleForm" :inline="true" :model="ruleForm" :rules="rules" >
        <el-form-item label="确定当前账单为最终版本吗?" prop="co_order_id">
          <el-select v-trim v-model="ruleForm.co_order_id" clearable filterable placeholder="请选择最终版本" style=" width:330px;margin-top:10px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.id" :label="`【版本号：${item.id}】${item.shop_name}  ${item.year_month.substring(item.year_month.length-2)+'月'} ${'kol服务费：￥' + amountFormat(item.kol_service_amount) } ${'[' + parseTime(item.update_time )+ ']'} `" :value="item.id" />
          </el-select>
        </el-form-item>
        <!--弹出层按钮居中-->
        <div style="text-align: right">
          <el-button size="small" @click="modify('ruleForm',)">有修改</el-button>
          <el-button type="primary" size="small" @click="submitForm('ruleForm',ruleForm,'history')">保存</el-button>
        </div>
      </el-form>
    </el-dialog>

    <el-dialog :append-to-body="true" :visible.sync="billPopUp" title="上传最终账单" width="407px" >
      <el-form ref="billPopruleForm" :inline="true" :model="ruleForm" :rules="billPopRules" label-width="100px">
        <el-form-item label="服务费金额" prop="final_settlement_amount" placeholder="请输入服务费金额">
          <el-input v-trim v-model="ruleForm.final_settlement_amount" style="width:100%"/>
        </el-form-item> </el-form-item>
        <el-form-item label="附件" prop="final_settlement_url" placeholder="选择附件">
          <UploadFile id="logo" :files="ruleForm.final_settlement_url" :disabled="true" :max-files="9999" @changeFile="changeFile"/>
        </el-form-item> </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim v-model="ruleForm.remark" style="width:97%" type="textarea" placeholder="请输入内容"/>
        </el-form-item> </el-form-item>
        <!--弹出层按钮居中-->
        <div style="text-align:right">
          <el-button size="small" @click="billPopUp = false">取消</el-button>
          <el-button :loading="btnLoading" type="primary" size="small" @click="submitForm('billPopruleForm',ruleForm,'upload')">保存</el-button>
        </div>
      </el-form>
    </el-dialog>
  </div>

</template>
<script>
import UploadFile from '@/components/UploadFile'
import { parseTime, amountFormat } from '@/utils/index'
import {
  ConfirmFinalVersion,
  GetOrderSettleList
} from '@/api/onlineCelebrity/monthlyAccountingList'

export default {
  name: 'UploadVersion',
  components: {
    UploadFile
  },
  props: {
    visible: { // 弹窗打开
      type: Boolean,
      default: false
    },
    modalObj: { // 数据源
      type: Object,
      default: false
    }
  },
  data() {
    return {
      billPopUp: false,
      shopList: [],
      ruleForm: {
        co_order_id: ''
      },
      billPopruleForm: { },
      // 检验
      rules: {
        co_order_id: [
          { required: true, message: '请输入当前账单最终版本', trigger: 'blur' }
        ]
      },
      billPopRules: {
        final_settlement_amount: [
          { required: true, message: '请输入服务费金额', trigger: 'change' }
        ],
        final_settlement_url: [
          { required: true, message: '请上传附件', trigger: 'change' }
        ]
      }, btnLoading: false
    }
  },
  created() {
  },
  mounted() {
    // 表单初始
  },
  methods: {
    parseTime,
    amountFormat,
    getOrderist() {
      this.clearForm()
      const obj = {
        shop_no: this.modalObj.shop_no,
        month: this.modalObj.settlement_period
      }
      GetOrderSettleList(obj).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 信息提交 formName:节点 formData：表单内容
    submitForm(formName, formData, operationType) {
      this.btnLoading = true
      //  this.$parent.getList();
      this.$refs[formName].validate((valid) => {
        if (valid) {
          const obj = {
            id: this.modalObj.id,
            co_order_id: this.ruleForm.co_order_id,
            final_settlement_url: this.ruleForm.final_settlement_url,
            final_settlement_amount: this.ruleForm.final_settlement_amount,
            remark: this.ruleForm.remark,
            type: operationType
          }
          ConfirmFinalVersion(obj).then(response => {
            this.btnLoading = false
            if (response.data.res_status_code == 0) {
              this.$parent.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.billPopUp = false
              this.$refs.billPopruleForm.resetFields()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          this.modalClose()
        } else {
          // 验证失败处理
          return false
        }
      })
    },
    // 清空内容
    clearForm() {
      this.$refs.ruleForm.resetFields()
    },
    // 关闭弹出框
    modalClose() {
      this.$emit('update:visible', false) // 直接修改父组件的属性
    },
    // 上传附件
    changeFile(i) {
      this.$set(this.ruleForm, 'final_settlement_url', i)
    },
    handleClose() {
      this.modalClose()
    },
    modify(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.billPopUp = true
        } else {
          // 验证失败处理
          return false
        }
      })
    }
  }
}
</script>

<style lang='scss' scoped>

</style>
