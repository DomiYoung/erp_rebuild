<!-- 红票-快递单号 -->
<template>
  <div>
    <el-dialog title="快递信息" :visible.sync="dialogVisibleExpressage" :close-on-click-modal="false" width="600px" :append-to-body="true">
      <el-form class="expressage-ruleForm" :model="expressageRuleForm" ref="expressage-ruleForm" :rules="expressageRules" label-position="right" label-width="180px">
        <el-form-item label="配送方式" prop="express_type">
          <el-select v-trim v-model="expressageRuleForm.express_type" filterable placeholder="请选择配送方式" style="width:200px;">
            <el-option v-for="item in express_type_list" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="快递名称" prop="express_company_name" v-if="expressageRuleForm.express_type == '2'">
          <el-input
            placeholder="请输入快递名称"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_company_name">
          </el-input>
        </el-form-item>
        <el-form-item label="快递单号" prop="express_order_no" v-if="expressageRuleForm.express_type == '2'">
          <el-input
            placeholder="请输入快递单号"
            style="width:200px;"
            v-trim v-model="expressageRuleForm.express_order_no">
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleExpressage = false">取 消</el-button>
        <el-button type="primary" :loading="btnloading" @click="handleSendSubmit">提 交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import {
  EditMailRedInvoice,
  MailRedInvoice
} from "@/api/invoiceManagement";
import { create } from 'domain';
export default {
  name: 'InvoiceSend',
  props: {
    invoiceId: {
      type: Number,
      require: true
    },
    expressageRuleForm: {
      type: Object,
      require: true
    },
    expressageType: {
      type: String,
      default: 'create'
    }
  },
  data() {
    return {
      dialogVisibleExpressage: false,
      btnloading: false,
      expressageRules: {
        express_type: [
          { required: true, message: "请输入配送方式", trigger: "blur" }
        ],
        express_company_name: [
          { required: true, message: "请输入快递名称", trigger: "blur" }
        ],
        express_order_no: [
          { required: true, message: "请输入快递单号", trigger: "blur" }
        ],
      },
      express_type_list: [
        {label: "自提", value: '1'},
        {label: "快递", value: '2'}
      ],
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisibleExpressage = true;
    }, 
    handleClose() {
      this.dialogVisibleExpressage = false;
    },
    handleSendSubmit() { // 确定寄发票
      this.$refs["expressage-ruleForm"].validate(valid => {
        if(valid) {
          if(this.expressageType === 'edit') {
            this.btnloading = true;
            EditMailRedInvoice(this.expressageRuleForm).then(res => {
              if (res.data.res_status_code == 0) {
                this.$emit('handleGetList','close');
                this.$emit('handleArrowReresh');
                this.btnloading = false;
                this.dialogVisibleExpressage = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.btnloading = false;
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }else {
            this.btnloading = true;
            MailRedInvoice(this.expressageRuleForm).then(res => {
              if (res.data.res_status_code == 0) {
                this.$emit('handleGetList','close');
                this.$emit('handleArrowReresh');
                this.btnloading = false;
                this.dialogVisibleExpressage = false;
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
              } else {
                this.btnloading = false;
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            })
          }
        }else {
          return false
        }
      })
    },
  }
}
</script>