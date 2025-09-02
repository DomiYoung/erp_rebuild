<template>
  <!-- 运费对账单 -->
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="60" split="horizontal">
      <template slot="paneL" style="height:70%">
        <div class="filter-container">
          <el-date-picker v-trim v-model="listQuery.process_month" type="month" placeholder="请选择账期" value-format="yyyy-MM" style="width: 200px;" class="filter-item"/>
          <el-select v-trim v-model="listQuery.warehouse_no" filterable clearable placeholder="请选择发货仓库" style="width: 200px;" class="filter-item">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.logistics_name" filterable clearable placeholder="请选择结算承运商" style="width: 200px;" class="filter-item">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" filterable clearable placeholder="请选择状态" style="width: 200px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.type" filterable clearable placeholder="请选择类型" style="width: 200px;" class="filter-item">
            <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.create_user_id" filterable clearable placeholder="提交人" style="width: 200px;" class="filter-item">
            <el-option v-for="item in userList" :key="item.create_user_id" :label="item.create_name" :value="item.create_user_id"/>
          </el-select>
          <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
          <el-button v-waves type="primary" icon="el-icon-upload2" class="filter-item" @click="handleUpload">导入手工帐</el-button>
          <el-button v-waves :disabled="multipleSelection.length>0?false:true" type="primary" icon="el-icon-plus" class="filter-item" @click="handleAddBill">生成结算账单</el-button>
        </div>
        <p v-if="this.updateTaskList&&this.updateTaskList.length>0" class="task" @click="handleUpdateTask()">
          {{ this.updateTaskList.length }}个对账任务更新中，点击查看</p>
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
                <el-tag v-if="scope.row.status=='0'" type="info">草稿</el-tag>
                <el-tag v-if="scope.row.status=='1'" type="warning">已出账</el-tag>
                <el-tag v-if="scope.row.status=='2'" type="primary">更新中</el-tag>
                <el-tag v-if="scope.row.status=='3'" type="danger">系统结算异常</el-tag>
                <el-tag v-if="scope.row.status=='4'" type="success">已结算</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='waybill_quantity'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.waybill_quantity,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='diff_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.diff_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='unsettled_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.unsettled_amount) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='payable_amount'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.payable_amount) }}</span>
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
            <el-dropdown-item v-if="activeTableRow.status==3" size="mini" icon="el-icon-refresh-right" @click.native="handleRefresh(activeTableRow)">
              <span>更新</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.status==0&&activeTableRow.type_name=='手工帐'" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
              <span>删除</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.status!==2" size="mini" icon="el-icon-download" @click.native="handleExport(activeTableRow)">
              <span>导出</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <!-- 导入手工帐 -->
        <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" title="手工帐导入" width="500px">
          <el-form ref="send" :model="origin_order" :rules="formRules" label-position="right" label-width="100px">
            <el-form-item label="下载模板">
              <a :href="exampleFile" target="view_window">
              <i class="el-icon-document"></i>下载模板</a>
            </el-form-item>
            <el-form-item label="发货仓库" prop="warehouse_no">
              <el-select
                v-trim v-model="origin_order.warehouse_no"
                filterable
                placeholder="请选择发货仓库"
                style="width: 200px;">
                <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="结算承运商" prop="logistics_name">
              <el-select
                v-trim v-model="origin_order.logistics_name"
                filterable
                placeholder="请选择结算承运商"
                style="width: 200px;">
                <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="账期" prop="process_month">
              <el-date-picker
                v-trim v-model="origin_order.process_month"
                type="month"
                placeholder="请选择账期"
                value-format="yyyy-MM"
                style="width: 200px;"/>
            </el-form-item>
            <el-form-item label="导入手工帐" prop="file_path">
              <UploadFile
                id="logo"
                :files="origin_order.file_path"
                :accepted-files="'.xlsx,'"
                :max-files="1"
                :disabled="true"
                @changeFile="changeFile"/>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogUploadVisible = false">取消</el-button>
            <el-button :loading="origin_order.btnLoading" type="primary" @click="submitFile()">导入</el-button>
          </div>
        </el-dialog>
        <!-- 生成结算账单 -->
        <el-dialog :visible.sync="dialogBillVisible" :close-on-click-modal="false" :append-to-body="true" title="生成结算对账单" width="500px">
          <el-form ref="bill" :model="billdata" :rules="billRules" label-position="right" label-width="100px">
            <el-form-item label="账单名称" prop="bill_name">
              <el-input v-trim v-model="billdata.bill_name" placeholder="请输入账单名称" style="width: 220px;"/>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
              <el-input
                v-trim v-model="billdata.remark"
                :rows="2"
                type="textarea"
                placeholder="请输入备注"
                style="width: 220px;"/>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogBillVisible = false">取消</el-button>
            <el-button :loading="saveLoading" type="primary" @click="saveBill()">保存</el-button>
          </div>
        </el-dialog>
        <!-- 任务更新列表 -->
        <el-dialog
          :visible.sync="dialogTaskVisible"
          :close-on-click-modal="false"
          :append-to-body="true"
          title="任务详情"
          width="800px">
          <el-table
            v-loading="listLoading"
            key="1"
            ref="taskTable"
            :data="updateTaskList"
            height="500"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle">
            <el-table-column label="名称" prop="process_month" align="left" sortable>
              <template slot-scope="scope">
                <span>{{ scope.row.process_month }}{{ scope.row.warehouse_name }}{{ scope.row.logistics_name }}对账单</span>
              </template>
            </el-table-column>
            <el-table-column label="任务状态" prop="status" align="center" sortable width="200">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.status=='2'" type="primary">更新中</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="任务进度" prop="area" align="left" sortable>
              <template slot-scope="scope">
                <el-progress :percentage="scope.row.progress_rate"/>
              </template>
            </el-table-column>
          </el-table>
        </el-dialog>
      </template>
      <template slot="paneR">
        <div v-show="showDetail" style="background:white;height:100%;margin-top:10px;">
          <TabIndex ref="TabIndex" :query-data="queryData" @getList="getList"/>
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import { getWarehouseList, getLogisticList } from '@/api/repertory/utils'
import { GetBaseDataByCodetype } from '@/api/common'
import Api from '@/api/repertory/freightReconciliation'
import UploadFile from '@/components/UploadFile'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import TabIndex from './components/TabIndex'
import splitPane from 'vue-splitpane'
import { number_format, parseTime } from '@/utils/index'
export default {
  name: 'FreightReconciliation',
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    UploadFile,
    Log,
    TabIndex,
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
        process_month: parseTime(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}'),
        warehouse_no: '',
        logistics_name: '',
        status: '0',
        page_size: 50,
        page_no: 1
      },
      obj: '',
      multipleSelection: [],
      dialogUploadVisible: false,
      dialogBillVisible: false,
      dialogTaskVisible: false,
      exampleFile:
        process.env.BASE_Download_API + 'Templates/手工帐导入模板.xlsx',
      listLoading: true,
      list: [],
      activeTableRow: [],
      userList: [],
      statusList: [],
      typeList: [],
      logisticList: [],
      warehouseList: [],
      field_conf: {},
      showDetail: false,
      queryData: {},
      origin_order: {
        process_month: '',
        warehouse_no: '',
        logistics_name: '',
        file_path: ''
      },
      formRules: {
        warehouse_no: [
          { required: true, message: '请选择发货仓库', trigger: 'change' }
        ],
        logistics_name: [
          { required: true, message: '请选择结算承运商', trigger: 'change' }
        ],
        process_month: [
          { required: true, message: '请选择账期', trigger: 'change' }
        ],
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      billdata: {
        bill_name: '',
        remark: ''
      },
      billRules: {
        bill_name: [
          { required: true, message: '请输入账单名称', trigger: 'blur' }
        ]
      },
      saveLoading: false,
      updateTaskList: []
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
    parseTime,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getLogisticList().then((data) => {
        this.logisticList = data
        this.logisticList.push({ name: '其它',
          value: '其它' })
      })
      GetBaseDataByCodetype({ codetype: 'FreightStatementType' }).then(
        (response) => {
          if (response.data.res_status_code == 0) {
            this.typeList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'FreightStatementStatus' }).then(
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
      Api.GetFreightStatementCreateList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.userList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getUpdatingList() {
      Api.GetUpdatingTaskList().then((res) => {
        if (res.data.res_status_code == 0) {
          this.updateTaskList = res.data.res_content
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
      this.showDetail = false
      this.obj.style.display = 'none'
      Api.GetFreightStatementList(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          this.field_conf = res.data.res_content.field_conf
          this.getUpdatingList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    changeFile(i) {
      this.$set(this.origin_order, 'file_path', i)
    },
    getRowKey(row) {
      return row.id
    },
    handleSelection(val, row) {
      if (row.status == 0) {
        this.multipleSelection = val
      } else {
        this.$refs['table'].toggleRowSelection(row, false)
        this.$message({
          type: 'error',
          message: '只有草稿状态才能提交'
        })
      }
    },
    handleSelectionChangeAll(val) {
      const flag = val.every((item) => {
        return item.status == 0
      })
      if (flag) {
        this.multipleSelection = val
      } else {
        this.multipleSelection = []
        this.$refs['table'].clearSelection()
        return this.$message({
          type: 'error',
          message: '所选状态全部是草稿状态才能提交',
          duration: '5000'
        })
      }
    },
    // 查看更新任务详情
    handleUpdateTask() {
      this.dialogTaskVisible = true
      this.getUpdatingList()
    },
    handleRefresh(row) {
      this.listLoading = true
      Api.UpdateFreightBySystemAbnormal(row).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '更新成功'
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
    handleDelete(row) {
      this.$confirm('确认删除吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Api.DeleteManualBill(row).then((response) => {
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
    handleExport(row) {
      this.listLoading = true
      Api.ExportFreightStatementList({ statement: row }).then((res) => {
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
    // 明细
    handleDetail(row) {
      if (row.status == 2) {
        this.showDetail = false
        this.obj.style.display = 'none'
      } else {
        this.showDetail = true
        this.queryData = row
        this.obj.style.display = 'block'
      }
    },
    // 导入手工帐
    handleUpload() {
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.send.resetFields()
      })
    },
    // 生成结算账单
    handleAddBill() {
      this.dialogBillVisible = true
      this.$nextTick(() => {
        this.$refs.bill.clearValidate()
        this.billdata.bill_name = ''
        this.billdata.remark = ''
        this.billdata.list = JSON.parse(JSON.stringify(this.multipleSelection))
      })
    },
    // 保存结算账单
    saveBill() {
      this.$refs.bill.validate((valid) => {
        if (valid) {
          this.saveLoading = true
          Api.InsertSettlementBill({
            list_statement_view: this.billdata.list,
            bill_name: this.billdata.bill_name,
            remark: this.billdata.remark
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogBillVisible = false
              this.getList()
              this.$refs.table.clearSelection()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.saveLoading = false
          })
        }
      })
    },
    // 保存手工帐
    submitFile() {
      this.$refs.send.validate((valid) => {
        if (valid) {
          this.$set(this.origin_order, 'btnLoading', true)
          Api.ImportFreightStatement({
            file_path: this.origin_order.file_path,
            import_type: this.origin_order.import_type,
            origin_order: {
              warehouse_no: this.origin_order.warehouse_no,
              logistics_name: this.origin_order.logistics_name,
              process_month: this.origin_order.process_month
            }
          }).then((res) => {
            this.$set(this.origin_order, 'btnLoading', false)
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.dialogUploadVisible = false
              this.getList()
            } else if (res.data.res_status_code == 50001) {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            } else {
              this.$set(this.origin_order, 'file_path', '')
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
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
.task {
  font-size: 12px;
  float: right;
  border: 1px solid #dcdfe6;
  padding: 5px 20px;
  margin: 0;
  cursor: pointer;
}
</style>
