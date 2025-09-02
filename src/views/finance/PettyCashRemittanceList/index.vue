<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-03 13:10:53
 * @LastEditors: your name
 * @LastEditTime: 2023-01-11 11:33:48
-->
<template>
  <div class="">
    <CommonList
      ref="commonList"
      :doc-model-prop="docModel"
      :module-prop="module"
      :select-init="selectInit"
      @handleGetListCb="handleGetListCb"
    >
      <template slot="listTopRightOprSlots" slot-scope="topRightSlotData">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleCreate()"
        >新增</el-button
        >
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          @click="handleImport()"
        >导入</el-button
        >
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-download"
          @click="handleExport()"
        >导出</el-button
        >
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button
          v-waves
          :loading="btnOriginExportLoading"
          type="primary"
          size="mini"
          icon="el-icon-download"
          class="hasIcon-btn"
          @click="handleBatchExport(1, multipleData.scopeData)"
        >批量导出--支付宝订单号/交易号</el-button
        >
        <el-button
          v-waves
          :loading="btnLoading"
          type="primary"
          size="mini"
          icon="el-icon-download"
          class="hasIcon-btn"
          @click="handleBatchExport(0, multipleData.scopeData)"
        >批量导出-支付宝账号</el-button
        >
      </template>
      <template slot="listContentSlot">
        <div class="mg_bom_10 fz-ll font-16">
          <span>{{ totalAmount }}</span>
        </div>
      </template>
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item
          v-if="slotProps.scopeRow.is_paid === 0"
          size="mini"
          icon="el-icon-document"
          @click.native="openRemarkDialog(slotProps)"
        >
          <span>打款标记</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="slotProps.scopeRow.is_paid === 4"
          size="mini"
          icon="el-icon-document"
          @click.native="openCancelRemarkDialog(slotProps)"
        >
          <span>解除标记</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="slotProps.scopeRow.is_paid === 0||slotProps.scopeRow.is_paid === 4"
          size="mini"
          icon="el-icon-check"
          @click.native="handleConfirmRemittance(slotProps)"
        >
          <span>确认打款</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="+slotProps.scopeRow.is_paid === 2||+slotProps.scopeRow.is_paid === 4"
          size="mini"
          icon="el-icon-check"
          @click.native="handleEditOrderDetail(slotProps)"
        >
          <span>修改单据详情</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
          @click.native="handleOpenLog(slotProps)"
        >
          <Log
            :is-custom="isCustom"
            :is-low-code-tablelist="isCustom"
            :is-low-code-type="true"
            :custom-data="logData"
            show-type="text"
            title="操作日志"
          />
        </el-dropdown-item>
      </template>
    </CommonList>
    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      temp_code="petty_cash_import"
      @submitFile="refresh"
    />
    <HandleClaimAplay ref="handleClaimAplay" :source-type="'PettyCashRemittanceList'" @checkedOrderData="refresh" />
    <el-dialog
      :visible.sync="dialogFormVisible"
      :rules="rules"
      title="打款标记"
      append-to-body
      width="400px"
    >
      <el-form ref="remarkForm" :model="form">
        <el-form-item
          :rules="{
            required: true,
            message: '请输入标记理由',
            trigger: 'blur',
          }"
          label-width="100px"
          label="标记理由"
          prop="paid_reason"
        >
          <el-input
            :rows="4"
            v-model="form.paid_reason"
            type="textarea"
            placeholder="请输入标记理由"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="resetForm">取 消</el-button>
        <el-button :loading="btnRemarkLoading" type="primary" @click="setRemark">确 定</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :visible.sync="dialogOrderDetailVisible"
      :rules="rules"
      title="单据详情"
      append-to-body
      width="500px"
    >
      <el-form
        ref="orderDetailForm"
        :model="orderDetailForm"
        :rules="orderDetailRules"
        label-width="160px">
        <el-form-item
          label="打款方式"
          prop="remittance_mode"
        >
          <el-select
            v-trim
            v-model="orderDetailForm.remittance_mode"
            class="filter-item w100"
            placeholder="请选择"
            @change="changeRemittanceMode"
          >
            <el-option
              v-for="item in baseInfoInt.petty_cash_remittance_base_status"
              :key="item.value + item.name"
              :label="item.name"
              :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="orderDetailForm.remittance_mode === 1"
          label="支付宝订单号/交易号"
          prop="wangwang_id"
        >
          <el-input
            v-model="orderDetailForm.wangwang_id"
            clearable
            placeholder="请输入支付宝订单号/交易号"
          />
        </el-form-item>
        <el-form-item
          v-if="orderDetailForm.remittance_mode === 0"
          label="支付宝账号"
          prop="alipay_account_no"
        >
          <el-input
            v-model="orderDetailForm.alipay_account_no"
            clearable
            placeholder="请输入支付宝账号"
          />
        </el-form-item>
        <el-form-item
          v-if="orderDetailForm.remittance_mode === 0"
          label="账户真实姓名"
          prop="cust_real_name"
        >
          <el-input
            v-model="orderDetailForm.cust_real_name"
            clearable
            placeholder="请输入账户真实姓名"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogOrderDetailVisible=false">取 消</el-button>
        <el-button
          :loading="editOrderLoading"
          type="primary"
          @click="editOrderDetail">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import Api from '@/api/pettyCashRemittance'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import Log from '@/components/Log'
import Apis from '@/api/commonPage/commonList.js'
import HandleClaimAplay from '../components/PettyCashRemittanceDetail/HandleClaimAplay'
import { exportBlob, deepClone } from '@/utils'
import { GetBaseDataInt } from '@/api/common'

export default {
  name: 'PettyCashRemittanceList',
  components: {
    CommonList,
    UploadTemplateDetail,
    Log,
    HandleClaimAplay
  },
  directives: {
    waves
  },
  data() {
    var validatecustRealName = (rule, value, callback) => {
      if (!value && this.orderDetailForm.remittance_mode === 0) {
        callback(new Error('请填写账户真实姓名'))
      } else {
        callback()
      }
    }
    var validatewangwangId = (rule, value, callback) => {
      if (!value && this.orderDetailForm.remittance_mode === 1) {
        callback(new Error('请填写订单号/交易号'))
      } else {
        callback()
      }
    }
    var validateAlipayAccountNo = (rule, value, callback) => {
      const numRule = /[0-9]{11}/
      const includeRule = value && value.indexOf('-')
      const emailRule = /^[A-Za-z0-9]+([_\.][A-Za-z0-9]+)*@([A-Za-z0-9\-]+\.)+[A-Za-z]{2,6}$/
      const noBlockValue = value && value.replace(/\s/g, '') || '' // 去除字符串中所有的空格
      console.log('numRule', numRule)
      console.log('noBlockValue', numRule.test(noBlockValue))
      if (!noBlockValue && this.orderDetailForm.remittance_mode === 0) {
        callback(new Error('请填写支付宝账号'))
      } else if (!numRule.test(noBlockValue) && includeRule < 0 && !emailRule.test(noBlockValue)) {
        callback(new Error('请填写11位数字、邮箱或者含有-的支付宝账号'))
      } else {
        callback()
      }
    }
    return {
      totalAmount: '',
      btnLoading: false,
      btnOriginExportLoading: false,
      formdata: {},
      activeTableRow: {},
      isCustom: true,
      logData: {},
      listQuery: {},
      docModel: 'PettyCashRemittance',
      module: 'nc',
      ruleForm: { paid_date: [{ required: true, message: '请选择打款时间', trigger: 'change' }] },
      rules: {
        paid_reason: [{ required: true, message: '请输入标记理由', trigger: 'change' }]
      },
      form: { paid_reason: '' },
      dialogFormVisible: false,
      btnRemarkLoading: false,
      cRkDialogVisible: false,
      editOrderLoading: false,
      dialogOrderDetailVisible: false,
      orderDetailForm: {},
      orderDetailRules: {
        wangwang_id: [{ validator: validatewangwangId, trigger: 'blur' }],
        alipay_account_no: [{ validator: validateAlipayAccountNo, trigger: 'blur' }],
        cust_real_name: [{ validator: validatecustRealName, trigger: 'blur' }]
      },
      baseInfoInt: {}
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    exportBlob,
    deepClone,
    // 列表复选框是否可点击处理

    selectInit(row, index) {
      if (row.paid_status === '待确认' && row.is_other_alipay === 0 && row.source_type === 1 && row.payment_type === 1) {
        return true
      } else {
        return false
      }
    },

    handleGetListCb(data) {
      this.$set(this, 'listQuery', data.listQuery)
      this.GetPettyCashRemittanceSummary()
    },
    GetPettyCashRemittanceSummary() {
      Api.GetPettyCashRemittanceSummary({ ...this.listQuery }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.$set(this, 'totalAmount', response.data.res_content)
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCreate() {
      this.$refs.commonList.$refs.commonListSearch.handleCreate()
    },
    handleImport() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },
    handleConfirmRemittance(data) {
      this.$refs.handleClaimAplay.handleOpen(data.scopeRow)
    },
    refresh() {
      this.$refs.commonList && this.$refs.commonList.getList()
    },
    handleExport() {
      this.$refs.commonList && this.$refs.commonList.handleExport()
    },
    handleBatchExport(remittance_mode, multipleData) {
      const listQueryData = {
        DocModel: this.docModel,
        queryName: 'PettyCashRemittanceBatchExport',
        Query: { remittance_mode, ids: multipleData.map(item => item.id).join(',') }

      }
      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      if (remittance_mode === 1) {
        this.btnOriginExportLoading = true
      } else {
        this.btnLoading = true
      }
      Apis.ExportDocumentList({ ...params }).then(res => {
        this.exportBlob(res)
        if (remittance_mode === 1) {
          this.btnOriginExportLoading = false
        } else {
          this.btnLoading = false
        }
        this.refresh()
      })
    },
    /**
     * @description: 重置打款标记表单
     * @param {*} formName
     * @return {*}
     */
    resetForm() {
      this.$refs['remarkForm'].clearValidate() // 清除验证
      this.$refs['remarkForm'].resetFields() // 重置表单
      this.dialogFormVisible = false
    },
    resetOrderForm() {
      this.$refs['orderDetailForm'].clearValidate() // 清除验证
    },
    SetPettyCashStatus(flag) {
      const { id, is_paid } = this.activeTableRow
      const params = { id, is_paid }
      if (flag === 'remark') {
        params.paid_reason = this.form.paid_reason
        this.btnRemarkLoading = true
      } else {
        this.btnCRkLoading = true
      }
      Api.SetPettyCashStatus({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          if (flag === 'remark') {
            this.btnRemarkLoading = false
            this.resetForm()
            this.$message.success('标记成功!')
          } else {
            this.btnCRkLoading = false
            this.cRkDialogVisible = false
            this.$message.success('解除标记成功!')
          }
          this.refresh()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleEditOrderDetail(slotProps) {
      this.activeTableRow = slotProps.scopeRow
      this.dialogOrderDetailVisible = true
      this.orderDetailForm = Object.assign({}, slotProps.scopeRow)
    },
    // 修改单据详情
    editOrderDetail() {
      this.$refs['orderDetailForm'].validate((valid) => {
        if (valid) {
          this.SavePettyCashRemittance()
        } else {
          return false
        }
      })
    },
    SavePettyCashRemittance() {
      const { id, is_paid, wangwang_id, cust_real_name, alipay_account_no, remittance_mode } = this.orderDetailForm
      const params = { id, is_paid, wangwang_id, cust_real_name, alipay_account_no, remittance_mode }
      this.editOrderLoading = true
      Api.SavePettyCashRemittance({ ...params }).then(res => {
        this.editOrderLoading = false
        if (res.data.res_status_code === '0') {
          this.resetOrderForm()
          this.$message.success('修改成功!')
          this.dialogOrderDetailVisible = false
          this.refresh()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(err => {
        this.editOrderLoading = false
      })
    },
    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.scopeRow.id,
          table: 'petty_cash_remittance_tbl',
          serviceCode: 'nc'
        }
      }
    },
    openRemarkDialog(slotProps) {
      this.activeTableRow = slotProps.scopeRow
      this.dialogFormVisible = true
    },
    openCancelRemarkDialog(slotProps) {
      this.activeTableRow = slotProps.scopeRow
      this.$confirm(`确定解除标记?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        this.SetPettyCashStatus('cancelRemark')
      })
    },
    // 打标
    setRemark() {
      this.$refs['remarkForm'].validate((valid) => {
        if (valid) {
          this.SetPettyCashStatus('remark')
        } else {
          return false
        }
      })
    },
    getInfo() {
      GetBaseDataInt({
        codetypes: 'petty_cash_remittance_base_status'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    changeRemittanceMode() {
      if (this.formdata.remittance_mode === 0) {
        this.$set(this.formdata, 'wangwang_id', undefined)
      }
      if (this.formdata.remittance_mode === 1) {
        this.$set(this.formdata, 'alipay_account_no', undefined)
        this.$set(this.formdata, 'cust_real_name', undefined)
      }
      this.resetOrderForm()
    }
  }
}
</script>
