<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.warehouse_no"
        filterable
        placeholder="仓库"
        style="width: 200px;"
        class="filter-item"
        @change="handleFilter">
        <el-option
          v-for="item in logisticsList"
          :key="item.warehouse_no"
          :label="item.warehouse_name"
          :value="item.warehouse_no"/>
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.city_name"
        placeholder="省市区"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-trim
        v-model="listQuery.stop_status"
        filterable
        placeholder="停/启用"
        style="width: 200px;"
        class="filter-item"
        @change="handleFilter">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-date-picker
        v-trim
        v-model="listQuery.from_date"
        type="date"
        placeholder="停运开始时间"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <span style="line-height: 28px;vertical-align: top;">-</span>
      <el-date-picker
        v-trim
        v-model="listQuery.to_date"
        type="date"
        placeholder="停运结束时间"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="open()">
      <svg-icon style="margin:0 10px 0 0" icon-class="documentation" />操作记录</el-button>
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
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="仓库" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="省市区" prop="city_name" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.city_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="街道" prop="street_name" width="100px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.street_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名" prop="goods_name" width="300" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="停运开始时间" prop="start_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.start_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="停运结束时间" prop="end_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.end_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="停启用标志" prop="end_time" width="100px" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.stop_status=='0'" type="primary">启用</el-tag>
          <el-tag v-if="scope.row.stop_status=='1'" type="primary">停用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="remark" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="create_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" prop="create_user_name" width="100px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" prop="update_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" prop="update_user_name" width="100px" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="handleStatus(activeTableRow)">
          <span>{{ this.activeTableRow.stop_status=='0'?'停用':'启用' }}</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-tickets">
          <Log :id="activeTableRow.id" title="操作日志" show-type="text" type="AddLogisticsStopArea" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="dialogStatus=='0'?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="150px">
        <el-form-item label="仓库" prop="warehouse_no">
          <el-select v-trim v-model="formdata.warehouse_no" placeholder="请选择仓库" filterable style="width: 100%;">
            <el-option
              v-for="item in logisticsList"
              :key="item.warehouse_no"
              :label="item.warehouse_name"
              :value="item.warehouse_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="省市区" prop="city_name">
          <el-input v-trim v-model="formdata.city_name" placeholder="请输入省市区"/>
        </el-form-item>
        <el-form-item label="街道" prop="street_name">
          <el-input v-trim v-model="formdata.street_name" placeholder="请输入街道名"/>
        </el-form-item>
        <el-form-item label="商品名" prop="goods_name">
          <el-input v-trim v-model="formdata.goods_name" placeholder="请输入商品名(例如：防晒喷雾，压力罐)"/>
        </el-form-item>
        <el-form-item label="停用时间范围" prop="time">
          <el-date-picker
            v-trim
            v-model="formdata.time"
            type="datetimerange"
            unlink-panels
            value-format="yyyy-MM-dd HH:mm:ss"
            range-separator="至"
            style="vertical-align: middle;"
            start-placeholder="停用开始时间"
            end-placeholder="停用结束时间"/>
        </el-form-item>
        <el-form-item label="申请备注" prop="remark">
          <el-input v-trim :rows="3" v-model="formdata.remark" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="dialogStatus=='0'?submitApply():EditApply()">保存</el-button>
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
        <el-table-column label="操作时间" align="left" prop="operation_date_time">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.operation_date_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total2>0" :total="total2" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getHistory" />
    </el-dialog>
  </div>
</template>

<script>
import {
  QueryLogisticsStopAreaList, // list
  AddLogisticsStopArea, // 新增
  UpdateLogisticsStopArea, // 修改
  SetLogisticsStopArea, // 停启用
  // DeleteLogisticsStopArea, // 删除
  GetHistoryByOperation, // 历史记录
  GetLogisticsStopWarehouseList // 仓库
} from '@/api/system'
import Log from '@/components/Log'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'LogisticsList',
  components: { Pagination, Contextmenu, Log },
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
      total: 0,
      dialogFormVisible: false,
      dialogTableVisible: false,
      listLoading: true, // 加载loading
      listLoading2: true,
      listQuery: {
        page_size: 50,
        page_no: 1, // 搜索条件
        stop_status: ''
      },
      list: [],
      statusList: [
        {
          value: '-1',
          name: '全部（停/启用）'
        },
        {
          value: '0',
          name: '启用'
        },
        {
          value: '1',
          name: '停用'
        }
      ],
      formdata: {},
      logisticsList: [],
      dialogStatus: 0, // 0新增，1修改
      activeTableRow: {},
      list2: [],
      total2: 0,
      dialogTableVisible: false,
      listLoading2: true,
      listQuery2: {
        operation_name: 'AddLogisticsStopArea',
        page_size: 50,
        page_no: 1
      }
    }
  },
  computed: {
    rules: function() {
      const rules = {
        warehouse_no: [
          {
            required: true,
            message: '请选择仓库',
            trigger: 'change'
          }
        ],
        city_name: [
          {
            required: true,
            message: '请输入省市区',
            trigger: 'blur'
          }
        ]
      }
      return rules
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
  },
  methods: {
    parseTime,
    getInfo() {
      GetLogisticsStopWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.logisticsList = response.data.res_content
          this.$set(this.listQuery, 'stop_status', this.statusList[1].value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      QueryLogisticsStopAreaList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading = false
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
    // 新增
    handleCreate() {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, {})
      this.dialogStatus = 0
      this.$nextTick(() => {
        this.$refs['table'].clearValidate()
      })
    },
    // 删除
    // handleDel(row) {
    //   const item = Object.assign({}, row)
    //   DeleteLogisticsStopArea({
    //     id: item.id,
    //     warehouse_no: item.warehouse_no,
    //     city_name: item.city_name,
    //     street_name: item.street_name,
    //     goods_name: item.goods_name,
    //     start_time: item.start_time,
    //     end_time: item.end_time,
    //     stop_status: item.stop_status,
    //     remark: item.remark
    //   }).then(response => {
    //     if (response.data.res_status_code == 0) {
    //       this.$message({
    //         type: 'success',
    //         message: '操作成功'
    //       })
    //       this.getList()
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: response.data.res_message
    //       })
    //     }
    //   })
    // },
    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          if (this.formdata.time && this.formdata.time.length > 0) {
            formdata.start_time = this.formdata.time[0]
            formdata.end_time = this.formdata.time[1]
          } else {
            formdata.start_time = ''
            formdata.end_time = ''
          }
          AddLogisticsStopArea(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.getList()
              // 重置表单验证
              this.$nextTick(() => {
                this.$refs['table'].clearValidate()
              })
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
    // 修改
    handleEdit(row) {
      this.formdata = Object.assign({}, row)
      this.dialogFormVisible = true
      this.dialogStatus = 1
    },
    EditApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          if (this.formdata.time && this.formdata.time.length > 0) {
            formdata.start_time = this.formdata.time[0]
            formdata.end_time = this.formdata.time[1]
          } else {
            formdata.start_time = ''
            formdata.end_time = ''
          }
          UpdateLogisticsStopArea({
            id: formdata.id,
            warehouse_no: formdata.warehouse_no,
            city_name: formdata.city_name,
            street_name: formdata.street_name,
            goods_name: formdata.goods_name,
            start_time: formdata.start_time,
            end_time: formdata.end_time,
            remark: formdata.remark
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.getList()
              // 重置表单验证
              this.$nextTick(() => {
                this.$refs['table'].clearValidate()
              })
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
    // 停启用
    handleStatus(row) {
      const item = Object.assign({}, row)
      if (item.stop_status == 0) {
        item.stop_status = 1
      } else if (item.stop_status == 1) {
        item.stop_status = 0
      }
      SetLogisticsStopAreaStopStatus({
        id: item.id,
        warehouse_no: item.warehouse_no,
        city_name: item.city_name,
        street_name: item.street_name,
        goods_name: item.goods_name,
        start_time: item.start_time,
        end_time: item.end_time,
        stop_status: item.stop_status,
        remark: item.remark
      }).then(response => {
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
