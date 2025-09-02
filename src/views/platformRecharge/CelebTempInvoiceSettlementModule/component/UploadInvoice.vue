<template>
  <div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="上传发票"
      top="5vh"
      width="30%"
    >
      <el-form :model="formdata" label-width="80px" :rules="rules">
        <div class="fz-m bold ml_15 l18 mg_bom_10">发票文件仅支持jpg/jpeg/png/bmp/pdf/ofd格式<br/>且一个附件中,只能包含一个发票。多个发票请上传多个支件</div>
        <el-form-item label="上传发票" prop="file_list">
          <UploadFile  id="logo" :version="2" :files="formdata.file_list" :accepted-files="acceptedFiles" :max-files="10" :disabled="true" @changeFileList="changeFileList" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button @click="dialogTableVisible = false">取 消</el-button>
          <el-button
            type="primary"
            :loading="loading"
            @click="handleAdd"
            >确定</el-button
          >
        </span>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import UploadFile from '@/components/UploadFile'
import Api from "@/api/platformRecharge/index";
export default {
  data() {
    return {
      dialogTableVisible: false,
      formdata: {},
      acceptedFiles: ".pdf, .jpg, .jpeg, .png,.bmp,.ofd",
      rules: {
        file_list: [
          { required: true, message: '请上传发票', trigger: 'blur' },
        ],
      },
      loading: false,
      payment_company_id:'',
      provider_id:'',
      oldList: [],
    };
  },
  components: {
    UploadFile,
  },
  methods: {
    // 选择上传发票
    handleOpen(row,list) {
      this.payment_company_id = row.payment_company_id;
      this.provider_id = row.provider_id;
      this.formdata.file_list = [];
      this.oldList = list;
      this.dialogTableVisible = true;
    },

    changeFileList(val) {
      this.$set(this.formdata, 'file_list', val);
    },

    handleAdd() {
      const filesList = this.formdata.file_list.map(item => ({
        fileUrl: `${process.env.BASE_CDN_API}${item.file_url}`,
        fileName: item.file_name,
      }));

      const params = {
        files: filesList,
        provider_id: this.provider_id,
        payment_company_id: this.payment_company_id,
      };

      this.loading = true;

      Api.InvoiceOcr(params)
        .then(res => {
          if (res.data.res_status_code === "0") {
            this.confirmSave(res.data.res_content.invoiceDetailList, res.data.res_content.message);
          } else {
            this.$message.error(res.data.res_message);
          }
        })
        .finally(() => {
          this.loading = false;
        });
    },

    confirmSave(newList, message) {
      const oldInvoiceCodes = new Set(this.oldList.map(item => item.invoice_no));
      const repeatList = newList.filter(newItem => oldInvoiceCodes.has(newItem.invoice_no));

      if (repeatList.length > 0) {
        const invoiceNumbers = repeatList.map(item => item.invoice_no).join('、');
        this.$confirm(`[${invoiceNumbers}]发票编码已存在，是否保存？`, '提示', {
          confirmButtonText: '保存',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          this.saveInvoices(newList);
        }).catch(() => {
          this.$message.info('已取消保存');
        });
      } else {
        this.saveInvoices(newList, message);
      }
    },

    saveInvoices(newList, message) {
      this.$emit('submitFile', newList);
      this.dialogTableVisible = false;
      if (message) {
        this.$message.error(message);
      } else {
        this.$message.success('上传成功');
      }
    }
  },
};
</script>
<style lang='scss' scoped>
.l18 {
  line-height: 18px;
}
</style>
