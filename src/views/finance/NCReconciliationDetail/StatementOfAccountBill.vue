<!-- 账单数据 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker v-trim v-model="create_date" style="width: 250px;" type="daterange" value-format="yyyy-MM-dd" range-separator="——" start-placeholder="入账日期起" end-placeholder="结束日期"/>
          </span>
          <el-select v-trim v-model="listQuery.sales_channel" class="filter-item" style="width: 130px;" filterable clearable placeholder="渠道">
            <el-option v-for="item in salesChannelList" :key="item" :label="item" :value="item"/>
          </el-select>
          <el-select v-trim v-model="listQuery.account_no" class="filter-item" style="width: 130px;" filterable clearable placeholder="对象">
            <el-option v-for="item in account_list" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.recon_status" class="filter-item" style="width: 130px;" filterable clearable placeholder="状态">
            <el-option v-for="item in dealwithStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>

          <el-input v-trim v-model="listQuery.src_tid" placeholder="原始单号" clearable filterable style="width: 200px; margin-right: 10px; " class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" type="primary" class="filter-item" @click="handleFilter"/>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable :list="list" :total="total" :list-query="listQuery" :field-conf="fieldConf" :list-loading="listLoading" height="72vh" @refresh="getList" >

      <template slot="recon_status_name" slot-scope="slotProps">
        <tag :scene="statusStyleFitler(slotProps.row.recon_status_name)">{{ slotProps.row.recon_status_name }}</tag>
      </template>
    </CommonTable>
  </div>
</template>
<script>
import { GetSalesChannelList, GetDetailsQuery } from '@/api/financialStatement/financialStatement'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetAccountList } from '@/api/account'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
const start = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1), '{y}-{m}-{d}')
const end = parseTime(new Date(), '{y}-{m}-{d}')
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
      total: 0,
      listLoading: true, // 加载loading
      create_date: [start, end],
      listQuery: {
        page_size: 50,
        page_no: 1,
        account_no: 'AAN201909240287'
      }, // 搜索条件
      list: [],
      account_list: [],
      salesChannelList: [],
      fieldConf: {},
      dealwithStatus: [],
      businessStatusList: [],
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          this.minDate = minDate
          this.pickerMinDate = new Date(minDate).getTime()
        },
        disabledDate: (time) => {
          if (this.pickerMinDate) {
            const timespan = 90 * 24 * 3600 * 1000 // 不超过三个月
            const maxTime = this.pickerMinDate + timespan
            const minTime = this.pickerMinDate - timespan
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
    statusStyleFitler(value) {
      let style = ''
      this.businessStatusList.forEach(element => {
        if (value == element.name) {
          style = element.memo
        }
      })
      return style
    },
    initListQuery() {
      if (this.create_date) {
        this.listQuery.start_rz_time = this.create_date[0]
        this.listQuery.end_rz_time = this.create_date[1]
      } else {
        this.listQuery.start_rz_time = ''
        this.listQuery.end_rz_time = ''
      }
    },
    // 获取列表
    async getList(data = {}) {
      this.listLoading = true
      this.initListQuery()
      await GetDetailsQuery(this.listQuery).then(response => {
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
      await GetBaseDataByCodetype({ codetype: 'DFReconStatus' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.businessStatusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
      await GetBaseDataByCodetype({ codetype: 'DFReconStatus' }).then(res => {
        if (res.data.res_status_code == 0) {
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
    // 导出
    // handleDownload(type) {
    //   this.initListQuery()
    //   const listQuery = Object.assign({}, this.listQuery)
    //   listQuery.export_excel = 1
    //   listQuery.export_detail = 1 // 导出时传参是否导出明细：1是，0否
    //   ExportBills({ ...listQuery, ...this.tableListQuery }).then(res => {
    //     if (res.data.res_status_code == 0) {
    //       window.open(res.data.res_content)
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: res.data.res_message
    //       })
    //     }
    //   })
    // },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    async handleGetDetail(row) {
      // this.actionType = 'detail'
      // this.orderNo = row.source_data_no
      await this.$nextTick()
      // this.$refs.StatementOfAccountDetail.handleVisible()
    },
    // 处理
    // async handleEdit(row) {
    //   this.actionType = 'edit'
    //   this.orderNo = row.source_data_no
    //   await this.$nextTick()
    //   // this.$refs.StatementOfAccountDetail.handleVisible()
    // },
    // rightMenuOperation(childProps) {
    //   const { row, column, event } = childProps
    //   this.$refs.menu.openMenu(row, column, event)
    //   this.activeTableRow = row
    // },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.app-container{
  padding: 0;
  .el-table a{
    color: #027DB4;
    text-decoration: underline;
  }
}
.filter-container{
  margin-top: 10px;
}
</style>
