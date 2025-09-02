<!-- 账单配置 -->
<template>
  <div class="redMan-accountBillConf-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.bill_template" clearable filterable placeholder="请选择结算账单模板" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in billTemplateList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.cost_price_rule" clearable filterable placeholder="请选择成本价规则" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in costPriceRuleList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.freight_rule_id" clearable filterable placeholder="请选择运费规则" style="width: 200px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in postFeeRuleList" :key="item.id" :label="item.rule_name" :value="item.id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.report_type" clearable filterable placeholder="请选择报表类型" style="width: 120px;margin-right:10px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in reportList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          <el-button class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate">新增</el-button>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      class="tableStyle2"
      fit
      stripe
      highlight-current-row
      style="width: 100%;" 
:height="height-50"
      header-cell-class-name="headerstyle2"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='shop_name'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-link type="primary" @click="handleEdit(scope.row)">{{ scope.row[item.field_code] }}</el-link>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='share_profit_proportion'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.share_profit_mode=='constant_ratio'">{{ scope.row[item.field_code]*100 }}%</span>
            <!-- @show="handleGetShareProfit(scope.row)" -->
            <el-popover v-else :open-delay="500" placement="right" trigger="hover">
              <el-table :data="scope.row.sharing_rate">
                <el-table-column width="100" property="repository_name" label="仓库名称"/>
                <el-table-column width="100" property="low_margin" label="低边界值"/>
                <el-table-column width="100" property="high_margin" label="高边界值"/>
                <el-table-column width="100" property="share_rate" label="分润比分类"/>
                <el-table-column width="100" property="display_rate" label="实际分润比"/>
              </el-table>
              <el-link slot="reference" :underline="false">{{ scope.row.bill_template_name }}<i class="el-icon-view el-icon--right"></i></el-link>
            </el-popover>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='cost_price_value'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code]*100 }}%</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='cost_rate'" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code]*100 }}%</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row[item.field_code]">{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document-copy" @click.native="handleCopy(activeTableRow)">
          <span>复制</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document-checked" @click.native="handleCreateFinalStatement(activeTableRow)">
          <span>生成结算单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-folder-opened" @click.native="handleGetPreviousVersion(activeTableRow)">
          <span>历史版本</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="celebrity_info_tbl" :id="activeTableRow.id" :height="500" />
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offset-y="80" :method="field_conf.function_method" @refresh="getList"/>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <RedManAccountBillConfDetail ref="RedManAccountBillConfDetail" :order-type="type" :shop-no="activeTableRow.shop_no" @getList="handleFilter"/>
    <FinalStatement ref="FinalStatement" :shop-no="activeTableRow.shop_no" @getList="handleFilter"/>
    <PreviousVersion ref="PreviousVersion" :shop-no="activeTableRow.shop_no"/>
  </div>
</template>
<script>
import {
  GetKolShopBillList, GetPostFeeRule
} from '@/api/onlineCelebrity/redManAccountConf'
import { GetShopByClearingShop, GetBaseDataByCodetype, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import UploadFile from '@/components/UploadFile'
import RedManAccountBillConfDetail from './RedManAccountBillConfDetail'
import FinalStatement from './FinalStatement'
import PreviousVersion from './PreviousVersion'
import Log from '@/components/Log'
export default {
  name: 'RedManAccountBillConf',
  components: { Pagination, AdvancedSearch, Contextmenu, HeaderContextmenu, UploadFile, RedManAccountBillConfDetail, Log, FinalStatement, PreviousVersion },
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
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      exampleFile: `${process.env.BASE_Download_API}Templates/账单配置模板.xlsx`,
      formdata: {},
      formRules: {
        file_path: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      shopList: [],
      billTemplateList: [],
      costPriceRuleList: [],
      postFeeRuleList: [],
      gridData: [],
      gridLoading: false,
      reportList: []
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {

      } else {

      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetKolShopBillList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetShopByClearingShop({ realizable_method: -1, is_kol_clearing: 1 }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 账单模板
      GetBaseDataByCodetype({ codetype: 'settlement_bill_template' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.billTemplateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 成本价规则
      GetBaseDataByCodetype({ codetype: 'cost_price_rule' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.costPriceRuleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 运费规则
      GetPostFeeRule().then(response => {
        if (response.data.res_status_code == 0) {
          this.postFeeRuleList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 报表类型
      GetBaseDataByCodetype({ codetype: 'kol_shop_report_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.reportList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleCreate() {
      this.type = 'create'
      this.$refs.RedManAccountBillConfDetail.handleVisible()
    },
    // 编辑
    handleEdit(row) {
      this.type = 'edit'
      this.$refs.RedManAccountBillConfDetail.handleVisible()
    },
    // 复制
    handleCopy(row) {
      this.type = 'copy'
      this.$refs.RedManAccountBillConfDetail.handleVisible()
    },
    // 生成结算单
    handleCreateFinalStatement(row) {
      this.$refs.FinalStatement.handleVisible()
    },
    // 历史版本
    handleGetPreviousVersion(row) {
      this.$refs.PreviousVersion.handleVisible()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.advancedSearch {
  padding-top: 10px;
}
/deep/ input::-webkit-outer-spin-button,
 /deep/ input::-webkit-inner-spin-button {
    -webkit-appearance: none;
}
/deep/ input[type="number"]{
    -moz-appearance: textfield;
}
</style>
