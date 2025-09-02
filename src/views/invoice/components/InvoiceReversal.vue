<!-- 红票-红冲 -->
<template>
  <div>
    <el-dialog title="红冲单据需上传红冲单据号：" :visible.sync="dialogVisibleInvoiceReversal" :close-on-click-modal="false" top="2vh" width="800px" :append-to-body="true">
      <el-form :model="formdata" ref="invoiceNoForm" label-position="right" label-width="100px" >
        <el-table key="1" :data="formdata.code_list" border fit stripe highlight-current-row style="width: 100%;" height="400">
          <el-table-column label="发票代码" prop="invoice_code" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_code" size="mini" onkeyup="value=value.replace(/[^\d]/g,'')"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="发票号码" prop="invoice_no" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_no" size="mini" onkeyup="value=value.replace(/[^\d]/g,'')"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="操作" prop="default_field_sort" width="150" align="center">
            <template slot-scope="scope">
              <el-button type="text" size="mini" icon="el-icon-plus" @click="handleAddRow(scope.row)"></el-button>
              <el-button type="text" size="mini" icon="el-icon-minus" style="color:red;font-size: 15px;" v-if="formdata.code_list.length !== 1" @click="handleDeleteRow(scope.row)"></el-button>
              <el-button type="text" size="mini" icon="el-icon-copy-document" @click="handleCopyRow(scope.row,scope.$index)"></el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoiceReversal = false">取消</el-button>
        <el-button type="primary" :loading="btnloading" @click="submitInvoiceNoApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  SetRedPunch,
  GetinvoiceCodeByInvoiceId
} from "@/api/invoiceManagement";
import { create } from 'domain';
export default {
  name: 'InvoiceReversal',
  props: {
    invoiceReversalType: {
      type: String,
      default: 'create'
    },
    invoiceId: {
      type: Number,
      require: true
    }
  },
  data() {
    return {
      btnloading: false,
      dialogVisibleInvoiceReversal: false,
      formdata: {
        code_list: [{
          invoice_no: "",
          invoice_code: "",
        }]
      }
    }
  },
  methods: {
    async handleGetList() {
      await GetinvoiceCodeByInvoiceId({id:this.invoiceId}).then(res => {
        if (res.data.res_status_code == 0) {
          let datalist = res.data.res_content;
          if(datalist.length>0) {
            this.$set(this.formdata, 'code_list', datalist);
          }else {
            this.formdata = {
              code_list: [{
                invoice_no: "",
                invoice_code: "",
              }]
            };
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
      this.btnloading = false;
      this.dialogVisibleInvoiceReversal = true;
      if(this.invoiceReversalType=='create') {
        this.formdata = {
          code_list: [{
            invoice_no: "",
            invoice_code: "",
          }]
        };
      }else {
        await this.handleGetList();
      }
      this.$nextTick(() => {
        this.$refs["invoiceNoForm"].clearValidate();
      })
    },
    handleClose() {
      this.dialogVisibleInvoiceReversal = false;
    },
    handleAddRow() {
      this.formdata.code_list.push({
        invoice_no: "",
        invoice_code: "",
      })
    },
    handleCopyRow(item, index) {
      let obj = {
        invoice_code: item.invoice_code,
        invoice_no: item.invoice_no
      }
      this.formdata.code_list.splice(index,0,obj);
    },
    handleDeleteRow(item) {
      let index = this.formdata.code_list.indexOf(item);
      if (index !== -1) {
        this.formdata.code_list.splice(index, 1)
      }
    },
    isRepeat(arr) {
      var hash = {};
      for(var i in arr) {
        if(hash[arr[i]])
        return true;
        hash[arr[i]] = true;
      }
　　   return false;
    },
    submitInvoiceNoApply() {
      this.formdata.id = this.invoiceId;
      // 不能为空
      let isEmpty = this.formdata.code_list.some(item=>(item.invoice_code == '' || item.invoice_no == ''));
      if(isEmpty) {
        return this.$message({
          type: "error",
          message: "发票代码和发票号不能为空"
        });
      }
      // 发票号码不可重复
      let noList = [];
      for(var i=0;i<this.formdata.code_list.length;i++){
        noList.push(this.formdata.code_list[i].invoice_no);
      }
      let isRepeat = this.isRepeat(noList);
      if(isRepeat) {
        return this.$message({
          type: "error",
          message: "发票号码不可重复"
        });
      }
      this.btnloading = true;
      SetRedPunch(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.btnloading = false;
          this.dialogVisibleInvoiceReversal = false;
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.$emit('handleGetList','close');
          this.$emit('handleArrowReresh');
        } else {
          this.btnloading = false;
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    }
  }
}
</script>