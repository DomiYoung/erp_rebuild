<!-- 签署合同list -->
<template>
  <div class="app-tab-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.biz_customer_id" clearable filterable placeholder="结算公司" style="width: 220px;" class="filter-item" >
            <el-option v-for="item in companyList" :key="item.id" :label="item.name" :value="item.id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.pay_company_id" clearable filterable placeholder="付款主体" style="width: 220px;" class="filter-item" >
            <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int"/>
          </el-select>
          <el-input v-trim v-model="listQuery.creater_name" placeholder="申请人" clearable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
            <el-button v-waves :disabled="multipleSelection.length === 0" class="filter-item" type="primary" icon="el-icon-plus" @click="handleMultipleSignContract">发起合同</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px"/>
        </div>
      </AdvancedSearch>
    </div>
    <el-table
      v-loading="listLoading"
      v-if="isShow"
      ref="table"
      :key="2"
      :data="list"
      :span-method="objectSpanMethod"
      :row-class-name="rowClass"
      :height="tableHeight + 'px'"
      class="tableStyle2"
      border
      fit
      highlight-current-row
      header-cell-class-name="headerstyle2"
      @selection-change="handleSelectionChange">
      <el-table-column
        type="selection"
        width="40"/>
      <el-table-column label=" " prop="_index" width="40"/>
      <el-table-column label="红人昵称" prop="nick_name" align="left" width="140">
        <template slot-scope="scope">
          <span>{{ scope.row.nick_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="推广号" prop="work_no" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.work_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台" prop="work_name" align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.platform }}</span>
        </template>
      </el-table-column>
      <el-table-column label="形式" prop="work_type" align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.work_type }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="产品" prop="product" align="left" min-width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.product }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="signType === 'kolPurchase'" label="发布时间" prop="publish_time" align="left" width="100">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.publish_time, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column v-if="signType === 'cancelCooperation'" label="原合同号" prop="contract_no" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.contract_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="合同金额" prop="cost" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="佣金" prop="commission_rate" align="right" width="100">
        <template slot-scope="scope">
          <span v-if="scope.row.commission_rate">{{ scope.row.commission_rate * 100 }}%</span>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="结算公司" prop="company_name" align="left" min-width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="付款主体" prop="pay_company_name" align="left" min-width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.pay_company_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申请人" prop="creater_name" align="left" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.creater_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申请时间" prop="create_time" align="left" width="130">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time, '{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    <!-- 发起合同 弹窗 -->
    <SignContract ref="signContract" :ids="ids" :contract_type="listQuery.contract_type" @getList="getList"/>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promoteImplementation'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat, number_format } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import SignContract from './SignContract'
import { GetBaseDataByCodetype } from '@/api/common' // 公用接口

export default {
  name: 'MediaPromotionSignContractList',
  directives: { waves },
  components: {
    Pagination,
    AdvancedSearch,
    SignContract
  },
  props: {
    signType: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      tableHeight: 0, // 初始高度
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        contract_type: 1
      }, // 搜索条件
      list: [],
      companyList: [],
      contract_type: 0,
      spanArr: [],
      isShow: true,
      multipleSelection: [],
      ids: '',
      celebPromoteUsCompany: []
    }
  },
  mounted() {
    this.getInfo()
    this.getList()
    // 查询详情中table的类型
    if (this.signType === 'kolPurchase') {
      this.listQuery.contract_type = 1
    } else if (this.signType === 'cancelCooperation') {
      this.listQuery.contract_type = 2
    }
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    parseTime,
    amountFormat,
    number_format,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 45
    },

    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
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
      // 结算公司
      Api.GetCelebArchiveCompany().then(res => {
        if (res.data.res_status_code == 0) {
          this.companyList = res.data.res_content.company_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.handleCommonReauest('celeb_promote_us_company', 'celebPromoteUsCompany') // 付款主体
    },
    getList() {
      this.listLoading = true
      Api.GetContractApplyList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content
          this.formatList()
          // this.total = response.data.res_content.total_count; // 没有做分页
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
    async handleMultipleSignContract() {
      // 批量发起合同,结算公司，付款主体相同
      this.flag1 = this.multipleSelection.every(
        (item) => item.pay_company_id == this.multipleSelection[0].pay_company_id
      )
      if (!this.flag1) {
        return this.$message({
          type: 'error',
          message: '付款主体不同，请重新选择'
        })
      }
      this.flag2 = this.multipleSelection.every(
        (item) => item.biz_customer_id == this.multipleSelection[0].biz_customer_id
      )
      if (!this.flag2) {
        return this.$message({
          type: 'error',
          message: '结算公司不同，请重新选择'
        })
      }
      const ids = []
      this.multipleSelection.forEach((item) => {
        ids.push(item.id)
      })
      this.ids = ids.join(',')
      // 查询详情中table的类型
      await this.$nextTick()
      this.$refs['signContract'].handleOpen()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 根据index stripe
    rowClass({ row, rowIndex }) {
      if (row._index % 2 == 0) {
        return 'stripe_color'
      }
    },
    // 处理合并列数据,并重新计算index
    formatList() {
      this.spanArr = []
      let _index = 1
      let contactDot = 0
      this.isShow = false
      this.list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          this.$set(item, '_index', _index) // // 合并的列，修改其index
        } else {
          if (item.id === this.list[index - 1].id) {
            this.spanArr[contactDot] += 1
            this.spanArr.push(0)
            this.$set(item, '_index', this.list[index - 1]._index) // 合并的列，修改其index
          } else {
            contactDot = index
            this.spanArr.push(1)
            // 合并的列，修改其index
            _index = _index + 1
            this.$set(item, '_index', _index)
          }
        }
      })
      this.isShow = true
    },
    // 合并单元格
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 0 || columnIndex == 1 || columnIndex == 2 || columnIndex == 10 || columnIndex == 11 || columnIndex == 12 || columnIndex == 13) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    }

  }
}
</script>

<style lang="scss" scoped>
/deep/.tableStyle2 .el-table__body tr.stripe_color td {
  background-color: #fff;
}
/deep/.tableStyle2 .text-right .el-input__inner {
  text-align: right !important;
}
/deep/.tableStyle2 .el-table__header tr th .cell {
  padding: 0 5px !important;
}
/deep/.tableStyle2 .el-table__row td .cell {
  padding: 0 5px !important;
}
</style>
