<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.mobile_no" placeholder="手机号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.address" placeholder="地址" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="open()">
      <svg-icon style="margin:0 10px 0 0" icon-class="documentation" />操作记录</el-button>
    </div>
    <el-alert
      style="margin-bottom: 20px;"
      title="白名单中的电话、地址可以绑定多个身份证"
      type="warning"/>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-80"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="白名单值" sortable="custom" prop="value" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.value }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remarks" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remarks }}</span>
        </template>
      </el-table-column>
      <el-table-column label="类型" sortable="custom" prop="type" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.type=='1'" type="primary">手机号</el-tag>
          <el-tag v-if="scope.row.type=='0'" type="primary">地址</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDel(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="新增">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="类型" prop="type">
          <el-select v-trim v-model="formdata.type" placeholder="请选择类型" filterable style="width: 100%;">
            <el-option v-for="item in type" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.type=='0'" label="地址" prop="address">
          <el-input v-trim v-model="formdata.address" placeholder="请输入地址"/>
        </el-form-item>
        <el-form-item v-if="formdata.type=='1'" label="手机号" prop="mobile_no">
          <el-input v-trim v-model="formdata.mobile_no" placeholder="请输入手机号"/>
        </el-form-item>
        <el-form-item label="申请备注" prop="remarks">
          <el-input v-trim v-model="formdata.remarks" type="textarea" autosize placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>

    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="操作记录">
      <el-table v-loading="listLoading2" :key="tableKey" :data="list2" stripe border fit highlight-current-row style="width: 100%;" height="400">
        <el-table-column label="序号" type="index" prop="id" align="center"/>
        <el-table-column label="操作员" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.operation_log }}</span>
          </template>
        </el-table-column>
        <el-table-column :formatter="parseTime" label="操作时间" align="left" prop="operation_date_time"/>
      </el-table>
      <pagination v-show="total2>0" :total="total2" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getHistory" />
    </el-dialog>

  </div>
</template>
<script>
import {
  GetWhiteList,
  AddToWhiteList,
  DeleteFromWhiteList,
  GetHistoryByOperation
} from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'WhiteList',
  components: { Pagination, Contextmenu },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      dialogFormVisible: false,
      type: [{ label: '手机号', value: '1' }, { label: '地址', value: '0' }],
      formdata: {
        address: '',
        mobile_no: ''
      },
      dialogTableVisible: false,
      listLoading2: true,
      listQuery2: {
        operation_name: 'white_list_tbl',
        page_size: 50,
        page_no: 1
      },
      list2: [],
      total2: 0
    }
  },
  computed: {
    rules: function() {
      const rules = {
        type: [
          {
            required: true,
            message: '请选择类型',
            trigger: 'blur'
          }
        ],
        address: [
          {
            required: true,
            message: '请输入地址',
            trigger: 'blur'
          }
        ],
        mobile_no: [
          {
            required: true,
            message: '请输入地址',
            trigger: 'blur'
          }
        ],
        remark: [
          {
            required: true,
            message: '请输入地址',
            trigger: 'blur'
          }
        ]
      }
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetWhiteList(this.listQuery).then(response => {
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
    getInfo() {},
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
    handleCreate() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, {})
    },
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          AddToWhiteList(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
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
        }
      })
    },
    handleDel(row) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        if (row.type == '1') {
          row.mobile_no = row.value
        } else if (row.type == '0') {
          row.address = row.value
        }
        DeleteFromWhiteList(row).then(response => {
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
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },
    open() {
      this.dialogTableVisible = true
      this.getHistory()
    },
    getHistory() {
      GetHistoryByOperation(this.listQuery2).then(response => {
        this.listLoading2 = false
        if (response.data.res_status_code == 0) {
          this.list2 = response.data.res_content.data_list
          this.total2 = response.data.res_content.total_count
          this.listQuery2.page_index = response.data.res_content.page_index
          this.listQuery2.total_pages = response.data.res_content.total_pages
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    parseTime(row, column) {
      if (column.property == 'operation_date_time') { return parseTime(row.operation_date_time) }
    }
  }
}
// {"search":[{"type":"input","placeholder":"手机号","model":"mobile_no"},{"type":"input","placeholder":"地址","model":"address"}],"add":{"show":false,"link":""},"table":[{"label":"白名单值","prop":"value","content":"value","type":"text"},{"label":"备注","prop":"remarks","content":"remarks","type":"text"},{"label":"类型","prop":"type","type":"tag","content":"type","enum":[{"type":"primary","status_code":"1","status":"手机号"},{"type":"primary","status_code":"0","status":"地址"}]}],"name":"whiteList","file":"system","pagesize":"20","port":"GetWhiteList"}
</script>

