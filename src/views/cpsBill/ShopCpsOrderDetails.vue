<template>
  <!-- 店铺CPS订单明细 -->
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.platform"
            filterable
            placeholder="店铺平台"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
            @change="getShopCompanyListByPlatform(1)"
          >
            <el-option
              v-for="item in baseInfo.celeb_cps_platform"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.shop_no"
            filterable
            clearable
            placeholder="店铺名称"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shopname"
              :value="item.shop_no"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.account_company"
            clearable
            filterable
            placeholder="店铺主体"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in companyList"
              :key="item.account_company"
              :label="item.account_company"
              :value="item.account_company"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.nick_name"
            clearable
            placeholder="红人昵称"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.promoter_id"
            clearable
            placeholder="推广账号"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.promoter_nick_name"
            clearable
            placeholder="推广账号昵称"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.settlement_company_name"
            clearable
            placeholder="结算公司主体"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker v-trim v-model="listQuery.order_settlement_time" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="订单结算时间起" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.order_settlement_time_end" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="订单结算时间止" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" style="margin-left:10px">
          <el-button
            v-waves
            :loading="listLoading"
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-button
            v-waves
            :loading="downloadLoading"
            class="filter-item"
            type="primary"
            icon="el-icon-download"
            @click="handleDownload"
          >导出</el-button
          >
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="140px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="账号性质" prop="account_nature">
                  <el-select v-trim v-model="listQuery.account_nature" class="filter-item w100" clearable placeholder="账号性质" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.celeb_cps_account_nature" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="推广来源" prop="promote_source">
                  <el-input v-trim v-model="listQuery.promote_source" class="filter-item w100" clearable placeholder="推广来源" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="团长昵称" prop="leader_name">
                  <el-input v-trim v-model="listQuery.leader_name" class="filter-item w100" clearable placeholder="团长昵称" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="平台商品名称" prop="product_name">
                  <el-input v-trim v-model="listQuery.product_name" class="filter-item w100" clearable placeholder="平台商品名称" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="原始订单号" prop="src_tid">
                  <el-input v-trim v-model="listQuery.src_tid" class="filter-item w100" clearable placeholder="原始订单号" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="原始子订单号" prop="src_oid">
                  <el-input v-trim v-model="listQuery.src_oid" class="filter-item w100" clearable placeholder="原始子订单号" @keyup.enter.native="handleFilter"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="订单创建时间起" prop="order_create_time">
                  <el-date-picker v-trim v-model="listQuery.order_create_time" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="订单创建时间起" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="订单创建时间止" prop="order_create_time_end">
                  <el-date-picker v-trim v-model="listQuery.order_create_time_end" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="订单创建时间止" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="订单支付时间起" prop="order_pay_time">
                  <el-date-picker v-trim v-model="listQuery.order_pay_time" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="订单支付时间起" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="订单支付时间止" prop="order_pay_time_end">
                  <el-date-picker v-trim v-model="listQuery.order_pay_time_end" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="订单支付时间止" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="确认收货时间起" prop="confirm_receipt_time">
                  <el-date-picker v-trim v-model="listQuery.confirm_receipt_time" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="确认收货时间起" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="确认收货时间止" prop="confirm_receipt_time_end">
                  <el-date-picker v-trim v-model="listQuery.confirm_receipt_time_end" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="确认收货时间止" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="最后维权完成时间起" prop="weiquan_complete_time">
                  <el-date-picker v-trim v-model="listQuery.weiquan_complete_time" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="最后维权完成时间起" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="最后维权完成时间止" prop="weiquan_complete_time_end">
                  <el-date-picker v-trim v-model="listQuery.weiquan_complete_time_end" value-format="yyyy-MM-dd" class="filter-item w100" style="vertical-align: middle;" type="date" placeholder="最后维权完成时间止" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :summary-method="summaryMethod"
      height="72vh"
      @refresh="getList"
    />
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import {
  GetCPSOrderDetailnfo,
  ExportCPSOrderDetailInfo,
  GetShopCompanyList
} from '@/api/cpsBill'
import waves from '@/directive/waves' // Waves directive
import { parseTime, addClac, deepClone, number_format } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
var date = new Date()
var year = date.getFullYear()
var month = date.getMonth()
export default {
  name: 'ShopCpsOrderDetails',
  components: {
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      baseInfo: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      downloadLoading: false,
      shopList: [],
      companyList: []
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    if (this.$route.query.id) {
      this.$set(this.listQuery, 'master_id', this.$route.query.id)
      const query = this.$route.query.listQuery
      this.$set(this.listQuery, 'platform', query.platform)
      this.getList()
    } else {
      this.$set(this.listQuery, 'platform', 'tb')
    }
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    deepClone,
    parseTime,
    addClac,
    number_format,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      if (!this.$route.query.id && (!this.listQuery.order_settlement_time || !this.listQuery.order_settlement_time_end)) {
        return this.$message.error('请填写完整订单结算起止时间')
      }
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetCPSOrderDetailnfo({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'celeb_cps_platform,celeb_cps_account_nature,is_celeb_match,is_company_match'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getShopCompanyListByPlatform(0) // 获取店铺名称下拉列表
      this.getShopCompanyListByPlatform(1) // 获取店铺主体下拉列表
    },
    getShopCompanyListByPlatform(type) {
      this.$set(this.listQuery, 'shop_no', '')
      GetShopCompanyList({
        platform: this.listQuery.platform,
        is_linkage: type
      }).then(res => {
        this.downloadLoading = false
        if (+res.data.res_status_code === 0) {
          const list = res.data.res_content
          type === 1 ? this.shopList = list : this.companyList = list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.listQuery.master_id = null
      this.getList()
    },
    // 总计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['deal_amount'] = data.map(item => Number(item['deal_amount'])) // 订单成交金额
      values['refund_deal_amount'] = data.map(item => Number(item['refund_deal_amount'])) // 售后退款金额
      values['actual_deal_amount'] = data.map(item => Number(item['actual_deal_amount'])) // 实际成交金额
      values['sales_service_amount'] = data.map(item => Number(item['sales_service_amount'])) // 销售服务费
      values['refund_sales_service_amount'] = data.map(item => Number(item['refund_sales_service_amount'])) // 退回销售服务费
      values['actual_sales_service_amount'] = data.map(item => Number(item['actual_sales_service_amount'])) // 实际销售服务费
      values['service_amount'] = data.map(item => Number(item['service_amount'])) // 团长服务费
      values['refund_service_amount'] = data.map(item => Number(item['refund_service_amount'])) // 退回团长服务费
      values['actual_service_amount'] = data.map(item => Number(item['actual_service_amount'])) // 实际服务费
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'deal_amount':
            sums[index] = this.number_format(this.sum(values['deal_amount']))
            break
          case 'refund_deal_amount':
            sums[index] = this.number_format(this.sum(values['refund_deal_amount']))
            break
          case 'actual_deal_amount':
            sums[index] = this.number_format(this.sum(values['actual_deal_amount']))
            break
          case 'sales_service_amount':
            sums[index] = this.number_format(this.sum(values['sales_service_amount']))
            break
          case 'refund_sales_service_amount':
            sums[index] = this.number_format(this.sum(values['refund_sales_service_amount']))
            break
          case 'service_amount':
            sums[index] = this.number_format(this.sum(values['service_amount']))
            break
          case 'refund_service_amount':
            sums[index] = this.number_format(this.sum(values['refund_service_amount']))
            break
          case 'actual_sales_service_amount':
            sums[index] = this.number_format(this.sum(values['actual_sales_service_amount']))
            break
          case 'actual_service_amount':
            sums[index] = this.number_format(this.sum(values['actual_service_amount']))
            break
          default:
            break
        }
      })

      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 导出
    handleDownload() {
      this.downloadLoading = true
      const params = Object.assign({}, this.listQuery)
      ExportCPSOrderDetailInfo({
        ...params
      }).then(res => {
        this.downloadLoading = false
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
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
<style lang="scss" scoped>
.spantext {
  color: #027db4;
}
</style>
