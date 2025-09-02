<!--
 * @Descripttion: 订单查询详情
 * @Author: etong
 * @Date: 2023-01-31 15:15:34
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-02 13:03:53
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
        <p><span class="label">订单编号：</span><span>{{ formData.src_tids }}</span><span class="cp blueColor ml_05">复制</span></p>
        <p><span class="label">支付宝交易号：</span><span>{{ formData.pay_no }}</span><span v-if="formData.pay_no" class="cp blueColor ml_05">复制</span></p>
        <p><span class="label">创建时间：</span><span>{{ parseTime(formData.created) }}</span></p>
        <p><span class="label">付款时间：</span><span>{{ parseTime(formData.pay_time) }}</span></p>
        <p><span class="label">成交时间：</span><span>{{ parseTime(formData.modified) }}</span></p>
      </el-col>
      <el-col :span="8">
        <p class="bold"><span>买家信息</span><img class="ml_05" src="../../../assets/orderImage/hidden.jpg" /></p>
        <p><span class="label">昵称：</span><span class="wwOnline"></span><span class="blueColor">{{ formData.buyer_nick? formData.buyer_nick:'***' }}</span></p>
        <p><span class="label">联系电话：</span><span>{{ formData.receiver_mobile }}</span></p>
        <p><span class="label">邮件：</span>***</p>
        <p><span class="label">支付宝：</span><span>{{ formData.pay_account?formData.pay_account:'***' }}</span><span class="blueColor ml_05">付款给买家</span></p>
        <p class="tipCls">
          <span>该功能为支付宝<span class="blueColor">即时到帐</span>，用于退运费等小额退款，请谨慎操作</span>
        </p>
      </el-col>
      <el-col :span="8">
        <p class="bold">物流信息<img class="ml_05" src="../../../assets/orderImage/hidden.jpg" /></p>
        <div class="flex"><div class="label" style="width:95px">收货地址：</div><div>{{ formData.receiver_info }}</div></div>
        <div class="flex"><div class="label" style="width:95px">新收货地址：</div><div>{{ formData.receiver_info }}</div></div>
        <p><span class="label">运送方式：</span><span>快递</span></p>
        <p><span class="label">物流公司名称：-</span></p>
        <p><span class="label">运单号：</span><span>{{ formData.logistics_no }}</span>
        <span class="blueColor ml_05">查看物流信息</span></p>
      </el-col>
    </el-row>
    <div class="list-container">
      <div v-loading="detailLoading" class="box">
        <div class="title flexC">
          <div class="t1">宝贝</div>
          <div class="t2">宝贝属性</div>
          <div class="t2">状态</div>
          <div class="t2">服务</div>
          <div class="t2">单价</div>
          <div class="t2">数量</div>
          <div class="t2">优惠</div>
          <div class="t3">商品总价</div>
        </div>
        <div class="pbom">
          <!-- 商品明细列表 -->
          <div class="c1">
            <div v-for="(a,ai) in formData.erp_details" :key="ai" class="worklog">
              <!-- 宝贝 -->
              <div class="c1f">
                <div class="picUrl">
                  <img :src="a.pic_url"/>
                </div>
                <div class="c1Con">
                  <div class="blueColor inline-block">{{ a.goods_name }}</div>
                  <div class="card mt_05"><img src="../../../assets/orderImage/guaranteeCard.png" /></div>
                  <div class="greyColor">发货时间：<span v-if="parseTime(a.consign_time)">{{ a.consign_time }}</span></div>
                </div>
              </div>
              <!-- 宝贝属性 -->
              <div class="c1r">
                <div class="greyColor">净含量：{{ a.spec_name }}</div>
              </div>
              <!-- 状态 -->
              <div class="c1r">
                <div>{{ a.trade_status }}</div>
              </div>
              <!-- 服务 -->
              <div class="c1r">
                <div>{{ a.service }}</div>
              </div>
              <!-- 单价 -->
              <div class="c1r">
                <div>{{ number_format(a.order_price) }}</div>
              </div>
              <!-- 数量 -->
              <div class="c1r">
                <div>{{ number_format(a.actual_num,0) }}</div>
              </div>
              <!-- 优惠 -->
              <div class="c1r"></div>
            </div>
          </div>
          <!-- 总价 -->
          <div v-if="formData.erp_details.length>0" class="c2">
            <div>
              <span>{{ number_format(formData.erp_details[0].paid) }}</span>
              <div>
                <span>(快递:{{ number_format(formData.erp_details[0].post_amount) }})</span>
              </div>
            </div>
          </div>
        </div>
      </div>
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
          const { data_list } = res.data.res_content
          this.formData = data_list && data_list[0]
          this.formData.erp_details.length > 0 && this.formData.erp_details.forEach(item => {
            if (parseTime(item.consign_time)) {
              const month = item.consign_time.substring(5, 7) + '月'
              const date = item.consign_time.substring(8, 10) + '日'
              const hours = item.consign_time.substring(11, 16)
              const consign_time = month + date + '\xa0' + hours + '前发货'
              this.$set(item, 'consign_time', consign_time)
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
    margin: 5px 0;
    height: 20px;
    line-height: 20px;
  }
}
.flex{
  display: flex;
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
.tipCls{
  height: 30px !important;
  line-height: 30px !important;
  width: 80%;
  padding: 1px 10px 2px 32px;
  background: url('../../../assets/orderImage/tipIcon.png')no-repeat;
  background-position: 7px 6px;
  background-size: 20px;
  background-color: rgba(0,87,255,.06);
  border-radius: 9px;
}
/deep/ {
  .list-container {
    .picUrl{
      width: 68px;
      height: 68px;
      border-radius: 12px;
      margin-right: 15px;
      img{
        width: 100%;
        height: 100%;
      }
    }
  }
}
/deep/.box{
  background: #fff;
  font-size:14px;
  color:#111;

  .el-loading-spinner .path{
    stroke: #409eff;
  }
  .flexC{
    display: flex;
    align-items: center;
  }
  .title{
    height:42px;
    line-height: 42px;
    font-size: 12px;
    color: #404040;
    background-color: #f2f7ff;
    border-radius:10px;
    text-align: center;
    .t1{
      width: 500px;
    }
    .t2{
      flex: 1;
    }
    .t3{
      width: 200px;
    }
  }
  .package{
    height: 600px;
    overflow: auto;
    display: flex;
    background: #fff;
  }

  .pbom{
    display: flex;
    .worklog{
      display:flex;
    }
    .c1{
      flex: 1;
      .c1f{
        width: 500px;
        padding: 20px;
        display: flex;
        .picUrl{
          width: 68px;
          height: 68px;
          border-radius: 12px;
          margin-right: 15px;
          img{
            width: 100%;
            height: 100%;
          }
        }
        .c1Con{
          flex: 1;
          div:not(:first-child){
            margin-top: 3px;
          }
        }
      }
      .c1r{
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
    }
  }

  .c2{
      width: 200px;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
}
</style>
