<!-- 结算申请处理 -->
<template>
  <div class="app-tab-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select
            v-trim
            v-model="listQuery.biz_customer_id"
            :remote-method="remoteMethod"
            clearable
            filterable
            multiple
            collapse-tags
            remote
            reserve-keyword
            placeholder="请输入结算公司搜索"
            style="width: 200px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in bizCustomerList" :key="item.biz_customer_id" :label="item.biz_customer_name" :value="item.biz_customer_id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.pay_company_id" clearable filterable placeholder="付款主体" style="width: 200px;" class="filter-item" >
            <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int"/>
          </el-select>
          <el-input v-trim v-model="listQuery.applicant_name" placeholder="申请人搜索" clearable filterable style="width: 110px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.celebrity_name" placeholder="红人昵称搜索" clearable filterable style="width: 130px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.work_no" placeholder="推广号搜索" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.handle_status" clearable filterable placeholder="状态" style="width: 90px;" class="filter-item">
            <el-option v-for="item in handleStatusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-date-picker v-trim v-model="listQuery.begin_date" type="datetime" placeholder="开始日期" format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" class="filter-item" style="width: 180px;"/>
          <el-date-picker v-trim v-model="listQuery.end_date" type="datetime" placeholder="结束日期" format="yyyy-MM-dd HH:mm" value-format="yyyy-MM-dd HH:mm" class="filter-item" style="width: 180px;"/>

        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
            <el-button :disabled="multipleSelection.length==0 " class="filter-item" type="primary" @click="handleWithdraw(multipleSelection)">
              <svg-icon class-name="rollback" icon-class="rollback" style="margin:0 10px 0 0" />撤回申请
            </el-button>
            <el-button :disabled="multipleSelection.length==0 " icon="el-icon-s-promotion" class="filter-item" type="primary" @click="handleApply(multipleSelection)">发起结算</el-button>
          </div>
          <div class="textTips"><span>共{{ list.length }}条，</span><span>共{{ amountFormat(totalAmountSelected,2) }}元</span></div>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- :selection="true" -->
    <CommonTable
      ref="table"
      :list-query="listQuery"
      :total="total"
      :list="list"
      :offset-y="80"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :select-init="selectInit"
      :selection="true"
      :height="tableHeight + 'px'"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @rightMenuOperation="rightMenuOperation"
      @handleSelectionChangeAll="handleSelectionChangeAll">
      <template slot="company_fund_account" slot-scope="scope">
        <div v-if="scope.row.company_fund_account_company_body">账户名: {{ scope.row.company_fund_account_company_body }}</div>
        <div v-if="scope.row.company_fund_account_account_no">账户: {{ scope.row.company_fund_account_account_no }}</div>
        <div v-if="scope.row.company_fund_account_bank_name">开户行: {{ scope.row.company_fund_account_bank_name }}</div>
        <div v-if="scope.row.platform_account">平台账户: {{ scope.row.platform_account }}</div>
        <div v-if="scope.row.payment_code">汇款码: {{ scope.row.payment_code }}</div>
      </template>
      <template slot="cost_type" slot-scope="scope">
        <div>{{ scope.row.charge_status }}</div>
        <div>（{{ scope.row.payment_status }}）</div>
      </template>
      <template slot="celebrity_receivales" slot-scope="scope">
        <div v-if="scope.row.celebrity_receivales_real_name">
          <div v-if="scope.row.celebrity_receivales_real_name">
            姓名: {{ scope.row.celebrity_receivales_real_name }}
          </div>
          <div v-if="scope.row.celebrity_receivales_receivales_type">
            收款方式:  {{ scope.row.celebrity_receivales_receivales_type }}
          </div>
          <div v-if="scope.row.celebrity_receivales_id_code">
            身份证号:  {{ scope.row.celebrity_receivales_id_code }}
          </div>
          <div v-if="scope.row.celebrity_receivales_tel">
            手机号:  {{ scope.row.celebrity_receivales_tel }}
          </div>
          <div v-if="scope.row.celebrity_receivales_account">
            收款账号:  {{ scope.row.celebrity_receivales_account }}
          </div>
          <div v-if="scope.row.celebrity_receivales_account_bak">
            开户行:  {{ scope.row.celebrity_receivales_account_bak }}
          </div>
        </div>
        <div v-else>
          -
        </div>
      </template>
      <template slot="settlement_amount" slot-scope="scope">
        <span>{{ scope.row.can_watch_cost ? number_format(scope.row.settlement_amount) :'****' }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item :disabled="revokeType" size="mini" icon="el-icon-document" @click.native="handleWithdraw([activeTableRow])">
          <span>
            <svg-icon class-name="rollback" icon-class="rollback" style="margin:0 10px 0 0" />
            撤回申请
          </span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
  </div>
</template>
<script>
import { GetSettleCompanyList, GetCelebritySettlementList, RevokeCelebritySettlement, StartCelebritySettlement } from '@/api/mediaPromotion/PromotionSettlementApply'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import _ from 'lodash'
import { GetBaseDataByCodetype } from '@/api/common' // 公用接口
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'PromotionSettlementApply',
  components: { Pagination, AdvancedSearch, Contextmenu, CommonTable },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      handleStatusList: [
        { name: '待处理', value: '1' },
        { name: '已处理', value: '2' }
      ],
      totalAmountSelected: 0,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        handle_status: '1'
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      type: 'create',
      multipleSelection: [],
      bizCustomerList: [],
      shopList: [],
      // statusType:true,
      revokeType: false,
      celebPromoteUsCompany: []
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
    amountFormat,
    number_format,
    initListQuery() {
      if (this.listQuery.monthrange) {

      } else {

      }
    },

    selectable(row, index) {
      console.log(row, index, '选中')
    },
    // 获取列表
    getList(data = {}) {
      this.listLoading = true
      const { tableListQuery = {}} = data
      this.initListQuery()
      GetCelebritySettlementList({ ...this.listQuery, ...tableListQuery }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          // totalAmountSelected选中总金额
          let numData = 0
          this.list.forEach((item, index) => {
            numData += item.settlement_amount
          })
          this.totalAmountSelected = numData
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then(response => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      this.handleCommonReauest('celeb_promote_us_company', 'celebPromoteUsCompany') // 付款主体
    },
    getBizCustomerList: _.debounce(function(param) {
      GetSettleCompanyList({ company_names: param }).then(response => {
        if (response.data.res_status_code == 0) {
          this.bizCustomerList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }, 600),
    remoteMethod(query) {
      if (query !== '') {
        this.getBizCustomerList(query)
      } else {
        this.bizCustomerList = []
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    // 撤回
    handleWithdraw(val) {
      this.$confirm('是否撤回申请?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            const ids = this.getIdsForMultiple(val)
            instance.confirmButtonLoading = true
            RevokeCelebritySettlement({ parameter: ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    // 发起申请
    handleApply(val) {
      this.$confirm('是否发起申请?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            const ids = this.getIdsForMultiple(val)
            instance.confirmButtonLoading = true
            StartCelebritySettlement({ parameter: ids }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    getIdsForMultiple(arr) {
      const idArr = []
      arr.forEach(element => {
        idArr.push(element.id)
      })
      return idArr.join(',')
    },
    // 复选
    getSelectionData(data) {
      this.multipleSelection = data
    },
    selectInit(row, index) {
      if (row.settlement_apply_status == '5' || row.settlement_apply_status == '20' || row.settlement_apply_status == '40') {
        return true
      } else {
        return false
      }
    },
    // 全选
    handleSelectionChangeAll(data) {
      this.multipleSelection = data
    },
    // 右键
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      // 查看当前条数据   settlement_apply_status ：5,20,40 时为待处理 ，其他的为已处理
      if (this.activeTableRow.settlement_apply_status == 5 || this.activeTableRow.settlement_apply_status == 20 || this.activeTableRow.settlement_apply_status == 40) {
        this.revokeType = false
      } else {
        this.revokeType = true
      }
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
.textTips{
  color: black;
  margin-top: 10px;
}
</style>
