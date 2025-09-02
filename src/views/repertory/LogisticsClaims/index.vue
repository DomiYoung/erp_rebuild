<template>
  <!-- 物流赔付导入 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-date-picker
            v-trim v-model="listQuery.payment_date"
            type="month"
            placeholder="赔付账期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 120px;"
          />
          <el-select
            v-trim v-model="listQuery.warehouse_no"
            filterable
            clearable
            placeholder="发货仓库"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option
              v-for="item in warehouseList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.settlement_carrier"
            filterable
            clearable
            placeholder="结算承运商"
            style="width: 120px;"
            class="filter-item"
          >
            <el-option
              v-for="item in logisticList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.create_user_id"
            filterable
            clearable
            placeholder="创建人"
            style="width: 100px;"
            class="filter-item"
          >
            <el-option
              v-for="item in userList"
              :key="item.key"
              :label="item.value"
              :value="item.key"
            />
          </el-select>
          <el-select
            v-trim v-model="listQuery.status"
            filterable
            clearable
            placeholder="状态"
            style="width: 100px;"
            class="filter-item"
          >
            <el-option
              v-for="item in statusList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            >搜索</el-button
            >
            <el-button
              v-waves
              v-if="checkPermissionByMeta('salesman',this.$route.meta.page_functions)==='9'"
              class="filter-item"
              type="primary"
              @click="handleBatchSubmit('InitiateAudit')"
            >发起核账</el-button
            >
            <el-button
              v-waves
              v-if="checkPermissionByMeta('salesman',this.$route.meta.page_functions)==='9'"
              class="filter-item"
              type="primary"
              @click="handleBatchSubmit('CompleteAudit')"
            >完成核账</el-button
            >
            <el-button
              v-waves
              v-if="checkPermissionByMeta('finance',this.$route.meta.page_functions)==='9'"
              class="filter-item"
              type="primary"
              @click="handleMultipleFinishSettlement"
            >结算完成</el-button
            >
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      :list="list"
      :total="total"
      :field-conf="field_conf"
      :selection="true"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="status" slot-scope="slotProps">
        <tag v-if="slotProps.row.status == 0" :scene="'start'">草稿</tag>
        <tag v-if="slotProps.row.status == 10" :scene="'wait'">待核账</tag>
        <tag v-if="slotProps.row.status == 20" :scene="'primary'">待结算</tag>
        <tag v-if="slotProps.row.status == 30" :scene="'success'">已结算</tag>
      </template>
      <template slot="link_url" slot-scope="slotProps">
        <el-link
          type="primary"
          @click.stop="handleDownload(slotProps.row)"
        >点击下载</el-link
        >
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- 并且赔付单数量不为0 -->
        <el-dropdown-item
          v-if="
            activeTableRow.status == 0 && activeTableRow.compensation_num != 0 && checkPermissionByMeta('salesman',this.$route.meta.page_functions)==='9'
          "
          size="mini"
          icon="el-icon-s-promotion"
          @click.native="handleSubmit(activeTableRow, 'InitiateAudit')"
        >
          <span>发起核账</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 10 && checkPermissionByMeta('salesman',this.$route.meta.page_functions)==='9'"
          size="mini"
          icon="el-icon-finished"
          @click.native="handleSubmit(activeTableRow, 'CompleteAudit')"
        >
          <span>完成核账</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 20 && checkPermissionByMeta('finance',this.$route.meta.page_functions)==='9'"
          size="mini"
          icon="el-icon-finished"
          @click.native="handleFinishSettlement(activeTableRow)"
        >
          <span>结算完成</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 10"
          size="mini"
          icon="el-icon-refresh-right"
          @click.native="handleUpdate(activeTableRow)"
        >
          <span>更新账单</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-delete" v-if="activeTableRow.bill_status==0" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            title="查看日志"
            show-type="text"
            type="logistics_compensation_bill_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 结算完成 -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      title="财务信息"
      width="500px"
    >
      <el-form
        ref="send"
        :model="settlementForm"
        :rules="formRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="财务入账月" prop="financial_entry_month">
          <el-date-picker
            v-trim v-model="settlementForm.financial_entry_month"
            type="month"
            placeholder="请选择"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 200px;"
          />
        </el-form-item>
        <el-form-item label="财务凭证号" prop="financial_voucher_no">
          <el-input
            v-trim v-model="settlementForm.financial_voucher_no"
            placeholder="财务凭证号"
            style="width: 200px;"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button
          :loading="settlementForm.btnLoading"
          type="primary"
          @click="submitFinishSettlement()"
        >确定</el-button
        >
      </div>
    </el-dialog>
    <!-- 更新校验异常 -->
    <el-dialog
      :visible.sync="dialogUpdateFailedVisible"
      :append-to-body="true"
      title="更新失败"
      width="500px"
      top="2vh"
    >
      <div style="max-height: 500px;overflow-y: scroll;">
        <el-form
          ref="send"
          :model="updateFailedFrom"
          label-position="top"
          label-width="100px"
        >
          <el-form-item
            v-for="item in updateFailedFrom"
            :label="item.mes + ':'"
            :key="item.mes"
          >
            <div v-for="(err,index) in item.err_list" :key="index">【{{ err.message }}】</div>
          </el-form-item>
        </el-form>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUpdateFailedVisible = false">确定</el-button>
      </div>
    </el-dialog>
    <!-- 更新账单 -->
    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="payment_statement"
      @submitFile="submitUpdateFile"
    />
  </div>
</template>
<script>
import {
  getWarehouseList
} from '@/api/repertory/utils'
import { GetBaseDataByCodetype } from '@/api/common'
import Api from '@/api/repertory/logisticsClaims'
import * as compensationManagement from '@/api/repertory/compensationManagement'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
import { number_format, parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import UploadTemplate from '@/components/UploadTemplate'
import Log from '@/components/Log'
export default {
  name: 'LogisticsClaims',
  components: {
    Pagination,
    Contextmenu,
    CommonTable,
    Log,
    AdvancedSearch,
    UploadTemplate
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT,
      required: true
    }
  },
  data() {
    return {
      total: 0,
      tableKey: 0,
      listQuery: {
        payment_date: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        ),
        warehouse_no: '',
        status: '0',
        page_size: 50,
        page_no: 1
      },
      settlementForm: {
        financial_entry_month: '',
        financial_voucher_no: '',
        btnLoading: false
      },
      refreshData: {
        file_path: ''
      },
      listLoading: true,
      list: [],
      multipleSelection: [],
      warehouseList: [],
      logisticList: [],
      statusList: [],
      userList: [],
      activeTableRow: {},
      dialogUploadVisible: false,
      field_conf: {},
      formRules: {
        financial_entry_month: [
          { required: true, message: '请选择财务入账月', trigger: 'change' }
        ],
        financial_voucher_no: [
          { required: true, message: '请填写财务凭证号', trigger: 'blur' }
        ]
      },
      refreshRules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      refreshTitle: '',
      dialogUpdateFailedVisible: false,
      updateFailedFrom: {}
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    number_format,
    checkPermissionByMeta,
    getInfo() {
      getWarehouseList().then(data => {
        this.warehouseList = data
      })
      // getLogisticList().then((data) => {
      //   this.logisticList = data;
      // });
      GetBaseDataByCodetype({ codetype: 'compensation_bill_status' }).then(res => {
        if (res.data.res_status_code === '0') {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      Api.GetBillCreateUserList().then(res => {
        if (res.data.res_status_code === '0') {
          this.userList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      Api.GetSettlementCarrierList().then(res => {
        if (res.data.res_status_code === '0') {
          this.logisticList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      compensationManagement
        .GetCompensationBillPageList(this.listQuery)
        .then(res => {
          this.listLoading = false
          if (res.data.res_status_code === '0') {
            this.list = res.data.res_content.data_list
            this.field_conf = res.data.res_content.field_conf
            this.total = res.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        })
    },
    handleFilter() {
      this.getList()
    },
    // 查看明细
    handleDetail(row) {
      this.$router.push({
        name: 'logisticsClaimsDetail',
        query: {
          data: row,
          t: +new Date()
        }
      })
    },
    // 更新账单
    handleUpdate(row) {
      this.refreshData.file_path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    // 更新账单提交
    submitUpdateFile(file_path) {
      compensationManagement
        .ImportCompensationBill({ bill_id: this.activeTableRow.id, file_path })
        .then(res => {
          this.$set(this.refreshData, 'btnLoading', false)
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '导入成功'
            })
            this.$refs.uploadTemplate.handleClose()
            this.getList()
          } else if (res.data.res_status_code === '70001') {
            this.updateFailedFrom = res.data.res_content
            this.dialogUpdateFailedVisible = true
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确认删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Api.DeleteLogisticsCompensation(row).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    // 发起/完成核账
    handleSubmit(item, type) {
      const list = []
      list.push(item.id)
      this.uploadSubmit(list, type)
    },
    // status校验
    // 批量发起/完成核账
    handleBatchSubmit(type) {
      if (!this.multipleSelection.length) {
        return this.$message({
          type: 'error',
          message: '请选择赔付账单',
          duration: '5000'
        })
      }
      const statusFlag = this.multipleSelection.every(item => {
        if (type === 'InitiateAudit') {
          // eslint-disable-next-line eqeqeq
          return item.status == 0 && item.compensation_num != 0
        } else {
          // eslint-disable-next-line eqeqeq
          return item.status == 10
        }
      })
      if (!statusFlag) {
        if (type === 'InitiateAudit') {
          return this.$message({
            type: 'error',
            message: '草稿状态并且赔付单数量不为0，才能发起核账',
            duration: '5000'
          })
        } else {
          return this.$message({
            type: 'error',
            message: '待核账态才能完成核账',
            duration: '5000'
          })
        }
      }
      const list = []
      this.multipleSelection.forEach(item => {
        list.push(item.id)
      })
      this.uploadSubmit(list, type)
    },
    uploadSubmit(id_list, type) {
      this.$confirm('确定发起核账吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.listLoading = true
          compensationManagement[type]({ id_list }).then(res => {
            this.listLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.$refs.table.clearSelection()
          })
        })
        .catch(() => {})
    },
    // 结算完成
    handleFinishSettlement(item) {
      const list = []
      list.push(item.id)
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.send.resetFields()
        this.settlementForm.id_list = list
      })
    },
    // status校验
    // 批量结算完成
    handleMultipleFinishSettlement() {
      if (!this.multipleSelection.length) {
        return this.$message({
          type: 'error',
          message: '请选择赔付账单',
          duration: '5000'
        })
      }
      // eslint-disable-next-line eqeqeq
      const statusFlag = this.multipleSelection.every(item => item.status == 20)
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: '待结算状态才能完成结算',
          duration: '5000'
        })
      }
      const list = []
      this.multipleSelection.forEach(item => {
        list.push(item.id)
      })
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.send.resetFields()
        this.settlementForm.id_list = list
      })
    },
    // 保存
    submitFinishSettlement() {
      this.$refs.send.validate(valid => {
        if (valid) {
          const data = {
            id_list: this.settlementForm.id_list,
            financial_entry_month: this.settlementForm.financial_entry_month,
            financial_voucher_no: this.settlementForm.financial_voucher_no
          }
          this.settlementForm.btnLoading = true
          compensationManagement.SettlementCompleted(data).then(res => {
            this.settlementForm.btnLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.getList()
              this.dialogUploadVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    handleDownload(row) {
      compensationManagement
        .ExportLogisticsCompensationBillList({ bill_id: row.id })
        .then(res => {
          if (res.data.res_status_code === '0') {
            window.open(res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    getSelectionData(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
