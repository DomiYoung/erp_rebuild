<!--
 * @Descripttion: 订单查询详情
 * @Author: etong
 * @Date: 2023-01-31 15:15:34
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-02 10:57:03
-->
<template>
  <div class="app-container">
    <div>
      <p class="fz-ll bold mg_10_0">订单信息</p>
      <div class="border"></div>
    </div>
    <el-row class="detail-container">
      <el-col :span="8">
        <p class="bold">交易信息</p>
        <p><span class="label">订单编号：</span><span>{{ formData.src_tids }}</span></p>
        <p><span class="label">支付宝交易号：</span><span>{{ formData.pay_no }}</span></p>
        <p><span class="label">创建时间：</span><span>{{ parseTime(formData.created) }}</span></p>
        <p><span class="label">付款时间：</span><span>{{ parseTime(formData.pay_time) }}</span></p>
        <p><span class="label">成交时间：</span><span></span></p>
      </el-col>
      <el-col :span="8">
        <p class="bold">买家信息</p>
        <p><span class="label">昵称：</span><span class="wwOnline"></span><span class="blueColor">{{ formData.buyer_nick? formData.buyer_nick:'***' }}</span></p>
        <p><span class="label">联系电话：</span><span>{{ formData.receiver_mobile }}</span></p>
        <p><span class="label">邮件：</span>***</p>
        <p><span class="label">支付宝：</span><span>{{ formData.pay_account }}</span></p>
      </el-col>
      <el-col :span="8">
        <p class="bold">物流信息</p>
        <p><span class="label">收货地址：</span><span>{{ formData.receiver_info }}</span></p>
        <p><span class="label">新收货地址：</span><span>{{ formData.receiver_info }}</span></p>
        <p><span class="label">运送方式：</span><span>快递</span></p>
        <p><span class="label">物流公司名称：-</span></p>
        <p><span class="label">运单号：</span><span>{{ formData.logistics_no }}</span></p>
      </el-col>
    </el-row>
    <div class="list-container">
      <CommonTable
        ref="commonTable"
        :span-method="objectSpanMethod"
        :list="formData.erp_details"
        :total="0"
        :field-conf="fieldConf"
        :table-class-name="'tableStyleNew'"
        :header-cell-class-name="'headerstyleNew'"
      >
        <template slot="goods_name" slot-scope="slotProps">
          <span class="blueColor inline-block">{{ slotProps.row.goods_name }}</span>
          <div class="card mt_05"><img src="../../../assets/orderImage/guaranteeCard.png" /></div>
          <div class="label ">
            <span class="greyColor">发货时间</span>
            <span v-if="parseTime(slotProps.row.consign_time)" class="greyColor">{{ parseTime(slotProps.row.consign_time) }}前发货</span>
          </div>
        </template>
        <template slot="spec_name" slot-scope="slotProps">
          <span class="greyColor">净含量：{{ slotProps.row.spec_name }}</span>
        </template>
        <template slot="paid" slot-scope="slotProps">
          <span>{{ number_format(slotProps.row.paid) }}</span>
          <div>
            <span>(快递:{{ number_format(slotProps.row.post_amount) }})</span>
          </div>
        </template>
      </CommonTable>
      <p v-if="formData.erp_details.length>0" class="fr"><span class="fz-m">实收款</span><span class="paidCls">{{ number_format(formData.erp_details[0].paid) }}</span></p>
    </div>
  </div>
</template>
<script>
import Api from '@/api/orderList/order'
import CommonTable from '@/components/CommonTable'
import { number_format, parseTime } from '@/utils/index'
export default {
  name: 'OrderDetail',
  components: {
    CommonTable
  },
  data() {
    return {
      trade_no: this.$route.query.trade_no,
      formData: {
        erp_details: []
      },
      detailLoading: false,
      fieldConf: {},
      spanArr: []

    }
  },
  created() {
    this.getDetail()
  },
  methods: {
    parseTime,
    number_format,
    getDetail() {
      this.detailLoading = true
      Api.GetQNOrderDetailByTradeNo({
        trade_no: this.trade_no
      }).then((res) => {
        this.detailLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf } = res.data.res_content
          this.formData = data_list && data_list[0]
          this.fieldConf = field_conf
          this.formData.erp_details && this.getSpanArr(this.formData.erp_details)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getSpanArr(data) {
      let pos = 0
      this.spanArr = []
      data.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          pos = 0
        } else {
          if (data[index].paid === data[index - 1].paid) {
            this.spanArr[pos] += 1
            this.spanArr.push(0)
          } else {
            this.spanArr.push(1)
            pos = index
          }
        }
      })
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (
        column.property === 'paid'
      ) {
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
.app-container{
  color: #111;
}
.blueColor{
  color: #3d7fff !important;
}
.redColor{
  color: #ff5000;
}
.greyColor{
  color: #808080 !important;
}
.border{
  width: 40px;
  margin-left: 20px;
  border-bottom: 2px rgb(61, 127, 255) solid;
}

.detail-container{
  margin: 20px 0;
  background: #f7f8fa;
  border: 1px solid #f7f8fa;
  border-radius: 10px;
  padding: 20px;
  font-size: 14px;
  font-family: PingFangSC-Regular;
  p {
    margin: 10px 0;
    height: 20px;
    line-height: 20px;
  }
}
.label{
  color: #848689;
  margin-right: 5px;
}
.wwOnline{
  background-image:
  -webkit-image-set(url('../../../assets/orderImage/wwOnline.gif') 1x , url('../../../assets/orderImage/wwOnline.gif') 2x);
  background-repeat:no-repeat;
  background-position:74% 8%;
  display: inline-block;
  width: 20px;
  height: 17px;
}
.card{
  width: 52px;
  height: 16px;
}
.paidCls{
  display: inline-block;
  font-size: 18px;
  color: #ff5000;
  margin-right: 15px;
  margin-left: 100px;
}
/deep/ {
  .list-container {
    .el-table::before{
      height: 0;
      width: 100%;
      bottom: 0;
      left: 0;
    }
    .el-table--group::after, .el-table--border::after{
      top: 0;
      right: 0;
      width: 0;
      height: 100%;
    }
    .el-table__body tr.current-row,.el-table__body tr.current-row > td,
    .el-table__body tr.hover-row,.el-table__body tr.hover-row > td,
    .el-table tbody tr:hover>td,
    .el-table__body tr.el-table__row--striped td,.el-table__row--striped{
      background-color: #fff !important;
    }
    .el-table th.el-table__cell.is-leaf, .el-table td.el-table__cell,.el-table--border{
      border: 0 !important;
    }
    .headerstyleNew{
      background-color: #f7f8fa;
    }
    .headerstyleNew:first-child{
      border-top-left-radius: 10px;
      border-bottom-left-radius: 10px;
    }
    .headerstyleNew:nth-child(8){
      border-top-right-radius: 10px;
      border-bottom-right-radius: 10px;
    }
    .el-table__body span{
      font-size: 14px;
      color: #111;
    }
  }
}

</style>
