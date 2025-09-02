<!-- 运费账单 -->
<template>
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
            v-trim
            v-model="listQuery.bill_date"
            type="month"
            placeholder="账期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 120px;"
          />
          <el-select
            v-trim
            v-model="listQuery.supplier_id"
            :remote-method="remoteMethodCust"
            :loading="loadingCust"
            class="filter-item"
            clearable
            filterable
            remote
            reserve-keyword
            placeholder="供应商"
          >
            <el-option
              v-for="item in logistics_company_custList"
              :key="item.provider_id"
              :label="item.provider_name"
              :value="item.provider_id"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.bill_status"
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
          <el-input
            v-trim
            v-model="listQuery.creator"
            class="filter-item"
            placeholder="创建人"
            clearable
            style="width: 120px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              @click="handleFilter"
            />
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              icon="el-icon-upload2"
              @click="handleUpload(0,formdata)"
            >导入</el-button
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
            <el-row />
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      :list="list"
      :total="total"
      :list-query="listQuery"
      :field-conf="field_conf"
      :list-loading="listLoading"
      height="72vh"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="file_url" slot-scope="slotProps">
        <el-link
          v-if="slotProps.row.file_url"
          :href="upyun + slotProps.row.file_url"
          :download="getFileName(slotProps.row.file_url)"
          type="primary"
          target="_blank"
        >点击下载</el-link
        >
      </template>
      <template slot="bill_status" slot-scope="slotProps">
        <tag v-if="slotProps.row.bill_status == 1" :scene="'start'">草稿</tag>
        <tag
          v-if="slotProps.row.bill_status == 2"
          :scene="'success'"
        >已确认</tag
        >
      </template>
      <template slot="recon_status" slot-scope="slotProps">
        <tag v-if="slotProps.row.recon_status == 0" :scene="'start'">待对账</tag>
        <tag v-if="slotProps.row.recon_status == 1" :scene="'success'">已对账</tag>
        <tag v-if="slotProps.row.recon_status == 2" :scene="'wait'">已调账</tag>
        <tag v-if="slotProps.row.recon_status == 3" :scene="'info'">待核销</tag>
        <tag v-if="slotProps.row.recon_status == 4" :scene="'success'">已核销</tag>
        <tag v-if="slotProps.row.recon_status == 5" :scene="'primary'">系统对账中</tag>
      </template>

    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="activeTableRow.bill_status == 1"
          size="mini"
          icon="el-icon-finished"
          @click.native="handleConfirmAccount(activeTableRow)"
        >
          <span>确认账单</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.recon_status == 5"
          size="mini"
          icon="el-icon-finished"
          @click.native="handleContinueRecon(activeTableRow)"
        >
          <span>继续对账</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.bill_status == 1"
          size="mini"
          icon="el-icon-refresh-right"
          @click.native="handleUpdateAccount(activeTableRow)"
        >
          <span>更新账单</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.bill_status == 1"
          size="mini"
          icon="el-icon-upload2"
          @click.native="handleUpload(1,activeTableRow)"
        >
          <span>继续导入</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            title="查看日志"
            show-type="text"
            type="compensation_freight_bill_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 导入 -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :title="uploadType?'继续导入':'账单导入'"
      width="500px"
    >
      <el-form
        ref="send"
        :model="formdata"
        :rules="formRules"
        label-position="right"
        label-width="120px"
      >
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document" ></i>下载模板</a
          >
        </el-form-item>
        <el-form-item label="供应商" prop="supplier_id">
          <el-select
            v-trim
            v-model="formdata.supplier_id"
            :remote-method="remoteMethodCust"
            :loading="loadingCust"
            :disabled="uploadType==1"
            clearable
            filterable
            remote
            reserve-keyword
            placeholder="供应商"
            style="width: 100%;"
          >
            <el-option
              v-for="item in logistics_company_custList"
              :key="item.provider_id"
              :label="item.provider_name"
              :value="item.provider_id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="账期" prop="bill_date">
          <el-date-picker
            v-trim
            v-model="formdata.bill_date"
            :disabled="uploadType==1"
            type="month"
            placeholder="请选择账期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 100%;"
          />
        </el-form-item>
        <el-form-item label="上传结算账单" prop="file_path">
          <UploadFile
            id="logo"
            :files="formdata.file_path"
            :accepted-files="'.xlsx,.xls,'"
            :max-files="1"
            :disabled="true"
            @changeFile="changeFile"
          />
        </el-form-item>
      </el-form>
      <div v-if="errorList.length>0">
        <p class="bold color7f">错误信息</p>
        <el-table ref="table" :data="errorList" :height="300" border fit stripe highlight-current-row header-cell-class-name="headerstyle2" class="tableStyle2">
          <el-table-column label="行数" prop="row_index_list" align="center" width="50"/>
          <el-table-column label="错误信息" prop="reason" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.reason }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleCloseUpload()">取消</el-button>
        <el-button
          :loading="formdata.btnLoading"
          type="primary"
          @click="submitFile()"
        >导入</el-button
        >
      </div>
    </el-dialog>
    <!-- 更新账单 -->
    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="FreightBill"
      @submitFile="submitUpdateFile"
    />
  </div>
</template>
<script>
import {
  GetCompensationFreightBillPageList,
  ConfirmCompensationFreightBill,
  SaveCompensationFreightBill,
  StartRecon // 触发对账
} from '@/api/repertory/freightBillManagement'
import {
  GetLogisticsCompanyByCondition // 供应商
} from '@/api/stockcontrol'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetTaskBaseDataListId // 根据模板id获取模板信息
} from '@/api/systemOperation'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import Log from '@/components/Log'
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'FreightBillManagement',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Log,
    UploadFile,
    UploadTemplate
  },
  directives: { waves },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        bill_date: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        ),
        bill_status: '1'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      platformList: [],
      actionType: 'create',
      dialogUploadVisible: false,
      supplierList: [],
      statusList: [],
      errorList: [],
      formdata: {
        supplier_id: '',
        bill_date: '',
        file_path: '',
        btnLoading: false
      },
      formRules: {
        supplier_id: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        bill_date: [
          { required: true, message: '请选择账期', trigger: 'change' }
        ],
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      updateData: {},
      loadingCust: false,
      logistics_company_custList: [],
      exampleFile: '',
      upyun: 'https://cdn.upyun.mallimg.shjinjia.com.cn/',
      uploadType: 0
    }
  },
  mounted() {},
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {
      // eslint-disable-next-line no-empty
      } else {
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true

      this.initListQuery()
      GetCompensationFreightBillPageList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'CompensationFreightStatus' }).then(
        response => {
          if (response.data.res_status_code === '0') {
            this.statusList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetTaskBaseDataListId({ template_code: 'FreightBill' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.exampleFile =
            this.upyun +
            response.data.res_content.data_list[0].template_file_url
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 导入
    handleUpload(type, data) {
      this.errorList = []
      this.uploadType = type
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.send.resetFields()
        if (type === 1) {
          this.$set(this.formdata, 'supplier_id', data.supplier_id)
          this.$set(this.formdata, 'bill_date', data.bill_date)
          this.$set(this.formdata, 'id', data.id)
          this.remoteMethodCust(data.supplier_name)
        }
      })
    },
    handleCloseUpload() {
      this.dialogUploadVisible = false
      this.errorList = []
    },
    // 导入submit
    submitFile() {
      this.$refs.send.validate(valid => {
        if (valid) {
          const data = {
            bill_date: this.formdata.bill_date,
            supplier_id: this.formdata.supplier_id,
            file_path: this.formdata.file_path,
            import_type: this.uploadType
          }
          if (+this.uploadType === 1) {
            this.$set(data, 'id', this.formdata.id)
          }
          this.formdata.btnLoading = true
          SaveCompensationFreightBill(data).then(res => {
            this.formdata.btnLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.getList()
              this.dialogUploadVisible = false
            } else if (res.data.res_status_code === '50001') {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
              this.errorList = res.data.res_content
              console.log(this.errorList)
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
    // 确认账单
    handleConfirmAccount(row) {
      this.$confirm('是否确认账单?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.listLoading = true
          ConfirmCompensationFreightBill({ id: row.id }).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.listLoading = false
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
    // 触发对账
    handleContinueRecon(row) {
      const params = {
        aBillId: row.id,
        bBillId: 0,
        reconBillId: 0,
        aBillType: 'Fregiht',
        bBillTypeB: 'FreightCharge',
        reconType: 'Fregiht'
      }
      StartRecon(params).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          console.log('触发对账成功')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 更新账单
    handleUpdateAccount() {
      this.updateData.file_path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    // 更新账单提交
    submitUpdateFile(file_path) {
      SaveCompensationFreightBill({
        id: this.activeTableRow.id,
        file_path
      }).then(res => {
        this.$set(this.formdata, 'btnLoading', false)
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.$refs.uploadTemplate.handleClose()
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query
        }
        params.is_forwarder = 1
        GetLogisticsCompanyByCondition(params).then(res => {
          if (res.data.res_status_code === '0') {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.logistics_company_custList = []
      }
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    changeFile(i) {
      this.errorList = []
      this.$set(this.formdata, 'file_path', i)
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime,
    amountFormat,
    checkPermissionByMeta,
    getFileName(url) {
      return url.split('/').pop();
    }
  }
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding: 10px 0;
}
.separator {
  display: inline-block;
  height: 100%;
  padding: 0 5px;
  margin: 0;
  text-align: center;
  line-height: 28px;
  font-size: 14px;
  color: #303133;
  vertical-align: top;
}
</style>
