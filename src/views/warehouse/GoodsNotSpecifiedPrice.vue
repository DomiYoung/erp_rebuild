<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.goods_no" placeholder=" 商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse_no" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.consign_date" type="date" placeholder="发货日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.price_type" clearable filterable placeholder="价格类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in allocate_price_type" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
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
      <el-table-column :show-overflow-tooltip="true" label="商品名称" sortable="custom" prop="goods_no" align="center" width="350">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="组合装编码" sortable="custom" prop="suite_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.suite_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算账户" sortable="custom" prop="account_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.account_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货日期" sortable="custom" prop="consign_date" align="center"/>
      <el-table-column label="价格类型" sortable="custom" prop="price_type" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="center"/>
      <el-table-column label="最后更新人" sortable="custom" prop="create_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="更新时间" sortable="custom" prop="update_time" align="center"/>
      <el-table-column label="价格" sortable="custom" prop="price" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.price }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>维护金额</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" title="维护金额" width="600px">
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right">
        <el-form-item label="金额" prop="price" label-width="80px">
          <el-input
            v-trim
            v-model="ruleForm.price"
            type="input"
            placeholder="请输入金额"/>
          <p style="font-size:12px;color:#aaa;margin:0">
          <i class="el-icon-info" ></i> 如果确实不与对方结算，金额改为0.0001</p>
        </el-form-item>
        <el-form-item label="备注" prop="remark" label-width="80px">
          <el-input
            v-trim
            :rows="3"
            v-model="ruleForm.remark"
            type="textarea"
            placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { GetUnspecifiedGoodsList, UpdateUnspecifiedGoods } from '@/api/account'
import { GetBaseDataByCodetype } from '@/api/common' // 价格类型
import { GetUserIndependentWarehouse } from '@/api/warehouse' // 仓库
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import _ from 'lodash'
export default {
  name: 'GoodsNotSpecifiedPrice',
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
      dialogVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      warehouse_no: [],
      allocate_price_type: [],
      ruleForm: {
        price: '',
        remark: ''
      },
      rules: {
        price: [{ required: true, message: '请输入价格', trigger: 'blur' }],
        remark: [{ required: true, message: '请输入备注', trigger: 'blur' }]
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
      GetUserIndependentWarehouse().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_no = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'allocate_product_price' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.allocate_price_type = response.data.res_content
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    handleLink(row) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        this.ruleForm = _.cloneDeep(row)
      })
    },
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          UpdateUnspecifiedGoods(this.ruleForm).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogVisible = false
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
        } else {
          return false
        }
      })
    }
  }
}
</script>

