<template>
  <!-- 变更收款人 -->
  <div>
    <el-dialog
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="变更收款人"
      top="10vh"
      width="30%"
    >
      <el-tabs v-trim v-model="activeName">
        <el-tab-pane label="变更收款人申请" name="changePayee"/>
        <el-tab-pane label="收款人变更记录" name="changePayeeLog"/>
      </el-tabs>
      <div v-if="activeName==='changePayee'" :loading="loading">
        <el-form
          ref="formPaper"
          :rules="rules"
          :model="formPaper"

          label-width="115px"
          label-position="right"
        >
          <el-form-item label="收款人姓名" prop="real_name">
            <el-input
              v-trim
              v-model="formPaper.real_name"
              :disabled="formPaper.status ===1"
              placeholder="请输入收款人姓名"
              clearable
            />
          </el-form-item>
          <el-form-item label="身份证号" prop="id_code">
            <el-input
              v-trim
              v-model="formPaper.id_code"
              :disabled="formPaper.status ===1"
              placeholder="请输入身份证号"
              clearable
            />
          </el-form-item>
          <el-form-item label="授权收款证明:" prop="attachments">
            <UploadFile
              :files="formPaper.attachments"
              :is-allow="formPaper.status !==1"
              :disabled="formPaper.status ===1"
              :max-files="99"
              @changeFile="uploadFile"
            />
          </el-form-item>
          <!-- 状态为待审核和驳回时 -->
          <div v-if="[1,9].includes(formPaper.status)" class="bold"><span>授权状态：</span><span>{{ formPaper.status_name }}</span></div>
          <!-- 状态为驳回时 -->
          <div v-if="[9].includes(formPaper.status)" class="bold"><span>驳回理由：</span><span>{{ formPaper.reject_reason }}</span></div>
        </el-form>
        <div class="text-right pd10_0">
          <span v-if="isSaveChangePayee">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button v-if="formPaper.status !==1 " :loading="btnLoading1" type="primary" @click="submitSave(1)">保存</el-button>
          </span>
          <!-- 有权限审批并且状态为待审核 -->
          <span v-if="isApproveChangePayee && formPaper.status === 1">
            <el-button type="primary" @click="handleApprove(5)">通过</el-button>
            <el-button @click="handleApprove(9)">驳回</el-button>
          </span>
        </div>
      </div>
      <CommonTable
        v-if="activeName==='changePayeeLog'"
        ref="commonTable"
        :list="detail_list"
        :total="0"
        :height="'300px'"
        :field-conf="detail_field_conf"
      />
    </el-dialog>
    <el-dialog
      :title="operation_code === 5 ? '变更收款人审核确认' : '变更收款人驳回'"
      :visible.sync="dialogAppoveFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="10vh"
      width="500px">
      <span v-if="operation_code === 5" class="text-center bold fz-l">确定通过该变更收款人申请？</span>
      <el-form
        v-else
        ref="approveForm"
        :rules="rules2"
        :model="approveForm"
        label-width="100px"
        label-position="right"
      >
        <el-form-item label="驳回理由" prop="reject_reason">
          <el-input
            v-trim
            v-model="approveForm.reject_reason"
            placeholder="请输入驳回变更收款人申请的理由"
            clearable
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogAppoveFormVisible = false">取消</el-button>
        <el-button :loading="btnLoading5" type="primary" @click="validateAppoveForm()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetReceivablesChangeRecord,
  EditReceivablesChangeRecord,
  GetReceivablesChangeRecordList
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'ChangePayee',
  components: {
    UploadFile,
    CommonTable
  },
  data() {
    var validateId = (rule, value, callback) => {
      const reg = /(^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$)|(^[1-9]\d{5}\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{2}$)/g
      if (value === '') {
        callback(new Error('请输入身份证号'))
      } else if (!reg.test(value)) {
        callback(new Error('请输入正确的身份证号'))
      } else {
        callback()
      }
    }
    return {
      dialogFormVisible: false,
      dialogAppoveFormVisible: false,
      formPaper: {
        status: 0 // 0:草稿  1：待审核 5：审批通过 9：审批驳回
      },
      approveForm: {},
      btnLoading1: false,
      btnLoading5: false,
      listLoading: false,
      loading: false,
      activeName: 'changePayee',
      operation_code: 1, // 操作码 1：发起审核 5：审批通过 9：审批驳回
      celebrity_id: 0,
      isApproveChangePayee: checkPermissionByMeta('approveChangePayee', this.$route.meta.page_functions) === '9',
      isSaveChangePayee: checkPermissionByMeta('saveChangePayee', this.$route.meta.page_functions) === '9',
      detail_list: [],
      detail_field_conf: {},
      function_method: 'ERPAssistant.Api.Controllers.CelebrityLibraryController.GetReceivablesChangeRecordList',
      rules: {
        real_name: [{ required: true, message: '请输入收款人姓名', trigger: 'change' }],
        id_code: [{ required: true, validator: validateId, trigger: 'change' }],
        attachments: [{ required: true, message: '请上传授权收款证明', trigger: 'change' }]
      },
      rules2: {
        reject_reason: [{ required: true, message: '请输入驳回变更收款人申请的理由', trigger: 'change' }]
      }
    }
  },
  methods: {
    checkPermissionByMeta,
    handleDiaOpen(celebrity_id) {
      this.activeName = 'changePayee'
      this.celebrity_id = celebrity_id
      this.dialogFormVisible = true
      this.getFormData(celebrity_id)
    },
    getFormData(celebrity_id) {
      this.loading = true
      GetReceivablesChangeRecord({
        celebrity_id: celebrity_id
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          const formPaper = response.data.res_content
          this.$set(this, 'formPaper', formPaper)
          this.getDetailList()
          this.$nextTick(() => {
            this.$refs['formPaper'].clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getDetailList() {
      GetReceivablesChangeRecordList({
        celebrity_id: this.celebrity_id
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          const { data_list, field_conf } = response.data.res_content
          this.$set(this, 'detail_list', data_list)
          this.$set(this, 'detail_field_conf', field_conf)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleApprove(type) {
      this.$set(this, 'operation_code', type)
      this.$set(this.formPaper, 'reject_reason', '')
      this.dialogAppoveFormVisible = true
      this.$nextTick(() => {
        const approveForm = this.$refs['approveForm']
        approveForm && approveForm.clearValidate()
      })
    },
    validateAppoveForm() {
      if (this.operation_code === 9) {
        this.$refs['approveForm'].validate(valid => {
          if (valid) {
            this.$set(this.formPaper, 'reject_reason', this.approveForm.reject_reason)
            this.submitSave(9)
          }
        })
      } else {
        this.submitSave(5)
      }
    },
    submitSave(type) {
      this.$set(this, 'operation_code', type)
      this.$refs['formPaper'].validate(valid => {
        if (valid) {
          const obj = Object.assign(this.formPaper, {
            celebrity_id: this.celebrity_id,
            operation_code: type
          })
          this['btnLoading' + this.operation_code] = true
          EditReceivablesChangeRecord(obj).then(response => {
            this['btnLoading' + this.operation_code] = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogAppoveFormVisible ? this.dialogAppoveFormVisible = false : ''
              this.dialogFormVisible = false
              if (type === 5) this.$parent.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    uploadFile(i) {
      this.$set(this.formPaper, 'attachments', i)
    }
  }
}
</script>

