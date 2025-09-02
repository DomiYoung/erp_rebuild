<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.account_no" clearable filterable placeholder="账户号" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="( item, index ) in accountList" :key="index" :label="item.shop_name" :value="item.agency_account_no"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.year" type="year" placeholder="年" value-format="yyyy" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.month" type="month" placeholder="月" value-format="MM" class="filter-item" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.disable_flag" clearable filterable placeholder="账户状态" style="width: 100px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in disable_flag_list" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-dropdown trigger="click">
        <el-button class="filter-item" icon="el-icon-download" type="primary">导出</el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item @click.native="handleDown(1)">导出当前列表</el-dropdown-item>
          <el-dropdown-item @click.native="handleDown(2)">批量导出当前列表账单</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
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
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="结算类型" sortable="custom" width="90" prop="settlement_type" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.settlement_type=='agency_type20'" type="primary">预付款</el-tag>
          <el-tag v-else type="primary">先货后款</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="代发账号" sortable="custom" width="90" prop="shop_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="账户状态" width="80" sortable prop="disable_flag_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.disable_flag_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名称" sortable="custom" prop="shop_names" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_names }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算账期" sortable="custom" width="90" prop="settlement_period" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.settlement_period }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="开票时间" sortable="custom" prop="invoice_up_time" width="130" align="left"/>
      <el-table-column label="开票信息" sortable="custom" width="90" prop="invoice_url" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_url||scope.row.invoice_express">{{ scope.row.invoice_express }}</span>
          <span v-else>未开票</span>
        </template>
      </el-table-column>
      <el-table-column label="服务费发票" sortable="custom" width="100" prop="their_invoice_url" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.their_invoice_url||scope.row.their_invoice_express">已开票</span>
          <span v-else>未开票</span>
        </template>
      </el-table-column>
      <el-table-column label="服务费" sortable="custom" width="90" prop="invoice_amount" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.invoice_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="开票类型" sortable="custom" prop="invoice_type" align="center" width="85">
        <template slot-scope="scope">
          <span v-if="scope.row.invoice_type=='10'">专票</span>
          <span v-if="scope.row.invoice_type=='20'">普票</span>
        </template>
      </el-table-column>
      <el-table-column label="开票税率" sortable="custom" prop="invoice_ratio" align="left" width="95">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_ratio }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期初余额" sortable="custom" prop="beginning_balance" align="right" width="95">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.beginning_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="充值金额" sortable="custom" prop="recharge_balance" align="right" width="95">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.recharge_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="成本合计" sortable="custom" prop="cost_sum" align="right" width="95">
        <template slot-scope="scope">
          <span class="addcolor">{{ amountFormat(scope.row.cost_sum) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期末余额" sortable="custom" prop="ending_balance" align="right" width="95">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.ending_balance) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" sortable="custom" width="90" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status=='0'" type="primary">待确定</el-tag>
          <el-tag v-if="scope.row.status=='99'" type="primary">已确认</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="下载" sortable="custom" width="90" prop="settlement_url" align="center">
        <template slot-scope="scope">
          <a v-if="scope.row.settlement_url" :href="scope.row.settlement_url" target="view_window">
          <svg-icon class-name="link" icon-class="link" /> 点击下载</a>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.status=='99'?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleUpload(activeTableRow)">
          <span>服务费发票</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status=='99'?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>开票</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.status=='0'?false:true" size="mini" icon="el-icon-check" @click.native="handleSure(activeTableRow)">
          <span>确认</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.is_withdrawal==1?false:true" size="mini" icon="el-icon-check" @click.native="handleConfirmPoint(activeTableRow)">
          <span>确认扣除税点</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="开票">
      <el-form ref="send" :rules="rules" label-position="right" label-width="180px">
        <el-form-item label="开票文件" prop="invoice_url">
          <UploadFile id="logo" :files="formdata.invoice_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
        <el-form-item label="物流信息" prop="invoice_express">
          <el-input v-trim v-model="formdata.invoice_express" placeholder="请输入物流信息"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible2" :append-to-body="true" title="服务费发票">
      <el-form ref="send" :rules="rules" label-position="right" label-width="180px">
        <el-form-item label="服务费发票" prop="their_invoice_url">
          <UploadFile id="logo" :files="formdata.their_invoice_url" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="9999" :disabled="true" @changeFile="changeFile2"/>
        </el-form-item>
        <!-- <el-form-item label="物流信息" prop="their_invoice_express">
                    <el-input placeholder="请输入物流信息" v-trim v-model="formdata.their_invoice_express">
                    </el-input>
                </el-form-item> -->
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyShopListByUser,
  GetStatementListByCondition,
  UploadInvoice,
  ConfirmDeductionPoint,
  ExportStatementListByCondition, // 导出当前列表
  ExportMultiSettlementInZip // 批量导出当前列表账单
} from '@/api/undertakes'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'BillList',
  components: { Pagination, UploadFile, Contextmenu },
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
    return {
      activeTableRow: {},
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
      dialogFormVisible: false,
      dialogFormVisible2: false,
      formdata: {}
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
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetStatementListByCondition(this.listQuery).then(response => {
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
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleEdit(row) {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, row) // copy obj
    },
    handleUpload(row) {
      this.dialogFormVisible2 = true
      this.formdata = Object.assign({}, row) // copy obj
    },
    changeFile(i) {
      this.formdata.invoice_url = i
    },
    changeFile2(i) {
      this.formdata.their_invoice_url = i
    },
    submitApply(formName) {
      //   this.$refs[formName].validate(valid => {
      //     if (valid) {
      UploadInvoice(this.formdata).then(response => {
        this.dialogFormVisible = false
        this.dialogFormVisible2 = false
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
    handleConfirmPoint(row) {
      this.$confirm('确认扣除税点?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          ConfirmDeductionPoint(row).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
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
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    parseTime(row, column) {
      if (column.property == 'invoice_up_time') { return parseTime(row.invoice_up_time) }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 导出
    handleDown(type) {
      if (type === 1) {
        ExportStatementListByCondition(this.listQuery).then(res => {
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content.urlPath)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        ExportMultiSettlementInZip(this.listQuery).then(res => {
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content.urlPath)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    amountFormat
  }
}
// {"search":[{"type":"select","placeholder":"账户号","model":"account_no","dataname":"","func":"GetAgencyShopListByUser","label":"shop_name","value":"agency_account_no","format":"","data":"accountList"},{"type":"datepicker","model":"year","placeholder":"年"},{"type":"datepicker","placeholder":"月","model":"month"}],"add":{"show":false,"link":""},"table":[{"label":"结算类型","type":"tag","enum":[{"status_code":"agency_type20","status":"预付款","type":"primary"},{"type":"primary","status_code":"agency_type60","status":"先货后款"}],"prop":"settlement_type","content":"settlement_type"},{"label":"代发账号","type":"text","prop":"shop_name","content":"shop_name"},{"label":"结算账期","type":"text","prop":"settlement_period","content":"settlement_period"},{"label":"开票时间","type":"text"},{"label":"开票信息","type":"text","prop":"invoice_url","content":"invoice_url"},{"label":"状态","prop":"status","type":"tag","content":"status","enum":[{"type":"primary","status_code":"0","status":"待确定"},{"type":"primary","status_code":"99","status":"已确认"}]},{"prop":"settlement_url","content":"settlement_url","label":"下载","type":"text"}],"name":"billList","file":"undertakes","pagesize":"20","port":"GetStatementListByCondition"}
</script>

