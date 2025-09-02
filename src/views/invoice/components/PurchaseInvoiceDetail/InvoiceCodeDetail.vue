<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-04-25 16:35:58
 * @LastEditors: WangQi
 * @LastEditTime: 2021-09-23 09:49:28
-->
<template>
  <div>
    <el-form ref="invoiceRuleForm" :model="formdata" @submit.native.prevent>
      <el-row v-if="invoiceCodeData.flag < 3" class="mg_bom_10 color7f fz-m">
        <el-col :span="20">
          <el-button v-waves :disabled="multipleSelection.length == 0" class="mr_20" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
            <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
          </el-button>
          <span v-if="checkInvoiceType == 1">
            <span>扫描二维码</span>
            <el-input v-trim ref="add_code" v-model="formdata.add_code" placeholder="请扫描输入发票号" clearable style="width:800px" @keyup.enter.native="handleVerifyInvoice1" />
          </span>
          <span v-else>
            <span>发票代码 </span><el-input v-trim v-model="formdata.invoice_code" placeholder="请填写" clearable class="wth_150"/>
            <span class="ml_10">发票号码 </span>
            <el-input v-trim v-model="formdata.invoice_no_start" placeholder="请填写" clearable class="wth_150" @change="invoiceStartChange($event,true)"/> ~
            <el-input v-trim v-model="formdata.invoice_no_end" placeholder="请填写" clearable class="wth_150 mr_20" @change="invoiceEndChange($event,true)"/>
            <el-input-number v-trim :controls="false" :min="0" v-model="formdata.no_tax_amount" placeholder="不含税金额" class="wth_150 inputNum" clearable />
            <el-input-number v-trim :controls="false" :min="0" v-model="formdata.tax_amount" placeholder="含税金额" class="wth_150 inputNum" clearable />
            <el-button v-waves :loading="submitLoading" round type="primary" @click="submitInvoiceCode">确定</el-button>
          </span>
        </el-col>
        <el-col :span="4" class="text-right">
          <el-radio-group v-trim v-model="checkInvoiceType" class="el-radio-radius">
            <el-radio-button label="1">扫描</el-radio-button>
            <el-radio-button label="2">手输</el-radio-button>
          </el-radio-group>
        </el-col>
      </el-row>
      <div v-if="invoiceCodeData.flag==3 && invoiceCodeData.status=='17'" class="mg_bom_10">
        <el-input v-trim ref="check_code" v-model="formdata.check_code" placeholder="请扫描输入发票号" clearable style="width:800px" @keyup.enter.native="handleVerifyInvoice2" />
        <el-button v-waves :loading="submitLoading" round type="primary" @click="handleVerifyInvoice2">确定</el-button>
      </div>
      <el-table
        v-if="invoice_code_detail_list"
        id="codeDetail"
        ref="table1"
        :key="999"
        :data="formdata.invoice_code_detail_list"
        :header-cell-class-name="headerCellClass"
        :summary-method="getSummaryCode"
        :cell-class-name="cellClassName"
        :class="invoiceCodeData.flag==3?'tableStyle2':'tableStyle3'"
        border
        fit
        stripe
        highlight-current-row
        show-summary
        @header-click="handleBatchEdits"
        @selection-change="handleSelectionChange">
        <el-table-column v-if="invoiceCodeData.flag < 3" type="selection" align="center" width="30"/>
        <el-table-column label=" " align="center" width="40" prop="index" type="index"/>
        <el-table-column label="发票代码" prop="invoice_code" align="left" width="120">
          <template slot-scope="scope">
            <span v-if="invoiceCodeData.flag == 3">{{ scope.row.invoice_code }}</span>
            <el-form-item v-else>
              <el-input v-trim v-model="scope.row.invoice_code" class="w100" @focus="focus($event)"/>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column :sortable="invoiceCodeData.flag==3" label="发票号码" prop="invoice_no" align="left" width="120">
          <template slot="header" slot-scope="scope">
            <span v-if="invoiceCodeData.flag < 3" class="addcolor">*</span>
            <span>发票号码</span>
          </template>
          <template slot-scope="scope">
            <span v-if="invoiceCodeData.flag == 3">{{ scope.row.invoice_no }}</span>
            <el-form-item
              v-else
              :show-message="false"
              :label-width="'0'"
              :prop="'invoice_code_detail_list.'+scope.$index+'.invoice_no'"
              :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]">
              <el-input v-trim v-model="scope.row.invoice_no" class="w100" @focus="focus($event)"/>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="no_tax_amount" align="right" width="120">
          <template slot="header" slot-scope="scope">
            <span v-if="invoiceCodeData.flag < 3" class="addcolor">*</span>
            <span>不含税金额</span>
          </template>
          <template slot-scope="scope">
            <span v-if="invoiceCodeData.flag == 3">{{ number_format(scope.row.no_tax_amount ) }}</span>
            <el-form-item
              v-else
              :show-message="false"
              :label-width="'0'"
              :prop="'invoice_code_detail_list.'+scope.$index+'.no_tax_amount'"
              :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]">
              <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.no_tax_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleChangeTaxAmount(scope.row,'no_tax_amount')"/>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="tax_amount" align="right" width="120">
          <template slot="header" slot-scope="scope">
            <span v-if="invoiceCodeData.flag < 3" class="addcolor">*</span>
            <span>含税金额</span>
          </template>
          <template slot-scope="scope">
            <span v-if="invoiceCodeData.flag == 3">{{ number_format(scope.row.tax_amount) }}</span>
            <el-form-item
              v-else
              :show-message="false"
              :label-width="'0'"
              :prop="'invoice_code_detail_list.'+scope.$index+'.tax_amount'"
              :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]">
              <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.tax_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleChangeTaxAmount(scope.row,'tax_amount')" />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="开票日期" prop="invoice_date" align="left">
          <template slot="header" slot-scope="scope">
            <el-popover v-trim v-model="visible_invoice_date" placement="top" width="300" trigger="manual">
              <div>
                <p class="bold fz-l">批量修改开票日期</p>
                <el-form ref="handleBatchEdit1" :model="handleBatchEdit1" label-width="0px">
                  <el-form-item :rules="[{ required: true, message: '请选择开票日期', trigger: 'change' }]" label="" prop="invoice_date">
                    <el-date-picker v-trim v-model="handleBatchEdit1.invoice_date" type="date" placeholder="请选择" value-format="yyyy-MM-dd" class="datePicker" style="width:100%"/>
                  </el-form-item>
                </el-form>
                <div slot="footer" class="text-right">
                  <el-button @click="visible_invoice_date = false">取消</el-button>
                  <el-button type="primary" @click="batchEditSave('handleBatchEdit1','invoice_date')">确定</el-button>
                </div>
              </div>
              <div slot="reference">
                <span>开票日期</span><i v-if="invoiceCodeData.flag < 3" class="el-icon-edit"></i>
              </div>
            </el-popover>
          </template>
          <template slot-scope="scope">
            <el-form-item v-if="invoiceCodeData.flag < 3" >
              <el-date-picker v-trim v-model="scope.row.invoice_date" type="date" placeholder="请选择" value-format="yyyy-MM-dd" class="datePicker no-padding" style="width:100%"/>
            </el-form-item>
            <span v-else>{{ scope.row.invoice_date }}</span>
          </template>
        </el-table-column>
        <el-table-column label="添加人" prop="create_user" align="left"/>
        <el-table-column :sortable="invoiceCodeData.flag==3" label="添加时间" prop="create_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time,"{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="验票人" prop="check_user" align="left"/>
        <el-table-column :sortable="invoiceCodeData.flag==3" label="验票时间" prop="check_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.check_time,"{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
        <el-table-column label="核销人" prop="charge_off_user" align="left" />
        <el-table-column label="核销时间" prop="charge_off_time" align="left" >
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.charge_off_time,"{y}-{m}-{d}") }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
  </div>
</template>

<script>
import { CheckPurchaseInvoice, VerifyInvoice } from '@/api/finance'
import { number_format, parseTime, addClac, deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'InvoiceCodeDetail',
  directives: { waves },
  props: {
    invoiceCodeData: {
      type: Object
    },
    invoice_code_detail_list: {
      type: Array
    }
  },
  data() {
    return {
      multipleSelection: [],
      checkInvoiceType: '1',
      formdata: {
        invoice_code_detail_list: []
      },
      no_tax_amount_total: 0,
      tax_amount_total: 0,
      submitLoading: false,
      detailAttrCodeList: [],
      handleBatchEdit1: {
        invoice_date: undefined
      },
      visible_invoice_date: false
    }
  },
  watch: {
    'invoiceCodeData.invoice_code': {
      handler: function(newVal) {
        this.$set(this.formdata, 'invoice_code', newVal)
      }
    },
    'invoiceCodeData.invoice_type': {
      handler: function(newVal) {
        this.$set(this.formdata, 'invoice_type', newVal)
      }
    },
    checkInvoiceType: {
      handler: function(newVal) {
        if (newVal == '1') {
          this.barCodeFouce()
        }
      }
    },
    invoice_code_detail_list: {
      handler: function(newVal) {
        this.$set(this.formdata, 'invoice_code_detail_list', newVal)
      }
    },
    // 监听列表数据
    'formdata.invoice_code_detail_list': {
      handler: function(newVal) {
        if (newVal) {
          this.detailAttrCode()
          this.$emit('getCodeDetailList', newVal)
        }
      },
      deep: true // 深度监听
    }
  },

  methods: {
    number_format,
    addClac,
    parseTime,
    deepClone,
    barCodeFouce() {
      this.$nextTick(() => {
        this.$set(this.formdata, 'add_code', '')
        this.$set(this.formdata, 'check_code', '')
        if (this.invoiceCodeData.flag == 3) {
          this.$refs.check_code && this.$refs.check_code.focus()
        } else {
          this.$refs.add_code && this.$refs.add_code.focus()
        }
      })
    },
    // 删除
    handleBatchDel() {
      const list = [...this.formdata.invoice_code_detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.invoice_code + el.invoice_no == item.invoice_code + item.invoice_no) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'invoice_code_detail_list', list)
        })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    // 新建时扫描添加发票
    handleVerifyInvoice1() {
      this.checkInvoiceCode(this.formdata.add_code, 'create')
    },
    // 审核时扫描验证发票
    handleVerifyInvoice2() {
      this.checkInvoiceCode(this.formdata.check_code, 'check')
    },
    // 财务核验扫描
    checkInvoiceCode(bar_code, type) {
      if (bar_code) {
        CheckPurchaseInvoice({ bar_code, type }).then(res => {
          this.$set(this.formdata, 'add_code', '')
          this.$set(this.formdata, 'check_code', '')
          if (res.data.res_status_code === '0') {
            const codeObj = res.data.res_content
            let list = []
            codeObj.invoice_date = this.parseTime(codeObj.invoice_date, '{y}-{m}-{d}')
            if (type == 'create') {
              list.push(codeObj)
              this.unqueitDetailArr(list)
            } else {
              list = [...this.formdata.invoice_code_detail_list]
              list.forEach(Element => {
                if (Element.invoice_code + Element.invoice_no == codeObj.invoice_code + codeObj.invoice_no) {
                  this.$set(Element, 'check_user', codeObj.check_user)
                  this.$set(Element, 'check_time', codeObj.check_time)
                }
              })
              this.$set(this.formdata, 'invoice_code_detail_list', list)
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    invoiceStartChange(value) {
      if (value && !this.formdata.invoice_no_end) {
        this.$set(this.formdata, 'invoice_no_end', value)
      }
    },
    invoiceEndChange(value) {
      if (value && !this.formdata.invoice_no_start) {
        this.$set(this.formdata, 'invoice_no_start', value)
      }
    },
    // 验证发票代码和发票号码
    submitInvoiceCode() {
      const formdata = deepClone(this.formdata)
      if (!formdata.invoice_code && this.formdata.invoice_type !== '4') {
        return this.$message({
          type: 'warning',
          message: '请输入发票代码'
        })
      }
      if (!formdata.invoice_no_start && !formdata.invoice_no_end) {
        return this.$message({
          type: 'warning',
          message: '请输入发票号码'
        })
      }
      if (!this.formdata.tax_amount) formdata.tax_amount = 0
      if (!this.formdata.no_tax_amount) formdata.no_tax_amount = 0
      if (formdata.tax_amount < formdata.no_tax_amount || formdata.tax_amount - formdata.no_tax_amount > formdata.no_tax_amount * 0.2) {
        return this.$message({
          type: 'warning',
          message: '含税金额大于不含税金额误差20%以内'
        })
      }

      this.submitLoading = true
      VerifyInvoice({
        invoice_code: formdata.invoice_code,
        invoice_no_start: formdata.invoice_no_start,
        invoice_no_end: formdata.invoice_no_end,
        tax_amount: formdata.tax_amount,
        no_tax_amount: formdata.no_tax_amount
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const list = [...res.data.res_content]
          list && list.forEach(element => {
            element.invoice_date = this.parseTime(element.invoice_date, '{y}-{m}-{d}')
          })
          this.unqueitDetailArr(list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.submitLoading = false
      })
    },
    handleSelectionChange(val, row) {
      this.multipleSelection = val
    },
    handleChangeTaxAmount(row, param) {
      console.log('检验---------------------------')
      // 校验含税金额>=不含税金额
      const obj = deepClone(row)
      console.log('obj--------', obj)
      if (!obj.no_tax_amount) obj.no_tax_amount = 0
      if (!obj.tax_amount) obj.tax_amount = 0
      if (!obj.no_tax_amount || !obj.tax_amount) {
        return
      }
      if (obj.tax_amount < obj.no_tax_amount || obj.tax_amount - obj.no_tax_amount > obj.no_tax_amount * 0.2) {
        this.$nextTick(() => {
          this.$message({
            type: 'warning',
            message: '含税金额大于不含税金额误差20%以内'
          })
          this.$set(row, param, undefined)
        })
      }
    },
    // 点击表头显示弹框
    handleBatchEdits(column) {
      if (this.invoiceCodeData.flag < 3 && column.property === 'invoice_date') {
        this.visible_invoice_date = !this.visible_invoice_date
        this.$nextTick(() => {
          this.$refs['handleBatchEdit1'].resetFields()
        })
      }
    },
    batchEditSave(formName, val) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formdata.invoice_code_detail_list.forEach(el => {
            this.$set(el, [val], this[formName][val])
          })
          this.visible_invoice_date = false
        }
      })
    },
    // 明细列表添加唯一值
    detailAttrCode() {
      this.detailAttrCodeList = Array.from(new Set(this.formdata.invoice_code_detail_list.slice(0).map((item) => {
        if ('invoice_code' in item || 'invoice_no' in item) {
          return item.invoice_code + '_' + item.invoice_no
        }
      }).filter(Boolean)))
    },
    // 添加去重
    unqueitDetailArr(list) {
      list.forEach(item => {
        if ((item.invoice_code || item.invoice_no) && (this.detailAttrCodeList.indexOf(item.invoice_code + '_' + item.invoice_no) < 0)) {
          this.formdata.invoice_code_detail_list.push(item)
        } else {
          return this.$message({
            type: 'error',
            message: '添加失败，已有相同数据'
          })
        }
      })
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        this.invoiceCodeData.flag < 3 &&
        (column.property === 'invoice_code' ||
          column.property === 'invoice_no' ||
          column.property === 'tax_amount' ||
          column.property === 'no_tax_amount' ||
          column.property === 'invoice_date'
        )
      ) {
        return 'inputCell'
      }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.invoiceCodeData.flag < 3 &&
        column.property === 'invoice_date'
      ) {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 合计
    getSummaryCode(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['no_tax_amount'] = data.map(item => Number(item['no_tax_amount']))
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'no_tax_amount':
            this.$set(this, 'no_tax_amount_total', this.sum(values['no_tax_amount']))
            sums[index] = this.number_format(this.no_tax_amount_total)
            break
          case 'tax_amount':
            this.$set(this, 'tax_amount_total', this.sum(values['tax_amount']))
            sums[index] = this.number_format(this.tax_amount_total)
            break
          default:
            break
        }
      })
      return sums
    }
  }
}
</script>
