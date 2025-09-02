<template>
    <div>
        <div class="firstTable">
            <el-table class="mt-10" v-loading="listLoading" ref="tableShop" @sort-change="sortChange" :data="listShop" border fit stripe style="width: 100%;" :height="250" header-cell-class-name="headerstyle">
                <el-table-column label='订单编号' width="120" sortable="custom" prop='trade_no' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span style="text-decoration: underline;cursor: pointer;" @click="handleDetail(scope.row)">{{ scope.row.trade_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='店铺名称' width="110" sortable="custom" prop='shop_name' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.shop_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='订单状态' width="90" sortable="custom" prop='trade_status' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row.trade_status=='5'">已取消</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='10'">待付款</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='15'">等未付</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='16'">延时审核</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='19'">预订单前处理</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='20'">前处理</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='21'">委外前处理</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='22'">抢单前处理</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='25'">预订单 </el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='27'">待抢单</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='30'">待客审</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='35'">待财审</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='40'">待递交仓库</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='45'">递交仓库中</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='50'">已递交仓库</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='53'">未确认</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='55'">已审核 </el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='95'">已发货</el-tag>
                        <el-tag type='success ' v-if="scope.row.trade_status=='100'">已签收</el-tag>
                        <el-tag type='primary' v-if="scope.row.trade_status=='105'">部分打款</el-tag>
                        <el-tag type='success ' v-if="scope.row.trade_status=='110'">已完成</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='退款状态' width="90" sortable="custom" prop='refund_status' align="center">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row.refund_status=='0'">无退款</el-tag>
                        <el-tag type='primary' v-if="scope.row.refund_status=='1'">申请退款</el-tag>
                        <el-tag type='primary' v-if="scope.row.refund_status=='2'">部分退款</el-tag>
                        <el-tag type='success' v-if="scope.row.refund_status=='3'">全部退款</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label='原始单号' width="140" sortable="custom" prop='src_tids' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.src_tids}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='下单时间' width="125" sortable="custom" prop='trade_time' align="center" :formatter="parseTime">
                </el-table-column>
                <el-table-column label='付款时间' width="125" sortable="custom" prop='pay_time' align="center" :formatter="parseTime">
                </el-table-column>
                <el-table-column label='收件人' width="90" sortable="custom" prop='receiver_name' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.receiver_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='手机' width="90" sortable="custom" prop='receiver_mobile' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.receiver_mobile}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='省市区' width="90" sortable="custom" prop='receiver_area' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.receiver_area}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='地址' width="90" sortable="custom" prop='receiver_address' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.receiver_address}}</span>
                    </template>
                </el-table-column>
                <el-table-column label='已付金额' width="90" sortable="custom" prop='paid' align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.paid}}</span>
                    </template>
                </el-table-column>
            </el-table>
            <!-- 分页 -->
            <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        </div>
        <div class="secondTable">
            <el-table class="mt-10" v-loading="listLoading1" ref="tableDeatil" :data="listDetail" border fit stripe style="width: 100%;" :height="200" header-cell-class-name="headerstyle">
                <el-table-column label="原始单号" width="140" align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.src_tid}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="货品名称" width="400" align="left" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_name}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="商品编码" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.goods_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="退款状态" align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row.refund_status=='0'">无退款</el-tag>
                        <el-tag type='primary' v-if="scope.row.refund_status=='1'">申请退款</el-tag>
                        <el-tag type='primary' v-if="scope.row.refund_status=='2'">部分退款</el-tag>
                        <el-tag type='success' v-if="scope.row.refund_status=='3'">全部退款</el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="数量" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="实发数量" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.actual_num}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="支付金额" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.paid}}</span>
                    </template>
                </el-table-column>

                <el-table-column label="组合装编码" align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.suite_no}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="组合装名称" align="center" :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <span>{{ scope.row.suite_name}}</span>
                    </template>
                </el-table-column>
            </el-table>
        </div>
    </div>
</template>
<script>
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import {GetOrderDetailList, GetOrderListBySearchCondition } from "@/api/order";
import { parseTime } from "@/utils/index";
export default {
  name: "oakCrmGoods",
  components: { Pagination },
  props: {
    // 店铺订单
    querySb: {
      type: Object
    },
    typeAct: {
      type: Number
    }
  },
  data() {
    return {
      total: 0,
      listLoading: false,
      listLoading1: false,
      listShop: [], // 列表数据
      listDetail: [], // 详情数据
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        trade_time_from: "1900-01-01"
      }
    };
  },
  methods: {
    // 查询列表
    getList() {
      if (this.querySb.buyer_nick) {
        this.listLoading = true;
        if (this.typeAct == 1) {
          // 店铺订单需要店铺号和旺旺号
          this.listQuery = Object.assign(this.listQuery, this.querySb);
          GetOrderListBySearchCondition(this.listQuery).then(res => {
            this.listLoading = false;
            if (res.data.res_status_code == 0) {
              this.listShop = res.data.res_content.data_list;
              this.total = res.data.res_content.total_count;
            } else {
              return this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          this.listQuery = Object.assign(this.listQuery, {
            buyer_nick: this.querySb.buyer_nick
          });
          GetOrderListBySearchCondition(this.listQuery).then(res => {
            this.listLoading = false;
            if (res.data.res_status_code == 0) {
              this.listShop = res.data.res_content.data_list;
              this.total = res.data.res_content.total_count;
            } else {
              return this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        }
      } else {
        this.listShop = [];
        this.listDetail = [];
        this.total = 0;
      }
    },

    // 点击展示详情
    handleDetail(row) {
      this.listLoading1 = true;
      // 根据订单号进行搜索详情
      GetOrderDetailList({
        trade_no: row.trade_no,
        page_size: 500,
        page_no: 1
      }).then(res => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.listDetail = res.data.res_content.data_list;
        } else {
          return this.$message({
            type: "error",
            message: res.data.res_message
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
    // 时间的处理
    parseTime(row, column) {
      if (column.property == "trade_time") return parseTime(row.trade_time);
      if (column.property == "pay_time") return parseTime(row.pay_time);
      if (column.property == "consign_status")
        return this.changeType(row.consign_status);
      if (column.property == "trade_type")
        return this.changeType1(row.trade_type);
      if (column.property == "add_date") return parseTime(row.add_date);
      if (column.property == "create_time") return parseTime(row.create_time);
      if (column.property == "calling_time") return parseTime(row.calling_time);
    },
    changeType(i) {
      var name = "";
      this.consign_status.forEach(element => {
        if (element.value == i) {
          name = element.label;
        }
      });
      return name;
    },
    changeType1(i) {
      var name = "";
      this.trade_type.forEach(element => {
        if (element.value == i) {
          name = element.label;
        }
      });
      return name;
    }
  },
  watch: {
    querySb: {
      handler(newValue, oldValue) {
        this.getList();
      }
    }
  }
};
</script>
<style scoped>
.mt-10 {
  margin-top: 10px;
}
</style>