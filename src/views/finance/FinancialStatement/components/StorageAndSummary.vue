<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.nc_org" filterable clearable placeholder="公司主体" style="width:200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in company" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.mater_code" placeholder="物料编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.create_user_name" placeholder="上传人" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.start_date" type="month" placeholder="起始时间" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.end_date" type="month" placeholder="结束时间" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleExport">
      <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
      <el-button v-waves :loading="createBtnLoading" class="filter-item" type="primary" @click="handleCreate">生成减值数据</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :summary-method="getSummaries"
      :data="list"
      :height="height"
      show-summary
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="公司" width="100" sortable="custom" prop="org_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.org_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="物料编码" width="100" sortable="custom" prop="mater_code" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.mater_code }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="物料名称" width="200" sortable="custom" prop="mater_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.mater_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌名称" width="100" sortable="custom" prop="brand" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand }}</span>
        </template>
      </el-table-column>
      <el-table-column label="规格" width="70" sortable="custom" prop="standard" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.standard }}</span>
        </template>
      </el-table-column>
      <el-table-column label="型号" width="70" sortable="custom" prop="model" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.model }}</span>
        </template>
      </el-table-column>
      <el-table-column label="主单位" width="80" sortable="custom" prop="unit" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.unit }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期初" align="center">
        <el-table-column label="数量" width="70" prop="num" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.num) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="70" prop="price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="70" prop="amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划单价" width="70" prop="plan_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.plan_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划金额" width="70" prop="plan_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.plan_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="差异" width="70" prop="discrepancy" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.discrepancy) }}</span>
          </template>
        </el-table-column>

      </el-table-column>
      <el-table-column label="收入" align="center">
        <el-table-column label="数量" width="70" prop="revenue_num" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_num) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="70" prop="revenue_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="70" prop="revenue_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划单价" width="70" prop="revenue_plan_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_plan_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划金额" width="70" prop="revenue_plan_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_plan_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="差异" width="70" prop="revenue_discrepancy" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.revenue_discrepancy) }}</span>
          </template>
        </el-table-column>
      </el-table-column>
      <el-table-column label="发出" align="center">
        <el-table-column label="数量" width="70" prop="issue_num" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_num) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="70" prop="issue_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="70" prop="issue_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划单价" width="70" prop="issue_plan_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_plan_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划金额" width="70" prop="issue_plan_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_plan_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="差异" width="70" prop="issue_discrepancy" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.issue_discrepancy) }}</span>
          </template>
        </el-table-column>

      </el-table-column>
      <el-table-column label="结存" align="center">
        <el-table-column label="数量" width="70" prop="balance_num" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_num) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单价" width="70" prop="balance_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="金额" width="70" prop="balance_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划单价" width="70" prop="balance_plan_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_plan_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="计划金额" width="70" prop="balance_plan_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_plan_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="差异" width="70" prop="balance_discrepancy" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.balance_discrepancy) }}</span>
          </template>
        </el-table-column>

      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>点击事件</span>
                </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <!-- 导入模态框 -->
    <el-dialog :visible.sync="dialogUploadVisible" :rules="rules" :close-on-click-modal="false" :append-to-body="true" title="上传" width="800px">
      <el-form ref="sendUpload" :model="formdata" :rules="rules" label-position="left" label-width="100px">
        <el-form-item label="账期" prop="statistics_date">
          <el-date-picker v-trim v-model="formdata.statistics_date" value-format="yyyy-MM" type="month" placeholder="选择月"/>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="formdata.file_path" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="btnLoding?true:false" type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { RHSSummaryInquire, RHSSummaryImport, RHSSummaryCreate } from '@/api/finance'
import { GetBaseDataByCondition } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'StorageAndSummary',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      company: [],
      activeTableRow: {},
      dialogUploadVisible: false,
      formdata: {
        file_path: '',
        statistics_date: parseTime(new Date(new Date().getTime()), '{y}-{m}')
      },
      btnLoding: false,
      rules: {
        statistics_date: [
          { required: true, message: '请选择账期', trigger: 'change' }
        ],
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      sum_data: {},
      summaryPropList: [
        'num',
        'price',
        'amount',
        'plan_price',
        'plan_amount',
        'discrepancy',
        'revenue_num',
        'revenue_price',
        'revenue_amount',
        'revenue_plan_price',
        'revenue_plan_amount',
        'revenue_discrepancy',
        'issue_num',
        'issue_price',
        'issue_amount',
        'issue_plan_price',
        'issue_plan_amount',
        'issue_discrepancy',
        'balance_num',
        'balance_price',
        'balance_plan_price',
        'balance_plan_amount',
        'balance_discrepancy'
      ],
      createBtnLoading: false
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      RHSSummaryInquire(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          const { data_list, total_count } = response.data.res_content
          this.list = data_list
          this.total = total_count || 0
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
      this.listQuery.page_no = 1
      this.getList()
    },
    // 导入
    handleExport() {
      this.dialogUploadVisible = true
      this.$set(
        this.formdata,
        'statistics_date',
        parseTime(new Date(new Date().getTime()), '{y}-{m}')
      )
      this.$set(this.formdata, 'file_path', '')
      this.$refs['sendUpload'].clearValidate()
    },

    handleCreate() {
      const { start_date: startDate, end_date: endDate, nc_org: orgCode } = this.listQuery
      if (!startDate) {
        return this.$message.warning('请选择起始时间')
      }
      if (startDate && endDate && (startDate !== endDate)) {
        return this.$message.warning('结束时间要与起始时间保持一致')
      }
      if (!orgCode) {
        this.$confirm('未选择公司主体，此次会生成全量数据，是否继续？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
          beforeClose: (action, instance, done) => {
            if (action === 'confirm') {
              this.rhsSummaryCreate(startDate, endDate, orgCode, instance)
              done()
            } else {
              done()
            }
          }
        })
      } else {
        this.rhsSummaryCreate(startDate, endDate, orgCode)
      }
    },
    rhsSummaryCreate(startDate, endDate, orgCode, instance) {
      if (instance && Object.keys(instance).length > 0) { instance.confirmButtonLoading = true }
      this.createBtnLoading = true
      RHSSummaryCreate({
        startDate,
        endDate,
        orgCode
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message.success(response.data.res_message)
        } else {
          this.$message.error(response.data.res_message)
        }
        if (instance && Object.keys(instance).length > 0) { instance.confirmButtonLoading = false }
        this.createBtnLoading = false
      })
    },

    // 保存
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.btnLoding = true
          RHSSummaryImport(this.formdata).then(response => {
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
    changeFile(i) {
      this.formdata.file_path = i
    },
    openMenu(row, column, event) {
      //   this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      columns.forEach((column, index) => {
        if (this.summaryPropList.indexOf(column.property) > -1) {
          values[column.property] = data.map(item =>
            Number(item[column.property])
          )
          sums[index] = this.sum(values[column.property])
          sums[index] = this.amountFormat(sums[index])
        } else {
          sums[index] = ''
        }
        if (index === 0) {
          sums[index] = '单页合计：'
          return
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"仓库名","model":"warehouse_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"物料编码","model":"mater_code"},{"type":"input","placeholder":"上传人","model":"create_user_name"},{"type":"datepicker","placeholder":"时间","model":"start_date"},{"type":"input","placeholder":"组织","model":"orgs_name"}],"add":{"show":false,"link":""},"table":[{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"mater_code","content":"mater_code","type":"text","label":"物料编码"},{"label":"物料名称","prop":"mater_name","content":"mater_name","type":"text"},{"prop":"brand","content":"brand","type":"text","label":"品牌名称"},{"prop":"standard","content":"standard","type":"text","label":"规格"},{"prop":"model","content":"model","type":"text","label":"型号"},{"prop":"unit","content":"unit","type":"text","label":"主单位"}],"name":"financialStatement","file":"finance","pagesize":"50","port":"RHSSummaryInquire","iscontextmenu":true,"isCustomize":false}
</script>

