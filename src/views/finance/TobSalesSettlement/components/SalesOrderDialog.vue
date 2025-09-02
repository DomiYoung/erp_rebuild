<template>
  <el-dialog :visible.sync="dialogVisable" :close-on-click-modal="false" :append-to-body="true" title="选择销售订单" width="1200px" top="20vh">
    <div class="filter-container">
      <el-input v-model.trim="listQuery.src_tid" placeholder="采购订单号" clearable class="wth_200 filter-item" @keyup.enter.native="handleFilter" />
      <span class="filter-item">
        <el-date-picker
          v-model="listQuery.settlement_date_range"
          type="daterange"
          unlink-panels
          range-separator="-"
          value-format="yyyy-MM-dd"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
          class="wth_200"
        />
      </span>
      <el-select
        v-model="listQuery.shop_no"
        class="wth_200 filter-item"
        placeholder="请选择"
        filterable
        disabled
        clearable
      >
        <el-option v-for="item in shopTblBillList" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-button v-waves class="primary-btn filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
    </div>
    <div class="mg_bom_10">
      <el-button>已选择{{ multipleSelection.length }}/{{ total }}</el-button>
      <el-button class="primary-btn" type="primary" @click="handleSave">批量添加</el-button>
    </div>
    <el-row>
      <el-col :span="24">
        <CommonTable
          ref="table"
          :list-query="listQuery"
          :selection="true"
          :total="total"
          :list="list"
          :field-conf="field_conf"
          :list-loading="listLoading"
          height="45vh"
          @refresh="getList"
          @getSelectionData="handleSelectionChange"
        />
      </el-col>
    </el-row>
  </el-dialog>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { deepClone } from '@/utils/index'
import waves from '@/directive/waves'
import commonListApis from '@/api/commonPage/commonList.js'
export default {
  name: 'AddProductDialog',
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      total: 0,
      listQuery: {},
      dialogVisable: false,
      multipleSelection: [],
      list: [],
      field_conf: {},
      listLoading: false,
      shopTblBillList: []
    }
  },
  created() {
    this.GetShopTblBillList()
  },
  methods: {
    deepClone,

    /**
     * @description: 获取店铺下拉数据源
     * @param {*} query
     * @return {*}
     */
    async GetShopTblBillList() {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'DropDownList',
          queryName: 'jd_shop_bill',
          Query: {},
          ...PageInfo
        }
        const paramsObj = {
          module: 'nc',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.shopTblBillList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    },

    /**
     * @description: 打开添加商品弹框
     * @param {type} data - 主表数据
     * @return {type}
     */
    openDialog(data) {
      const { settlement_date_range, shop_no, filter_ids, current_delete_ids } = data
      const listQuery = {
        page_no: 1,
        page_size: 50,
        shop_no,
        settlement_date_range,
        filter_ids,
        current_delete_ids
      }
      this.$set(this, 'listQuery', listQuery)
      this.dialogVisable = true
      this.getList()
    },

    /**
     * @description: 查询初始化
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 查询物料列表数据
     * @param {type}
     * @return {type}
     */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 处理日期函数 handleDateRangeChange
      const { settlement_date_range } = listQuery
      if (settlement_date_range) {
        listQuery.start_date = settlement_date_range[0]
        listQuery.end_date = settlement_date_range[1]
      } else {
        listQuery.start_date = ''
        listQuery.end_date = ''
      }
      // 删除 settlement_date_range
      delete listQuery.settlement_date_range
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'JDShopSettlement',
        queryName: 'GetJdSalesRefundOrderList',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
     * @description: 勾选数据
     * @param {*} selection
     * @return {*}
     */
    handleSelectionChange(selection) {
      this.multipleSelection = selection
    },

    /**
     * @description: 批量添加
     * @param {*}
     * @return {*}
     */
    handleSave() {
      this.dialogVisable = false
      this.$emit('getSalesOrderData', this.multipleSelection)
    }

  }
}
</script>
