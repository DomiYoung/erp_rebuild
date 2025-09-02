<!--coco oak 不同-->
<template>
  <div class="app-container">
    <div class="filter-container">
      <el-row>
        <el-col :span="6">
          <el-input v-if="goods_type=='1'" placeholder="商品编码" v-trim v-model="listQuery.goods_no" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="goods_type" size="mini" slot="prepend" @change="listQuery.goods_name=''" style="width:130px">
              <el-option label="商品编码" value="1"></el-option>
              <el-option label="商品名称" value="2"></el-option>
            </el-select>
          </el-input>
          <el-input v-if="goods_type=='2'" placeholder="商品名称" v-trim v-model="listQuery.goods_name" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="goods_type" size="mini" slot="prepend" @change="listQuery.goods_no=''" style="width:130px">
              <el-option label="商品编码" value="1"></el-option>
              <el-option label="商品名称" value="2"></el-option>
            </el-select>
          </el-input>
        </el-col>
        <el-col :span="8">
          <el-input v-if="order_type=='1'" placeholder="订单编号" v-trim v-model="listQuery.trade_no" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="order_type" size="mini" slot="prepend" @change="listQuery.trade_no=''" style="width:130px">
              <el-option label="订单编号" value="1"></el-option>
              <el-option label="原始单号" value="2"></el-option>
            </el-select>
          </el-input>
          <el-input v-if="order_type=='2'" placeholder="原始单号" v-trim v-model="listQuery.src_tid" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="order_type" size="mini" slot="prepend" @change="listQuery.src_tid=''" style="width:130px">
              <el-option label="订单编号" value="1"></el-option>
              <el-option label="原始单号" value="2"></el-option>
            </el-select>
          </el-input>
        </el-col>
        <el-col :span="6">
          <el-input v-if="user_type=='1'" placeholder="收货人姓名" v-trim v-model="listQuery.name" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="user_type" size="mini" slot="prepend" @change="listQuery.name='';listQuery.buyer_nick=''" style="width:130px">
              <el-option label="收货人姓名" value="1"></el-option>
              <el-option label="收货人电话" value="2"></el-option>
              <el-option label="用户网名" value="3"></el-option>
            </el-select>
          </el-input>
          <el-input v-if="user_type=='2'" placeholder="收货人电话" v-trim v-model="listQuery.mobile" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="user_type" size="mini" slot="prepend" @change="listQuery.mobile='';listQuery.buyer_nick=''" style="width:130px">
              <el-option label="收货人姓名" value="1"></el-option>
              <el-option label="收货人电话" value="2"></el-option>
              <el-option label="用户网名" value="3"></el-option>
            </el-select>
          </el-input>
          <el-input v-if="user_type=='3'" placeholder="用户网名" v-trim v-model="listQuery.buyer_nick" style="width:98%;margin-bottom:10px;" @keyup.enter.native="handleFilter">
            <el-select v-trim v-model="user_type" size="mini" slot="prepend" @change="listQuery.name='';listQuery.mobile=''" style="width:130px">
              <el-option label="收货人姓名" value="1"></el-option>
              <el-option label="收货人电话" value="2"></el-option>
              <el-option label="用户网名" value="3"></el-option>
            </el-select>
          </el-input>
        </el-col>

      </el-row>
      <el-row>
        <el-col :span="6">
          <el-select v-trim v-model='listQuery.shop_no' filterable placeholder='请选择店铺' style="width:98%" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
            </el-option>
          </el-select>
        </el-col>
        <el-col :span="8">
          <el-select v-trim v-model="listQuery.search_by" style="width:130px" placeholder="请选择">
            <el-option v-for="item in timeList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
          <el-date-picker type="datetime" placeholder="起始时间" clearable v-trim v-model='listQuery.from_time' value-format="yyyy-MM-dd HH:mm:ss" style="width:200px" @keyup.enter.native="handleFilter"></el-date-picker>
          <el-date-picker type="datetime" placeholder="截止时间" clearable v-trim v-model='listQuery.to_time' value-format="yyyy-MM-dd HH:mm:ss" style="width:200px" @keyup.enter.native="handleFilter"></el-date-picker>

        </el-col>
        <el-col :span="6">
          <el-select v-trim v-model='listQuery.status' placeholder='请选择状态' clearable style="width:98%" class="filter-item" @change="handleFilter" @keyup.enter.native="handleFilter">
            <el-option v-for="item in order_status" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
        </el-col>
      </el-row>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-tabs v-trim v-model="listQuery.request_type" @tab-click="handleFilter">
      <el-tab-pane v-for="item in request_type" :key="item.value" :label="item.label" :name="item.value">
        <div v-loading="listLoading">
          <div v-if="list.length>0" class="list" v-bind:style="{ height: height-110+ 'px' }">
            <div v-for="item in list" :key="item.order.trode_no" class="item">
              <div class="title flex_between_center">
                <p>

                  <span>支付时间：{{item.order.pay_time_ymdhms}}</span>
                  &nbsp; &nbsp; &nbsp; &nbsp;
                  <span>订单号：{{item.order.trade_no}}</span>
                  &nbsp; &nbsp; &nbsp; &nbsp;
                  <span>原始单号：{{item.order.src_tids}}</span>
                  &nbsp; &nbsp; &nbsp; &nbsp;
                  <span>物流公司：{{item.order.logistics_name}}</span>
                  &nbsp; &nbsp; &nbsp; &nbsp;
                  <span>物流单号：{{item.order.logistics_no?item.order.logistics_no:"暂无物流单号"}}</span>
                </p>
                <p>
                  <span>共{{item.goodslist.length}}件商品</span>
                </p>
              </div>
              <el-row class="message flex_between_around">
                <el-col :span="10" class="br">
                  <div class="goodslist ">
                    <div v-for="(a,index) in item.goodslist" :key="index" class="good_item">
                      <p class="flex_between_center">
                        <span>
                          <el-tag v-if="checkSize(a.goods_name)==1" type="primary">小样</el-tag>
                          <el-tag v-if="checkSize(a.goods_name)==2" type="success">中样</el-tag>
                          {{a.api_goods_name}}</span>
                        <span class="bold price">￥{{a.share_price}}</span>
                      </p>
                      <p class="flex_between_center">
                        <span class="bold">{{a.goods_no}}</span>
                        <span class="color666">×{{a.num}}</span>
                      </p>

                    </div>
                  </div>
                </el-col>
                <el-col :span="8" class="br">
                  <div class="ordermessage">
                    <p>客户网名：{{item.order.buyer_nick}}</p>
                    <p>{{item.order.receiver_name}}{{item.order.receiver_mobile}}</p>
                    <p>{{item.order.receiver_area}}{{item.order.receiver_address}}</p>
                  </div>
                </el-col>
                <el-col :span="2" class="br">
                  <div class="ordermessage flex_center_center">
                    <div style="text-align:center">
                      <p>{{item.order.trade_status}}</p>
                      <p v-if="item.order.trade_status == '已发货'">{{item.order.consign_time | capitalVal}}</p>
                    </div>  
                  </div>
                </el-col>
                <el-col :span="4">
                  <div class="operation flex_center_center">
                    <el-button type="primary" icon="el-icon-download" size="mini" @click="downloadDetail(item.order.trade_no)">下载Invoice</el-button>
                    <el-button type="primary" icon="el-icon-edit" size="mini" @click="handleLink(item.order.trade_no)">售后</el-button>
                  </div>
                </el-col>
              </el-row>
            </div>
          </div>
        </div>

        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <div v-loading="listLoading" style="min-height:580px" v-if="list.length==0">暂无数据</div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import {
  GetOrderListByShop,
  ExportInvoice,
  ExportOrderList
} from "@/api/undertakes";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "orderList",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  filters:{
    capitalVal(value) {
      if (!value) return "";
      return value.replace(/T/g, " ");
    },
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        status: "",
        from_time: parseTime(
          new Date(new Date().getTime() - 24 * 60 * 60 * 1000)
        ),
        to_time:"",
        request_type: "",
        search_by: "tradetime"
      }, //搜索条件
      list: [],
      shopList: [],
      goods_type: "1",
      order_type: "2",
      user_type: "1",
      time_type: "0",
      order_status: [
        {
          label: "待审核",
          value: "wip"
        },
        {
          label: "取消",
          value: "cancelled"
        },
        {
          label: "已发货",
          value: "consigned"
        }
      ],
      request_type: [
        { label: "全部", value: "" },
        { label: "待审核", value: "wip" },
        { label: "已审核", value: "approved" },
        { label: "已发货", value: "consigned" },
        { label: "售后订单", value: "aftersales" }
      ],
      timeList: [
        { label: "下单时间", value: "tradetime" },
        { label: "支付时间", value: "paytime" },
        { label: "发货时间", value: "consigntime" }
      ]
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name));
      this.getList();
    }
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery));
      GetOrderListByShop(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
          // this.$set(this.listQuery, "shop_no", this.shopList[0].shop_no);
          // this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    downloadDetail(i) {
      ExportInvoice({ trade_no: i }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleDownload() {
      ExportOrderList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleLink(row) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "aftersingleDetail",
        query: {
          id: row,
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: "orderList"
        }
      });
    },
    checkSize(a) {
      if (a.indexOf("小样") >= 0) {
        return 1;
      } else if (a.indexOf("中样") >= 0) {
        return 2;
      }
    },
    parseTime
  }
};
</script>
 <style scoped>
.input-with-select .el-input-group__prepend {
  background-color: #fff;
}
.list {
  /* height: 580px;
  min-height: 580px; */
  position: relative;
  overflow-y: auto;
}
.item {
  border: 1px solid #eee;
  margin: 10px 0 0 0;
  font-size: 14px;
  color: #333;
}
.color666 {
  color: #666;
}
.title {
  background: #4d939f;
  padding: 0 10px;
  font-size: 14px;
  color: white;
}
.message {
  padding: 10px;
}
.goodslist {
  margin: 0 10px 0 0;
}
.good_item {
  border-bottom: 1px solid #eee;
  padding: 5px 10px;
  font-size: 13px;
}
.good_item p {
  margin: 7px 0;
}
.good_item:last-child {
  border: 0;
  padding: 5px 10px 0 10px;
}
.ordermessage {
  margin: 0 10px 0 0;
  height: 100%;
  padding: 0 10px;
}
.ordermessage p {
  margin: 7px 0;
}
.br {
  border-right: 1px solid #eee;
}
.price {
  color: #ff6e51;
}
.operation {
  padding: 0 10px;
  height: 100%;
}
</style>



