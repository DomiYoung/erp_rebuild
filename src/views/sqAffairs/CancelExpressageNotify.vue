<!-- 旺店通库存调整单 -->
<template>
  <div class="app-container">
    <split-pane :min-percent="70" :default-percent="70" split="horizontal">
      <template slot="paneL">
        <div class="filter-container">
          <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
            <div slot="searchHeader" >
              <span class="filter-item">
                <el-date-picker
                  v-model="listQuery.time"
                  style="width: 250px;"
                  type="daterange"
                  unlink-panels
                  range-separator="-"
                  start-placeholder="创建日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                  @keyup.enter.native="handleFilter"/>
              </span>
              <el-select v-trim v-model="listQuery.shop_no" class="filter-item" clearable filterable placeholder="店铺" style="width: 180px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
              </el-select>
              <el-select v-trim v-model="listQuery.type" class="filter-item" clearable filterable placeholder="类型" style="width: 120px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-select v-trim v-model="listQuery.status" class="filter-item" clearable filterable placeholder="状态" style="width: 100px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
              <el-input v-model="listQuery.trade_no" placeholder="订单号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-input v-model="listQuery.reference_no" placeholder="商丘订单号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
              <el-input v-model="listQuery.logistics_no" placeholder="物流单号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
            </div>
            <div slot="searchButton" class="searchButton">
              <div>
                <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
                <el-button :disabled="!multipleSelection.length" class="filter-item" type="primary" @click="handleMultipleDelete">批量关闭</el-button>
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
              </div>
            </div>
            <div slot="searchList" class="searchList" >
              <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px"/>
            </div>
          </AdvancedSearch>
        </div>
        <div class="table-wrapper">
          <CommonTable
            ref="table"
            :list-query="listQuery"
            :selection="true"
            :total="total"
            :list="list"
            :offset-y="40"
            :field-conf="field_conf"
            :list-loading="listLoading"
            :select-init="selectInit"
            height="48vh"
            @refresh="getList"
            @select="handleSelection"
            @getSelectionData="handleGetSelectionData"
            @handleSelectionChangeAll="handleSelectionChangeAll"
            @rightMenuOperation="openMenu"
            @rowClick="rowClick">
            <template slot="status" slot-scope="scope">
              <tag :scene="changeType(scope.row)[1]">{{ changeType(scope.row)[0] }}</tag>
            </template>
          </CommonTable>
        </div>
        <Contextmenu ref="menu" :offset-y="40">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleAddRemark(activeTableRow)">
              <span>添加备注</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleGetRemark(activeTableRow)">
              <span>历史备注</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.status !== '30'" size="mini" icon="el-icon-edit" @click.native="handleDelete(activeTableRow)">
              <span>关闭</span>
            </el-dropdown-item>
            <el-dropdown-item size="mini" icon="el-icon-document">
              <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="bh_refund_intercept_tbl" />
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
      </template>
      <template slot="paneR">
        <CancelExpressageGoodsList ref="CancelExpressageGoodsList" :id="currentId"/>
      </template>
    </split-pane>
    <!-- 添加备注 -->
    <el-dialog :visible.sync="dialogRemarkVisible" :append-to-body="true" :close-on-click-modal="false" title="添加备注" width="480px">
      <el-form ref="remark" :model="remarkFormdata" :rules="remarkRules" label-width="13px">
        <el-row>
          <el-col :span="24">
            <el-form-item label=" " prop="remark">
              <el-input v-trim v-model="remarkFormdata.remark" :rows="6" type="textarea"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRemarkVisible = false">取消</el-button>
        <el-button :loading="addRemarkBtnLoading" type="primary" @click="submitAddRemark()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 历史备注 -->
    <el-dialog :visible.sync="dialogRemarkListVisible" :append-to-body="true" title="历史备注" width="60%">
      <div style="margin-bottom: 5px">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddRemark({id: currentId})">添加</el-button>
      </div>
      <el-table
        v-loading="remarkListLoading"
        ref="table"
        :key="tableKey"
        :data="remarkList"
        stripe
        row-key="id"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        height="400"
        class="tableStyle2"
        header-cell-class-name="headerstyle2">
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column label="备注" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="130" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.create_username }}</span>
            <span>{{ parseTime(scope.row.create_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
import { GetInterceptPageList, ExportInterceptList, GetRemarkHistoryById, AddRemark, CloseInterceptOrders } from '@/api/sqAffairs'
import { GetBaseDataByCodetype, GetShopList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import splitPane from 'vue-splitpane'
import CancelExpressageGoodsList from './components/CancelExpressageGoodsList'
import Log from '@/components/Log'

export default {
  name: 'CancelExpressageNotify',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, CommonTable, splitPane, CancelExpressageGoodsList, Log },
  directives: { waves },
  filters: {
    thousandsSep(num) {
      if (!num) return ''
      var str = num.toString()
      var reg = str.indexOf('.') > -1 ? /(\d)(?=(\d{3})+\.)/g : /(\d)(?=(?:\d{3})+$)/g
      return str.replace(reg, '$1,')
    }
  },
  props: {
    height: {
      type: Number,
      default: null
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        time: [],
        shop_no: '',
        type: '',
        status: '0',
        trade_no: '',
        reference_no: ''
      }, // 搜索条件
      list: Object.freeze([]),
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      multipleSelection: [],
      shopList: Object.freeze([]),
      typeList: Object.freeze([]),
      statusList: Object.freeze([]),
      dialogRemarkVisible: false,
      addRemarkBtnLoading: false,
      remarkFormdata: { remark: '' },
      remarkRules: {
        remark: [
          { required: true, message: '请填写备注', trrigger: 'blur' }
        ]
      },
      remarkListLoading: false,
      remarkList: Object.freeze([]),
      dialogRemarkListVisible: false,
      currentId: null
    }
  },
  mounted() {
    this.$set(this.listQuery, 'time', this.initQueryTime())
  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
  },
  methods: {
    initQueryTime() {
      const newDate = this.parseTime(new Date(), '{y}-{m}-{d}')
      let day1 = new Date()
      day1.setTime(day1.getTime() - 24 * 60 * 60 * 1000)
      day1 = this.parseTime(day1, '{y}-{m}-{d}')
      return [day1, newDate]
    },
    initListQuery() {
      if (this.listQuery.time) {
        this.listQuery.start_time = this.listQuery.time[0]
        this.listQuery.end_time = this.listQuery.time[1]
      } else {
        this.listQuery.start_time = ''
        this.listQuery.end_time = ''
      }
    },
    async getInfo() {
      // 店铺
      GetShopList().then(res => {
        if (res.data.res_status_code === '0') {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 拦截类型
      GetBaseDataByCodetype({ codetype: 'bh_refund_intercept_type' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.typeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 拦截件状态
      GetBaseDataByCodetype({ codetype: 'bh_refund_intercept_status' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取列表
    async getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      this.initListQuery()
      GetInterceptPageList({ ...this.listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.currentId = this.list[0] ? this.list[0].id : 0
          this.$nextTick(() => {
            this.$refs['CancelExpressageGoodsList'].handleFilter()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    changeType(row) {
      const returnVal = []
      this.statusList.forEach(element => {
        if (element.value == row.status) {
          returnVal.push(element.name)
          returnVal.push(element.style_label)
        }
      })
      return returnVal
    },
    // 添加备注
    handleAddRemark(row) {
      this.dialogRemarkVisible = true
      this.$nextTick(() => {
        this.$refs['remark'].clearValidate()
        this.$set(this.remarkFormdata, 'id', row.id)
        this.$set(this.remarkFormdata, 'remark', '')
      })
    },
    // 添加备注submit
    submitAddRemark() {
      this.$refs['remark'].validate(valid => {
        if (valid) {
          this.addRemarkBtnLoading = true
          AddRemark(this.remarkFormdata).then(response => {
            this.addRemarkBtnLoading = false
            this.dialogRemarkVisible = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.getList()
              if (this.dialogRemarkListVisible) {
                this.getRemarkList(this.currentId)
              }
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 历史备注
    handleGetRemark(row) {
      this.dialogRemarkListVisible = true
      this.currentId = row.id
      this.$nextTick(() => {
        this.getRemarkList(this.currentId)
      })
    },
    getRemarkList(id) {
      this.remarkListLoading = true
      GetRemarkHistoryById({ id }).then(response => {
        this.remarkListLoading = false
        if (response.data.res_status_code === '0') {
          this.remarkList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    handleMultipleDelete() {
      this.$confirm('确定关闭?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const idList = []
        this.multipleSelection.forEach(item => {
          idList.push(item.id)
        })
        CloseInterceptOrders(idList).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '关闭成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    handleDelete(row) {
      this.$confirm('确定关闭?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        CloseInterceptOrders([row.id]).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '关闭成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    selectInit(row) {
      return row.status !== '30'
    },
    handleSelection(val, row) {
      this.multipleSelection = val
    },
    handleGetSelectionData(val) {
      this.multipleSelection = val
    },
    handleSelectionChangeAll(val) {
      this.multipleSelection = val
    },
    statusFitler(value) {
      let label = ''
      this.status_list.forEach(element => {
        if (value === element.value) {
          label = element.name
        }
      })
      return label
    },
    statusStyleFitler(value) {
      let style = ''
      this.status_list.forEach(element => {
        if (value === element.value) {
          style = element.memo
        }
      })
      return style
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleExport() {
      this.initListQuery()
      ExportInterceptList(this.listQuery).then(res => {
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
    // 单击行
    rowClick({ row }) {
      this.currentId = row.id
      this.$nextTick(() => {
        this.$refs['CancelExpressageGoodsList'].handleFilter()
      })
    },
    // 右键表头
    openMenu(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime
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
.table-wrapper{
  height: calc(100% - 90px);
}
.components-container {
  position: relative;
  height: 100vh;
}
.el-table a {
  color: #027DB4;
  text-decoration: underline;
}
</style>
