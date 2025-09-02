<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加商品" width="950px" top="10vh">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" class="filter-item" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入商品编码" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <el-table
      v-loading="listLoading"
      id="goodDetail"
      ref="table"
      :key="999"
      :data="list"
      class="tableStyle2"
      border
      fit
      stripe
      highlight-current-row
      header-cell-class-name="headerstyle2"
      height="500"
      row-key="wdt_spec_no"
      @selection-change="handleSelectionChange">
      <el-table-column :reserve-selection="true" label="  " align="center" width="40" prop="index" type="selection"/>
      <el-table-column label="商品编码" align="center" width="150" >
        <template slot-scope="scope">
          <el-tooltip :content="scope.row.tag_content" class="item" effect="dark" placement="top-start">
            <i v-if="scope.row.tag_content" class="el-icon-warning" ></i>
          </el-tooltip>
          {{ scope.row.wdt_spec_no }}
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" prop="goods_name" />
      <el-table-column label="品牌" align="left" prop="brand_name" />
    </el-table>
    <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisable = false">取消</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">确认</el-button>
    </div>
  </el-dialog>
</template>
<script>
// import Api from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import { GetBrandList } from '@/api/common'
import {
  GetProductInfoList
} from '@/api/CFDAManagement'
export default {
  name: 'AddGoods',
  components: {
    Pagination
  },
  directives: {
    waves
  },
  props: {
    filter_lists: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      list: [],
      listLoading: false,
      dialogVisable: false,
      listQuery: {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists
      },
      total: 0,
      multipleSelection: [],
      brandList: [],
      queryList: []
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'total', 0)
      this.$set(this, 'multipleSelection', [])
      this.$nextTick(() => {
        this.$refs.table && this.$refs.table.clearSelection()
      })
    },
    GetBrandList(name) {
      GetBrandList({ ...this.queryList, brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandList(query)
      } else {
        this.brandList = []
      }
    },
    // 选中事件
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    clearQuery() {
      return {
        page_no: 1,
        page_size: 50,
        filter_list: this.filter_lists || []
      }
    },
    handleSave() {
      this.dialogVisable = false
      this.$emit('getGoodsData', this.multipleSelection)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      // const params = {
      //   page_no: this.listQuery.page_no,
      //   page_size: this.listQuery.page_size,
      //   filter_list: this.filter_lists
      // }
      this.listQuery.filter_list = this.filter_lists
      GetProductInfoList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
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
