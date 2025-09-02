<template>
  <div>
    <!-- 分销订单 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-model="listQuery.account_no" v-trim placeholder="请输入对账单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-input v-model="listQuery.trade_no" v-trim placeholder="请输入订单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-input v-model="listQuery.order_no" v-trim placeholder="请输入退换单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.invoice_status"
              filterable
              clearable
              placeholder="开票状态"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.blue_operation_status" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-select v-model="listQuery.company_code" :remote-method="remoteCompany" remote clearable class="filter-item" placeholder="请输入客商" filterable @keyup.enter.native="handleFilter">
              <el-option v-for="item in subjectOrCustomersList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
            <el-select
              v-model="listQuery.shop_no"
              filterable
              clearable
              placeholder="店铺"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.fx_account_application_shop" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-select
              v-model="listQuery.biz_type"
              filterable
              clearable
              placeholder="业务类型"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.erpa_customer_invoice_red_rush" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
            <el-date-picker
              v-model="listQuery.stockout_time_start"
              value-format="yyyy-MM-dd 00:00:00"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="发货时间开始"
              @keyup.enter.native="handleFilter"
            />
            <el-date-picker
              v-model="listQuery.stockout_time_end"
              value-format="yyyy-MM-dd 23:59:59"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="发货时间结束"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton">
            <el-button
              v-waves
              style="margin-left: 5px"
              type="primary"
              class="filter-item primary-btn hasIcon-btn"
              icon="el-icon-search"
              @click="handleFilter"
            />
            <el-button
              v-waves
              :disabled="!isDisabledApplyForInvoce"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              round
              @click="handleApplyForInvoice(0)"
            >申请开票</el-button>
            <el-button
              v-waves
              :disabled="!isDisabledApplyForInvoce"
              class="filter-item primary-btn hasIcon-btn"
              type="primary"
              round
              @click="handleApplyForInvoice(1)"
            >申请线下开票</el-button>
            <el-button
              v-waves
              :loading="exportFlag"
              icon="el-icon-download"
              class="filter-item hasIcon-btn"
              type="default"
              round
              @click="handleExport()"
            >导出</el-button>
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="tableHeight + 'px'"
          :selection="true"
          :select-init="selectInit"
          style="padding-top: 10px"
          @getSelectionData="handleSelectionChange"
          @refresh="getList"
        />

      </div>
    </div>

  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { GetBaseData } from '@/api/common'
import { exportBlob } from '@/utils/index'
import _ from 'lodash'
import {
  GetCompanyCode // 远程搜索
} from '@/api/distributionStatement/distributionStatementTableList'
import {
  CreateCheck // 申请开票/申请线下开票-逻辑校验
} from '@/api/distributionStatement/distributionStatementTableList'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'DistributionOrderListTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {},
      subjectOrCustomersList: [],
      multipleSelection: [],
      exportFlag: false

    }
  },
  computed: {
    isDisabledApplyForInvoce() {
      // 必须是同一店铺同一个客商才能去申请开票
      const isCanApply = this.multipleSelection.length > 0 && this.multipleSelection.every(selectedRow => selectedRow.company_code === this.multipleSelection[0].company_code && selectedRow.shop_no === this.multipleSelection[0].shop_no)
      return isCanApply
    }
  },

  watch: {
    // 监测变化
  },
  created() {
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.handleFilter()
  },

  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {
    // 方法
    exportBlob,
    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'InvoiceOrder',
        queryName: '',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'recon',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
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

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      GetBaseData({ codetypes: 'blue_operation_status,fx_account_application_shop,erpa_customer_invoice_red_rush' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    selectInit(row, index) {
      // 开票状态为未开 && invoice_app_id 为 null 的时候才允许勾选
      return row.trade_invoice_status === 0 && !row.invoice_id
    },

    /**
     * @description: 勾选
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 校验单据
     * @param {*} ids
     * @param {*} isOffline
     * @return {*}
     */
    async CreateCheck(ids, isOffline, invoiceFrom) {
      try {
        const res = await CreateCheck({ ids, isOffline, ...invoiceFrom })
        const { res_status_code, res_message } = res.data

        const statusHandlers = {
          '0': () => +res_status_code,
          '1': () => {
            this.$message.error(res_message)
            return +res_status_code
          },
          '50000': () => {
            this.$message.error(res_message)
            return +res_status_code
          },
          'default': () => {
            this.$message({
              type: 'error',
              message: res_message,
              duration: '5000'
            })
          }
        }

        return (statusHandlers[res_status_code] || statusHandlers['default'])()
      } catch (error) {
        this.$message.error(error.message)
      }
    },

    /**
     * @description: 申请开票
     * @return {*}
     */
    async handleApplyForInvoice(isOffline) {
      // Extract IDs and shop numbers from the selection
      const bussinessIds = this.multipleSelection.map(item => item.id).join(',')
      const shopNos = this.multipleSelection.map(item => item.shop_no).join(',')

      // Perform check and early exit if check fails
      const checkLinkPath = await this.CreateCheck(bussinessIds.split(','), isOffline, { invoiceFrom: 'FX' })
      if (checkLinkPath === 1 || checkLinkPath === 50000) return false

      // Construct query object
      const query = {
        ids: bussinessIds,
        t: Date.now(),
        isOffline,
        parent_t: this.$route.query.t,
        invoice_type: '001',
        backPath: 'distributionOrderListTableList',
        canEdit: ['143', '784', 'S0810', 'DP879', 'DP878'].some(no => shopNos.includes(no))
      }

      // Navigate to the invoice application path
      this.$router.push({ path: 'invoiceApplication', query })
    },

    /**
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyCode: _.debounce(async function(query) {
      try {
        const res = await GetCompanyCode({ keyword: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    async handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'recon',
        params: {
          DocModel: 'InvoiceOrder',
          queryName: '',
          Query,
          ...PageInfo
        }
      }
      try {
        const res = await Apis.ExportDocumentList(paramsObj)
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      } catch (err) {
        console.log(err)
      }
    }

  }
}
</script>
<style scoped lang="scss"></style>
