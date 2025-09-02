<!-- 新增采购单-引用申请单 -->
<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="引用采购申请单" width="1300px" top="2vh">
    <div class="filter-container">
      <span>
        <el-date-picker
          v-model="listQuery.plannedTime"
          type="daterange"
          value-format="yyyy-MM-dd"
          range-separator="——"
          style="width: 230px;"
          start-placeholder="计划采购时间起"
          end-placeholder="计划采购时间始"/>
      </span>
      <el-select v-trim v-model="listQuery.brand_code" :remote-method="remoteBrand" clearable style="width: 150px;" placeholder="品牌" remote filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.provider_id"
        :remote-method="remoteMethodCust"
        clearable
        filterable
        remote
        reserve-keyword
        style="width: 120px;"
        placeholder="请选择供应商">
        <el-option v-for="item in logistics_company_custList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable style="width: 100px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.planned_no" placeholder="申请单号" clearable style="width: 100px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="商品编码" clearable style="width: 100px;" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable style="width: 120px;" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button :disabled="!multipleSelection.length" class="primary-btn" type="primary" @click="handleSave">批量引用</el-button>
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
      <template slot="handle" slot-scope="scope">
        <el-button @click="handleAddGoods(scope.row)">引用</el-button>
      </template>
    </CommonTable>
  </el-dialog>
</template>
<script>
import commonApi from '@/api/commonPage/commonList'
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import { getWarehouseList } from '@/utils/purchaseSettlement'
import {
  GetLogisticsCompanyByCondition
} from '@/api/stockcontrol'
import Pagination from '@/components/Pagination'
import waves from '@/directive/waves'
import CommonTable from '@/components/CommonTable'
import { GetBrandList } from '@/api/common'
import { cloneDeep } from 'lodash'
export default {
  name: 'AddApplyGoodsFor',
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
        page_size: 50,
        plannedTime: []
      },
      total: 0,
      multipleSelection: Object.freeze([]),
      brandList: Object.freeze([]),
      field_conf: {},
      warehouseList: Object.freeze([]),
      logistics_company_custList: Object.freeze([])
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
    },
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
    //! 供应商的远程搜索
    remoteMethodCust(query) {
      if (query !== '') {
        this.loadingCust = true
        const params = {
          provider_name: query
        }
        if (this.distinguish === 1) {
          params.is_forwarder = 1
        } else {
          params.is_purchase = 1
        }
        GetLogisticsCompanyByCondition(params).then(res => {
          if (res.data.res_status_code == 0) {
            this.loadingCust = false
            const arr = res.data.res_content.data_list
            this.logistics_company_custList = [...arr]
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        if (this.tenDataFlag) {
          this.handleLogCust() // 默认10条数据
        }
      }
    },
    selectInit(row) {
      // return (row.unreferenced_num !== 0 && this.list.length > 1)
      return true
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
    // 引用
    addApplyGoods(data, flag = 1) { // 1单个 2批量
      const detailList = cloneDeep(this.filter_query.checkList)
      detailList.map(item => {
        item.discount = Number((item.discount / 100).toFixed(2))
      })
      const params = {
        NewChoicePlanneds: data,
        OriginalPurchaseDetails: detailList
      }
      Api.MappingCGPlannedDetails(params).then(data).then(res => {
        if (res.data.res_status_code === '0') {
          this.$emit('addApplyGoods', res.data.res_content)
          // if (flag === 1) this.getList()
          if (flag === 2) {
            this.handleClose()
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 单个引用
    handleAddGoods(row) {
      this.listLoading = true
      this.addApplyGoods([row], 1)
    },
    // 批量引用
    handleSave() {
      this.addApplyGoods(this.multipleSelection, 2)
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getCheckids() {
      const checkList = []
      this.filter_query.checkList && this.filter_query.checkList.forEach(item => {
        item['CGPlanedOrderDetails'] && item['CGPlanedOrderDetails'].forEach(record => {
          checkList.push(record.id)
        })
      })
      return checkList.join(',')
    },
    getList() {
      if (this.listQuery.plannedTime && this.listQuery.plannedTime.length > 0) {
        this.listQuery.planned_cg_time_start = this.listQuery.plannedTime[0]
        this.listQuery.planned_cg_time_end = this.listQuery.plannedTime[1]
      } else {
        this.listQuery.planned_cg_time_start = ''
        this.listQuery.planned_cg_time_end = ''
      }

      this.listLoading = true
      const checkids = this.getCheckids()
      const data = {
        params: {
          DocModel: 'PlannedOrder',
          queryname: 'PlannedOrderDetailsYY',
          Query: { ...this.listQuery, currency_code: this.filter_query.currency_code, company_nc_org_no: this.filter_query.company_nc_org_no, checkids },
          ...this.listQuery
        }
      }
      commonApi.GetDocumentPageList(data).then(res => {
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

