<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-11-24 14:48:05
 * @LastEditors: etong
 * @LastEditTime: 2020-11-27 10:48:33
-->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.buyer_nick" placeholder="请输入客户网名" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.fx_trade_no" placeholder="请输入分销单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.trade_no" placeholder="请输入旺店通单号" clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="time1"
            value-format="yyyy-MM-dd"
            style="width:220px;vertical-align: middle;margin-bottom: 10px;"
            type="daterange"
            range-separator="—"
            start-placeholder="制单日期"
            end-placeholder="结束日期"
            @change="changeCreateTime"
            @keyup.enter.native="handleFilter"/>
          <el-select v-trim v-model="listQuery.trade_status" class="filter-item" clearable style="width: 150px;" placeholder="订单状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in fx_trade_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.wdt_trade_status" class="filter-item" clearable style="width: 150px;" placeholder="旺店通状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in trade_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="自动客审次数" prop="customer_audit_start_count">
                  <el-row>
                    <el-col :span="11">
                      <el-input v-trim v-model="listQuery.customer_audit_start_count" placeholder="请输入" clearable onkeyup="this.value=this.value.replace(/\D|^0/g,'')" class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                    <el-col :span="2" class="text-center">
                      <span style="vertical-align: -5px;">至</span>
                    </el-col>
                    <el-col :span="11">
                      <el-input v-trim v-model="listQuery.customer_audit_end_count" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="自动财审次数" prop="financial_audit_start_count">
                  <el-row>
                    <el-col :span="11">
                      <el-input v-trim v-model="listQuery.financial_audit_start_count" placeholder="请输入" clearable onkeyup="this.value=this.value.replace(/\D|^0/g,'')" class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                    <el-col :span="2" class="text-center">
                      <span style="vertical-align: -5px;">至</span>
                    </el-col>
                    <el-col :span="11">
                      <el-input v-trim v-model="listQuery.financial_audit_end_count" placeholder="请输入" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="12">
                <el-form-item label="自动客审时间">
                  <el-date-picker v-trim v-model="customerTime" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeCustomeTime"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="自动财审时间">
                  <el-date-picker v-trim v-model="financialTime" value-format="yyyy-MM-dd" style="width:100%;vertical-align: middle;margin-bottom: 10px;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeFinanceTime"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :data="list"
      border
      fit
      stripe
      @header-contextmenu="openHeaderMenu"
      highlight-current-row
      @row-contextmenu="openMenu"
      style="width: 100%;"
      @row-click="openMenu"
      :row-style="{height:'40px'}"
      @header-dragend="handleDragent"
      :height="height-50-summaryHeight"
      header-cell-class-name="headerstyle">
      <el-table-column label="序号" align="left" type="index" width="40"/>
      <template v-for="(item,index) in field_conf.field_list">
        <!-- 分销单号 -->
        <el-table-column v-if="item.field_code=='fx_trade_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.fx_trade_no }}</span>
          </template>
        </el-table-column>
        <!-- 旺店通单号 -->
        <el-table-column v-else-if="item.field_code=='trade_no'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no }}</span>
          </template>
        </el-table-column>
        <!-- 客户网名 -->
        <el-table-column v-else-if="item.field_code=='buyer_nick'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.buyer_nick }}</span>
          </template>
        </el-table-column>
        <!-- 订单状态 -->
        <el-table-column v-else-if="item.field_code=='trade_status'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.trade_status == 0">草稿</div>
            <div v-if="scope.row.trade_status == 1">预定</div>
            <div v-if="scope.row.trade_status == 5">已取消</div>
            <div v-if="scope.row.trade_status == 10">待一级客审</div>
            <div v-if="scope.row.trade_status == 15">一级客审驳回</div>
            <div v-if="scope.row.trade_status == 20">待二级客审</div>
            <div v-if="scope.row.trade_status == 22">二级客审驳回</div>
            <div v-if="scope.row.trade_status == 25">待财审</div>
            <div v-if="scope.row.trade_status == 30">已审核</div>
            <div v-if="scope.row.trade_status == 35">推单失败</div>
            <div v-if="scope.row.trade_status == 40">待发货</div>
            <div v-if="scope.row.trade_status == 50">已发货</div>
            <div v-if="scope.row.trade_status == 60">已完成</div>
          </template>
        </el-table-column>
        <!-- 旺店通状态 -->
        <el-table-column v-else-if="item.field_code=='wdt_trade_status'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <div v-if="scope.row.wdt_trade_status == 30"><Mkstag :style-css="{color:'#FF9501',border:'1px solid #FF9501',background:'#f7ebd8'}">待客审</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 35"><Mkstag :style-css="{color:'#557FA6',border:'1px solid #557FA6',background:'#cfe4f7'}">待财审</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 40"><Mkstag :style-css="{color:'#aaaaaa',border:'1px solid #aaaaaa',background:'#f2f2f3'}">待递交仓库</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 45"><Mkstag :style-css="{color:'#aaaaaa',border:'1px solid #aaaaaa',background:'#f2f2f3'}">递交仓库中</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 50"><Mkstag :style-css="{color:'#aaaaaa',border:'1px solid #aaaaaa',background:'#f2f2f3'}">已递交仓库</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 53"><Mkstag :style-css="{color:'#5A6770',border:'1px solid #5A6770',background:'#f2f2f3'}">未确认</Mkstag></div>
            <div v-else-if="scope.row.wdt_trade_status == 55"><Mkstag :style-css="{color:'#aaaaaa',border:'1px solid #aaaaaa',background:'#f2f2f3'}">已确认（已审核）</Mkstag></div>
          </template>
        </el-table-column>
        <!-- 建单员 -->
        <el-table-column v-else-if="item.field_code=='user_name'" :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
        <!-- 最后更新时间 -->
        <el-table-column v-else-if="item.field_code=='activity_begin_tim'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.activity_begin_time) }}</span>
          </template>
        </el-table-column>
        <!-- 财审人 -->
        <el-table-column v-else-if="item.field_code=='financial_audit_user'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.financial_audit_user }}</span>
          </template>
        </el-table-column>
        <!-- 客审人 -->
        <el-table-column v-else-if="item.field_code=='customer_audit_user'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.customer_audit_user }}</span>
          </template>
        </el-table-column>
        <!-- 自动客审次数 -->
        <el-table-column v-else-if="item.field_code=='customer_audit_count'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row.customer_audit_count }}</span>
          </template>
        </el-table-column>
        <!-- 自动客审时间 -->
        <el-table-column v-else-if="item.field_code=='customer_audit_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.customer_audit_time) }}</span>
          </template>
        </el-table-column>
        <!-- 自动财审次数 -->
        <el-table-column v-else-if="item.field_code=='financial_audit_count'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span :style="{'color': scope.row.financial_audit_count>=3?'red':''}">{{ scope.row.financial_audit_count }}</span>
          </template>
        </el-table-column>
        <!-- 自动财审时间 -->
        <el-table-column v-else-if="item.field_code=='financial_audit_time'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.financial_audit_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='modified'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.modified) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :show-overflow-tooltip="true" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>

      </template>
    </el-table>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <!-- <div slot="menuList">
                <el-dropdown-item size="mini"
                    icon="el-icon-edit"
                    v-if="checkPermissionByMeta('busOperation',this.$route.meta.page_functions)=='9'&&(activeTableRow.activity_state==10||activeTableRow.activity_state==40)"
                    :disabled="activeTableRow.activity_state != 10 && activeTableRow.activity_state != 40"
                    @click.native="handleEdit(activeTableRow)">
                    <span>再加一次</span>
                </el-dropdown-item>
            </div> -->
    </Contextmenu>
  </div>
</template>

<script>
import {
  GetFinancialAuditOrderList
} from '@/api/distribution'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Recombination from '@/components/Recombination'
import Mkstag from '@/components/Mkstag'
export default {
  name: 'ApproveTimesList',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Recombination,
    Mkstag
  },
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
        // financial_audit_start_count: '-1',
        // financial_audit_end_count: '-1',
        // customer_audit_start_count: '-1',
        // customer_audit_end_count: '-1',
      }, // 搜索条件
      list: [],
      fx_trade_status: [],
      trade_status: [],
      summaryHeight: 0,
      time1: '',
      financialTime: '',
      customerTime: '',
      field_conf: {}
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'trade_status' }).then(res => {
        if (res.data.res_status_code == 0) {
          this['trade_status'] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'fx_trade_status' }).then(res => {
        if (res.data.res_status_code == 0) {
          this['fx_trade_status'] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
         * @description: 更改建单时间
         * @param {type}
         * @return {type}
         */
    changeCreateTime() {
      this.$set(this.listQuery, 'create_begin_time', (this.time1 && this.time1[0]) || '')
      this.$set(this.listQuery, 'create_end_time', (this.time1 && this.time1[1]) || '')
      // this.handleFilter();
    },
    /**
         * @description: 更改客审时间
         * @param {type}
         * @return {type}
         */
    changeCustomeTime() {
      this.$set(this.listQuery, 'customer_audit_start_time', (this.customerTime && this.customerTime[0]) || '')
      this.$set(this.listQuery, 'customer_audit_end_time', (this.customerTime && this.customerTime[1]) || '')
      // this.handleFilter();
    },
    /**
         * @description: 更改财审时间
         * @param {type}
         * @return {type}
         */
    changeFinanceTime() {
      this.$set(this.listQuery, 'financial_audit_start_time', (this.financialTime && this.financialTime[0]) || '')
      this.$set(this.listQuery, 'financial_audit_end_time', (this.financialTime && this.financialTime[1]) || '')
      // this.handleFilter();
    },
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      // 财审
      if (this.financialTime && this.financialTime.length > 0) {
        listQuery.financial_audit_start_time = this.financialTime[0]
        listQuery.financial_audit_end_time = this.financialTime[1]
      } else {
        listQuery.financial_audit_start_time = ''
        listQuery.financial_audit_end_time = ''
      }
      // 客审
      if (this.customerTime && this.customerTime.length > 0) {
        listQuery.customer_audit_start_time = this.customerTime[0]
        listQuery.customer_audit_end_time = this.customerTime[1]
      } else {
        listQuery.customer_audit_start_time = ''
        listQuery.customer_audit_end_time = ''
      }
      // 创建时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.create_begin_time = this.time1[0]
        listQuery.create_end_time = this.time1[1]
      } else {
        listQuery.create_begin_time = ''
        listQuery.create_end_time = ''
      }
      !listQuery.financial_audit_start_count && (listQuery.financial_audit_start_count = -1)
      !listQuery.financial_audit_end_count && (listQuery.financial_audit_end_count = -1)
      !listQuery.customer_audit_start_count && (listQuery.customer_audit_start_count = -1)
      !listQuery.customer_audit_end_count && (listQuery.customer_audit_end_count = -1)
      GetFinancialAuditOrderList(listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const pageList = res.data.res_content
          this.list = pageList.data_list
          this.total = pageList.total_count
          this.field_conf = pageList.field_conf
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 清空查询条件
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.customerTime = ''
      this.financialTime = ''
      this.$set(this.listQuery, 'financial_audit_end_count', '')
      this.$set(this.listQuery, 'customer_audit_end_count', '')
      this.handleFilter()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }

}
</script>

<style lang="scss" scoped>

 /* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row>td{
  background-color: #f0f9eb !important;
}
</style>
