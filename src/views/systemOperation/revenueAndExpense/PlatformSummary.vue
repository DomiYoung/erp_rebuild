<template>
  <!-- 平台收支汇总 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-model="listQuery.company_code"
            filterable
            clearable
            placeholder="选择公司"
            style="width: 180px;"
            class="filter-item"
          >
            <el-option v-for="item in compnayList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.shop_no"
            filterable
            clearable
            placeholder="店铺"
            style="width: 180px;"
            class="filter-item"
          >
            <el-option v-for="item in shopList" :key="item.value" :label="item.describe" :value="item.value"/>
          </el-select>

          <el-input v-trim v-model="listQuery.item_name" placeholder="请输入收支项目" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
          <el-date-picker v-model="listQuery.payment_date" placeholder="请选择账期" type="month" clearable class="filter-item" filterable value-format="yyyy-MM" style="width: 180px;"/>
          <el-select v-model="listQuery.customer_id" :remote-method="remoteCompany" remote clearable class="filter-item" placeholder="请输入客商" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in subjectOrCustomersList" :key="item.value" :label="item.describe" :value="item.value" />
          </el-select>
          <el-select v-model="listQuery.config_customer_id" :remote-method="remoteCompany" remote clearable class="filter-item" placeholder="请输入配置客商" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in subjectOrCustomersList" :key="item.value" :label="item.describe" :value="item.value" />
          </el-select>
          <el-select
            v-model="listQuery.alipay_type"
            filterable
            clearable
            placeholder="入账分类"
            style="width: 140px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.alipay_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.alipay_account" placeholder="请输入收款账号" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.income_data_source"
            filterable
            clearable
            placeholder="账单来源"
            style="width: 140px;"
            class="filter-item"
          >
            <el-option v-for="item in baseInfo.income_data_source" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves :loading="exportFlag" icon="el-icon-download" round class="filter-item hasIcon-btn" type="primary" @click="handleExport()">导出</el-button>
          <el-button v-waves icon="el-icon-download" round class="filter-item hasIcon-btn" type="primary" @click="handlePreAccount">生成预记账</el-button>
        </div>
        <div slot="searchList" class="filter-container">
        </div>
      </AdvancedSearch>
      <el-row :class="getRowClass">
        <el-row v-if="hasAmounts">
          <el-col v-for="item in entryTypeSummaryArr" :key="item.alipay_type" :span="6">{{ item.alipay_type_name }}:{{ number_format(item.amount) }}</el-col>
        </el-row>
      </el-row>
      <CommonTable
        ref="table"
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        height="72vh"
        class="table1"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      >
        <template slot="item_name" slot-scope="scope">
          <span style="white-space: pre-wrap">{{ scope.row.item_name }}</span>
        </template>
      </CommonTable>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item size="mini" @click.native="handleOpenDetail(activeTableRow)" >
            <span>查看明细</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" @click.native="handleReclassify(activeTableRow)">
            <span>重新归类</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>

      <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" :title="title" width="1400px">
        <div class="filter-container">
          <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item">
            <div slot="searchHeader">
              <el-input v-trim v-model="detailQuery.transaction_category" placeholder="请输入业务类型" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
              <el-date-picker
                v-model="detailQuery.payment_start_date"
                value-format="yyyy-MM-dd 00:00:00"
                style="width: 140px;vertical-align: middle;"
                type="date"
                class="filter-item"
                placeholder="结算时间开始"
                @keyup.enter.native="handleFilter"
              />
              <el-date-picker
                v-model="detailQuery.payment_end_date"
                value-format="yyyy-MM-dd 23:59:59"
                style="width: 140px;vertical-align: middle;"
                type="date"
                class="filter-item"
                placeholder="结算时间结束"
                @keyup.enter.native="handleFilter"
              />
              <el-input v-trim v-model="detailQuery.transaction_id" placeholder="请输入商户订单号" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="detailQuery.transaction_remarks" placeholder="备注" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
              <el-input v-trim v-model="detailQuery.business_description" placeholder="业务描述" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            </div>
            <div slot="searchButton">
              <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="getDetailList" />
              <el-button v-waves :loading="exportDetailFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleDetailExport()">导出</el-button>

            </div>
            <div slot="searchList" class="filter-container">
            </div>
          </AdvancedSearch>
        </div>
        <CommonTable
          ref="table"
          :list="detail_list"
          :list-query="detailQuery"
          :field-conf="detail_field_conf"
          :total="detail_total"
          :list-loading="detail_listLoading"
          height="50vh"
          @refresh="getDetailList"
        />
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </div>
      </el-dialog>

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { nccustomercode, shopcompnay, shop, ReclassifyAlipay, CreatePreAccounting } from '@/api/revenueAndExpense/revenueAndExpenseList'
import { debounce } from 'lodash'
import { GetBaseData } from '@/api/common'
import { exportBlob, number_format, addClac } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'PlatformSummary',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu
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
        page_no: 1
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      exportFlag: false,
      subjectOrCustomersList: [],
      compnayList: [],
      shopList: [],
      baseInfo: {},
      activeTableRow: {},
      dialogVisible: false,
      title: '',
      detailQuery: {
        page_size: 50,
        page_no: 1
      },
      detail_list: [],
      detail_field_conf: {},
      detail_listLoading: false,
      detail_total: 0,
      exportDetailFlag: false,
      entryTypeSummaryArr: [] // 入账类型汇总展示

    }
  },
  computed: {
    hasAmounts() {
      return this.entryTypeSummaryArr.length > 0
    },
    getRowClass() {
      const hasValues = this.hasAmounts
      return {
        'font-16': hasValues,
        'mg_top_bottom': hasValues,
        'mg-bottom': !hasValues
      }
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
    // this.handleFilter()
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
    number_format,
    addClac,
    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      const { shop_no, payment_date } = this.listQuery
      if (!(shop_no && payment_date)) {
        return this.$message.error('店铺和账期不能为空')
      }
      this.getList()
      this.GetShopAmount()
    },

    getList() {
      this.getListData(this.listQuery, 'list', 'GetIncomeExpensesList', 'field_conf', 'total', 'listLoading')
    },

    /**
     * @description: 平台汇总支出和收入金额
     * @return {*}
     */
    GetShopAmount() {
      const params = {
        'docModel': 'IncomeExpenses',
        'queryName': 'GetShopAmount',
        query: this.listQuery
      }
      Apis.GetList({
        module: 'nc',
        params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const tempArr = res.data.res_content
          this.entryTypeSummaryArr = tempArr.filter(item => item.alipay_type > 0)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
      * @description: 查看明细
      * @param {*} row
      * @return {*}
      */
    handleOpenDetail(row) {
      this.title = `${row.item_name} - 明细`
      this.dialogVisible = true
      const { shop_no, payment_date, item_no, income_data_source, customer_id } = row
      this.detailQuery = { ...this.detailQuery, shop_no, payment_date, item_no, income_data_source, customer_id }
      this.getDetailList()
    },

    /**
     * @description: 查询明细
     * @return {*}
     */
    getDetailList() {
      this.getListData(this.detailQuery, 'detail_list', 'GetIncomeExpensesDetailList', 'detail_field_conf', 'detail_total', 'detail_listLoading')
    },

    /**
     * @param {Object} listQuery - 列表查询条件
     * @param {Array} listProperty - 列表数据存储属性
     * @param {String} queryName - 查询名称
     * @param {String} fieldConfProperty - 字段配置属性
     * @param {String} totalProperty - 总数属性
     * @param {String} listLoadingProperty  - 列表加载状态属性
     */
    getListData(listQuery, listProperty, queryName, fieldConfProperty, totalProperty, listLoadingProperty) {
      this[listLoadingProperty] = true
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'IncomeExpenses',
        queryName,
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this[listProperty] = list
          this[fieldConfProperty] = res.data.res_content.field_conf
          this[totalProperty] = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this[listLoadingProperty] = false
        })
    },

    /**
     * @description: 重新归类
     * @param {*} row
     * @return {*}
     */
    handleReclassify(row) {
      const { shop_no, payment_date, item_no, income_data_source, customer_id } = row
      ReclassifyAlipay({ shop_no, payment_date, item_no, income_data_source, customer_id }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.getList()
          this.$message.success(response.data.res_message)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */
    getInfo() {
      shopcompnay().then(response => {
        if (+response.data.res_status_code === 0) {
          this.compnayList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      shop().then(response => {
        if (+response.data.res_status_code === 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseData({ codetypes: 'alipay_type,income_data_source' }).then(response => {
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

    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await nccustomercode({ name: query })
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
    handleExport() {
      this.exportMethods('exportFlag', 'GetIncomeExpensesList', this.listQuery)
    },

    handleDetailExport() {
      this.exportMethods('exportDetailFlag', 'GetIncomeExpensesDetailList', this.detailQuery)
    },

    exportMethods(methodFlag, queryName, listQuery) {
      this[methodFlag] = true
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'IncomeExpenses',
        queryName: queryName,
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
        .finally(() => {
          this[methodFlag] = false
        })
    },

    /**
     * @description: 生成预记账
     * @param {type}
     * @return {type}
     */
    handlePreAccount() {
      const {shop_no, payment_date} = this.listQuery
      if(!payment_date ||  !shop_no) {
        return this.$message.error('店铺和账期不能为空')
      }
      this.$confirm('是否生成预记账?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        CreatePreAccounting({ shop_no, payment_date }).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message.success(response.data.res_message)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      })
    },

  }
}
</script>
<style lang='scss' scoped>

.font-16{
  font-size: 16px;
}

.mg_top_bottom{
  margin: 10px 0px;
}
.mg-bottom{
  margin-bottom: 10px;
}

</style>
