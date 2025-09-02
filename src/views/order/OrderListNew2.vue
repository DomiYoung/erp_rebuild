<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-01-31 15:15:18
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-02 14:37:34
-->
<template>
  <div class="app-container">
    <div class="orderList">
      <el-input v-trim v-model="listQuery.trade_no" placeholder="订单编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.logistics_no" placeholder="物流单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker v-trim v-model="create_time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="创建日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
      <el-date-picker v-trim v-model="pay_time" value-format="yyyy-MM-dd" style="width: 220px;vertical-align: middle;" type="daterange" range-separator="—" start-placeholder="付款日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter"/>
      <el-button v-waves round @click="handleFilter">搜索订单</el-button>
    </div>
    <div v-loading="loading" class="box">
      <div class="title flexC">
        <div class="t1">宝贝</div>
        <div class="t2">单价</div>
        <div class="t2">数量</div>
        <div class="t3">售后</div>
        <div class="t3">交易状态</div>
        <div class="t3">实收款</div>
        <div class="t3">评价</div>
      </div>
      <div v-for="(item,index) in list" :key="index" class="package">
        <!-- 上部分 -->
        <div class="ptop">
          <div>
            <span>订单号:{{ item.src_tids }}</span>
            <span class="inline-block ml50"> 创建时间:{{ parseTime(item.created) }}</span>
            <span>
              <span class="wwOnline"></span><span>{{ item.buyer_nick }}</span>
            </span>
          </div>
        </div>
        <!-- 下部分 商品明细列表 -->
        <div class="pbom">
          <div class="c1">
            <div v-for="(a,ai) in item.erp_details" :key="ai" class="worklog">
              <!-- 宝贝 -->
              <div class="c1f">
                <div class="picUrl">
                  <img :src="a.pic_url"/>
                </div>
                <div class="c1Con">
                  <div class="blueColor inline-block">{{ a.goods_name }}</div>
                  <div class="greyColor fz-s">净含量：{{ a.spec_name }}</div>
                  <div>
                    <img src="../../assets/orderImage/seven.png" />
                    <img src="../../assets/orderImage/serve.png" />
                  </div>
                  <div class="fz-s">商家编码：{{ a.goods_no }}</div>
                  <div class="fz-s">发货时间：<span v-if="parseTime(a.consign_time)">{{ a.consign_time }}</span></div>
                </div>
              </div>
              <!-- 单价 -->
              <div class="c1r">
                <div>￥{{ number_format(a.price) }}</div>
              </div>
              <!-- 数量 -->
              <div class="c1r">
                <div>{{ number_format(a.actual_num,0) }}</div>
              </div>
            </div>
          </div>
          <!-- 售后 -->
          <div class="c2"></div>
          <!-- 交易状态 -->
          <div class="c2">
            <div>
              <div>{{ item.erp_details[0].trade_status }}</div>
              <a class="blueColor block mg_10_0" @click="handleLinkDetail(item.trade_no)">详情</a>
            </div>
          </div>
          <!-- 实收款 -->
          <div class="c2">
            <div>
              <div>￥{{ number_format(item.erp_details[0].paid) }}</div>
              <div class="greyColor">(含快递￥{{ number_format(item.erp_details[0].post_amount) }})</div>
            </div>
          </div>
          <!-- 评价 -->
          <div class="c2"></div>
        </div>
      </div>
    </div>
    <div class="orderList">
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
  </div>
</template>
<script>
import { number_format, parseTime } from '@/utils/index'
import Api from '@/api/orderList/order'
import waves from '@/directive/waves'
import Pagination from '@/components/Pagination'
export default {
  name: 'OrderListNew',
  components: {
    Pagination
  },
  directives: { waves },
  data() {
    return {
      total: 0,
      listQuery: {
        page_size: 20,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      loading: false,
      create_time: [
        parseTime(new Date(new Date() - 1 * 24 * 60 * 60 * 1000), '{y}-{m}-{d}'),
        parseTime(new Date(), '{y}-{m}-{d}')
      ],
      pay_time: [],
      list: []

    }
  },
  created() {
    this.getList()
  },
  methods: {
    number_format,
    parseTime,
    getList() {
      const listQuery = Object.assign({}, this.listQuery)
      // 创建起止日期
      if (this.create_time && this.create_time.length > 0) {
        listQuery.created_from = this.create_time[0]
        listQuery.created_to = this.create_time[1] + ' 23:59:59 '
      } else {
        listQuery.created_from = ''
        listQuery.created_to = ''
      }
      // 付款起止日期
      if (this.pay_time && this.pay_time.length > 0) {
        listQuery.pay_time_from = this.pay_time[0]
        listQuery.pay_time_to = this.pay_time[1] + ' 23:59:59 '
      } else {
        listQuery.pay_time_from = ''
        listQuery.pay_time_to = ''
      }
      this.loading = true
      Api.GetQNOrderList({
        ...listQuery
      }).then((res) => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          data_list && data_list.forEach(item => {
            item.erp_details && item.erp_details.forEach(el => {
              if (parseTime(el.consign_time)) {
                const month = el.consign_time.substring(5, 7) + '月'
                const date = el.consign_time.substring(8, 10) + '日'
                const hours = el.consign_time.substring(11, 16)
                const consign_time = month + date + '\xa0' + hours + '前发货'
                this.$set(el, 'consign_time', consign_time)
              }
            })
          })
          this.$set(this, 'list', data_list)
          this.fieldConf = field_conf
          this.total = total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleLinkDetail(trade_no) {
      this.$router.push({
        path: 'orderDetailQN',
        query: {
          backPath: '/order/orderListQN',
          flag: 3, // 1 新增 2 修改 3 查看
          trade_no: trade_no,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.orderList{
  margin-bottom: 20px;
  .el-button,.el-button:focus, .el-button:hover{
    color: #fff;
    background-color: #409eff;
    border-color: #409eff;
  }
  .el-pagination.is-background .el-pager li:not(.disabled).active{
    background-color: #409EFF;
  }
}
.blueColor{
  color: #3d7fff !important;
}
.greyColor{
  color: #999;
}
.ml50{
  margin: 0 20px 0 50px;
}
.flexC{
  display: flex;
  align-items: center;
}
.wwOnline{
  background-image:
  -webkit-image-set(url('../../assets/orderImage/wwOnline.gif') 1x , url('../../assets/orderImage/wwOnline.gif') 2x);
  background-repeat:no-repeat;
  background-position:74% 8%;
  display: inline-block;
  width: 20px;
  height: 17px;
}
/deep/.box{
  background: #fff;
  font-size:14px;
  color:#111;
  height: 600px;
  overflow: auto;
  .el-loading-spinner .path{
    stroke: #409eff;
  }
  .title{
    height:50px;
    line-height: 50px;
    background-color: #f2f7ff;
    border-radius:10px ;
    .t1{
      width: 600px;
      display: flex;
      padding-left: 20px;
    }
    .t2{
      width: 200px;
      text-align: center;
    }
    .t3{
      flex: 1;
      text-align: center;
    }
  }
  .ptop{
    height:40px;
    line-height: 40px;
    margin-top: 5px;
    padding:0 20px;
    border-radius:10px ;
    display: flex;
    background-color: #f7f8fa;
    justify-content: space-between;
  }
  .pbom{
    background: #fff;
    display: flex;
    .c1{
      .worklog{
        display: flex;
      }
      .c1f{
        width: 600px;
        padding: 18px 18px 0 18px;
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
          div:not(:first-child){
            margin-top: 3px;
          }
        }
      }
      .c1r{
        width: 200px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
    }
    .c2{
      flex:1;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
  }
}
</style>
