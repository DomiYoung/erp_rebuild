<template>
  <div class="app-container padding-tabs newProductList ">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.spec_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="listQuery.month" type="month" placeholder="月份" value-format="yyyy-MM" class="filter-item" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.team" clearable filterable placeholder="小组" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in teamList" :key="item.name" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="linkTo">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="月份" sortable="custom" prop="month" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.month }}</span>
        </template>
      </el-table-column>
      <el-table-column label="小组" sortable="custom" prop="class_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.team }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" sortable="custom" prop="spec_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="500" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" sortable="custom" prop="create_user_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="center"/>
      <el-table-column label="更新人" sortable="custom" prop="update_user_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="更新时间" sortable="custom" prop="update_time" align="center"/>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="180" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button v-if="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')" type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">修改</el-button>
          <el-button v-if="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')" type="danger" size="mini" icon="el-icon-delete" @click="handleDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="checkPermission(['admin','developer'])||(checkPermission(['purchase-manager'])&&userinfo.team=='purchase_manager_cross')?false:true" size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :model="formdata" label-position="left" label-width="100px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="商品编码" prop="spec_no">
              <el-input v-trim :disabled="type==1?false:true" v-model="formdata.spec_no" type="text" placeholder="商品编码" @change="getGoodsDetail"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="商品名称" prop="goods_name">
              <el-input v-trim v-model="formdata.goods_name" type="text" disabled="disabled" placeholder="商品名称"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="小组" prop="team">
              <el-input v-trim v-model="formdata.team" type="text" disabled="disabled" placeholder="小组"/>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="考核月份" prop="month">
              <el-date-picker v-trim v-model="formdata.month" type="month" placeholder="考核月份" value-format="yyyy-MM"/>

            </el-form-item>
          </el-col>

        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetProductListByCondition,
  GetProductName,
  SaveProduct,
  DeleteProduct
} from '@/api/stockcontrol'
import checkPermission from '@/utils/permission' // 权限判断函数
import { GetBaseDataByCondition } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'NewProductList',
  components: { Pagination, Contextmenu },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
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
        direction: ''
      }, // 搜索条件
      list: [],
      teamList: [],
      dialogFormVisible: false,
      formdata: {},
      type: 1,
      userinfo: {}
    }
  },
  created() {
    // 获取信息
    this.userinfo = this.$store.getters.userinfo
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    checkPermission,
    // 获取列表
    getList() {
      this.listLoading = true
      GetProductListByCondition(this.listQuery).then(response => {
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
      GetBaseDataByCondition({
        code_type: 'purchase_team_group'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.teamList = response.data.res_content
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
    handleEdit(item) {
      this.dialogFormVisible = true
      this.type = 2
      this.formdata = Object.assign({}, item) // copy obj
    },
    // 跳转 todo
    linkTo() {
      this.dialogFormVisible = true
      this.type = 1
      this.formdata = Object.assign({}, {}) // copy obj
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    getGoodsDetail() {
      GetProductName({
        spec_no: this.formdata.spec_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.formdata,
            'goods_name',
            response.data.res_content[0].goods_name
          )
          this.$set(
            this.formdata,
            'team',
            response.data.res_content[0].class_name
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitApply() {
      this.formdata.type = this.type
      SaveProduct(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleDelete(item) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteProduct(item).then(response => {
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
// {"search":[{"type":"input","placeholder":"商品名称","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"datepicker","model":"month","placeholder":"月份"},{"type":"select","placeholder":"小组","model":"team","func":"GetBaseDataByCondition","data":"teamList","label":"name","value":"name"}],"add":{"show":true,"link":""},"table":[{"label":"月份","type":"text","prop":"month","content":"month"},{"prop":"team","label":"小组","type":"text","content":"team"},{"prop":"spec_no","label":"商家编码","content":"spec_no","type":"text"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"创建人","type":"text","prop":"create_user_name","content":"create_user_name"},{"label":"创建时间","type":"time","prop":"create_time","content":"create_time"},{"label":"更新人","type":"text","prop":"update_user_name","content":"update_user_name"},{"label":"更新时间","type":"time","prop":"update_time","content":"update_time"}],"name":"newProductList","file":"performance","pagesize":"50","port":"GetProductListByCondition"}
</script>

