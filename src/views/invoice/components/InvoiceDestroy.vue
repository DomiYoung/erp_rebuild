<!-- 蓝票-作废 -->
<template>
  <div>
    <el-dialog :title="'作废发票:'+invoiceNo" :visible.sync="dialogVisibleDestroy" :close-on-click-modal="false" width="700px" :append-to-body="true">
      <el-form
        :model="destroyFormData"
        ref="destroyForm"
        :rules="destroyRules"
        label-position="left"
        v-loading="loading"
      >
        <el-form-item label="是否退票" prop="is_refund" label-position="left" label-width="100px">
          <el-radio v-trim v-model="destroyFormData.is_refund" label="1">退票</el-radio>
          <el-radio v-trim v-model="destroyFormData.is_refund" label="2">不退票</el-radio>
        </el-form-item>
        <el-form-item prop="code_list" v-if="destroyFormData.is_refund==1">
          <label slot="label" style="display:block;padding-bottom: 12px;">请核对原发票号，确保作废号码正确：</label>
          <el-table key="1" :data="code_list" border fit stripe highlight-current-row style="width: 100%;" height="200">
            <el-table-column
              type="index"
              width="50">
            </el-table-column>
            <el-table-column label="发票代码" prop="invoice_code" align="left">
              <template slot-scope="scope">
                <span>{{scope.row.invoice_code}}</span>
              </template>
            </el-table-column>
            <el-table-column label="发票号码" prop="invoice_no" align="left">
              <template slot-scope="scope">
                <span>{{scope.row.invoice_no}}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item prop="red_application_form_url" v-if="destroyFormData.is_refund==2">
          <label slot="label" style="display:inline-block;padding-bottom: 12px;">请上传对方公司所开的红字申请单：</label>
          <div style="display:block;width:100%;">
            <UploadFile :files="destroyFormData.red_application_form_url" @changeFile="changeFile" :maxFiles="100" :isAllow="true" :acceptedFiles="'.jpg,.gif,.png'" :disabled='true' style="width:100%;"></UploadFile>
            <el-tooltip class="item" effect="dark" placement="right">
              <div slot="content">
                <el-image :src="src"style="width: 600px; height: 600"></el-image>
              </div>
              <el-link type="primary">示例</el-link>
            </el-tooltip>
          </div>
        </el-form-item>
        <el-form-item prop="red_rush_remark">
          <label slot="label" style="display:inline-block;padding-bottom: 12px;">作废原因</label>
          <el-input
            type="textarea"
            placeholder="请输入作废原因"
            :rows="2"
            v-trim v-model="destroyFormData.red_rush_remark"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleDestroy = false">取消</el-button>
        <el-button type="primary" :loading="btnloading" @click="submitDestroyApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  VoidInvoiceByIsRefund,
  GetinvoiceCodeByInvoiceId
} from "@/api/invoiceManagement";
import UploadFile from "@/components/UploadFile";
import { create } from 'domain';
export default {
  name: 'InvoiceDestroy',
  components: { UploadFile },
  props: {
    invoiceId: {
      type: Number,
      require: true
    },
    invoiceNo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      loading: false,
      btnloading: false,
      dialogVisibleDestroy: false,
      code_list: [],
      src:process.env.BASE_CDN_API+"/erpapi/Uploads/20200901/e344958c2aac438c4a017e0a580889b_68b1f494-afdd-457c-9847-b693466fb1c0.png",
      destroyFormData: {
        is_refund: '1',
        operation_type: 1
      },
      destroyRules: {
        is_refund: [
          { required: true, message: "请选择是否退票", trigger: "change" }
        ],
        red_application_form_url: [
          { required: true, message: "请上传红字申请单", trigger: "change" }
        ],
        red_rush_remark: [
          { required: true, message: "请输入作废原因", trigger: "blur" }
        ]
      }
    }
  },
  methods: {
    async handleGetList() {
      this.loading = true;
      await GetinvoiceCodeByInvoiceId({id:this.invoiceId}).then(res => {
        if (res.data.res_status_code == 0) {
          let datalist = res.data.res_content;
          this.loading = false;
          if(datalist.length>0) {
            this.code_list = datalist;
          }else {
            this.code_list = [];
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    async handleOpen() {
      this.dialogVisibleDestroy = true;
      await this.handleGetList();
      this.$nextTick(() => {
        this.$set(this.destroyFormData,'id', this.invoiceId);
        this.$set(this.destroyFormData,'is_refund', '1');
        this.$set(this.destroyFormData,'red_application_form_url', '');
        this.$set(this.destroyFormData,'red_rush_remark', '');
        this.$refs["destroyForm"].clearValidate();
      })
    }, 
    handleClose() {
      this.dialogVisibleDestroy = false;
    },
    changeFile(i) {
      this.$set(this.destroyFormData, 'red_application_form_url', i);
    },
    submitDestroyApply() { // 确定寄发票
      this.$refs["destroyForm"].validate(valid => {
        if(valid) {
          this.btnloading = true;
          VoidInvoiceByIsRefund(this.destroyFormData).then(res => {
            if (res.data.res_status_code == 0) {
              this.btnloading = false;
              this.dialogVisibleDestroy = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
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