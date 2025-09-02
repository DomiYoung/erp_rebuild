<!-- 蓝票-开票 -->
<template>
  <div>
    <el-dialog :visible.sync="dialogVisibleInvoiceReversal" :close-on-click-modal="false" :append-to-body="true" title="提交发票号" top="2vh" width="800px">
      <el-form ref="invoiceNoForm" :model="formdata" label-position="right" label-width="100px" >
        <el-table key="1" :data="formdata.code_list" border fit stripe highlight-current-row style="width: 100%;" height="400">
          <el-table-column label="开票日期" prop="open_time" align="left" width="150">
            <template slot-scope="scope">
              <el-date-picker v-trim v-model="scope.row.open_time" style="width:100%" placeholder="开票日期" type="date" value-format="yyyy-MM-dd"/>
            </template>
          </el-table-column>
          <el-table-column label="发票代码" prop="invoice_code" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_code" size="mini"/>
            </template>
          </el-table-column>
          <el-table-column label="发票号码" prop="invoice_no" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_no" size="mini"/>
            </template>
          </el-table-column>
          <el-table-column v-if="showInvoiceAmount" label="价税合计" prop="invoice_amount" align="left">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.invoice_amount" size="mini"/>
            </template>
          </el-table-column>
          <el-table-column label="操作" prop="default_field_sort" width="120" align="center">
            <template slot-scope="scope">
              <el-button type="text" size="mini" icon="el-icon-plus" @click="handleAddRow(scope.row)"/>
              <el-button v-if="formdata.code_list.length !== 1" type="text" size="mini" icon="el-icon-minus" style="color:red;font-size: 15px;" @click="handleDeleteRow(scope.row)"/>
              <el-button type="text" size="mini" icon="el-icon-copy-document" @click="handleCopyRow(scope.row,scope.$index)"/>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleInvoiceReversal = false">取消</el-button>
        <el-button :loading="btnloading" type="primary" @click="submitInvoiceNoApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  OpenInvoice
} from '@/api/invoiceManagement'
import { parseTime } from '@/utils/index'
export default {
  name: 'InvoicingCode',
  props: {
    invoiceId: {
      type: Number,
      default: null,
      require: true
    },
    showInvoiceAmount: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dialogVisibleInvoiceReversal: false,
      btnloading: false,
      formdata: {
        code_list: [{
          open_time: parseTime(new Date()),
          invoice_no: '',
          invoice_code: ''
        }]
      }
    }
  },
  methods: {
    async handleGetList() {
      await GetinvoiceCodeByInvoiceId({ id: this.invoiceId }).then(res => {
        if (res.data.res_status_code == 0) {
          const datalist = res.data.res_content
          if (datalist.length > 0) {
            this.$set(this.formdata, 'code_list', datalist)
          } else {
            this.formdata = {
              code_list: [{
                invoice_no: '',
                invoice_code: ''
              }]
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async handleOpen() {
      this.dialogVisibleInvoiceReversal = true
      this.formdata = {
        code_list: [{
          open_time: parseTime(new Date()),
          invoice_no: '',
          invoice_code: ''
        }]
      }
      this.$nextTick(() => {
        this.$refs['invoiceNoForm'].clearValidate()
      })
    },
    handleClose() {
      this.dialogVisibleInvoiceReversal = false
    },
    handleAddRow() {
      this.formdata.code_list.push({
        open_time: parseTime(new Date()),
        invoice_no: '',
        invoice_code: ''
      })
    },
    handleCopyRow(item, index) {
      const obj = {
        open_time: item.open_time,
        invoice_code: item.invoice_code,
        invoice_no: item.invoice_no
      }
      this.formdata.code_list.splice(index, 0, obj)
    },
    handleDeleteRow(item) {
      const index = this.formdata.code_list.indexOf(item)
      if (index !== -1) {
        this.formdata.code_list.splice(index, 1)
      }
    },
    isRepeat(arr) {
      var hash = {}
      for (var i in arr) {
        if (hash[arr[i]]) { return true }
        hash[arr[i]] = true
      }
      return false
    },
    submitInvoiceNoApply() {
      this.formdata.id = this.invoiceId
      // 不能为空
      const isEmpty = this.formdata.code_list.some(item => (item.invoice_code == '' || item.invoice_no == ''))
      if (isEmpty) {
        return this.$message({
          type: 'error',
          message: '发票代码和发票号不能为空'
        })
      }

      // 发票号码不可重复
      const noList = []
      for (var i = 0; i < this.formdata.code_list.length; i++) {
        noList.push(this.formdata.code_list[i].invoice_no)
      }
      const isRepeat = this.isRepeat(noList)
      if (isRepeat) {
        return this.$message({
          type: 'error',
          message: '发票号码不可重复'
        })
      }
      this.btnloading = true
      OpenInvoice(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.btnloading = false
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogVisibleInvoiceReversal = false
          this.$emit('handleArrowReresh')
          this.$emit('handleGetList')
        } else {
          this.btnloading = false
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
