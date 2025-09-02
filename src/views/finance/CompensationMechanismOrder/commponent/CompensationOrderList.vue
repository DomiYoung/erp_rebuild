<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container margin_container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.shop_no"
            placeholder="请选择店铺"
            class="filter-item"
            clearable
            style="width: 150px;"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-input v-trim v-model="listQuery.src_order_no" placeholder="订单号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.src_tid" placeholder="原始订单" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.settlement_year_month"
            type="month"
            placeholder="指定结算月份"
            clearable
            value-format="yyyy-MM"
            filterable
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter" />
          <!-- <el-input v-trim v-model="listQuery.trade_memo" placeholder="结算状态" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
          <el-select
            v-trim
            v-model="listQuery.settlement_status"
            placeholder="结算状态"
            class="filter-item"
            clearable
            style="width: 150px;"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in settlementList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.adjust_reason" placeholder="调整原因" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>

        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <span class="filter-item hasIcon-btn">
            <el-button v-waves :loading="confirmLoading" round type="primary" @click="handleCancleForceSettlement()">取消强制结算</el-button>
            <el-button v-waves :loading="exportFlag" round icon="el-icon-download" @click="handleExport">导出</el-button>
          </span>

        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="130px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" placeholder="请选择仓库" clearable filterable style="width: 250px;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12"/>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="下单时间起" prop="trade_time_begin">
                  <el-date-picker
                    v-trim
                    v-model="listQuery.trade_time_begin"
                    type="date"
                    clearable
                    filterable
                    style="width: 250px;"
                    unlink-panels
                    range-separator="-"
                    format="yyyy - MM - dd "
                    value-format="yyyy-MM-dd"
                    placeholder="下单时间起"
                    @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="下单时间止" prop="trade_time_end">
                  <el-date-picker v-trim v-model="listQuery.trade_time_end" type="date" style="width: 250px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="下单时间止" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="出库时间起" prop="consign_time_begin">
                  <el-date-picker v-trim v-model="listQuery.consign_time_begin" type="date" style="width: 250px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="出库时间起" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="出库时间止" prop="consign_time_end">
                  <el-date-picker v-trim v-model="listQuery.consign_time_end" type="date" style="width: 250px;" unlink-panels range-separator="-" format="yyyy - MM - dd " value-format="yyyy-MM-dd" placeholder="出库时间止" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="NC推送时间起" prop="process_date_begin">
                  <el-date-picker v-trim v-model="listQuery.process_date_begin" type="date" style="width: 250px;" format="yyyy - MM - dd " value-format="yyyy-MM-dd" unlink-panels range-separator="-" placeholder="NC推送时间起" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="NC推送时间止" prop="process_date_end">
                  <el-date-picker v-trim v-model="listQuery.process_date_end" type="date" style="width: 250px;" format="yyyy - MM - dd " value-format="yyyy-MM-dd" unlink-panels range-separator="-" placeholder="NC推送时间止" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>

          </el-form>
        </div>

      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :selection="true"
        :total="total"
        :select-init="selectInit"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @getSelectionData="getSelectionData"
        @refresh="getList"
      />
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import {
  // GetBaseDataByCodetype, // 公用接口
  GetShopByClearingShop,
  GetWarehouseList,
  GetBaseDataByCodetype
} from '@/api/common'
import {
  GetCompensateOrderModel,
  CancleForceSettlement,
  ExportGetCompensateOrder
} from '@/api/finance'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'CompensationOrderList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        trade_time_begin: '',
        trade_time_end: '',
        consign_time_begin: '',
        consign_time_end: '',
        process_date_begin: '',
        process_date_end: '',
        settlement_year_month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          '{y}-{m}'
        )
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      shopList: [],
      warehouseList: [],
      multipleSelection: [],
      settlementList: [],
      confirmLoading: false,
      exportFlag: false
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.getInfo()
    this.handleFilter()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      GetCompensateOrderModel(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    async getInfo() {
      // 结算店铺
      GetShopByClearingShop({
        shop_type: 'Cshop,Tmall',
        is_use: true,
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await this.handleGetBaseDataByCodetype('compensate_order_status', 'settlementList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    selectInit(row, index) {
      return true
    },
    getSelectionData(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    handleCancleForceSettlement() {
      if (this.multipleSelection.length === 0) {
        return this.$message({
          type: 'error',
          message: '请先勾选要取消强制结算的数据',
          duration: '2000'
        })
      }
      const statusFlag = this.multipleSelection.every(item => {
        // eslint-disable-next-line eqeqeq
        return item.settlement_status === 1
      })
      console.log(statusFlag)
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: '仅结算状态为“待结算”的订单，可以取消强制结算',
          duration: '2000'
        })
      }
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.updateSubmit(id_list)
    },

    updateSubmit(id_list) {
      this.$confirm('确定取消强制结算吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.confirmLoading = true
          CancleForceSettlement(id_list).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '取消强制结算成功'
              })
              this.confirmLoading = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    // 导出
    handleExport() {
      this.exportFlag = true
      ExportGetCompensateOrder(this.listQuery).then(res => {
        this.exportFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.margin_container{
  margin-top: 10px;
}
</style>
