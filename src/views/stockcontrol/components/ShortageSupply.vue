<template>
  <div class="shortageSupply">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.brand_name" placeholder="品牌名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim v-model="listQuery.isIncludeSubWarehouse" :true-label="1" :false-label="0" label="包含代发独立仓" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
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
      <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌名称" sortable="custom" prop="brand_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="保宏仓可发库存" sortable="custom" prop="bh_avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.bh_avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="保宏仓30日销量" sortable="custom" prop="bh_thirtydays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.bh_thirtydays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Joe仓库存" sortable="custom" prop="joe_stock_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.joe_stock_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Joe仓30日销量" sortable="custom" prop="joe_thirtydays_sales_num_nopromotion" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.joe_thirtydays_sales_num_nopromotion }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注日期" sortable="custom" prop="update_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleRemark(activeTableRow)">
          <span>备注</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="备注" width="500px">
      <el-form ref="send" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="商品编号" prop="goods_no">
          <el-input v-trim v-model="formdata.goods_no" placeholder="商品编号" disabled/>
        </el-form-item>
        <el-form-item label="商品名称" prop="goods_name">
          <el-input v-trim v-model="formdata.goods_name" placeholder="商品名称" disabled/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :rows="3" v-model="formdata.remark" placeholder="备注" type="textarea"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetShortageSupplyPageList,
  OperateCompareSaleNumForBH_JOE,
  ExportShortageSupplyPageList // 导出
} from '@/api/stockcontrol'
import waves from '@/directive/waves' // Waves directive
// import checkPermission from "@/utils/permission"; // 权限判断函数
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ShortageSupply',
  components: { Pagination, Contextmenu },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: 0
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
        isIncludeSubWarehouse: 0
      }, // 搜索条件
      list: [],
      dialogFormVisible: false,
      activeTableRow: {},
      formdata: {}
    }
  },
  created() {
    // 获取信息
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    parseTime,
    getList() {
      this.listLoading = true
      GetShortageSupplyPageList(this.listQuery).then(response => {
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
    // 备注
    handleRemark(row) {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, row)
    },
    // 备注确定
    submitApply() {
      console.log(this.formdata)
      OperateCompareSaleNumForBH_JOE(
        this.formdata
      ).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.dialogFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 导出
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      ExportShortageSupplyPageList(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }

}
</script>

<style scoped>

</style>
