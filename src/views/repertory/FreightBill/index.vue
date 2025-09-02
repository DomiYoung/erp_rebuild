<template>
  <!-- 运费账单导入 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker
        v-trim v-model="listQuery.process_month"
        type="month"
        placeholder="请选择账期"
        value-format="yyyy-MM"
        class="filter-item"
        style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.warehouse_no" filterable clearable placeholder="请选择发货仓库" style="width: 200px;" class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.logistics_name" filterable clearable placeholder="请选择结算承运商" style="width: 200px;" class="filter-item">
        <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.create_user_id" filterable clearable placeholder="请选择创建人" style="width: 200px;" class="filter-item">
        <el-option v-for="item in userList" :key="item.create_user_id" :label="item.create_name" :value="item.create_user_id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.status" filterable clearable placeholder="请选择状态" style="width: 200px;" class="filter-item">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleUpload">导入</el-button>
      <el-button v-waves :disabled="multipleSelection.length>0?false:true" class="filter-item" type="primary" @click="handleBatchSubmit">批量提交</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-key="getRowKey"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @select="handleSelection"
      @select-all="handleSelectionChangeAll">
      <el-table-column :reserve-selection="true" type="selection" width="40"/>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='bill_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.bill_status==0" type="info">草稿</el-tag>
            <el-tag v-if="scope.row.bill_status==1" type="primary">已提交</el-tag>
            <el-tag v-if="scope.row.bill_status==2" type="success">已出账</el-tag>
            <el-tag v-if="scope.row.bill_status==3" type="warning">已结算</el-tag>
            <el-tag v-if="scope.row.bill_status==9" type="danger">目的地异常</el-tag>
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
        <el-table-column v-else :label="item.field_name" :key="index" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''" sortable>
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.bill_status==0" size="mini" icon="el-icon-upload2" @click.native="handleContinueImport(activeTableRow)">
          <span>继续导入</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.bill_status==0 ||activeTableRow.bill_status==1 || activeTableRow.bill_status==9" size="mini" icon="el-icon-refresh-right" @click.native="handleRefresh(activeTableRow)">
          <span>更新</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.bill_status==0|| activeTableRow.bill_status==9" size="mini" icon="el-icon-s-promotion" @click.native="handleSubmit(activeTableRow)">
          <span>提交</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.bill_status==9" :disabled="exportDisable" size="mini" icon="el-icon-s-promotion" @click.native="handleExport(activeTableRow)">
          <span>导出</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.bill_status==0" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.process_month+'-'+activeTableRow.warehouse_no+'-'+activeTableRow.logistics_name+'-'+activeTableRow.bill_type+'-'+activeTableRow.create_time_yyyymmdd" title="查看日志" show-type="text" type="logistics_bill_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 导入 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" :close-on-click-modal="false" :title="uploadFlag===0?'承运商账单导入':'继续导入'" width="500px">
      <el-form ref="send" :model="origin_order" :rules="formRules" label-position="right" label-width="100px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="发货仓库" prop="warehouse_no">
          <el-select v-trim v-model="origin_order.warehouse_no" :disabled="uploadFlag===2" filterable placeholder="请选择发货仓库" style="width: 200px;">
            <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="结算承运商" prop="logistics_name">
          <el-select v-trim v-model="origin_order.logistics_name" :disabled="uploadFlag===2" filterable placeholder="请选择结算承运商" style="width: 200px;">
            <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="账期" prop="process_month">
          <el-date-picker
            v-trim v-model="origin_order.process_month"
            :disabled="uploadFlag===2"
            type="month"
            placeholder="请选择账期"
            value-format="yyyy-MM"
            class="filter-item"
            style="width: 200px;"/>
        </el-form-item>
        <el-form-item label="导入账单" prop="file_path">
          <UploadFile id="logo" :files="origin_order.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose()">取消</el-button>
        <el-button :loading="origin_order.btnLoading" type="primary" @click="submitFile()">导入</el-button>
      </div>
    </el-dialog>
    <!-- 更新 -->
    <el-dialog :title="refreshTitle" :visible.sync="dialogRefreshVisible" :append-to-body="true" :close-on-click-modal="false" width="500px">
      <el-form ref="refreshData" :model="refreshData" :rules="refreshRules" label-position="right" label-width="100px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="导入账单" prop="file_path">
          <UploadFile id="logo" :files="refreshData.file_path" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFileRe"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRefreshVisible = false">取消</el-button>
        <el-button :loading="refreshData.btnLoading" type="primary" @click="submitRefresh()">更新</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { getWarehouseList, getLogisticList, getStatusList } from '@/api/repertory/utils'
import Api from '@/api/repertory/freightBill'
import waves from '@/directive/waves' // Waves directive
import { parseTime, deepClone } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import { number_format } from '@/utils/index'
export default {
  name: 'FreightBill',
  components: { Pagination, UploadFile, Contextmenu, HeaderContextmenu, Log },
  directives: { waves },
  props: {},
  data() {
    return {
      total: 0,
      tableKey: 0,
      listQuery: {
        process_month: parseTime(new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000), '{y}-{m}'),
        warehouse_no: '',
        logistics_name: '',
        create_user_id: '',
        status: '0',
        page_size: 50,
        page_no: 1
      },
      exampleFile: process.env.BASE_Download_API + 'Templates/账单导入模板.xlsx',
      listLoading: true,
      list: [],
      multipleSelection: [],
      warehouseList: [],
      logisticList: [],
      statusList: [],
      userList: [],
      activeTableRow: {},
      dialogUploadVisible: false,
      dialogRefreshVisible: false,
      origin_order: {
        process_month: '',
        warehouse_no: '',
        logistics_name: '',
        file_path: ''
      },
      refreshData: {
        file_path: ''
      },
      formRules: {
        warehouse_no: [{ required: true, message: '请选择发货仓库', trigger: 'change' }],
        logistics_name: [{ required: true, message: '请选择结算承运商', trigger: 'change' }],
        process_month: [{ required: true, message: '请选择账期', trigger: 'change' }],
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      refreshRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      field_conf: {},
      btnLoading: false,
      refreshTitle: '',
      exportDisable: false,
      uploadFlag: 0 // 0是新增 2 是继续导入
    }
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    parseTime,
    number_format,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getLogisticList().then((data) => {
        this.logisticList = data
      })
      getStatusList().then((data) => {
        this.statusList = data
      })
      Api.GetLogisticsFreightBillCreateList().then(res => {
        if (res.data.res_status_code === '0') {
          this.userList = res.data.res_content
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
      Api.GetLogisticsFreightBillList(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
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
      this.listQuery.page_no = 1
      this.getList()
    },
    // 更新
    handleRefresh(row) {
      this.refreshTitle = `${row.process_month}${row.warehouse_name}${row.logistics_name}账单更新`
      this.$set(this.refreshData, 'process_month', row.process_month)
      this.$set(this.refreshData, 'warehouse_no', row.warehouse_no)
      this.$set(this.refreshData, 'logistics_name', row.logistics_name)
      this.dialogRefreshVisible = true
      this.$nextTick(() => {
        this.$refs.refreshData.resetFields()
      })
    },
    // 删除
    handleDelete(row) {
      this.$confirm('确认删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Api.DeleteLogisticsFreightBill(row).then(res => {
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
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消删除'
        })
      })
    },
    getRowKey(row) {
      return row.warehouse_no + row.logistics_name + row.process_month
    },
    // 选中事件
    handleSelection(val, row) {
      if (row.bill_status == 0 || row.bill_status == 9) {
        this.multipleSelection = val
      } else {
        this.$refs['table'].toggleRowSelection(row, false)
        this.$message({
          type: 'error',
          message: '只有草稿状态或目的地异常才能提交'
        })
      }
    },
    handleSelectionChangeAll(val) {
      const flag = val.every(item => {
        return item.bill_status == 0 || item.bill_status == 9
      })
      if (flag) {
        this.multipleSelection = val
      } else {
        this.multipleSelection = []
        this.$refs['table'].clearSelection()
        return this.$message({
          type: 'error',
          message: '所选状态草稿状态或目的地异常才能提交',
          duration: '5000'
        })
      }
    },
    // 导入
    handleUpload() {
      this.uploadFlag = 0
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.origin_order = {
          process_month: '',
          warehouse_no: '',
          logistics_name: '',
          file_path: ''
        }
        this.$refs.send.resetFields()
      })
    },
    // 继续导入
    handleContinueImport(activeTableRow) {
      this.uploadFlag = 2
      this.origin_order = deepClone(activeTableRow)
      this.dialogUploadVisible = true
    },
    handleClose() {
      this.dialogUploadVisible = false
    },
    // 单条导出
    handleExport(row) {
      this.exportDisable = true
      Api.ExportLogisticsOrderAreaBill(row).then(res => {
        this.exportDisable = false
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
    // 提交
    handleSubmit(item) {
      const list = []
      const row = Object.assign({}, item)
      if (row.bill_status == 0 || row.bill_status == 9) {
        list.push(row)
        this.uploadSubmit(list)
      } else {
        this.$message({
          type: 'error',
          message: '只有草稿状态才能提交'
        })
      }
    },
    // 批量提交
    handleBatchSubmit() {
      const list = JSON.parse(JSON.stringify(this.multipleSelection))
      this.uploadSubmit(list)
    },
    uploadSubmit(list) {
      this.listLoading = true
      Api.UpdateLogisticsFreightBillCommitStatus(list).then((res) => {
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
          this.getList()
        }
        this.listLoading = false
        this.$refs.table.clearSelection()
      })
    },
    changeFile(i) {
      this.$set(this.origin_order, 'file_path', i)
    },
    changeFileRe(i) {
      this.$set(this.refreshData, 'file_path', i)
    },
    // 更新
    submitRefresh() {
      this.$refs.refreshData.validate(valid => {
        if (valid) {
          this.$set(this.refreshData, 'btnLoading', true)
          this.refreshData.import_type = 1
          this.saveSubmit(this.refreshData)
        }
      })
    },
    // 保存导入数据
    submitFile() {
      this.$refs.send.validate(valid => {
        if (valid) {
          this.$set(this.origin_order, 'btnLoading', true)
          if (this.uploadFlag === 0) {
            this.origin_order.import_type = 0
          } else if (this.uploadFlag === 2) {
            this.origin_order.import_type = 2
          }

          this.saveSubmit(this.origin_order)
        }
      })
    },
    saveSubmit(formdata) {
      Api.ImportLogisticsFreightBill({
        file_path: formdata.file_path,
        import_type: formdata.import_type,
        origin_order: {
          warehouse_no: formdata.warehouse_no,
          logistics_name: formdata.logistics_name,
          process_month: formdata.process_month
        }}).then(res => {
        if (formdata.import_type == 1) {
          this.$set(this.refreshData, 'btnLoading', false)
        } else {
          this.$set(this.origin_order, 'btnLoading', false)
        }
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          if (formdata.import_type == 1) {
            this.dialogRefreshVisible = false
          } else {
            this.dialogUploadVisible = false
          }
          this.getList()
        } else if (res.data.res_status_code == 50001) {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        } else {
          formdata.file_path = ''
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
