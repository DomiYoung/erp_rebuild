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
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker v-model="create_date" :picker-options="pickerOptions" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" format="yyyy-MM-dd" range-separator="——" start-placeholder="发货日期起" end-placeholder="结束日期"/>
            <el-date-picker v-model="receive_date" :picker-options="pickerOptions" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" format="yyyy-MM-dd" range-separator="——" start-placeholder="签收日期起" end-placeholder="结束日期"/>
          </span>
          <el-select v-model="listQuery.company" clearable filterable placeholder="选择公司主体" class="filter-item wth_150">
            <el-option v-for="item in companyList" :key="item.code" :label="item.name" :value="item.code"/>
          </el-select>
          <el-select v-model="listQuery.warehouse_no" clearable filterable placeholder="选择仓库" class="filter-item wth_150">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-select v-model="listQuery.shop_no" class="filter-item" style="width: 220px;" filterable clearable multiple collapse-tags placeholder="请选择结算店铺">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-model="listQuery.channel" class="filter-item wth_100" filterable clearable placeholder="渠道">
            <el-option v-for="item in salesChannelList" :key="item" :label="item" :value="item"/>
          </el-select>
          <el-select v-model="listQuery.business_status" class="filter-item wth_200" filterable clearable multiple collapse-tags placeholder="请选择状态">
            <el-option v-for="item in businessStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.order_no" placeholder="JY或退款单号" clearable filterable style="margin-right: 10px;" class="filter-item wth_150" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" type="primary" class="filter-item primary-btn" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="default" round icon="el-icon-download" @click="handleDownload(1)">导出</el-button>
          <el-button v-waves class="filter-item" type="default" round icon="el-icon-download" @click="handleDownload(2)">导出明细</el-button>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="table" :list="list" :total="total" :list-query="listQuery" :field-conf="fieldConf" :list-loading="listLoading" :height="tableHeight" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="order_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleGetDetail(slotProps.row)">{{ slotProps.row.order_no }}</a>
      </template>
      <template slot="business_status" slot-scope="slotProps">
        <tag :scene="statusStyleFitler(slotProps.row.business_status)">{{ slotProps.row.business_status }}</tag>
      </template>
      <template slot="receivable_amount" slot-scope="slotProps">
        <span v-if="slotProps.row.receivable_amount != 0" :class="[slotProps.row.receivable_amount < 0?'red':'simpleGreen']">{{ number_format(slotProps.row.receivable_amount) }}</span>
        <span v-else>{{ slotProps.row.receivable_amount }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.business_status=='异常已处理'||activeTableRow.business_status=='正常'" size="mini" icon="el-icon-view" @click.native="handleGetDetail(activeTableRow)">
          <span>详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>处理</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <StatementOfAccountDetail ref="StatementOfAccountDetail" :order-no="orderNo" :action-type="actionType" :order-type="'order'" @getList="getList"/>
  </div>
</template>
<script>
import { GetSettlements, GetCShopList, ExportSettlements, GetSalesChannelList, GetCompanyList } from '@/api/financialStatement/financialStatement'
import { GetBaseDataByCodetype, GetWarehouseList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import StatementOfAccountDetail from './StatementOfAccountDetail'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import { parseTime, number_format } from '@/utils/index'
import resizableTableMixin from '@/utils/resizableTableMixin'

const days = new Date(new Date().getFullYear(), new Date().getMonth(), 0)
const start = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1), '{y}-{m}-{d}')
const end = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, days.getDate()), '{y}-{m}-{d}')
export default {
  name: 'StatementOfAccountSettlement',
  components: { AdvancedSearch, UploadFile, Contextmenu, StatementOfAccountDetail, CommonTable },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      dialogUploadVisible: false,
      isShowTips: true,
      receive_date: [],
      create_date: [start, end],
      tableListQuery: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        business_status: ['0']
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      actionType: 'create',
      uploadrules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'blur' }]
      },
      submitLoading: false,
      shopList: [],
      salesChannelList: [],
      warehouseList: [],
      companyList: [],
      businessStatusList: [],
      orderNo: '',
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
  },
  methods: {
    parseTime,
    number_format,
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
      // 发货时间起止
      if (this.create_date) {
        this.listQuery.from_date = this.create_date[0]
        this.listQuery.to_date = this.create_date[1]
      } else {
        this.listQuery.from_date = ''
        this.listQuery.to_date = ''
      }
      // 签收时间起止
      if (this.receive_date) {
        this.listQuery.receive_time_from = this.receive_date[0]
        this.listQuery.receive_time_to = this.receive_date[1]
      } else {
        this.listQuery.receive_time_from = ''
        this.listQuery.receive_time_to = ''
      }
    },
    // 获取列表
    async getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      this.listLoading = true
      this.initListQuery()
      await GetSettlements(this.listQuery, ...this.tableListQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.resizeTable()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    async getInfo() {
      await GetCShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
          this.shopList.map(shop => {
            if (shop.is_default) {
              this.listQuery.shop_no.push(shop.shop_no)
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      await GetCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      await GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetSalesChannelList().then(res => {
        if (res.data.res_status_code == 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      await GetBaseDataByCodetype({ codetype: 'CShopMatch_business_status' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.businessStatusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 导出
    handleDownload(type) {
      this.initListQuery()
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.export_excel = 1
      type == 2 ? listQuery.export_detail = 1 : '' // 导出明细时传参是否导出明细：1是，0否
      ExportSettlements({ ...listQuery, ...this.tableListQuery }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
    },
    // 详情
    async handleGetDetail(row) {
      this.actionType = 'detail'
      this.orderNo = row.order_no
      await this.$nextTick()
      this.$refs.StatementOfAccountDetail.handleVisible()
    },
    // 处理
    async handleEdit(row) {
      this.actionType = 'edit'
      this.orderNo = row.order_no
      await this.$nextTick()
      this.$refs.StatementOfAccountDetail.handleVisible()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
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
</style>
