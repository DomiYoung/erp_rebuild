<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-24 10:15:08
 * @LastEditors: WangQi
 * @LastEditTime: 2023-09-13 15:49:49
-->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="添加商品" width="950px" top="10vh">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <SupplierTemplate v-if="refType=='PurchaseApplyForOrderDetail'" :logistics-id-prop.sync="listQuery.provider_id" :logistics-no-prop.sync="listQuery.provider_no" :ten-data-flag="false" :distinguish="2" class="inline-block wth_150" />
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入商品编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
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
      <el-table-column label="商品编码" align="left" width="150" prop="wdt_spec_no"/>
      <el-table-column label="商品名称" align="left" prop="goods_name" />
    </el-table>
    <pagination v-show="total>0" :total="total" :small="true" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- <div slot="footer" class="dialog-footer">
      <el-button @click="dialogVisable = false">取消</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">确认</el-button>
    </div> -->
  </el-dialog>
</template>
<script>
import Api from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import returnApi from '@/api/purchaseSettlement/purchaseRefundOrder'
import { deepClone } from '@/utils/index'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import { GetBrandList } from '@/api/common'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
export default {
  name: 'AddGoods',
  components: {
    Pagination,
    SupplierTemplate
  },
  directives: {
    waves
  },
  props: {
    // 过滤明细列表
    filter_lists: {
      type: Array,
      default: () => []
    },
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    },
    // 引用类型
    refType: {
      type: String,
      default: ''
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
      queryList: [],
      detailApiList: {
        '0': Api.GetGoodsSupplyPriceList,
        '1': returnApi.GetReturnSkuPageList
      }

    }
  },
  methods: {
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery(), this.filter_query)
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
      const listQuery = deepClone(this.listQuery)
      let type = ''
      if (this.refType === 'RefundOrderDetail') {
        type = '1'
        delete listQuery.filter_list
      } else {
        delete listQuery.provider_no
        type = '0'
      }
      this.detailApiList[type](listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          this.list = data_list
          this.total = total_count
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
