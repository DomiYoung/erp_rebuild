<!-- 申请单-作废商品 -->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="作废商品" width="1000px" top="2vh">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="请输入商品编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="请输入商品名称" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button :disabled="!multipleSelection.length" class="primary-btn" type="primary" @click="handleSave">批量作废</el-button>
    </div>
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :selection="true"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :select-init="selectInit"
      height="72vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="cancel" slot-scope="scope">
        <el-button :disabled="!scope.row.unreferenced_num || list.length===1" @click="handleCancel(scope.row)">作废</el-button>
      </template>
    </CommonTable>

  </el-dialog>
</template>
<script>
import commonApi from '@/api/commonPage/commonList'
import Api from '@/api/purchaseSettlement/purchaseApplyForOrderList'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import { GetBrandList } from '@/api/common'
export default {
  name: 'PurchaseCancellationGoodsFor',
  components: {
    Pagination, CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 查询参数
    filter_query: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      list: Object.freeze([]),
      listLoading: false,
      dialogVisable: false,
      listQuery: {
        page_no: 1,
        page_size: 50
      },
      total: 0,
      multipleSelection: Object.freeze([]),
      brandList: Object.freeze([]),
      field_conf: {}
    }
  },
  methods: {
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery())
        this.getList()
      })
    },
    handleClose() {
      this.dialogVisable = false
    },
    GetBrandList(name) {
      GetBrandList({ brand_name: name, is_use: false }).then(res => {
        if (res.data.res_status_code === '0') {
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
    selectInit(row, index) {
      return (row.unreferenced_num !== 0 && this.list.length > 1)
    },
    // // 选中事件
    // handleSelectionChange(val) {
    //   this.multipleSelection = val
    // },
    clearQuery() {
      return {
        page_no: 1,
        page_size: 50
      }
    },
    // 作废
    cancelGoods(data, flag = 1) { // 1单个 2批量
      this.$confirm('确定作废?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Api.CanCellAtionDocument(data).then(res => {
            if (res.data.res_status_code === '0') {
              this.getList()
              this.$message({
                type: 'success',
                message: '作废成功'
              })
              if (flag === 2) {
                this.handleClose()
                this.$emit('refreshParentList', this.multipleSelection)
              }
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
        })
    },
    // 单个作废
    handleCancel(row) {
      this.cancelGoods([row])
    },
    // 批量作废
    handleSave() {
      if (this.multipleSelection.length === this.list.length) {
        return this.$message({
          type: 'error',
          message: '不能全部作废，至少保留一条'
        })
      }
      this.cancelGoods(this.multipleSelection, 2)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      const data = {
        params: {
          DocModel: 'PlannedOrder',
          queryname: 'PlannedOrderDetailsZF',
          Query: { ...this.listQuery, master_id: this.filter_query.master_id },
          ...this.listQuery
        }
      }
      const paramsObj = {
        module: 'erp',
        ...data
      }
      commonApi.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.list = res.data.res_content.data_list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getSelectionData(val) {
      this.multipleSelection = val
    },
    handleSelectionChangeAll(val) { this.multipleSelection = val }
  }
}
</script>

