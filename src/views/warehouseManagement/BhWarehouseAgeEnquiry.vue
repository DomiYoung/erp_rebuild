<template>
  <div class="app-container">
    <el-form :inline="true" :model="listQuery" label-position="left" class="ageEnquiry" style="margin-bottom:10px">
      <el-form-item label="剩余效期">
        <el-select
          v-trim
          v-model="listQuery.effect"
          style="width: 120px;"
          placeholder="请选择剩余效期"
          clearable
          filterable
          @change="handleFilter"
          @keyup.enter.native="handleFilter">
          <el-option v-for="item in effectList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
      </el-form-item>
      <el-form-item label="库龄">
        <el-input
          v-trim
          v-model="listQuery.user_name"
          clearable
          filterable
          placeholder="开始时间"
          style="width: 200px;"
          @change="handleFilter"/>
      </el-form-item>

      <el-input
        v-trim
        v-model="listQuery.oak_spec_no"
        clearable
        filterable
        placeholder="请输入商品编码"
        style="width: 200px;"
        @change="handleFilter"/>
      <el-input
        v-trim
        v-model="listQuery.batchNo"
        clearable
        filterable
        placeholder="请输入批次号"
        style="width: 200px;"
        @change="handleFilter"/>
      <el-checkbox
        v-trim
        v-model="listQuery.compare_status"
        :true-label="0"
        :false-label="1"
        label="是否新品"
        @change="handleFilter"
        @keyup.enter.native="handleFilter"/>
      <span style="width:100px;">
        <el-tooltip content="新品定义：商品为首次入库且商品编码在30天内创建" placement="top" effect="light">
          <i class="el-icon-info"></i>
        </el-tooltip>
      </span>
      <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
      <el-button v-waves type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </el-form>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="1"
      :data="list"
      :height="height-50"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      class="lookTap"
      header-cell-class-name="headerstyle">
      <el-table-column label="商品编码" width="100" align="left" prop="oak_spec_no" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.oak_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品名" align="left" prop="goods_name" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="ASN号" width="100" align="left" prop="statu" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.statu }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批次号" align="left" prop="batchNo" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.batchNo }}</span>
        </template>
      </el-table-column>
      <el-table-column label="所在仓库" width="100" align="left" prop="warehouse_name" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存数量" width="100" align="right" prop="quantity" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.quantity }}</span>
        </template>
      </el-table-column>
      <el-table-column label="有效期" width="100" align="left" prop="update_time" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="生产日期" width="100" align="left" prop="update_time" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="条形码" width="110" align="left" prop="barcode" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库龄（天）" width="130" align="right" prop="barcodes" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.barcodes }}</span>
        </template>
      </el-table-column>
      <el-table-column label="最新出库日期" width="150" align="left" prop="occurrence_time" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.occurrence_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" width="130" align="left" prop="remark" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>

<script>
import { GetBhStockAgeList } from '@/api/warehouseManagement'
import waves from '@/directive/waves'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination'
export default {
  name: 'BhWarehouseAgeEnquiry',
  components: {
    Pagination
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
      total: 0,
      listQuery: {
        year: 2020,
        brand_code: 1,
        brand_name: 0
      },
      list: [],
      listLoading: false,
      effectList: []
    }
  },
  created() {
    // 获取信息
    this.getList()
  },
  methods: {
    parseTime,
    getList() {
      this.listLoading = true
      GetBhStockAgeList(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 查询
    handleFilter() {
      this.getList()
    },
    // 导出
    handleDownload() {}
  }
}
</script>
<style lang="scss" scoped>
.ageEnquiry{
  /deep/.el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
}
</style>
