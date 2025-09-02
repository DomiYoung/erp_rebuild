<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.account_no" placeholder="账户号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.account_name" placeholder="账户名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.business_id" placeholder="钉钉/飞书审批编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker
        v-trim
        v-model="currentDate"
        :picker-options="pickerOptions"
        type="daterange"
        style="margin-bottom:10px;vertical-align:middle;"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"/>
      <el-select v-trim v-model="listQuery.application_status" filterable placeholder="审批状态" style="width: 200px;" clearable class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in approval_status_list" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.disable_flag" clearable filterable placeholder="账户状态" style="width: 100px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in disable_flag_list" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle">
      <el-table-column label="钉钉/飞书审批编号" width="220" sortable prop="business_id" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.business_id }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户名称" width="200" sortable prop="account_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户状态" width="80" sortable prop="disable_flag_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.disable_flag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column width="120" label="申请金额" sortable prop="application_withdrawal_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.application_withdrawal_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发票" sortable prop="invoice_up_time" width="150" align="center">
        <template slot-scope="scope">
          <el-tag :type="scope.row.invoice_status==1?'primary':'info'">{{ scope.row.invoice_status==1?'已上传':'未上传' }}</el-tag>
          <el-button v-waves :disabled="scope.row.is_upload==0&&+scope.row.invoice_status!==1" class="btntextUnderline" type="text" size="mini" @click="handleRedskinsApplyInvoice(scope.row)">{{ scope.row.invoice_status==1?'查看发票':'上传发票' }}</el-button>
        </template>
      </el-table-column>
      <el-table-column label="审批状态" width="100" sortable prop="application_status" align="center">
        <template slot-scope="scope">
          <el-tag :type="statusCodeConvertWord(scope.row.application_status).type">{{ statusCodeConvertWord(scope.row.application_status).word }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="审批人" width="130" sortable prop="ding_approval_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.ding_approval_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="打款账户" width="220" sortable prop="payment_account" align="center">
        <template slot-scope="scope">
          <span v-if="+scope.row.application_status===2">{{ scope.row.payment_account }}({{ scope.row.payment_account_no }})</span>
        </template>
      </el-table-column>
      <el-table-column label="收款账户" width="220" sortable prop="receive_account_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.receive_account_name }}({{ scope.row.receive_account_no }})</span>
        </template>
      </el-table-column>
      <el-table-column label="申请人" sortable prop="application_user_name" align="center" width="85">
        <template slot-scope="scope">
          <span>{{ scope.row.application_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="申请时间" sortable prop="application_time" align="center" width="160">
        <template slot-scope="scope">
          <span>{{ scope.row.application_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作记录" sortable prop="status" width="100" align="center">
        <template slot-scope="scope">
          <Log :id="scope.row.id" title="操作日志" show-type="text" type="withdrawal_application_record_tbl" />
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    <!-- 上传发票 -->
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisibleRedskinsInvoice" :append-to-body="true" title="上传发票" width="800px">
      <el-alert :closable="false" title="注：请仔细核对提交发票的金额，避免发票退回！" style="margin:0 0 20px 0" type="warning" show-icon/>
      <el-form ref="redskinsInvoiceForm" :model="redskinsInvoiceFormData" :rules="redskinsInvoiceRules" label-position="right" label-width="120px">
        <el-form-item label="开票单位" prop="organization_name">
          <el-row>
            <el-col :span="18">
              <el-input v-trim v-model="redskinsInvoiceFormData.organization_name" placeholder="开票单位" disabled />
            </el-col>
          </el-row>
        </el-form-item>
        <div v-for="(item, index) in redskinsInvoiceFormData.invoice_info_list" :key="index">
          <el-form-item :prop="'invoice_info_list.' + index +'.invoice_amount'" :rules="redskinsInvoiceRules.invoice_amount" label="发票金额">
            <el-row>
              <el-col :span="18">
                <el-input v-trim v-model="item.invoice_amount" placeholder="请输入发票金额" oninput="value=value.replace(/[^\d.]/g,'')" />
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item :prop="'invoice_info_list.' + index +'.invoice_date'" :rules="redskinsInvoiceRules.invoice_date" label="发票日期">
            <el-row>
              <el-col :span="18">
                <el-date-picker v-trim v-model="item.invoice_date" type="date" style="width:100%;" placeholder="请选择发票日期" value-format="yyyy-MM-dd"/>
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item :prop="'invoice_info_list.' + index +'.invoice_code'" :rules="redskinsInvoiceRules.invoice_code" label="发票代码">
            <el-row>
              <el-col :span="18">
                <el-input v-trim v-model="item.invoice_code" placeholder="请输入10~12位数字发票代码" onkeyup="this.value = this.value.replace(/[^\d.]/g,'');" max-length="12" />
              </el-col>
            </el-row>
          </el-form-item>
          <el-form-item :prop="'invoice_info_list.' + index +'.invoice_no'" :rules="redskinsInvoiceRules.invoice_no" label="发票号码">
            <el-row>
              <el-col :span="18">
                <el-input v-trim v-model="item.invoice_no" placeholder="请输入8~10位数字发票号码" onkeyup="this.value = this.value.replace(/[^\d.]/g,'');" max-length="10" />
              </el-col>
              <el-col :span="4" style="float:right">
                <el-button size="mini" type="primary" @click="handleAddRowInvoice()">+</el-button>
                <el-button v-if="index!==0" size="mini" type="danger" @click="handleDelRowInvoice(item, index)">-</el-button>
              </el-col>
            </el-row>
          </el-form-item>
        </div>
        <el-form-item :rules="redskinsInvoiceRules.invoice_image_url" label="发票附件" prop="image_url">
          <UploadFile :files="redskinsInvoiceFormData.image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="100" :is-allow="true" :disabled="true" @changeFile="changeRedskinsInvoiceImage"/>
          <div style="color:red;">上传已开发票的图片，可传多张</div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRedskinsInvoice = false">取消</el-button>
        <el-button :disabled="isDisabledCurInvoice || lock" type="primary" @click="submitRedskinsInvoiceApply('redskinsInvoiceForm')">提交</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetBaseDataByCodetype
} from '@/api/common'

import {
  UploadWithdrawalInvoice, // upload the invoice
  GetWithdrawalInvoice // get invoice detail data
} from '@/api/invoiceManagement'

import {
  GetAgencyShopListByUser,
  UploadInvoice,
  GetWithdrawalApprovalRecord
} from '@/api/undertakes'

import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Log from '@/components/Log'
import { debounce, throttle } from '@/utils/toolUtil'

export default {
  name: 'WithDrawApprovalRecord',
  components: { Pagination, UploadFile, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    disable_flag_list: {
      type: Array,
      default: () => []
    }
  },
  data() {
    // 10-12digit number rule limit
    var invoiceCodeRule = (rule, value, callback) => {
      const regExp = /^[0-9]{10,12}$/
      if (regExp.test(value) === false) {
        callback(new Error('请输入10-12位数字'))
      } else {
        callback()
      }
    }
    // 8-10digit number rule limit
    var invoiceNoRule = (rule, value, callback) => {
      const regExp = /^[0-9]{8,10}$/
      if (regExp.test(value) === false) {
        callback(new Error('请输入8-10位数字'))
      } else {
        callback()
      }
    }
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        disable_flag: '0'
      }, // 搜索条件
      list: [],
      accountList: [],
      approval_status_list: [],
      currentDate: '',
      pickerOptions: {
        disabledDate(time) {
          const day366 = (366 - 1) * 24 * 3600 * 1000
          const maxTime = new Date().getTime() - day366

          return time.getTime() <= maxTime || time.getTime() > Date.now()
			  }
      },
      redskinsInvoiceFormData: {
        id: '',
        // 发票data
        invoice_info_list: [
          // invoice_info_list
          {
            invoice_amount: '',
            invoice_code: '',
            invoice_no: '',
            invoice_date: ''
          }
        ]
      },
      redskinsInvoiceRules: {
        // 发票rules
        biz_customer_id: [
          { required: true, message: '请输入开票单位', trigger: 'change' }
        ],
        invoice_amount: [
          { required: true, message: '请输入发票金额', trigger: 'blur' }
        ],
        invoice_code: [
          { required: true, message: '请输入发票代码', trigger: 'blur' },
          { validator: invoiceCodeRule, trigger: 'blur' }
        ],
        invoice_no: [
          { required: true, message: '请输入发票号码', trigger: 'blur' },
          { validator: invoiceNoRule, trigger: 'blur' }
        ],
        invoice_image_url: [
          { required: true, message: '请上传发票附件', trigger: 'blur' }
        ],
        invoice_date: [
          { required: true, message: '请选择发票日期', trigger: 'change' }
        ]
      },
      dialogVisibleRedskinsInvoice: false,
      isDisabledCurInvoice: false, // disabled upload the invoice
      lock: false
    }
  },
  computed: {
    rules: function() {
      const rules = {}
      return rules
    }

  },
  created() {
    // 获取信息
    this.getInfo()
    this.getApprovalStatusList()
    this.getList()
  },
  mounted() {

  },
  methods: {
    getInfo() {
      GetAgencyShopListByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // get approve status list
    getApprovalStatusList() {
      GetBaseDataByCodetype({ codetype: 'application_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.approval_status_list = response.data.res_content
          // this.$set(this.listQuery, 'application_status', response.data.res_content[0].value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetWithdrawalApprovalRecord(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleSure(row) {
      row.process_remarks = 'change_status'
      row.status = 99
      UploadInvoice(row).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // upload invoice
    handleRedskinsApplyInvoice(data) {
      this.$delete(
        this.redskinsInvoiceFormData,
        'image_url',
      )

      this.isDisabledCurInvoice = +data.is_upload === 0

      // 开票单位
      this.$set(
        this.redskinsInvoiceFormData,
        'organization_name',
        data.invoice_company_archive_name
      )

      this.$set(
        this.redskinsInvoiceFormData,
        'invoice_info_list',
        [{
          invoice_amount: '',
          invoice_code: '',
          invoice_no: '',
          invoice_date: ''
        }]
      )

      // id
      this.$set(
        this.redskinsInvoiceFormData,
        'id',
        data.id
      )

      if (parseInt(data.invoice_status) === 1) {
        // look the invoice detail
        this.getInvoiceDetail(data.id)
      }

      this.dialogVisibleRedskinsInvoice = true
      this.$nextTick(() => {
        // clear form validate
        this.$refs.redskinsInvoiceForm.clearValidate()
      })
    },
    // get invoice detail data
    getInvoiceDetail(id) {
      GetWithdrawalInvoice({
        id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          console.log(this.redskinsInvoiceFormData)
          const cbData = response.data.res_content
          // map imageList convert path string list
          const imgStringList = cbData.img_list.map(item => item.invoice_img_url).join(',')
          // 金额 代码 号码 等
          this.$set(
            this.redskinsInvoiceFormData,
            'invoice_info_list',
            cbData.invoice_info_list
          )

          // image 等
          this.$set(
            this.redskinsInvoiceFormData,
            'image_url',
            imgStringList
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // new add row
    handleAddRowInvoice() {
      this.redskinsInvoiceFormData.invoice_info_list.push({
        invoice_amount: '',
        invoice_code: '',
        invoice_no: '',
        invoice_date: ''
      })
    },
    // remove this row
    handleDelRowInvoice(item) {
      const index = this.redskinsInvoiceFormData.invoice_info_list.indexOf(item)
      if (index !== -1) {
        this.redskinsInvoiceFormData.invoice_info_list.splice(index, 1)
      }
    },
    // upload file
    changeRedskinsInvoiceImage(i) {
      this.$set(this.redskinsInvoiceFormData, 'image_url', i)
      // this.redskinsInvoiceFormData.image_url = i;
    },
    // 提交发票
    submitRedskinsInvoiceApply: function(ref) {
      // 纸质发票
      this.$refs[ref].validate(valid => {
        if (!valid) {
          return
        }
        this.lock = true

        let formdata = {}
        formdata = JSON.parse(JSON.stringify(this.redskinsInvoiceFormData))

        const img_list = this.redskinsInvoiceFormData.image_url && this.redskinsInvoiceFormData.image_url.split(',').map(item => {
          return {
            invoice_img_url: item
          }
        })

        this.$delete(formdata, 'image_url')
        this.$set(formdata, 'img_list', img_list)

        UploadWithdrawalInvoice(formdata).then(response => {
          const timer = setTimeout(() => {
            this.lock = false
          }, 1500)
          this.$once('hook:beforeDestroy', () => {
            clearInterval(timer)
          })
          if (response.data.res_status_code == 0) {
            this.dialogVisibleRedskinsInvoice = false
            this.$message({
              type: 'success',
              message:
                '发票已申请，若需要修改/删除开票信息，请至发票管理内操作'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    parseTime(row, column) {
      if (column.property == 'invoice_up_time') { return parseTime(row.invoice_up_time) }
    },
    // status convert word
    statusCodeConvertWord(statuscode) {
      let obj = Object.create({})
      const numberCode = parseInt(statuscode)
      switch (numberCode) {
        case 0:
          obj = {
            word: '已提交',
            type: 'primary'
          }
          break
        case 1:
          obj = {
            word: '审批中',
            type: 'warning'
          }
          break
        case 2:
          obj = {
            word: '已审批',
            type: 'success'
          }
          break
        case 3:
          obj = {
            word: '已驳回',
            type: 'danger'
          }
          break
        case 4:
          obj = {
            word: '已撤回',
            type: 'info'
          }
          break
        default:
          break
      }
      return obj
    },
    amountFormat
  }

}
</script>
<style scoped rel="stylesheet/scss" lang="scss">
 .btntextUnderline.el-button--text {
   padding: 2px 0;
 }

.btntextUnderline /deep/span{
  padding: 4px 0;
  text-decoration: none;
  border-bottom: 1px dotted;
 }
</style>

