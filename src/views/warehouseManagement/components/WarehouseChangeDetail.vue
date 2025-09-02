<template>
  <div class="app-tab-container">
    <div class="filter-container">
      <el-date-picker
        v-trim
        v-model="listQuery.from_date"
        type="date"
        placeholder="开始日期"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <span style="line-height: 28px;vertical-align: top;">-</span>
      <el-date-picker
        v-trim
        v-model="listQuery.to_date"
        type="date"
        placeholder="结束日期"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <el-select
        v-trim
        v-model="listQuery.brand_zdtype"
        clearable
        filterable
        placeholder="总代/非总代"
        style="width: 200px;"
        class="filter-item"
        @change="handleFilter">
        <el-option v-for="item in brand_zdtype" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.classname"
        clearable
        filterable
        placeholder="采购人"
        style="width: 200px;"
        class="filter-item"
        @change="handleFilter">
        <el-option v-for="item in classname" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.oak_spec_no"
        class="filter-item"
        clearable
        filterable
        placeholder="请输入商品编码"
        style="width: 200px;"
        @keyup.enter.native="handleFilter"
        @change="handleFilter"/>
      <el-button v-waves type="primary" class="filter-item" icon="el-icon-search" @click="handleFilter">查询</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="1"
      :data="list"
      :height="height-50"
      element-loading-text="数据加载中，大概需要4-6S，请耐心等待"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="商品编码" align="left" width="100" prop="oak_spec_no" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.oak_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" prop="goods_name" width="650" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="保宏OMS出入库" width="300" prop="bh_stock_out_num" align="left" sortable>
        <template slot-scope="scope">
          <span>总出库：{{ scope.row.bh_stock_out_num }}</span>
          <span style="display:block">总入库：{{ scope.row.bh_stock_in_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通出入库" align="left" prop="wdt_stock_out_num" sortable>
        <template slot-scope="scope">
          <span>总出库：{{ scope.row.wdt_stock_out_num }}</span>
          <span style="display:block">总入库：{{ scope.row.wdt_stock_in_num }}</span>
        </template>
      </el-table-column>

    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :before-close="handleBeforeClose"
      :close-on-click-modal="false"
      :visible.sync="dialogTableVisibleN"
      :title="titleName"
      :append-to-body="true"
      width="1600px"
      top="10vh"
      custom-class="inventory">
      <OutInWarehouse
        ref="OutInWarehouse"
        :detail-obj="detailObj"
        :flag="titleId"
        @handleCloseByAefund="handleCloseByAefund"/>
    </el-dialog>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>

<script>
import { GetBhWtdStockChangeDetail } from '@/api/warehouseManagement'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves'
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination'
import Contextmenu from '@/components/Contextmenu'
import OutInWarehouse from './OutInWarehouse'
export default {
  name: 'DailyInventoryComparison',
  components: { Pagination, Contextmenu, OutInWarehouse },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dialogTableVisibleN: false,
      total: 0,
      tableKey: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        oak_spec_no: '',
        from_date: parseTime(
          new Date(new Date().getTime() - 7 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        to_date: parseTime(
          new Date(new Date().getTime() - 1 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        )
      },
      list: [],
      listLoading: false,
      detailObj: {},
      titleName: '',
      detailLoading: false,
      titleId: null, // 区分新增，修改，查看
      brand_zdtype: [
        { label: '总代', value: 'ZD' },
        { label: '非总代', value: 'FZD' }
      ],
      classname: []
    }
  },
  created() {
    // 获取信息
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'purchase_team_group_qhyl' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.classname = response.data.res_content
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
      GetBhWtdStockChangeDetail(this.listQuery).then((res) => {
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleDetail(row) {
      this.detailObj = Object.assign({}, row)
      this.detailObj.from_date = this.listQuery.from_date
      this.detailObj.to_date = this.listQuery.to_date
      this.titleId = 5
      this.titleName = `出入库单详情:${
        '【' + this.detailObj.oak_spec_no + '】' + this.detailObj.goods_name
      }`
      this.dialogTableVisibleN = true
    },
    clearData() {
      this.$refs.OutInWarehouse.bhListQuery.src_order_type = ''
      this.$refs.OutInWarehouse.bhListQuery.src_order_no = ''
      this.$refs.OutInWarehouse.wdtListQuery.src_order_no = ''
      this.$refs.OutInWarehouse.wdtListQuery.type = ''
    },
    // 弹框关闭前
    handleBeforeClose() {
      this.dialogTableVisibleN = false
      this.clearData()
    },
    handleCloseByAefund() {
      this.dialogTableVisibleN = false
      this.clearData()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
