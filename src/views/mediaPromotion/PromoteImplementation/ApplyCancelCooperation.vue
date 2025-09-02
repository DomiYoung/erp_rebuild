<!-- 推广执行-申请取消合作 -->
<template>
  <div>
    <el-dialog :title="cancelType=='create'?'取消合作': cancelType=='check'?'确认取消':'取消详情'" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="1100px">
      <p class="alert_title">
        1.发起合同申请的合作，取消后会自动撤销申请，合同签署完成的合作取消后会提交补充协议的申请，签署完成后会自动取消。
      </p>
      <p>
        2.已结算过的合作，请和财务确认钱已转回再提交取消。
      </p>
      <el-form v-loading="loading" ref="ruleForm" :rules="rules" :model="formdata" :disabled="cancelType=='detail'" class="cancelDialog" label-position="right" label-width="110px">

        <el-table
          v-if="isShow"
          ref="table"
          :key="2"
          :data="formdata.work_list"
          :span-method="objectSpanMethod"
          :row-class-name="rowClass"
          :max-height="500"
          style="border-bottom:0"
          class="tableStyle2"
          border
          fit
          highlight-current-row>
          <el-table-column label="红人昵称" prop="nick_name" align="left" min-width="140">
            <template slot-scope="scope">
              <span>{{ scope.row.nick_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="推广号" prop="work_no" align="left" width="160">
            <template slot-scope="scope">
              <span>{{ scope.row.work_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="平台及形式" prop="work_name" align="left" width="160">
            <template slot-scope="scope">
              <img :src="BASE_CDN_API+scope.row.plateform_icon" class="image" alt=""/>
              <span>{{ scope.row.work_name }}—{{ scope.row.promote_type_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="发布时间" prop="publish_time" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.publish_time }}</span>
            </template>
          </el-table-column>
          <el-table-column label="合同金额" prop="cost" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.can_watch_cost ? number_format(scope.row.cost) : '****' }}</span>
            </template>
          </el-table-column>
          <el-table-column label="已签署的合同" prop="contract_no" align="left" width="150">
            <template slot-scope="scope">
              <div v-for="(item, index) in scope.row.contract_info" :key="index">
                <span v-if="item.contract_no&&item.contract_no.includes('VHT')">{{ item.contract_no }}</span>
                <span
                  v-else
                  style="text-decoration:underline;cursor:pointer;"
                  @click="handleOpenContractPdf(item.complete_file)"
                >{{ item.contract_no }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="结算信息" prop="payment_no" align="left" width="160">
            <template slot-scope="scope">
              <span>{{ scope.row.payment_no }}</span>
            </template>
          </el-table-column>
        </el-table>

        <el-divider/>

        <el-row>
          <el-form-item v-if="cancelType !== 'check'" label="驳回意见" prop="dismissed_suggestions">
            <span>{{ formdata.dismissed_suggestions?formdata.dismissed_suggestions : '无' }}</span>
          </el-form-item>
          <el-form-item label="取消原因" prop="cancel_reason">
            <el-input v-trim :disabled="cancelType=='check'" v-model="formdata.cancel_reason" placeholder="取消原因" style="width: 100%;"/>
          </el-form-item>
          <!--  v-if="cancelType === 'check' || cancelType === 'detail'" -->
          <el-col v-if="can_cancel==2 || formdata.finance_user_name" :span="24">
            <el-form-item label="财务确认" prop="is_checked">
              <el-checkbox v-trim v-model="formdata.is_checked">确认钱已转回</el-checkbox>
              <span v-if="formdata.is_checked" style="display:inline-block;margin-left:20px;">
                确认人：{{ user_name }}
              </span>
            </el-form-item>
          </el-col>
          <el-col v-if="can_cancel==2 || formdata.finance_user_name" :span="24">
            <el-form-item label=" " prop="finance_remark">
              <el-input v-trim v-model="formdata.finance_remark" placeholder="财务填写的备注" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <!-- is_settle_info：确认取消时有结算信息 -->
          <el-col v-if="formdata.is_settle_info" :span="24" >
            <el-form-item label="退款转账截图" prop="file_list">
              <UploadFile
                id="logo2"
                :version="2"
                :is-allow="cancelType === 'create'"
                :files="file_list"
                :max-files="1"
                @changeFileList="uploadFile"/>
            </el-form-item>
            <div><span class="formLabel">应退款：</span><span>{{ number_format(formdata.should_be_refund) }}</span></div>
            <div>
              <span class="formLabel">实际退款金额：</span>
              <el-input-number
                v-trim
                :disabled="cancelType=='check'"
                :precision="2"
                :min="0"
                v-model="formdata.actual_refund"
                :controls="false"
                class="inputNum text-left"
                style="width:200px"
                size="mini"
                placeholder="请输入"
                @focus="focus($event)"
                @change="actualChange($event)" />
            </div>
            <el-form-item :rules="isRequiredReason == true ? rules.cancel_remark : [{ required: false }]" label="退款差异说明" prop="cancel_remark">
              <el-input v-trim :disabled="cancelType=='check'" v-model="formdata.cancel_remark" placeholder="请输入退款差异说明" style="width: 100%;"/>
            </el-form-item>
          </el-col>
        </el-row>

      </el-form>

      <div slot="footer" class="dialog-footer">
        <!-- 撤回：必须有合同且合同状态为10||12 -->
        <el-button v-if="cancelType === 'detail' && formdata.can_cancel == 1" @click="handleCancel">撤回</el-button>
        <el-button v-if="cancelType === 'detail'" @click="dialogVisible = false">关闭</el-button>
        <el-button v-if="cancelType !== 'detail'" @click="dialogVisible = false">取消</el-button>
        <el-button v-if="cancelType === 'check'" :disabled="formdata.is_checked" type="primary" @click="handleFinanceDismiss">驳回</el-button>
        <el-button v-if="cancelType !== 'detail'" :loading="submitBtnLoading" type="primary" @click="handleSubmit">确认</el-button>
      </div>
    </el-dialog>
    <!-- 驳回原因 -->
    <el-dialog v-if="dialogRejectVisible" :visible.sync="dialogRejectVisible" :close-on-click-modal="false" :append-to-body="true" title="驳回意见" width="400px" @close="dialogRejectVisible = false">
      <el-form ref="rejectForm" :model="rejectFormData" :rules="rejectRule" class="rejectDialog">
        <el-form-item label=" " prop="reason" label-width="10px">
          <el-input v-trim :rows="3" v-model="rejectFormData.reason" placeholder="请写明驳回原因" class="rejectInput" type="textarea"/>
        </el-form-item>
      </el-form>
      <el-row class="dialog-footer" type="flex" justify="end" align="middle">
        <el-button @click="dialogRejectVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitAudit()">确认</el-button>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import { mapGetters } from 'vuex'
import { CheckContractNo } from '@/api/media'// 校验合同号
import { GetBaseDataByCodetype } from '@/api/common'
import { number_format, parseTime } from '@/utils'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import UploadFile from '@/components/UploadFile'
import _ from 'lodash'

export default {
  name: 'MediaPromotionApplyCancelCooperation',
  components: { UploadFile },
  props: {
    cancelType: {
      type: String,
      default: 'create'
    },
    can_cancel: {
      type: Number,
      default: 0
    },
    package_ids: {
      type: String,
      default: ''
    }
  },
  data() {
    var validatePass = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请确认钱已转回'))
      } else {
        callback()
      }
    }
    var validateRemark = (rule, value, callback) => {
      if (this.isRequiredReason && !value) {
        callback(new Error('请填写退款差异说明'))
      } else {
        callback()
      }
    }
    var validateFile = (rule, value, callback) => {
      if (!this.file_list || this.file_list.length < 1) {
        callback(new Error('请上传退款转账截图'))
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      loading: false,
      dialogVisible: false,
      submitBtnLoading: false,
      formdata: {},
      rules: {
        cancel_reason: [{ required: true, message: '请填写取消原因', trigger: 'blur' }],
        cancel_remark: [{ required: true, validator: validateRemark, trigger: 'blur' }],
        is_checked: [
          { required: true, validator: validatePass, trigger: 'change' }
        ],
        file_list: [{ required: true, validator: validateFile, trigger: 'change' }]
      },
      rejectRule: {
        reason: [{ required: true, message: '请写明驳回原因', trigger: 'change' }]
      },
      spanArr: [],
      isShow: true,
      contractTypeList: [],
      baseCDNUrl: process.env.BASE_CDN_API,
      user_name: '',
      dialogRejectVisible: false,
      submitLoading: false,
      rejectFormData: {
        reason: ''
      },
      isRequiredReason: false,
      file_list: []
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    async getInfo() {
      // 默认获取创建人的信息
      await Api.GetCurrentUserWithRole().then((res) => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          if (data.should_set) {
            this.user_name = data.user_name
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'celeb_promote_contract_operation_type' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.contractTypeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleGetDetail() {
      this.loading = true
      Api.GetWorkCancleInfo({ type: 1, package_id: this.package_ids }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          const file_list = []
          // 如果已经确认过，勾选财务确认
          if (this.formdata.finance_user_name) {
            this.$set(this.formdata, 'is_checked', true)
            this.user_name = this.formdata.finance_user_name
          }
          this.formdata.work_list.forEach(item => {
            item.contract_info = []
            this.$set(item, 'payment_no', this.formdata.settle_info ? this.formdata.settle_info.payment_no : '') // 结算信息
          })
          // 循环给到worklist 合同信息
          if (this.formdata.sign_contract) {
            this.formdata.sign_contract.forEach(record => {
              this.formdata.work_list.forEach(item => {
                if (record.package_id === item.package_id) {
                  const contract_info = {
                    contract_no: record.contract_no,
                    complete_file: record.complete_file
                  }
                  item.contract_info.push(contract_info)
                }
              })
            })
          }
          // 处理退款转账截图数据
          if (this.formdata.screenshots) {
            file_list.push({
              file_url: this.formdata.screenshots
            })
          }
          this.$set(this, 'file_list', [...file_list])
          this.$refs['ruleForm'].clearValidate()
          this.formatList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 根据index stripe
    rowClass({ row, rowIndex }) {
      if (row._index % 2 == 0) {
        return 'stripe_color'
      }
    },
    // 处理合并列数据,并重新计算index
    formatList() {
      this.spanArr = []
      let _index = 1
      let contactDot = 0
      this.isShow = false
      this.formdata.work_list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          this.$set(item, '_index', _index) // // 合并的列，修改其index
        } else {
          if (item.package_id === this.formdata.work_list[index - 1].package_id) {
            this.spanArr[contactDot] += 1
            this.spanArr.push(0)
            this.$set(item, '_index', this.formdata.work_list[index - 1]._index) // 合并的列，修改其index
          } else {
            contactDot = index
            this.spanArr.push(1)
            // 合并的列，修改其index
            _index = _index + 1
            this.$set(item, '_index', _index)
          }
        }
      })
      this.isShow = true
    },
    // 合并单元格
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0 || columnIndex === 5 || columnIndex === 6) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    async handleOpen() {
      this.dialogVisible = true
      await this.$nextTick()
      this.handleGetDetail()
      this.$refs['ruleForm'].clearValidate()
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          if (this.file_list && this.file_list.length > 0)formdata['screenshots'] = this.file_list[0].file_url
          this.submitBtnLoading = true
          if (this.cancelType === 'check') {
            Api.WorkCancleFinanceConfirm(formdata).then(res => {
              this.submitBtnLoading = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            Api.WorkCancle(formdata).then(res => {
              this.submitBtnLoading = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          }
        } else {
          return false
        }
      })
    },
    // 撤回
    handleCancel() {
      const self = this
      this.$confirm('此操作将撤回取消合作申请, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.RevokeElectronContract({ type: 1, package_id: self.package_ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.$emit('getList')
                this.dialogVisible = false
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            done()
          }
        }
      })
    },
    handleFinanceDismiss() {
      this.rejectFormData.reason = ''
      this.dialogRejectVisible = true
      this.$nextTick(() => {
        this.$refs['rejectForm'].clearValidate()
      })
    },
    // 确认驳回
    submitAudit() {
      this.$refs['rejectForm'].validate((valid) => {
        if (valid) {
          this.submitLoading = true
          Api.WorkCancleFinanceDismiss({ dismissed_suggestions: this.rejectFormData.reason, package_id: this.package_ids }).then(res => {
            if (res.data.res_status_code === '0') {
              this.dialogVisible = false
              this.dialogRejectVisible = false
              this.$emit('getList')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.submitLoading = false
          })
        }
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this, 'file_list', val)
      this.$refs['ruleForm'].validateField('file_list')
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    handleOpenContractPdf(str) {
      window.open(this.baseCDNUrl + str)
    },
    // 实际退款金额改变时，判断退款差异说明是否是必填项
    actualChange(val) {
      if (val && Number(val.toFixed(2)) === Number(this.formdata.should_be_refund.toFixed(2))) {
        this.isRequiredReason = false
        this.$refs['ruleForm'].validateField('cancel_remark')
      } else {
        this.isRequiredReason = true
      }
    },
    number_format
  }
}
</script>

<style lang="scss" scoped>
/deep/.cancelDialog{
  .el-form-item--mini .el-form-item__label{
    width: 110px;
  }
  .formLabel{
    display: inline-block;
    width: 110px;
    font-weight: 700;
    line-height: 18px;
    text-align: right;
    margin-bottom: 18px;
  }
}
/deep/.tableStyle2 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle2 .text-right .el-input__inner {
  text-align: right !important;
}
.alert_title {
  margin: 5px 0;
}
/deep/.rejectDialog{
  .el-form-item__label{
    padding:0
  }
  .rejectInput{
    width: 95%;
  }
}
</style>
