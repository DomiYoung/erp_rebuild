<template>
  <!-- 运费结算账单 -->
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="80" split="horizontal">
      <template slot="paneL" style="height:70%">
        <div class="filter-container">
          <el-date-picker
            v-trim v-model="listQuery.time"
            value-format="yyyy-MM-dd"
            style="width: 220px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            range-separator="——"
            start-placeholder="提交日期起"
            end-placeholder="提交日期止"/>
          <el-input v-trim v-model="listQuery.id" filterable clearable placeholder="请输入账单编码" style="width: 200px;" class="filter-item"/>
          <el-select v-trim v-model="listQuery.bill_name" filterable clearable placeholder="请选择账单名称" style="width: 200px;" class="filter-item">
            <el-option v-for="item in billNameList" :key="item.id" :label="item.bill_name" :value="item.id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.warehouse_no" filterable clearable placeholder="请选择发货仓库" style="width: 200px;" class="filter-item">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.logistics_name" filterable clearable placeholder="请选择结算承运商" style="width: 200px;" class="filter-item">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" filterable clearable placeholder="请选择状态" style="width: 200px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves :disabled="this.multipleSelection.length>0?false:true" class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddPay">新建付款申请单</el-button>
        </div>
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          :row-key="getRowKey"
          height="70%"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
          @row-contextmenu="openMenu"
          @row-click="handleDetail"
          @header-contextmenu="openHeaderMenu"
          @header-dragend="handleDragent"
          @select="handleSelection"
          @select-all="handleSelectionChangeAll">
          <el-table-column :reserve-selection="true" type="selection" width="40"/>
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column
              v-if="item.field_code=='status'"
              :label="item.field_name"
              :key="index"
              :prop="item.field_code"
              :align="item.text_align"
              :min-width="item.field_width?item.field_width:''"
              sortable>
              <template slot-scope="scope">
                <el-tag v-if="scope.row.status==0" type="info">草稿</el-tag>
                <el-tag v-if="scope.row.status==1" type="primary">核账中</el-tag>
                <el-tag v-if="scope.row.status==2" type="warning">支付审核中</el-tag>
                <el-tag v-if="scope.row.status==3" type="success">已结算</el-tag>
                <el-tag v-if="scope.row.status==4" type="danger">已驳回</el-tag>
              </template>
            </el-table-column>
            <el-table-column
              v-else-if="item.field_code=='statement_count'"
              :label="item.field_name"
              :key="index"
              :prop="item.field_code"
              :align="item.text_align"
              :min-width="item.field_width?item.field_width:''"
              sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.statement_count,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column
              v-else-if="item.field_code=='statement_amount'"
              :label="item.field_name"
              :key="index"
              :prop="item.field_code"
              :align="item.text_align"
              :min-width="item.field_width?item.field_width:''"
              sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.statement_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column
              v-else
              :label="item.field_name"
              :key="index"
              :prop="item.field_code"
              :align="item.text_align"
              :min-width="item.field_width?item.field_width:''"
              sortable>
              <template slot-scope="scope">
                <span>{{ scope.row[item.field_code] }}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
        <pagination
          v-show="total>0"
          :total="total"
          :page.sync="listQuery.page_no"
          :limit.sync="listQuery.page_size"
          @pagination="getList" />
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item
              v-if="activeTableRow.status==0"
              size="mini"
              icon="el-icon-s-promotion"
              @click.native="handleCheckBill(activeTableRow)">
              <span>核账</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExport(activeTableRow)">
              <span>导出</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.status!==2 && activeTableRow.status!==3" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
              <span>删除</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-document">
              <Log :id="activeTableRow.id" title="查看日志" show-type="text" type="freight_settlement_bill_tbl" />
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </template>
      <template slot="paneR">
        <div v-show="detailList&&detailList.length>0" style="background:white;height:100%;margin-top:10px;">
          <el-table
            v-loading="detailLoading"
            ref="detailtable"
            :data="detailList"
            :key="1"
            height="70%"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle">
            <el-table-column label="账期" prop="process_month" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.process_month }}</span>
              </template>
            </el-table-column>
            <el-table-column label="类型" prop="type_name" align="center" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.type_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="统计单量" prop="waybill_quantity" align="right" sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.waybill_quantity,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="物流公司账单金额" prop="amount" align="right" sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="重量差异调整金额" prop="diff_amount" align="right" sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.diff_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="不结算金额" prop="unsettled_amount" align="right" sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.unsettled_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="应付金额" prop="payable_amount" align="right" sortable>
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.payable_amount) }}</span>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </split-pane>
    <!-- 新建付款申请单 -->
    <PaymentApply ref="PaymentApply" @handleClose="handleClose" />
  </div>
</template>
<script>
import { getWarehouseList, getLogisticList } from '@/api/repertory/utils'
import { GetBaseDataByCodetype } from '@/api/common'
import Api from '@/api/repertory/freightSettlement'
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import PaymentApply from './PaymentApply'
import splitPane from 'vue-splitpane'
import { number_format } from '@/utils/index'
export default {
  name: 'FreightSettlement',
  components: {
    Pagination,
    UploadFile,
    Contextmenu,
    HeaderContextmenu,
    Log,
    PaymentApply,
    splitPane
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      total: 0,
      tableKey: 0,
      listQuery: {
        time: [],
        bill_name: '',
        warehouse_no: '',
        logistics_name: '',
        status: '',
        page_size: 50,
        page_no: 1
      },
      field_conf: {},
      listLoading: false,
      detailLoading: false,
      list: [],
      billNameList: [],
      warehouseList: [],
      logisticList: [],
      statusList: [],
      activeTableRow: [],
      detailList: [],
      multipleSelection: []
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {
    this.obj = document.querySelector('.splitter-pane-resizer.horizontal')
    this.getList()
  },
  methods: {
    number_format,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getLogisticList().then((data) => {
        this.logisticList = data
      })
      GetBaseDataByCodetype({ codetype: 'FreightSettlementBillStatus' }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.statusList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      Api.GetFreightSettlementBillNameList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.billNameList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_from = this.listQuery.time[0]
        listQuery.create_time_to = this.listQuery.time[1]
      } else {
        listQuery.create_time_from = ''
        listQuery.create_time_to = ''
      }
      this.listLoading = true
      this.obj.style.display = 'none'
      this.detailList = []
      Api.GetFreightSettlementBillList(listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.getList()
    },
    handleClose() {
      this.getList()
      this.$refs.table.clearSelection()
    },
    // 新建付款申请单
    handleAddPay() {
      this.$refs.PaymentApply.handleOpen(this.multipleSelection)
    },
    getRowKey(row) {
      return row.id
    },
    // 选中事件
    handleSelection(val, row) {
      if (val.length == 0) {
        this.multipleSelection = []
        return
      }
      if (row.status == 0 || row.status == 2 || row.status == 3) {
        this.clearSelect(row)
        return this.$message({
          type: 'error',
          message: '核账中或已驳回状态才能提交'
        })
      }
      if (!row.provider_name) {
        this.clearSelect(row)
        return this.$message({
          type: 'error',
          message: '没有收款方，请先绑定或重新选择'
        })
      } else if (row.provider_name !== val[0].provider_name) {
        this.clearSelect(row)
        return this.$message({
          type: 'error',
          message: '请选择同一个收款方申请付款',
          duration: '5000'
        })
      } else {
        this.multipleSelection = val
      }
    },
    handleSelectionChangeAll(val) {
      if (val.length == 0) {
        this.multipleSelection = []
        return
      }
      let flag1 = true
      let flag2 = true
      let isAllTrue = true
      flag1 = val.every((item) => {
        return item.status == 1 || row.status == 4
      })
      flag2 = val.every((item) => {
        return item.provider_name
      })
      val.forEach((element) => {
        if (element.status !== val[0].status) {
          isAllTrue = false
        }
      })
      if (!flag1) {
        this.clearSelection()
        return this.$message({
          type: 'error',
          message: '核账中或已驳回状态才能提交',
          duration: '5000'
        })
      }
      if (!flag2) {
        this.clearSelection()
        return this.$message({
          type: 'error',
          message: '没有收款方，请先绑定或重新选择',
          duration: '5000'
        })
      }
      if (!isAllTrue) {
        this.clearSelection()
        return this.$message({
          type: 'error',
          message: '请选择同一个收款方申请付款',
          duration: '5000'
        })
      }
      if (flag1 && flag2 && isAllTrue) {
        this.multipleSelection = val
      }
    },
    // 清空全部选中
    clearSelection() {
      this.multipleSelection = []
      this.$refs['table'].clearSelection()
    },
    // 清空当前行选中状态
    clearSelect(row) {
      this.$refs['table'].toggleRowSelection(row, false)
    },
    handleCheckBill(row) {
      this.listLoading = true
      Api.SaveFreightSettlementBill(row).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '核账成功'
          })
          this.listLoading = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleExport(row) {
      this.listLoading = true
      Api.ExportFreightSettlementBill({ id: row.id }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleDelete(row) {
      this.$confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Api.DeleteFreightSettlementBill(row).then((response) => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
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
            message: '已取消'
          })
        })
    },
    // 详情
    handleDetail(row) {
      this.detailLoading = true
      Api.GetFreightSettlementBillDetailList({ id: row.id }).then((res) => {
        this.detailLoading = false
        if (res.data.res_status_code == 0) {
          this.detailList = res.data.res_content
          this.obj.style.display = 'block'
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
</style>
