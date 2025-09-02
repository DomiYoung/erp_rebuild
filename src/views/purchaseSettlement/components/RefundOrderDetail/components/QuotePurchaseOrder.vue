<!-- 引用入库单 -->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="引用入库单" width="1400px">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.warehouse_no" class="wth_150" clearable placeholder="入库仓库">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.order_no" placeholder="采购入库单号" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="物料编码" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="物料名称" clearable class="wth_150" @keyup.enter.native="handleFilter" />
      <span>
        <el-date-picker
          v-model="listQuery.stockin_time"
          type="daterange"
          value-format="yyyy-MM-dd"
          range-separator="——"
          style="width: 230px;"
          start-placeholder="入库开始时间"
          end-placeholder="入库结束时间"/>
      </span>

      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button :disabled="!multipleSelection.length" class="primary-btn" type="primary" @click="handleSave">批量引用</el-button>
    </div>
    <CommonTable
      ref="table1"
      :list-query="listQuery"
      :selection="true"
      :total="total"
      :list="list"
      :field-conf="field_conf"
      :list-loading="listLoading"
      row-key="purchase_no"
      height="600"
      @refresh="getList"
      @getSelectionData="getSelectionData"/>

  </el-dialog>
</template>
<script>
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import commonApi from '@/api/commonPage/commonList'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'QuotePurchaseOrder',
  components: {
    Pagination, CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 主表带过来的查询参数
    recordData: {
      type: Object,
      default: () => {}
    },
    purchaseType:{
      type:Number,
      default:null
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
        stockin_time: []
      },
      total: 0,
      multipleSelection: [],
      field_conf: {},
      warehouseList: [],
      docModel: 'PurchaseReturn',
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      Api.GetPurchaseWarehouseList({
        is_defective_goods: 1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.dialogVisable = true
      this.$set(this, 'list', [])
      this.$set(this, 'multipleSelection', [])
      this.$nextTick(() => {
        this.listQuery = Object.assign(this.clearQuery())
        this.$set(this.listQuery, 'warehouse_no', this.recordData.warehouse_no)
        this.getList()
        const mainTable = this.$refs['table1'].$refs['table']
        mainTable.clearSelection()
      })
    },
    handleClose() {
      this.dialogVisable = false
    },
    clearQuery() {
      return {
        page_no: 1,
        page_size: 50
      }
    },
    // 批量引用
    handleSave() {
      this.dialogVisable = false
      this.$emit('addPurchaseOrder', this.multipleSelection)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      if (this.listQuery.stockin_time && this.listQuery.stockin_time.length > 0) {
        this.listQuery.stockin_time_start = this.listQuery.stockin_time[0]
        this.listQuery.stockin_time_end = this.listQuery.stockin_time[1] + ' 23:59:59'
      } else {
        this.listQuery.stockin_time_start = ''
        this.listQuery.stockin_time_end = ''
      }
      const { company_no, provider_no, currency_code } = this.recordData
      const stockin_detail_ids = this.getStockinDetaiIds()

      this.listLoading = true
      const data = {
        module: 'erp',
        params: {
          DocModel: this.docModel,
          queryname: this.purchaseType === 4 ? 'TransferStockinYYGetPageList' :'PurchaseStockinYYGetPageList',
          Query: { ...this.listQuery, company_no, provider_no, currency_code, stockin_detail_ids },
          ...this.listQuery
        }
      }
      commonApi.GetDocumentPageList(data).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    getStockinDetaiIds() {
      const checkList = []
      this.recordData.detail_list && this.recordData.detail_list.forEach(item => {
        checkList.push(item.stockin_detail_id)
      })
      return checkList.join(',')
    },

    getSelectionData(val) {
      this.multipleSelection = val
    }

  }
}
</script>

