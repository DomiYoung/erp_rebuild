<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.account_no" clearable filterable placeholder="账户" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in accountList" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.price_is_0" :true-label="1" :false-label="0" label="价格为0"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      fit
      :height="height"
      stripe 
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="结算帐号" sortable="custom" prop="account_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" sortable="custom" width="400" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="价格" sortable="custom" prop="price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" sortable="custom" prop="create_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="更新时间" sortable="custom" prop="update_time" align="left"/>
      <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="left"/>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="40%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="结算帐号" prop="account_name">
              <el-select v-trim v-model="formdata.account_no" :disabled="type=='create'?false:true" clearable placeholder="结算帐号" style="width: 100%;" class="filter-item" @change="changeWarehouse">
                <el-option v-for="item in accountList" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" :disabled="type=='create'?false:true" clearable placeholder="仓库" style="width: 100%;" class="filter-item">
                <el-option v-for="item in selfWarehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="商品编码" prop="goods_no">
              <el-input v-trim :disabled="type=='create'?false:true" v-model="formdata.goods_no" placeholder="商品编码"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="价格" prop="price">
              <el-input v-trim :disabled="checkPermissionByMeta('isPriceDisable',this.$route.meta.page_functions)==='9'?false:true" v-model="formdata.price" placeholder="价格"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" placeholder="备注"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyAccountList,
  GetUnspecifiedGoodsList,
  AddSpecialSettleRecord
} from '@/api/warehouse'
import { GetWarehouseList, GetSelfWarehouseListByAccount } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'IndependentWarehouseSettlementPrice',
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
        direction: '',
        price_type: 'special_settle'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {},
      rules: {
        account_no: [
          { required: true, message: '请填写结算帐号', trigger: 'change' }
        ],
        warehouse_no: [
          { required: true, message: '请填写仓库', trigger: 'change' }
        ],
        goods_no: [
          { required: true, message: '请填写商品编码', trigger: 'change' }
        ],
        price: [{ required: true, message: '请填写价格', trigger: 'change' }],
        remark: [{ required: true, message: '请填写备注', trigger: 'change' }]
      },
      accountList: [],
      warehouseList: [],
      selfWarehouseList: []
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
    // 获取列表
    getList() {
      this.listLoading = true
      GetUnspecifiedGoodsList(this.listQuery).then(response => {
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
      GetAgencyAccountList().then(response => {
        if (response.data.res_status_code == 0) {
          this.accountList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeWarehouse() {
      GetSelfWarehouseListByAccount({
        account_no: this.formdata.account_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.selfWarehouseList = response.data.res_content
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
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {})
      this.dialogFormVisible = true
      this.formdata.price = 0
      this.type = 'create'
      this.$nextTick(() => {
        if (this.accountList.length > 0) {
          this.$set(this.formdata, 'account_no', this.accountList[0].account_no)
        }
        if (this.selfWarehouseList.length > 0) {
          this.$set(this.formdata, 'warehouse_no', this.selfWarehouseList[0].warehouse_no)
        }
        this.$refs['ruleForm'].clearValidate()
      })
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow)
      this.dialogFormVisible = true
      this.type = 'edit'
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          const formdata = Object.assign({}, this.formdata)
          if (this.type == 'create') {
            formdata.is_add = 1
          } else {
            formdata.is_add = 0
          }
          formdata.price_type = 'special_settle'
          AddSpecialSettleRecord(formdata).then(response => {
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
        } else {
          return false
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'update_time') return parseTime(row.update_time)
      if (column.property == 'create_time') return parseTime(row.create_time)
    },
    checkPermissionByMeta
  }
}
</script>

