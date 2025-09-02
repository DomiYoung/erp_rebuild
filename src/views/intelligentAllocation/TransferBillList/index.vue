<!-- 预调拨审核 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="true"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.stockin_warehouse_no"
            class="filter-item"
            style="width: 150px;"
            filterable
            clearable
            placeholder="调入仓库"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in stockinWarehouseList"
              :key="item.big_warehouse_no"
              :label="item.warehouse_name"
              :value="item.big_warehouse_no"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.stockout_warehouse_no"
            class="filter-item"
            style="width: 150px;"
            filterable
            clearable
            placeholder="调出仓库"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in stockoutWarehouseList"
              :key="item.big_warehouse_no"
              :label="item.warehouse_name"
              :value="item.big_warehouse_no"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.status"
            class="filter-item "
            style="width: 150px;"
            filterable
            placeholder="状态"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in statusList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <span class="filter-item myfilter" style="width: 280px;">
            <el-input
              v-trim
              v-model="listQuery.order_no"
              placeholder="请填写单号"
              clearable
              class="input-with-select"
              @keyup.enter.native="handleFilter"
            >
              <el-select
                v-trim
                slot="prepend"
                v-model="listQuery.order_type"
                placeholder="单据类型"
                class="select-inside-input"
              >
                <el-option
                  v-for="item in ordertypeList"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-input>
          </span>
        </div>
        <div slot="searchButton">
          <el-button
            icon="el-icon-search"
            type="primary"
            class="filter-item"
            @click="handleFilter"
          />
          <el-button
            v-waves
            :disabled="multipleSelection.length == 0 || status !== 1"
            class="filter-item"
            type="primary"
            @click="handleBatchUpdateStatus(2, '批量审核')"
          >批量审核</el-button
          >
          <el-button
            v-waves
            :disabled="multipleSelection.length == 0 || status !== 0"
            class="filter-item"
            type="primary"
            @click="handleBatchUpdateStatus(9, '批量作废')"
          >批量作废</el-button
          >
          <el-button
            v-waves
            :disabled="
              multipleSelection.length == 0 || (status !== 8 && status !== 9)
            "
            class="filter-item"
            type="primary"
            @click="handleBatchUpdateStatus(0, '批量撤回')"
          >批量撤回</el-button
          >
        </div>
        <div slot="searchList" class="searchList">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="货品编码" prop="goods_no">
                    <el-input
                      v-trim
                      v-model="listQuery.goods_no"
                      placeholder="货品编码"
                      clearable
                      filterable
                      class="filter-item"
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="货品名称" prop="goods_name">
                    <el-input
                      v-trim
                      v-model="listQuery.goods_name"
                      placeholder="货品名称"
                      clearable
                      filterable
                      class="filter-item"
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row>
                <el-col :span="12">
                  <el-form-item label="创建人" prop="create_user_name">
                    <el-input
                      v-trim
                      v-model="listQuery.create_user_name"
                      placeholder="创建人"
                      clearable
                      filterable
                      class="filter-item"
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="创建日期" prop="create_date">
                    <el-date-picker
                      v-trim
                      v-model="listQuery.create_date"
                      style="width: 100%;"
                      type="daterange"
                      value-format="yyyy-MM-dd"
                      range-separator="——"
                      placeholder="选择创建日期"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期 "
                      @keyup.enter.native="handleFilter"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height - 50"
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle2"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @select="handleSelection"
      @select-all="handleSelectionChangeAll"
    >
      <el-table-column type="selection" width="55"/>
      <template v-for="(item, index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code == 'order_no'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <!-- 编辑 -->
            <el-link
              v-if="scope.row.status == 0 || scope.row.status == 1"
              type="primary"
              @click="handleGetEdit(scope.row)"
            >{{ scope.row[item.field_code] }}</el-link
            >
            <!-- 已审核/推送失败详情 -->
            <el-link
              v-else-if="scope.row.status == 2"
              type="primary"
              @click="handleGetDetail(scope.row)"
            >{{ scope.row[item.field_code] }}</el-link
            >
            <!-- 推送失败 -->
            <el-link
              v-else-if="scope.row.status == 4"
              type="primary"
              @click="handleGetEdit(scope.row)"
            >{{ scope.row[item.field_code] }}</el-link
            >
            <!-- 已撤销/已作废详情 -->
            <el-link
              v-else
              type="primary"
              @click="handleGetFinishDetail(scope.row)"
            >{{ scope.row[item.field_code] }}</el-link
            >
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code == 'status_name'"
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <tag
              :scene="formatStatusStyle(scope.row[item.field_code])"
              size="mini"
            >{{ scope.row[item.field_code] }}</tag
            >
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :label="item.field_name"
          :key="index"
          :sortable="true"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width ? item.field_width : ''"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="activeTableRow.status == 0 && sta"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleUpdateStatus(activeTableRow, 1, '结单')"
        >
          <span>结单</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 1 && sta"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleCheckUpdateStatus(activeTableRow)"
        >
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="
            activeTableRow.status == 1 ||
              activeTableRow.status == 2 ||
              activeTableRow.status == 4
          "
          size="mini"
          icon="el-icon-download"
          @click.native="handleDownload(activeTableRow)"
        >
          <span>导出</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 1"
          size="mini"
          icon="el-icon-folder-checked"
          @click.native="handleImport(activeTableRow)"
        >
          <span>导入</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status != 2 && activeTableRow.status != 9"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleUpdateStatus(activeTableRow, 9, '作废')"
        >
          <span>作废</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 8 || activeTableRow.status == 9"
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleUpdateStatus(activeTableRow, 0, '撤回')"
        >
          <span>撤回</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="activeTableRow.status == 4"
          size="mini"
          icon="el-icon-refresh"
          @click.native="handleUpdateStatus(activeTableRow, 2, '重新推送')"
        >
          <span>重新推送</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-tickets"
          @click.native="handleGetLog(activeTableRow)"
        >
          <span>操作日志</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu
      ref="headerMenu"
      :method="field_conf.function_method"
      @refresh="getList"
    />
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 导入模态框 -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      title="上传"
      width="800px"
    >
      <el-form
        ref="sendUpload"
        :rules="uploadrules"
        :model="uploadformdata"
        label-position="left"
        label-width="180px"
      >
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a
          >
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile
            v-trim
            v-if="dialogUploadVisible"
            id="logo"
            :files="uploadformdata.file_path"
            v-model="uploadformdata.file_path"
            :accepted-files="'.xlsx,.xls'"
            :max-files="1"
            :disabled="true"
            @changeFile="changeFile"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button
          :loading="submitLoading"
          type="primary"
          @click="submitFile"
        >确认</el-button
        >
      </div>
    </el-dialog>
    <FinishDetail
      ref="FinishDetail"
      :rowdata="activeTableRow"
      @handleGetList="handleGetList"
    />
    <Detail ref="Detail" :rowdata="activeTableRow" />
    <Import
      ref="Import"
      :formdata="importFormdata"
      @handleGetList="handleGetList"
    />
    <Edit ref="Edit" :rowdata="activeTableRow" @handleGetList="handleGetList" />
    <Log ref="log" :id="activeTableRow.id" />
  </div>
</template>
<script>
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetPreTransfer,
  PreTransferStatus,
  ExportPreTransferDeatil,
  UpdateStatus,
  ImportPreTransferDeatil,
  GetDocumentHistory,
  GetUserRoleByUserId,
  PreTransferApprovedCheck
} from '@/api/intelligentAllocation/transferBillList'
import { GetPreTransferWarningBigWarehouseList } from '@/api/intelligentAllocation/warningBillList'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import Log from './Log'
import FinishDetail from './FinishDetail'
import Detail from './Detail'
import Import from './Import'
import Edit from './Edit'
export default {
  name: 'TransferBillList',
  components: {
    Pagination,
    AdvancedSearch,
    Contextmenu,
    HeaderContextmenu,
    UploadFile,
    Log,
    FinishDetail,
    Detail,
    Import,
    Edit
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
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      dialogUploadVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        order_type: '1'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      actionType: 'create',
      uploadrules: {
        file_path: [
          { required: true, message: '请上传文件', trigger: 'change' }
        ]
      },
      uploadformdata: {},
      exampleFile:
        process.env.BASE_Download_API + 'Templates/运费对比模板.xlsx', // 下载模板地址
      submitLoading: false,
      stockinWarehouseList: [],
      stockoutWarehouseList: [],
      statusList: [],
      ordertypeList: [
        { name: '预调拨单号', value: '0' },
        { name: '调拨单号', value: '1' },
        { name: '出库单号', value: '2' },
        { name: '入库单号', value: '3' }
      ],
      status: null,
      multipleSelection: [],
      importFormdata: {},
      sta: ''
    }
  },
  computed: {
    formatStatusStyle(name) {
      return function(name) {
        let scene = ''
        for (let i = 0; i < this.statusList.length; i++) {
          const element = this.statusList[i]
          if (element.name == name) {
            scene = element.memo
          }
        }
        return scene !== '' ? scene : 'primary'
      }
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
    this.getList()
    this.getPermissionState()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.create_date) {
        this.listQuery.create_date_from = this.listQuery.create_date[0]
        this.listQuery.create_date_to = this.listQuery.create_date[1]
      } else {
        this.listQuery.create_date_from = ''
        this.listQuery.create_date_to = ''
      }
    },
    getPermissionState() {
      this.listLoading = true
      GetUserRoleByUserId().then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.sta = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 获取列表 GetUserRoleByUserId
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetPreTransfer(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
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
      GetPreTransferWarningBigWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.stockinWarehouseList = res.data.res_content
          this.stockoutWarehouseList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'PreTransferStatus' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
          this.statusList.unshift({ value: '', name: '全部状态' })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleGetList() {
      this.getList()
    },
    handleAdd() {
      this.actionType = 'create'
      this.$refs.AddTransferStore.handleOpen()
    },
    // 编辑
    handleGetEdit(row) {
      this.actionType = 'edit'
      this.rowid = row.id
      this.$refs.Edit.handleOpen()
    },
    // 详情
    handleGetDetail(row) {
      this.actionType = 'detail'
      this.rowid = row.id
      this.$refs.Detail.handleOpen()
    },
    // 已审核详情
    handleGetFinishDetail(row) {
      this.actionType = 'detail'
      this.rowid = row.id
      this.$refs.FinishDetail.handleOpen()
    },
    handleSelection(val, row) {
      if (val.length == 0) {
        this.multipleSelection = []
        return
      }
      if (row.status !== val[0].status) {
        this.$refs['table'].toggleRowSelection(row, false)
        return this.$message({
          type: 'error',
          message: '请选择状态一致数据进行批量操作',
          duration: '5000'
        })
      } else {
        this.multipleSelection = val
      }
      if (this.multipleSelection.length > 0) this.status = val[0].status
    },
    handleSelectionChangeAll(val) {
      let isAllTrue = true
      val.forEach(element => {
        if (element.status !== val[0].status) {
          isAllTrue = false
        }
      })
      if (isAllTrue) {
        this.multipleSelection = val
      } else {
        this.multipleSelection = []
        this.$refs['table'].clearSelection()
        return this.$message({
          type: 'error',
          message: '请选择状态一致数据进行批量操作',
          duration: '5000'
        })
      }
      if (this.multipleSelection.length > 0) this.status = val[0].status
    },
    // 导入
    handleImport() {
      this.$set(this.uploadformdata, 'file_path', '')
      this.dialogUploadVisible = true
    },
    changeFile(i) {
      this.$set(this.uploadformdata, 'file_path', i)
    },
    // 导入确认按钮
    submitFile() {
      this.$refs['sendUpload'].validate(valid => {
        if (valid) {
          this.submitLoading = true
          ImportPreTransferDeatil({
            file_path: this.uploadformdata.file_path,
            origin_order: { id: this.activeTableRow.id }
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.importFormdata = _.cloneDeep(this.activeTableRow)
              this.importFormdata.detail_list = res.data.res_content
              this.submitLoading = false
              this.dialogUploadVisible = false
              this.$refs.Import.handleOpen()
            } else {
              this.submitLoading = false
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    handleDownload(row) {
      ExportPreTransferDeatil(row).then(res => {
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

    /**
     * @description: 审核前前校验
     * @param {*} status
     * @return {*}
     */
    handleCheckUpdateStatus(activeTableRow) {
      const params = {
        id: activeTableRow.id
      }
      PreTransferApprovedCheck(params).then(response => {
        if (+response.data.res_status_code === 0) {
          const checkTradeStatusmsg = `${response.data.res_content}`
          if (response.data.res_content) {
            this.$alert(`<div style="text-algin:center;word-wrap: break-word;">${checkTradeStatusmsg}尚未确认，是否确定审核?</div>`, '提示', {
              customClass: 'msgBox',
              dangerouslyUseHTMLString: true,
              showConfirmButton: true,
              showCancelButton: true,
              cancelButtonText: '关闭'
            }).then(action => {
              this.handleUpdateStatus(activeTableRow, 2, '审核')
            }).catch(() => {})
          } else {
            this.handleUpdateStatus(activeTableRow, 2, '审核')
          }
        }
      })
    },

    // 改状态操作
    handleUpdateStatus(row, status, tiptool) {
      this.$confirm(`确定${tiptool}吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const myrow = _.cloneDeep(row)
          myrow.status = status
          UpdateStatus([myrow]).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.getList()
            } else if (response.data.res_status_code == 50000) {
              this.$alert(response.data.res_message, '推送失败', {
                confirmButtonText: '确定',
                callback: action => {
                  this.getList()
                }
              })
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
    // 批量改状态
    handleBatchUpdateStatus(status, tiptool) {
      const list = []
      this.multipleSelection.forEach(item => {
        const myrow = _.cloneDeep(item)
        myrow.status = status
        list.push(myrow)
      })
      this.$confirm(`确定${tiptool}吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          UpdateStatus(list).then(response => {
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
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 操作日志
    handleGetLog() {
      this.$refs.log.open()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.myfilter {
  /deep/.el-select .el-input {
    width: 110px;
    margin-left: 5px;
    margin-right: 5px;
  }
  /deep/.input-with-select .el-input-group__prepend {
    background-color: #fff;
  }
}
</style>
