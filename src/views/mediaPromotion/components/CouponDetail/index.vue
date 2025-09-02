<template>
  <div class="box">
    <!-- 优惠券 todo 王琪 -->
    <div v-loading="detailLoading">
      <div class="detailContent">
        <div class="detailBox whitebg">
          <div class="detailFlex">
            <strong>店长上传优惠券数据</strong>
            <p><a @click="LookMore()">查看更多数据  ></a></p>
          </div>
          <div class="detailRow">
            <p><strong>{{ number_format(upload_coupon.issue_number,0) }}</strong><span>发行张数</span></p>
            <p><strong>{{ number_format(upload_coupon.receive_number,0) }}</strong><span>领取</span></p>
            <p><strong>{{ number_format(upload_coupon.use_number,0) }}</strong><span>使用</span></p>
            <p><strong>{{ rideClac(Number(upload_coupon.use_rate),100) }}%</strong><span>使用率</span></p>
          </div>
          <div class="detailRow">
            <p><strong>{{ number_format(upload_coupon.pay_number,0) }}</strong><span>支付件数</span></p>
            <p><strong>{{ amountFormat(upload_coupon.pay_money) }}</strong><span>天猫支付金额</span></p>
            <p style="flex:2">
              <strong v-if="parseTime(upload_coupon.coupon_validity_time,'{y}-{m}-{d}') || parseTime(upload_coupon.coupon_validity_time_end,'{y}-{m}-{d}')" style="font-weight: normal;">
                {{ parseTime(upload_coupon.coupon_validity_time,'{y}-{m}-{d}') }} 至 {{ parseTime(upload_coupon.coupon_validity_time_end,'{y}-{m}-{d}') }}
              </strong>
              <strong v-else>无</strong>
              <span>有效时间</span>
            </p>
          </div>
        </div>
        <div class="detailBox whitebg" style="margin-left:10px">
          <div class="detailFlex" style="height: 50px;">
            <strong>实际返佣数据</strong>
            <p>
              <a v-if="coupon_detail.commission_status==20 && checkPermissionByMeta('settlementPeriod',this.$route.meta.page_functions)=='9'" @click="handleSettlementPeriod()">修改结算周期｜</a>
              <a v-if="coupon_detail.commission_status==20 && checkPermissionByMeta('backCommission',this.$route.meta.page_functions)=='9'" @click="handleBackCommission()">修改返佣金额</a>
            </p>
          </div>
          <div class="detailRow">
            <p><strong>{{ real_coupon.actual_all_money?amountFormat(real_coupon.actual_all_money):real_coupon.actual_all_money }}</strong><span>订单成交金额</span></p>
            <p><strong>{{ real_coupon.actual_money?amountFormat(real_coupon.actual_money):real_coupon.actual_money }}</strong><span>返佣订单金额</span></p>
            <p><strong>{{ real_coupon.refund_money?amountFormat(real_coupon.refund_money):real_coupon.refund_money }}</strong><span>返佣订单退款</span></p>
            <p><strong>{{ rideClac(Number(real_coupon.refund_rate),100) }}%</strong><span>退款率</span></p>
          </div>
          <div class="detailRow">
            <p><strong>{{ real_coupon.pure_pay_money?amountFormat(real_coupon.pure_pay_money):real_coupon.pure_pay_money }}</strong><span>返佣订单净额</span></p>
            <p><strong>{{ rideClac(Number(real_coupon.commission_rate),100) }}%</strong><span>佣金比例</span></p>
            <p><strong>{{ real_coupon.back_commission_money?amountFormat(real_coupon.back_commission_money):real_coupon.back_commission_money }}</strong><span>红人返佣金额</span></p>
            <p><strong style="color:red">{{ real_coupon.left_days }}/{{ real_coupon.settlement_period }}</strong><span>剩余天数/结算周期</span></p>
          </div>
        </div>
      </div>
      <div>
        <div class="filter-container detailFilter whitebg">
          <div>
            <el-select v-trim v-model="detailistQuery.order_status" clearable filterable placeholder="状态" style="width: 200px;">
              <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-select v-trim v-model="detailistQuery.type" style="width: 110px;" @change="handleChangeFilter">
              <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-input
              v-trim
              v-if="detailistQuery.type === 1"
              v-model="detailistQuery.origin_order"
              clearable
              placeholder="请输入原始单号"
              style="width: 200px;margin-left:-5px;" />
            <el-input
              v-trim
              v-if="detailistQuery.type === 2"
              v-model="detailistQuery.wdt_order"
              clearable
              placeholder="请输入旺店通单号"
              style="width: 200px;margin-left:-5px;" />
            <el-select v-trim v-model="detailistQuery.product_type" clearable filterable placeholder="商品类型" style="width: 200px;">
              <el-option v-for="item in productTypeList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-select v-trim v-model="detailistQuery.is_currCouponSettle" clearable filterable style="width: 150px;" placeholder="是否为本优惠券结算">
              <el-option v-for="item in isCurrCouponSettleList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves :loading="btnLoading" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
          </div>
          <div class="msg"><i class="el-icon-warning"></i><span style="font-size:14px;padding-left:10px">数据统计截止至昨日</span></div>
        </div>
        <CommonTable
          ref="commonTable"
          :list="detaiList"
          :total="total"
          :field-conf="fieldConf"
          :list-query="detailistQuery"
          :list-loading="listLoading"
          height="500px"
          @refresh="getList"
      /></div>
    </div>
    <!-- 查看更多优惠券 -->
    <DiscountCoupon ref="DiscountCoupon" :flag="flag" :title-name="titleName"/>
    <!-- 修改返佣金额 -->
    <BackCommission ref="BackCommission" :coupon_data="coupon_data" @saveCommissionInfo="saveCommissionInfo"/>
    <!-- 修改结算周期 -->
    <SettlementPeriod ref="SettlementPeriod" :coupon_data="coupon_data" @savePeriodInfo="savePeriodInfo"/>
  </div>

</template>
<script>
import Api from '@/api/mediaPromotion/refundConfirm'
import { parseTime, number_format, rideClac, amountFormat, exportBlob } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination'
import DiscountCoupon from '../../components/DiscountCoupon'
import BackCommission from '../../components/BackCommission'
import SettlementPeriod from '../../components/SettlementPeriod'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CommonTable from '@/components/CommonTable'
export default {
  name: 'CouponDetail',
  directives: { waves },
  components: {
    Pagination,
    DiscountCoupon,
    BackCommission,
    SettlementPeriod,
    CommonTable
  },
  props: {
    coupon_detail: {
      type: Object
    }
  },
  data() {
    return {
      total: 0,
      detailLoading: true,
      listLoading: true,
      upload_coupon: {},
      real_coupon: {},
      flag: null,
      titleName: null,
      coupon_data: {},
      detaiList: [],
      detailistQuery: {
        page_size: 50,
        page_no: 1,
        type: 1,
        celeb_coupon_id: '',
        wdt_order: '',
        origin_order: '',
        order_status: '',
        product_type: 'promote'
      },
      statusList: [],
      productTypeList: [],
      typeList: [
        {
          name: '原始单号',
          value: 1
        },
        {
          name: '旺店通单号',
          value: 2
        }
      ],
      isCurrCouponSettleList: [
        {
          name: '是',
          value: 1
        },
        {
          name: '否',
          value: 0
        }
      ],
      btnLoading: false,
      fieldConf: {}
    }
  },
  methods: {
    parseTime,
    number_format,
    amountFormat,
    rideClac,
    checkPermissionByMeta,
    exportBlob,
    getCouponSummary(id) {
      this.detailistQuery.celeb_coupon_id = id
      this.detailistQuery.type = 1
      this.detailistQuery.order_status = ''
      this.detailistQuery.origin_order = ''
      this.detailistQuery.wdt_order = ''
      this.detailistQuery.product_type = 'promote'
      this.getList()
      this.getData(id)
      this.getInfo()
    },
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      Api.GetCouponDetailList({ ...this.detailistQuery, ...tableListQuery }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detaiList = data_list
          this.total = total_count
          this.fieldConf = field_conf
          this.$nextTick(() => {
            this.$refs.commonTable && this.$refs.commonTable.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getData(id) {
      this.detailLoading = true
      Api.GetCouponSummary({ id: id }).then((res) => {
        this.detailLoading = false
        if (res.data.res_status_code == 0) {
          this.upload_coupon = res.data.res_content.upload_coupon
          this.real_coupon = res.data.res_content.real_coupon
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'celeb_promote_order_status' }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'celeb_promote_coupon_product_type' }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.productTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    LookMore() {
      this.flag = 'look'
      this.titleName = '查看优惠券'
      this.$nextTick(() => {
        this.$refs.DiscountCoupon.handleOpen()
        this.$refs.DiscountCoupon.getCouponData(this.coupon_detail.id)
      })
    },
    // 修改结算周期
    handleSettlementPeriod() {
      const coupon_data = Object.assign({}, this.coupon_detail)
      coupon_data['action_type'] = 'refundConfirm'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.SettlementPeriod.handleOpen()
    },
    // 修改返佣金额
    handleBackCommission() {
      const coupon_data = Object.assign({}, this.coupon_detail)
      coupon_data['action_type'] = 'refundConfirm'
      this.$set(this, 'coupon_data', coupon_data)
      this.$refs.BackCommission.handleOpen()
    },
    savePeriodInfo() {
      this.getData(this.coupon_detail.id)
      this.$emit('refreshList')
    },
    saveCommissionInfo() {
      this.getData(this.coupon_detail.id)
      this.$emit('refreshList')
    },
    handleChangeFilter() {
      this.detailistQuery.origin_order = ''
      this.detailistQuery.wdt_order = ''
    },
    handleFilter() {
      this.detailistQuery.page_no = 1
      this.getList()
    },
    // 导出
    handleDownload() {
      this.btnLoading = true
      Api.ExportCouponDetailList({ ...this.detailistQuery }).then((res) => {
        this.btnLoading = false
        this.exportBlob(res)
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.detailContent{
  display: flex;
  p,strong{
    color: #606266;
  }
}
.detailFlex{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.detailBox{
  margin: 10px 0;
  padding: 0 10px;
  flex: 1;
  p:last-child,p:nth-child(4){
    border: 0;
  }
}
.detailRow{
  display: flex;
}
.detailRow{
  p{
    flex: 1;
    height: 60px;
    display: flex;
    flex-direction: column;
    text-align: center;
    justify-content: flex-end;
    border-right:1px solid #d7d7d7;
  }
  span{
    display: inline-block;
    height: 36px;
    line-height: 36px;
    font-size: 14px;
  }
  strong{
    font-size: 22px;
  }
}
.detailFilter{
  padding: 10px 0 10px 20px;
  display: flex;
  justify-content: space-between;
  .msg{
    display: flex;
    align-items: center;
    color: #7f7f7f;
    margin-right: 20px;
    font-size: 14px;
    i{
      font-size: 20px;
    }
  }
}
.tableS{
  margin: 10px 0;
}
.box{
    height: 95vh;
    overflow: auto;
}
</style>
