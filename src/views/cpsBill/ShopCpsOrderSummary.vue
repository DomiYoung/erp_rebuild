<template>
  <!-- 店铺CPS订单汇总 -->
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
          <el-date-picker v-trim v-model="listQuery.begin_month" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="订单结算时间起" @keyup.enter.native="handleFilter" />
          <el-date-picker v-trim v-model="listQuery.end_month" value-format="yyyy-MM-dd" class="filter-item" style="width: 150px;vertical-align: middle;" type="date" placeholder="订单结算时间止" @keyup.enter.native="handleFilter" />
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
                <el-form-item label="是否匹配红人" prop="is_celeb_match">
                  <el-select v-trim v-model="listQuery.is_celeb_match" class="filter-item w100" clearable placeholder="是否匹配红人" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.is_celeb_match" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否匹配红人公司" prop="is_company_match">
                  <el-select v-trim v-model="listQuery.is_company_match" class="filter-item w100" clearable placeholder="是否匹配红人公司" filterable @keyup.enter.native="handleFilter">
                    <el-option v-for="item in baseInfo.is_company_match" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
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
      @rightMenuOperation="rightMenuOperation"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-view"
          @click.native="handleOpenDetail(activeTableRow)"
        >
          <span>查看订单明细</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import {
  GetShopCPSSummaryInfo,
  ExportShopCPSSummaryInfo,
  GetShopCompanyList
} from '@/api/cpsBill'
import waves from '@/directive/waves' // Waves directive
import { parseTime, addClac, deepClone, number_format } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
var date = new Date()
var year = date.getFullYear()
var month = date.getMonth()
export default {
  name: 'ShopCpsOrderSummary',
  components: {
    AdvancedSearch,
    Contextmenu,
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
        direction: '',
        platform: 'tb',
        shop_name: '',
        shop_main_body: '',
        nick_name: '',
        promoter_id: '',
        promoter_nick_name: '',
        settlement_company_name: '',
        begin_month: parseTime(new Date(year, month - 1, 1), '{y}-{m}-{d}'),
        end_month: parseTime(new Date(year, month, 0), '{y}-{m}-{d}'),
        account_nature: '',
        is_celeb_match: '',
        is_company_match: ''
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
    this.getList()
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
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      if (!this.listQuery.begin_month || !this.listQuery.end_month) {
        return this.$message.error('请填写完整订单结算起止时间')
      }
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      GetShopCPSSummaryInfo({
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
      this.getList()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    // 总计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_deal_amount'] = data.map(item => Number(item['actual_deal_amount'])) // 实际成交金额
      values['actual_sales_service_amount'] = data.map(item => Number(item['actual_sales_service_amount'])) // 实际销售服务费
      values['actual_service_amount'] = data.map(item => Number(item['actual_service_amount'])) // 实际服务费
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'actual_deal_amount':
            sums[index] = this.number_format(this.sum(values['actual_deal_amount']))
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
      ExportShopCPSSummaryInfo({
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
    },
    // 详情
    handleOpenDetail(row) {
      this.$router.push({
        path: 'shopCpsOrderDetails',
        query: {
          id: row.ids,
          t: +new Date(),
          listQuery: this.listQuery,
          parent_t: this.$route.query.t,
          backUrl: 'shopCpsOrderSummary'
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
