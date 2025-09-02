<!-- 蓝票-驳回 -->
<template>
  <div>
    <!-- 驳回 -->
    <el-dialog title="驳回发票申请" :visible.sync="dialogVisibleReject" :close-on-click-modal="false" width="700px" :append-to-body="true">
      <el-form
        :model="rejectFormData"
        ref="rejectForm"
        :rules="rejectRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="驳回原因" prop="reject_remark">
          <el-input
            type="textarea"
            placeholder="请输入驳回原因"
            :rows="4"
            v-trim v-model="rejectFormData.reject_remark"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleReject = false">取消</el-button>
        <el-button type="primary" :loading="btnloading" @click="submitRejectApply()">驳回</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  RejectInvoice
} from "@/api/invoiceManagement";
import { create } from 'domain';
export default {
  name: 'InvoiceReject',
  props: {
    invoiceId: {
      type: Number,
      require: true
    },
  },
  data() {
    return {
      dialogVisibleReject: false,
      btnloading: false,
      rejectFormData: {},
      rejectRules: {
        reject_remark: [
          { required: true, message: "请输入驳回原因", trigger: "blur" }
        ]
      }
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisibleReject = true;
      this.$nextTick(() => {
        this.$set(this.rejectFormData,'reject_remark', '');
        this.$refs["rejectForm"].clearValidate();
      })
    }, 
    handleClose() {
      this.dialogVisibleReject = false;
    },
    submitRejectApply() { // 确定寄发票
      this.$refs["rejectForm"].validate(valid => {
        if(valid) {
          this.btnloading = true;
          this.rejectFormData.id = this.invoiceId;
          RejectInvoice(this.rejectFormData).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogVisibleReject = false;
              this.$message({
                type: "success",
                message: "驳回成功"
              });
              this.btnloading = false;
              this.$emit('handleArrowReresh');
              this.$emit('handleGetList');
            } else {
              this.btnloading = false;
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          })
        }else {
          return false;
        }
      })
    },
  }
}
</script>