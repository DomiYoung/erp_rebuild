<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.year_" :clearable="false" type="year" placeholder="年" value-format="yyyy" class="filter-item" style="width: 200px;"/>
      <el-select v-trim v-model="listQuery.type" clearable filterable placeholder="类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height*3/4"
      border
      fit
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="列名" sortable="custom" width="200" prop="item_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.item_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="一月" sortable="custom" prop="month1" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-01',scope.row)">{{ number_format(scope.row.month1,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="二月" sortable="custom" prop="month2" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-02',scope.row)"> {{ number_format(scope.row.month2,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="三月" sortable="custom" prop="month3" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-03',scope.row)">{{ number_format(scope.row.month3,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="四月" sortable="custom" prop="month4" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-04',scope.row)">{{ number_format(scope.row.month4,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="五月" sortable="custom" prop="month5" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-05',scope.row)">{{ number_format(scope.row.month5,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="六月" sortable="custom" prop="month6" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-06',scope.row)">{{ number_format(scope.row.month6,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="七月" sortable="custom" prop="month7" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-07',scope.row)">{{ number_format(scope.row.month7,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="八月" sortable="custom" prop="month8" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-08',scope.row)">{{ number_format(scope.row.month8,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="九月" sortable="custom" prop="month9" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-09',scope.row)">{{ number_format(scope.row.month9,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="十月" sortable="custom" prop="month10" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-10',scope.row)">{{ number_format(scope.row.month10,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="十一月" sortable="custom" prop="month11" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-11',scope.row)">{{ number_format(scope.row.month11,4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="十二月" sortable="custom" prop="month12" align="right">
        <template slot-scope="scope">
          <span class="cp underline" @click="openDetail(scope.$index,listQuery.year_+'-12',scope.row)">{{ number_format(scope.row.month12,4) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <div v-loading="listLoading">
      <div class="fz-m bold">
        <p>计算税金总额(调整前)：￥{{ number_format(sum_data.cal_tax_before_adjust,4) }}</p>
        <p>计算税金总额(调整后)：￥{{ number_format(sum_data.cal_tax_after_adjust,4) }}</p>
        <p>扣除本月计算值：￥ {{ number_format(sum_data.thism_cal,4) }}</p>
        <p>实际支付保宏税金：￥ {{ number_format(sum_data.actual_pay,4) }}</p>
        <p>累计未上传金额：￥ {{ number_format(sum_data.no_pay,4) }}</p>
      </div>
    </div>
    <el-dialog :title="'订单'" :visible.sync="dialogTableVisible" :append-to-body="true" width="50%">

      <el-button v-waves style="margin-bottom:20px" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-table
        v-loading="listLoading1"
        key="1"
        :data="detailList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        height="433"
        header-cell-class-name="headerstyle"
        @sort-change="sortChange1">
        <el-table-column label="店铺" sortable="custom" align="left" prop="shop_name">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预估税费" sortable="custom" align="right" prop="tax">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.tax,4) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="保宏上传实际税费" sortable="custom" align="right" prop="bh_tax">
          <template slot-scope="scope">
            <span> {{ number_format(scope.row.upload_tax,4) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="差异" sortable="custom" align="right" prop="diff">
          <template slot-scope="scope">
            <span v-if="scope.row.diff>0" style="color:red" class="bold"> {{ number_format(scope.row.diff,4) }}</span>
            <span v-if="scope.row.diff<=0" style="color:green" class="bold"> {{ number_format(scope.row.diff,4) }}</span>
          </template>
        </el-table-column>
      </el-table>

      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getDetailList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetBHTaxSum,
  GetBHTaxDetail,
  ExportShopTaxDetail
} from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'BhTaxStatistics',
  components: { Pagination },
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
        year_: parseTime(new Date().getTime(), '{y}'),
        type: '0'
      }, // 搜索条件
      list: [],
      sum_data: {},
      dialogTableVisible: false,
      listLoading1: true,
      detailList: [],
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      total1: 0,
      typeList: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    number_format,
    // 获取列表
    getList() {
      this.listLoading = true
      GetBHTaxSum(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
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
      GetBaseDataByCodetype({ codetype: 'tax_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.typeList = response.data.res_content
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
    sortChange1(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery1.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getDetailList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openDetail(index, time, row) {
      this.dialogTableVisible = true
      this.listQuery1.data_type = index + 1
      this.listQuery1.year_ = time
      this.listQuery1.page_no = 1
      this.listQuery1.type = row.type
      this.listLoading1 = true
      this.detailList = []
      this.getDetailList()
    },
    getDetailList() {
      this.listLoading1 = true
      GetBHTaxDetail(this.listQuery1).then(response => {
        this.listLoading1 = false
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content.data_list
          this.total1 = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleDownload() {
      ExportShopTaxDetail(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content.urlPath)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

