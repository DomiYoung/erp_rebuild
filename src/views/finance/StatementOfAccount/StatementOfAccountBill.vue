<!-- 账单数据 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <span class="filter-item">
            <el-date-picker v-model="create_date" :picker-options="pickerOptions" style="width: 250px;" type="daterange" value-format="yyyy-MM-dd" range-separator="——" start-placeholder="入账日期起" end-placeholder="结束日期"/>
          </span>
          <el-select v-model="listQuery.shop_no" class="filter-item wth_200" filterable clearable multiple collapse-tags placeholder="请选择结算店铺">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-model="listQuery.business_status" class="filter-item wth_200" filterable clearable multiple collapse-tags placeholder="请选择状态">
            <el-option v-for="item in businessStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.source_data_no" placeholder="原始单号" clearable filterable class="filter-item wth_200 mr_10" @keyup.enter.native="handleFilter" />
          <el-checkbox v-model="listQuery.ignore_flag" :true-label="1" :false-label="0" label="忽略小金额打款"/>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button icon="el-icon-search" type="primary" class="filter-item primary-btn" @click="handleFilter"/>
          <el-button v-waves class="filter-item" type="default" round icon="el-icon-download" @click="handleDownload()">导出</el-button>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="table" :list="list" :total="total" :list-query="listQuery" :field-conf="fieldConf" :list-loading="listLoading" :height="tableHeight" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="source_data_no" slot-scope="slotProps">
        <a target="_blank" rel="noopener noreferrer" @click="handleGetDetail(slotProps.row)">{{ slotProps.row.source_data_no }}</a>
      </template>
      <template slot="business_status" slot-scope="slotProps">
        <tag :scene="statusStyleFitler(slotProps.row.business_status)">{{ slotProps.row.business_status }}</tag>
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
    <StatementOfAccountDetail ref="StatementOfAccountDetail" :order-no="orderNo" :order-type="'source'" :action-type="actionType" @getList="getList"/>
  </div>
</template>
<script>
import { GetBills, GetCShopList, ExportBills } from '@/api/financialStatement/financialStatement'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import StatementOfAccountDetail from './StatementOfAccountDetail'
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'

const days = new Date(new Date().getFullYear(), new Date().getMonth(), 0)
const start = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1), '{y}-{m}-{d}')
const end = parseTime(new Date(new Date().getFullYear(), new Date().getMonth() - 1, days.getDate()), '{y}-{m}-{d}')
export default {
  name: 'StatementOfAccountSettlement',
  components: { AdvancedSearch, Contextmenu, UploadFile, StatementOfAccountDetail, CommonTable },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      dialogUploadVisible: false,
      create_date: [start, end],
      tableListQuery: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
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
      businessStatusList: [],
      matchTypeList: [],
      orderNo: '',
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
        this.listQuery.from_date = this.create_date[0]
        this.listQuery.to_date = this.create_date[1]
      } else {
        this.listQuery.from_date = ''
        this.listQuery.to_date = ''
      }
    },
    // 获取列表
    async getList(data = {}) {
      data.tableListQuery ? this.tableListQuery = data.tableListQuery : ''
      this.listLoading = true
      this.initListQuery()
      await GetBills(this.listQuery, ...this.tableListQuery).then(response => {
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
      listQuery.export_detail = 1 // 导出时传参是否导出明细：1是，0否
      ExportBills({ ...listQuery, ...this.tableListQuery }).then(res => {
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
    async handleGetDetail(row) {
      this.actionType = 'detail'
      this.orderNo = row.source_data_no
      await this.$nextTick()
      this.$refs.StatementOfAccountDetail.handleVisible()
    },
    // 处理
    async handleEdit(row) {
      this.actionType = 'edit'
      this.orderNo = row.source_data_no
      await this.$nextTick()
      this.$refs.StatementOfAccountDetail.handleVisible()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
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
