<template>
  <div>
    <div class="filter-container">

      <el-date-picker v-trim :clearable="false" v-model="listQuery.year_month" type="month" placeholder="月份" value-format="yyyy-MM" class="filter-item wth_200" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.casscust_code" filterable placeholder="采购商" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.org_code" filterable placeholder="供应商" class="filter-item wth_200" @keyup.enter.native="handleFilter">
        <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.mater_code" placeholder="物料编码" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
      <el-button v-waves :loading="listLoading?true:false" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" @click="handleExport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>   -->
      <el-button v-waves :loading="loadingDownload" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-button v-waves :loading="loadingSynchronizeData" class="filter-item" type="primary" icon="el-icon-refresh" @click="synchronizeData">同步NC数据</el-button>
      <el-button v-waves :loading="loadingReportGeneration" class="filter-item" type="primary" icon="el-icon-download" @click="reportGeneration">生成内部销售报表</el-button>
    </div>
    <CommonTable ref="table" :list="list" :total="total" :field-conf="fieldConf" :list-loading="listLoading" :summary="true" :summary-prop-list="summaryPropList" :height="tableHeight" @refresh="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>点击事件</span>
                </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <!-- 导入模态框 -->
    <el-dialog :visible.sync="dialogUploadVisible" :rules="rules" :close-on-click-modal="false" :append-to-body="true" title="上传" width="800px">
      <el-form ref="sendUpload" :model="formdata" :rules="rules" label-position="right" label-width="150px">
        <el-form-item label="报表月份" prop="datetime_month">
          <el-date-picker v-trim :clearable="false" v-model="formdata.datetime_month" type="month" placeholder="报表月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
        </el-form-item>
        <el-form-item label="所属客商组织" prop="casscust_code">
          <el-select v-trim v-model="formdata.casscust_code" filterable placeholder="所属客商组织" style="width:200px;" class="filter-item">
            <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="所属组织" prop="orgcode">
          <el-select v-trim v-model="formdata.orgcode" filterable placeholder="所属组织" style="width:200px;" class="filter-item">
            <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="上传文件" prop="filePath">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="formdata.filePath" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="btnLoding?true:false" type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>
<script>
import {
  InternalSalesReportForm,
  ImportInternalSalesReport,
  ExportInternalSalesReportForm,
  ImportInternalSourceData, // 同步NC数据
  GenerateInternalSalesReportFormData // 生成内部销售报表
  // ExportInternalSalesReportForm,// 导出
} from '@/api/finance'
import { GetBaseDataByCondition } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'InternalSalesReportDetails',
  components: { Pagination, Contextmenu, CommonTable, UploadFile },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        year_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        ),
        casscust_code: '',
        org_code: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      table_type: [],
      company: [],
      fieldConf: {},
      dialogUploadVisible: false,
      formdata: {
        filePath: '',
        datetime_month: parseTime(new Date(new Date().getTime()), '{y}-{m}'),
        casscust_code: '',
        orgcode: '',
        is_folder: 0
      },
      rules: {
        datetime_month: [
          { required: true, message: '请选择账期', trigger: 'change' }
        ],
        filePath: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ],
        casscust_code: [
          { required: true, message: '请选择所属客商组织', trigger: 'change' }
        ],
        orgcode: [
          { required: true, message: '请选择所属组织', trigger: 'change' }
        ]
      },
      btnLoding: false,
      summaryPropList: [
        'not_external_sales_gross_profit',
        'not_external_sales_num',
        'not_external_sales_unit_gross_profit',
        'prev_month_not_external_sales_gross_profit',
        'prev_month_not_external_sales_num',
        'purchase_money',
        'purchase_num',
        'cost',
        'issue_goods_num'
      ],
      loadingDownload: false,
      loadingSynchronizeData: false, // 同步数据
      loadingReportGeneration: false // 生成报表
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.$refs.table &&
        this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
          this.$refs.menu.closeMenu()
        })
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 同步NC数据
    synchronizeData() {
      this.loadingSynchronizeData = true
      ImportInternalSourceData({
        year_month: this.listQuery.year_month
      }).then((response) => {
        this.loadingSynchronizeData = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 生成内部销售报表
    reportGeneration() {
      this.loadingReportGeneration = true
      GenerateInternalSalesReportFormData({
        year_month: this.listQuery.year_month
      }).then((response) => {
        this.loadingReportGeneration = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '生成成功'
          })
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
      if (!this.listQuery.casscust_code) {
        return this.$message({
          type: 'error',
          message: '请选择采购商'
        })
      }
      this.listLoading = true
      InternalSalesReportForm({
        ...this.listQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          //   this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
            this.$nextTick(() => {
              this.resizeTable()
              this.$refs.table.doLayout()
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCondition({ code_type: 'nc_org' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.company = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleFilter() {
      //   this.listQuery.page_no = 1;
      this.getList()
    },
    getCurrentMonthLast() {
      var date = new Date()
      var currentMonth = date.getMonth()
      var nextMonth = ++currentMonth
      var nextMonthFirstDay = new Date(date.getFullYear(), nextMonth, 1)
      var oneDay = 1000 * 60 * 60 * 24
      var lastTime = new Date(nextMonthFirstDay - oneDay)
      var month = parseInt(lastTime.getMonth() + 1)
      var day = lastTime.getDate()
      if (month < 10) {
        month = '0' + month
      }
      if (day < 10) {
        day = '0' + day
      }
      return date.getFullYear() + '-' + month + '-' + day
    },
    // 导入
    handleExport() {
      this.dialogUploadVisible = true
      this.$set(
        this.formdata,
        'datetime_month',
        this.listQuery.year_month ||
          parseTime(new Date(new Date().getTime()), '{y}-{m}')
      )
      this.$set(this.formdata, 'filePath', '')
      this.$set(
        this.formdata,
        'casscust_code',
        this.listQuery.casscust_code || ''
      )
      this.$set(this.formdata, 'orgcode', this.listQuery.org_code || '')
      this.$nextTick(() => {
        this.$refs['sendUpload'].clearValidate()
      })
    },
    // 导出
    handleDownload() {
      this.loadingDownload = true
      ExportInternalSalesReportForm({
        year_month: this.listQuery.year_month
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.loadingDownload = false
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch((err) => {
        this.loadingDownload = false
      })
    },
    // 保存
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.btnLoding = true
          ImportInternalSalesReport(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })

              this.dialogUploadVisible = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.btnLoding = false
          })
        } else {
          return false
        }
      })
    },
    openMenu(row, column, event) {
      //   this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    changeFile(i) {
      this.formdata.filePath = i
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"仓库名","model":"warehouse_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"物料编码","model":"mater_code"},{"type":"input","placeholder":"上传人","model":"create_user_name"},{"type":"datepicker","placeholder":"时间","model":"start_date"},{"type":"input","placeholder":"组织","model":"orgs_name"}],"add":{"show":false,"link":""},"table":[{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"mater_code","content":"mater_code","type":"text","label":"物料编码"},{"label":"物料名称","prop":"mater_name","content":"mater_name","type":"text"},{"prop":"brand","content":"brand","type":"text","label":"品牌名称"},{"prop":"standard","content":"standard","type":"text","label":"规格"},{"prop":"model","content":"model","type":"text","label":"型号"},{"prop":"unit","content":"unit","type":"text","label":"主单位"}],"name":"financialStatement","file":"finance","pagesize":"50","port":"RHSSummaryInquire","iscontextmenu":true,"isCustomize":false}
</script>

