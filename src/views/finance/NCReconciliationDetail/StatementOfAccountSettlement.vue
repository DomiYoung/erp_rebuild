<!-- 结算数据 -->
<template>
  <div class="app-container">
    <div v-if="isShowTips" class="tipsContainer flex_between_start filter-item">
      <div><i class="el-icon-warning" style="font-size: 28px;"></i></div>
      <div>
        <p class="explain bold">对账说明</p>
        <p class="fz-s">仅统计已发货订单结算数据；若未发货，异常处理后以账单金额结算，也会统计。即：发货/退款/应收均为0，有实收</p>
      </div>
      <div><i class="el-icon-close iconClose cp" @click="isShowTips=false"></i></div>
    </div>
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker v-trim v-model="create_date" :picker-options="pickerOptions" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" format="yyyy-MM-dd" range-separator="——" start-placeholder="发货日期起" end-placeholder="结束日期"/>
            <el-date-picker v-trim v-model="receive_date" :picker-options="pickerOptions" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" format="yyyy-MM-dd" range-separator="——" start-placeholder="签收日期起" end-placeholder="结束日期"/>
            <el-date-picker v-trim v-model="adjust_date" :picker-options="pickerOptions" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" format="yyyy-MM-dd" range-separator="——" start-placeholder="调账日期起" end-placeholder="结束日期"/>
          </span>
          <el-select v-trim v-model="listQuery.account_no" class="filter-item" style="width: 130px;" filterable clearable placeholder="对象">
            <el-option v-for="item in account_list" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.sales_channel" class="filter-item" style="width: 130px;" filterable clearable placeholder="渠道">
            <el-option v-for="item in salesChannelList" :key="item" :label="item" :value="item"/>
          </el-select>
          <el-select v-trim v-model="listQuery.status" class="filter-item" style="width: 130px;" filterable clearable placeholder="状态">
            <el-option v-for="item in dealwithStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable filterable style="width: 150px; " class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton1">
          <el-button icon="el-icon-search" type="primary" class="filter-item" @click="handleFilter"/>
          <el-button class="filter-item" style="margin-left:5px" @click="handleReset()" >重置</el-button>
        </div>

        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="130px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="公司主体" prop=" org_code">
                  <el-select v-trim v-model="listQuery.org_code" placeholder="请选择仓库" clearable filterable style="width: 250px;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in companyList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select v-trim v-model="listQuery.warehouse_no" placeholder="请选择仓库" clearable filterable style="width: 250px;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>

          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :list-query="listQuery" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" >
      <template slot="status_name" slot-scope="slotProps">
        <tag :scene="statusStyleFitler(slotProps.row.status_name)">{{ slotProps.row.status_name }}</tag>
      </template>

    </CommonTable>

  </div>
</template>
<script>
import { getNCdataList, GetSalesChannelList, GetCompany } from '@/api/financialStatement/financialStatement'
import { GetBaseDataByCodetype, GetWarehouseList } from '@/api/common'
import { GetAccountList } from '@/api/account'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { parseTime } from '@/utils/index'

const days = new Date(new Date().getFullYear(), new Date().getMonth(), 0)
// 发货时间：默认T-2月至上月底；日期跨度不超过3个月
const create_start = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 2, 1), '{y}-{m}-{d}')
const create_end = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, days.getDate()), '{y}-{m}-{d}')

export default {
  name: 'StatementOfAccountSettlement',
  components: { AdvancedSearch, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      dialogUploadVisible: false,
      isShowTips: true,
      receive_date: [],
      adjust_date: [],
      create_date: [create_start, create_end],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        account_no: 'AAN201909240287'

      }, // 搜索条件
      list: [],
      account_list: [],
      dealwithStatus: [],
      fieldConf: {},
      companyList: [],
      salesChannelList: [],
      warehouseList: [],
      businessStatusList: [],
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          this.minDate = minDate
          this.pickerMinDate = new Date(minDate).getTime()
        },
        disabledDate: (time) => {
          if (this.pickerMinDate) {
            const timespan = 90 * 24 * 3600 * 1000 // 不超过三个月
            const maxTime = this.pickerMinDate + timespan - 1
            const minTime = this.pickerMinDate - timespan - 1
            return time.getTime() > maxTime || time.getTime() < minTime
          }
        }
      }
    }
  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
    await this.GetAccountList()
  },
  methods: {
    parseTime,
    statusStyleFitler(value) {
      let style = ''
      this.businessStatusList.forEach(element => {
        if (value == element.name) {
          style = element.memo
        }
      })
      return style
    },
    // 重置
    handleReset() {
      this.listQuery = {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        account_no: 'AAN201909240287'
      }
      this.create_date = [create_start, create_end]
      this.receive_date = []
      this.adjust_date = []
      this.$refs['searchForm'].resetFields()
    },
    initListQuery() {
      // 发货时间起止
      if (this.create_date) {
        this.listQuery.start_consign_time = this.create_date[0]
        this.listQuery.end_consign_time = this.create_date[1]
      } else {
        this.listQuery.start_consign_time = ''
        this.listQuery.end_consign_time = ''
      }
      // 签收时间起止
      if (this.receive_date) {
        this.listQuery.start_sign_time = this.receive_date[0]
        this.listQuery.end_sign_time = this.receive_date[1]
      } else {
        this.listQuery.start_sign_time = ''
        this.listQuery.end_sign_time = ''
      }

      // 调账时间
      if (this.adjust_date) {
        this.listQuery.start_adjust_time = this.adjust_date[0]
        this.listQuery.end_adjust_time = this.adjust_date[1]
      } else {
        this.listQuery.start_adjust_time = ''
        this.listQuery.end_adjust_time = ''
      }
    },
    // 获取列表
    async getList(data = {}) {
      this.listLoading = true
      this.initListQuery()
      await getNCdataList(this.listQuery).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    async getInfo() {
      await GetWarehouseList().then(response => {
        if (+response.data.res_status_code === 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetSalesChannelList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      await GetCompany().then(res => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      await GetBaseDataByCodetype({ codetype: 'df_dealwith_status code_ype' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.businessStatusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })

      await GetBaseDataByCodetype({ codetype: 'df_dealwith_status' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.dealwithStatus = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },

    async GetAccountList() {
      const params = {
        page_size: 999,
        page_no: 1,
        status: 20
        // is_reconciliation: 1
      }
      await GetAccountList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.account_list = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    }

  }
}
</script>

<style lang="scss" scoped>
.app-container{
  .el-table a{
    color: #027DB4;
    text-decoration: underline;
  }
  padding: 0;
  .tipsContainer{
    padding: 8px 5px 8px 10px;
    width: 680px;
    margin-bottom: 20px;
    border-radius: 2px;
    p{
      margin: 0;
    }
    .explain{
      font-size: 13px;
      margin-bottom: 5px;
    }
    .iconClose{
      color: #7f7f7f;
      margin-top: 5px;
    }
  }
}
.filter-container{
  margin-top: 10px;
}
.searchButton1{
      margin: 0 0 0 5px;

}
</style>
