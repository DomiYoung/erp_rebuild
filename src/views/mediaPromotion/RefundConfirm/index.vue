<template>
  <div>
    <!-- // 返佣确认 to 王琪 -->
    <div class="filter-container filterCoupon">
      <div>
        <el-select
          v-trim
          v-model="listQuery.commission_status"
          clearable
          filterable
          placeholder="状态"
          style="width: 200px;"
          class="filter-item">
          <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select
          v-trim
          v-model="listQuery.shop_no"
          clearable
          filterable
          placeholder="选择店铺"
          style="width: 200px;"
          class="filter-item">
          <el-option
            v-for="item in shopList"
            :key="item.shop_no"
            :label="item.shop_name"
            :value="item.shop_no"/>
        </el-select>
        <el-date-picker
          v-trim
          v-model="listQuery.commission_time"
          type="month"
          value-format="yyyy-MM"
          placeholder="选择月"
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleFilter"/>
        <el-select v-trim v-model="listQuery.type" style="width: 110px;" class="filter-item" @change="handleChangeFilter">
          <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input
          v-trim
          v-if="listQuery.type === 1"
          v-model="listQuery.work_no"
          clearable
          placeholder="请输入推广编号"
          style="width: 200px;margin-left:-5px;"
          class="filter-item" />
        <el-input
          v-trim
          v-if="listQuery.type === 2"
          v-model="listQuery.nick_name"
          clearable
          placeholder="请输入红人昵称"
          style="width: 200px;margin-left:-5px;"
          class="filter-item" />
        <el-input
          v-trim
          v-if="listQuery.type === 3"
          v-model="listQuery.coupon_name"
          clearable
          placeholder="请输入优惠券名称"
          style="width: 200px;margin-left:-5px;"
          class="filter-item" />
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves class="filter-item" type="primary" @click="handleCreateCoupon">新建优惠券</el-button>
        <el-button v-waves class="filter-item" type="primary" icon="" @click="handleUpload">
          <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
        </el-button>
        <el-dropdown v-if="listQuery.work_no" split-button type="primary" class="filter-item ml_10">
          推广优惠券明细导出
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item size="mini" @click.native="handleExport(1)">成交订单明细</el-dropdown-item>
            <el-dropdown-item size="mini" @click.native="handleExport(0)">重复订单明细</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
      <div class="msg"><i class="el-icon-warning"></i><span style="font-size:14px;padding-left:10px">数据统计截止至昨日</span></div>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :height="tableHeight"
      :key="0"
      :data="list"
      :summary-method="summaryMethod"
      show-summary
      border
      header-cell-class-name="headerstyle2"
      class="tableStyle2"
      fit
      highlight-current-row
      style="width:100%;"
      @row-contextmenu="openMenu"
      @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column
          v-if="item.field_code=='coupon_name'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span class="underline blue cp" @click="handleInfo(scope.row)">{{ scope.row.coupon_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='coupon_validity_time'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <div>
              <span>{{ scope.row.coupon_validity_time }}-</span>
              <span style="display:block">{{ scope.row.coupon_validity_time_end }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='settlement_period'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span class="red">{{ scope.row.settlement_period }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='pay_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.pay_money) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='actual_all_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.actual_all_money) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='actual_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.actual_money) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='refund_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.refund_money) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='refund_rate'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(rideClac(Number(scope.row.refund_rate),100)) }}%</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='pure_pay_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.pure_pay_money) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='commission_rate'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ number_format(rideClac(Number(scope.row.commission_rate),100)) }}%</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='back_commission_money'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span :style="{'color':(scope.row.commission_changed==1?'#FF0000':'#000')}">{{ number_format(scope.row.back_commission_money) }}</span>
            <el-tooltip v-if="scope.row.commission_changed==1" content="手工调整佣金" placement="top" effect="light">
              <i v-if="scope.row.commission_changed==1" class="el-icon-warning red"></i>
            </el-tooltip>
          </template>
        </el-table-column>
        <el-table-column
          v-else-if="item.field_code=='commission_status'"
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span v-if="scope.row.commission_status == '10'" style="margin-right:10px;">待关联</span>
            <el-button
              v-waves
              v-if="scope.row.commission_status == '20' && checkPermissionByMeta('confirmTheCommission',$route.meta.page_functions)=='9'"
              class="filter-item mr-10"
              type="primary"
              @click="handleComfirm(scope.row)">确认佣金</el-button>
            <span v-if="scope.row.commission_status == '20' && checkPermissionByMeta('confirmTheCommission',$route.meta.page_functions) !=='9'" style="margin-right:10px;">待确认</span>
            <span
              v-if="scope.row.commission_status == '30'"
              style="margin-right:10px;">已确认</span>
          </template>
        </el-table-column>
        <el-table-column
          v-else
          :label="item.field_name"
          :key="index"
          :prop="item.field_code"
          :align="item.text_align"
          :min-width="item.field_width?item.field_width:''"
          sortable>
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="60">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.commission_status == 20 && checkPermissionByMeta('confirmTheCommission',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-position" @click.native="handleComfirm(activeTableRow)">
          <span>确认佣金</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.commission_status == 20 && checkPermissionByMeta('settlementPeriod',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-edit" @click.native="handleSettlementPeriod(activeTableRow)">
          <span>修改结算周期</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.commission_status == 20 && checkPermissionByMeta('backCommission',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-money" @click.native="handleBackCommission(activeTableRow)">
          <span>修改返佣金额</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.commission_status !== 30" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.commission_status == 30 && checkPermissionByMeta('revocation',this.$route.meta.page_functions)=='9'" size="mini" icon="el-icon-folder" @click.native="handleCancel(activeTableRow)">
          <span>撤销</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" title="操作记录" show-type="text" type="celeb_promote_coupon_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offset-y="70" :method="field_conf.function_method" @refresh="getList"/>
    <!-- 新增/编辑 优惠券 -->
    <DiscountCoupon ref="DiscountCoupon" :flag="flag" :title-name="titleName" @handleCloseCoupon="handleCloseCoupon"/>
    <!-- 抽屉-优惠券明细 -->
    <Drawer
      :wrapper-closable="true"
      :visible.sync="visible"
      :title="coupon_name"
      :size="'80%'"
      :append-to-body="true"
      :is-show-tab="true">
      <div slot="body">
        <CouponDetail ref="CouponDetail" :coupon_detail="coupon_detail" @refreshList="refreshList"/>
      </div>
    </Drawer>
    <!-- 修改返佣金额 -->
    <BackCommission ref="BackCommission" :coupon_data="coupon_data" @saveCommissionInfo="saveCommissionInfo"/>
    <!-- 修改结算周期 -->
    <SettlementPeriod ref="SettlementPeriod" :coupon_data="coupon_data" @savePeriodInfo="savePeriodInfo"/>
    <UploadTemplate ref="uploadTemplate" template-code="group_coupon_import" @changeFile="clearErrorData" @submitFile="submitFile">
      <div v-if="errorList.length>0" slot="errorTable">
        <p class="bold color7f">错误信息</p>
        <el-table ref="table" :data="errorList" :height="300" border fit stripe highlight-current-row header-cell-class-name="headerstyle2" class="tableStyle2">
          <el-table-column label="行数" prop="row_index" align="center" width="50"/>
          <el-table-column label="错误信息" prop="error_list" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.error_list.join("，") }}</span>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </UploadTemplate>
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/refundConfirm'
import { GetShopList, GetBaseDataByCodetype } from '@/api/common'
import { parseTime, rideClac, excClac, exportBlob, number_format, addClac } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import Drawer from '@/components/Drawer'
import DiscountCoupon from '../components/DiscountCoupon'
import CouponDetail from '../components/CouponDetail'
import BackCommission from '../components/BackCommission'
import SettlementPeriod from '../components/SettlementPeriod'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import UploadTemplate from '@/components/UploadTemplate'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'RefundConfirm',
  directives: { waves },
  components: {
    Pagination,
    HeaderContextmenu,
    Contextmenu,
    Drawer,
    DiscountCoupon,
    CouponDetail,
    BackCommission,
    SettlementPeriod,
    Log,
    UploadTemplate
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
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        type: 1,
        work_no: '',
        nick_name: '',
        commission_time: parseTime(new Date(new Date().getTime()), '{y}-{m}')
      },
      flag: 'create',
      listLoading: false,
      typeList: [
        {
          name: '推广编号',
          value: 1
        },
        {
          name: '红人昵称',
          value: 2
        },
        {
          name: '优惠券名称',
          value: 3
        }
      ],
      statusList: [],
      list: [],
      shopList: [],
      field_conf: {},
      activeTableRow: {},
      summaryHeight: 0,
      visible: false,
      coupon_name: '', // 红人名称
      coupon_detail: {},
      coupon_data: {},
      titleName: null,
      uploadFormdata: {},
      errorList: []
    }
  },
  created() {
    this.getList()
    this.getInfo()
  },

  methods: {
    number_format,
    parseTime,
    rideClac,
    excClac,
    addClac,
    checkPermissionByMeta,
    exportBlob,

    getInfo() {
      GetShopList({ shop_type: 'Tmall' }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'celeb_promote_commission_status'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      Api.GetCouponCommissionList(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, total_count, field_conf } = res.data.res_content
          this.$set(this, 'list', data_list)
          this.$set(this, 'total', total_count)
          this.$set(this, 'field_conf', field_conf)
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 修改结算周期后 刷新列表
    savePeriodInfo() {
      this.getList()
    },
    // 修改返佣金额后 刷新列表
    saveCommissionInfo() {
      this.getList()
    },
    // 明细内修改结算周期和返佣金额后 刷新优惠券列表
    refreshList() {
      this.getList()
    },
    // 查看优惠券明细
    handleInfo(row) {
      this.coupon_name = row.coupon_name
      this.visible = true
      this.coupon_detail = Object.assign({}, row)
      this.$nextTick(() => {
        this.$refs.CouponDetail.getCouponSummary(row.id)
      })
    },
    // 新建优惠券
    handleCreateCoupon() {
      this.flag = 'create'
      this.titleName = '新建优惠券'
      this.$nextTick(() => {
        this.$refs.DiscountCoupon.handleOpen()
      })
    },
    clearErrorData() {
      this.errorList = []
    },
    handleUpload() {
      this.uploadFormdata.path = ''
      this.clearErrorData()
      this.$refs.uploadTemplate.handleOpen()
    },
    handleExport(is_currCouponSettle) {
      Api.ExportCouponByWorkNo({
        is_currCouponSettle,
        work_no: this.listQuery.work_no
      }).then((res) => {
        this.exportBlob(res)
      })
    },
    submitFile(path) {
      Api.CouponUpload({ file_path: path }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.$refs.uploadTemplate.handleClose()
          this.handleFilter()
        } else if (res.data.res_status_code == 50001) {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.errorList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      }
      )
    },
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 关闭优惠券弹框 刷新列表
    handleCloseCoupon() {
      this.getList()
    },
    // 切换搜索条件
    handleChangeFilter() {
      this.$set(this.listQuery, 'nick_name', '') // 红人昵称
      this.$set(this.listQuery, 'coupon_name', '')// 优惠券
      this.$set(this.listQuery, 'work_no', '')// 推广号
    },
    // 确认佣金
    handleComfirm(row) {
      this.$confirm('<strong>确认佣金后，将使用当前返佣金额给红<br>人进行佣金的结算。</strong>', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        dangerouslyUseHTMLString: true,
        center: true
      }).then(() => {
        const coupon_info = {}
        coupon_info.id = row.id
        coupon_info.action_name = 'confirm'
        this.saveInfo(coupon_info)
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 撤销
    handleCancel(row) {
      const coupon_info = {}
      coupon_info.id = row.id
      coupon_info.action_name = 'cancel'
      this.saveInfo(coupon_info)
    },
    // 右键编辑
    handleEdit(row) {
      this.flag = 'edit'
      this.titleName = '编辑优惠券'
      this.$nextTick(() => {
        this.$refs.DiscountCoupon.handleOpen()
        this.$refs.DiscountCoupon.getCouponData(row.id)
      })
    },
    // 修改结算周期
    handleSettlementPeriod(row) {
      const coupon_data = Object.assign({}, row)
      coupon_data['action_type'] = 'refundConfirm'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.SettlementPeriod.handleOpen()
    },
    // 修改返佣金额
    handleBackCommission(row) {
      const coupon_data = Object.assign({}, row)
      coupon_data['action_type'] = 'refundConfirm'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.BackCommission.handleOpen()
    },
    // 修改状态
    saveInfo(coupon_info) {
      Api.ModifyCommission(coupon_info).then((res) => {
        if (res.data.res_status_code == 0) {
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const sumList = ['pay_money', 'actual_all_money', 'actual_money', 'refund_money', 'pure_pay_money', 'back_commission_money']
      sumList.forEach(property => {
        values[property] = data.map(item => Number(item[property]))
      })
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
        }
        if (sumList.includes(column.property)) {
          sums[index] = this.number_format(this.sum(values[column.property]))
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    }
  }
}
</script>
<style lang="scss" scoped>
.filterCoupon{
  display: flex;
  justify-content: space-between;
  padding-bottom:0;
  .msg{
    display: flex;
    align-items: center;
    color: #7f7f7f;
    margin-right: 30px;
    font-size: 14px;
    i{
      font-size: 20px;
    }
  }
}
.filter-container
  .filter-item
  /deep/
  .el-button-group
  > .el-button:not(:last-child) {
  padding-bottom: 8px;
}
</style>

