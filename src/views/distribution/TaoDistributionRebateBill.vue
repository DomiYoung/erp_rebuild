<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 10:54:49
 * @LastEditors: etong
 * @LastEditTime: 2020-11-05 15:53:37
-->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <span class="filter-item date-picker-smaller">
        <el-date-picker
          v-trim
          v-model="time1"
          :picker-options="pickerOptions"
          type="monthrange"
          size="mini"
          value-format="yyyy-MM"
          format="yyyy-MM"
          range-separator="至"
          start-placeholder="开始账期"
          end-placeholder="结束账期"
          @keyup.enter.native="handleFilter"
          @change="changeCreateTime"/>
      </span>
      <el-select v-trim v-model="listQuery.client_code" class="filter-item" clearable style="width: 200px;" placeholder="请选择客户" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in activityCustomerObjectList" :key="item.id" :label="item.client_username" :value="item.id"/>
      </el-select>
      <el-select v-trim v-model="listQuery.bill_status" class="filter-item" clearable style="width: 200px;" placeholder="状态" filterable @keyup.enter.native="handleFilter">
        <el-option v-for="item in bill_statusList" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <div class="multiple-operation-button-group">
      <el-button v-waves v-if="list.length>0" class="filter-item" type="primary" icon="el-icon-folder-add" @click="handleAdopt(1)">批量提交</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :row-key="'id'"
      :data="list"
      :row-style="{height:'40px'}"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @selection-change="handleSelectionChange"
      @row-click="openMenu"
      @header-dragend="handleDragent">
      <el-table-column
        :selectable="checkSelectable"
        type="selection"
        width="55"/>
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='rebate_bill_month_value'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='账期' prop='trade_no' align="left" width="130" fixed > -->
          <template slot-scope="scope">
            <div>
              <span ref="list-copy" style="cursor:pointer;">{{ scope.row.rebate_bill_month_value }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_code'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户编码' prop='trade_no' align="left" width="130" fixed > -->
          <template slot-scope="scope">
            <div>
              <a style="cursor:pointer;" @click="gotoDetail(scope.row)">{{ scope.row.client_code }}</a>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_username'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='客户网名' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.client_username }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='bill_status'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='状态' prop='trade_status' align="center" width="100" fixed> -->
          <template slot-scope="scope">
            <el-tag v-if="scope.row.bill_status == '01'" type="info" >待确认</el-tag>
            <el-tag v-if="scope.row.bill_status == '10'">已支付</el-tag>
            <el-tag v-if="scope.row.bill_status == '05'" type="warning">待支付</el-tag>
            <el-tag v-if="scope.row.bill_status == '15'" type="danger">支付失败</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='client_phone'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='手机号' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.client_phone }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='biz_customer_name'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='结算主体' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <div>
                <el-tag v-if="scope.row.biz_customer_type == '0'" >公司</el-tag>
                <el-tag v-if="scope.row.biz_customer_type == '1'" type="success">个人</el-tag>
              </div>
              <span>{{ scope.row.biz_customer_name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='settle_account'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='结算账号' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.settle_method_name + "/"+ scope.row.settle_account }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='goods_num'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='商品数量' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.goods_num }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='order_num'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='订单数量' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.order_num }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='order_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='订单金额' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ amountFormat(scope.row.order_amount) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='rebate_amount'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='返佣金额' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <div>
              <span>{{ amountFormat(scope.row.rebate_amount) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column v-if="item.field_code=='remarks'" :show-overflow-tooltip="true" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <!-- <el-table-column label='备注' prop='trade_no' align="left" width="130" fixed> -->
          <template slot-scope="scope">
            <span>{{ scope.row.remarks }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="((activeTableRow.bill_status == '01' || activeTableRow.bill_status == '15'))"
          size="mini"
          icon="el-icon-position"
          @click.native="handleAdopt()">
          <span>提交账单</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-loading="exportExcelLoading"
          size="mini"
          icon="el-icon-video-play"
          @click.native="handleExportExcel(activeTableRow)">
          <span>导出</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import {
  GetRebateBillList, // 获取列表
  submitRebateBill, // 提交
  GetRebateBillDetailsList //
} from '@/api/taoDistribution/TaoDistributionRebateBill'
import {
  GetClientList // 查询客户
} from '@/api/taoDistribution/RebateActivityManagement'
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'TaoDistributionCustomerManagement',
  components: {
    Pagination,
    Contextmenu,
    AdvancedSearch,
    HeaderContextmenu,
    Log
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      time1: '', // 创建时间
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      summaryHeight: 0,
      exportExcelFlag: false, // 导出excel时间慢
      field_conf: {},
      pickerOptions: {
        shortcuts: [{
          text: '本月',
          onClick(picker) {
            picker.$emit('pick', [new Date(), new Date()])
          }
        }, {
          text: '今年至今',
          onClick(picker) {
            const end = new Date()
            const start = new Date(new Date().getFullYear(), 0)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近六个月',
          onClick(picker) {
            const end = new Date()
            const start = new Date()
            start.setMonth(start.getMonth() - 6)
            picker.$emit('pick', [start, end])
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date()
            const start = new Date()
            start.setMonth(start.getMonth() - 3)
            picker.$emit('pick', [start, end])
          }
        }
        ]
      },
      activityCustomerObjectList: [], // 查询客户下拉表
      bill_statusList: [], // 状态
      exportExcelLoading: false, // 导出状态
      tableTemplateList: [] // 选择的商品
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,

    async getInfo() {
      // 活状态
      await GetBaseDataByCodetype({ codetype: 'tfx_bill_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.bill_statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取客户
      await GetClientList({}).then(res => {
        if (res.data.res_status_code == 0) {
          this.activityCustomerObjectList = JSON.parse(JSON.stringify(res.data.res_content))
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.getList()
    },
    /**
         * @description: 清空查询条件
         * @param {type}
         * @return {type}
         */
    clearQuery() {
      this.listQuery.time1 = []
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    /**
         * @description: 查询列表
         * @param {type}
         * @return {type}
         */
    getList() {
      this.listLoading = true
      this.tableTemplateList = []
      const listQuery = Object.assign({}, this.listQuery)
      // 活动开始开始时间，活动开始结束时间
      if (this.time1 && this.time1.length > 0) {
        listQuery.start_account_period = this.time1[0]
        listQuery.end_account_period = this.time1[1]
      }
      GetRebateBillList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.field_conf = response.data.res_content.field_conf
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
          this.$nextTick(() => {
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          return this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 提交客审
         * @param {type}
         * @return {type}
         */
    handleAdopt(type = 0) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            submitRebateBill({
              rebate_bill_ids: type > 0 ? this.tableTemplateList.map((item) => {
                return item.id
              }).join(',') : this.activeTableRow.id
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {
        // this.$message({
        //     type: "info",
        //     message: "已取消操作"
        // });
      })
    },
    /**
         * @description: 打开右键
         * @param {type}
         * @return {type}
         */
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.list.forEach((item, index) => {
        if (row.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(
        this.list.length,
        this.listQuery.page_no,
        this.listQuery.page_size,
        this.listindex,
        this.total
      );
      [this.btnPrev, this.btnNext] = arr
    },
    /**
         * @description:
         * @param {type}
         * @return {type}
         */
    checkSelectable(row) {
      return row.bill_status == '01' || row.bill_status == '15'
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    /**
         * @description: 更改建单时间
         * @param {type}
         * @return {type}
         */
    changeCreateTime() {
      this.$set(this.listQuery, 'start_account_period', (this.time1 && this.time1[0]) || '')
      this.$set(this.listQuery, 'end_account_period', (this.time1 && this.time1[1]) || '')
      this.handleFilter()
    },
    /**
         * @description: 批量提交
         * @param {type}
         * @return {type}
         */
    handleMultipleSubmit() {

    },
    /**
         * @description: 返款明细页面
         * @param {type}
         * @return {type}
         */
    gotoDetail(row) {
      this.$router.push({
        path: 'taoDistributionRebateBillDetail',
        query: {
          id: row.id,
          period: row.rebate_bill_month_value,
          name: row.client_username
        }

      })
    },
    /**
         * @description: 点击导出excel
         * @param type {number} 1 导出 2 强制财审导出
         * @return {type}
         */
    handleExportExcel(el) {
      this.exportExcelLoading = true
      GetRebateBillDetailsList({ export_excel: 1, rebate_bill_id: el.id }).then(response => {
        this.exportExcelLoading = false
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 选择列表
         * @param {type}
         * @return {type}
         */
    handleSelectionChange(item) {
      this.tableTemplateList = item
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    a {
        color: rgb(66, 185, 131);
        text-decoration: underline;
    }
    /* 用来设置当前页面element全局table 选中某行时的背景色*/
    /deep/.el-table__body tr.current-row > td {
        background-color: #f0f9eb !important;
    }
    .multiple-operation-button-group {
        overflow: hidden;
        margin-bottom: 10px;
    }
    /deep/ .el-date-editor .el-range-separator {
        width: 8%;
    }
</style>
