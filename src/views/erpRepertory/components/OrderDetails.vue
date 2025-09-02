<template>
    <div>
        <div v-loading="listLoading" class=" fz-s" style="margin:10px 0 0 0">
            <el-row>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">订单编号：</span>
                        <span>{{formdata.trade_no}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">原始单号：</span>
                        <span>{{formdata.src_tids}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">店铺：</span>
                        <span>{{formdata.shop_name}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">仓库：</span>
                        <span>{{formdata.name}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">物流公司：</span>
                        <span>{{ formdata.logistics_name}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">客户网名：</span>
                        <span>{{ formdata.buyer_nick}}</span>
                    </p>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">收件人：</span>
                        <span>{{formdata.receiver_name}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">地区：</span>
                        <span>{{formdata.receiver_area}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">地址：</span>
                        <span>{{formdata.receiver_address}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">邮编：</span>
                        <span>{{formdata.receiver_zip}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">手机：</span>
                        <span>{{ formdata.receiver_mobile}}</span>
                    </p>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">固话：</span>
                        <span>{{ formdata.receiver_telno}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">送货时间：</span>
                        <span>{{formdata.to_deliver_time}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">发票抬头：</span>
                        <span>{{formdata.invoice_title}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">发票内容：</span>
                        <span>{{formdata.invoice_content}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">下单时间：</span>
                        <span>{{formdata.trade_time}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">付款时间：</span>
                        <span>{{ formdata.pay_time}}</span>
                    </p>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">付款时间：</span>
                        <span>{{ formdata.pay_time}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">总货款：</span>
                        <span>{{ formdata.goods_amount}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">邮费：</span>
                        <span>{{formdata.post_amount}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">优惠：</span>
                        <span>{{ formdata.discount}}</span>
                    </p>
                </el-col>
                <el-col :span="4">
                    <p class="mg_0_10">
                        <span class="bold">应收：</span>
                        <span>{{ formdata.receivable}}</span>
                    </p>
                </el-col>
            </el-row>

        </div>
    </div>
</template>
<script>
import { GetOrder } from "@/api/erpRepertory";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "OrderDetails",
  directives: { waves },
  components: { HeaderContextmenu },
  props: {
    listQuery: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      field_conf: {},
      formdata: {}
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    parseTime,
    // 获取列表
    getList() {
      this.listLoading = true;
      var query = { stockout_no: this.listQuery.stockout_no };
      GetOrder(query).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    }
  },
  watch: {
    listQuery: {
      handler(newValue, oldValue) {
        if (newValue.stockout_no !== oldValue.stockout_no) {
          this.getList();
        }
      }
    }
  }
};
</script>