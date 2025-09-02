<!--
 * @Descripttion: 退货出库单详情 
 * @Author: etong
 * @Date: 2021-03-23 10:32:51
 * @LastEditors: WangQi
 * @LastEditTime: 2021-03-23 15:07:38
-->
<template>
  <div>
    <CommonTable :list="list" :height="height" :summaryMethod="summaryMethod" :total="total" :fieldConf="fieldConf"
      :listLoading="listLoading" @refresh="getList">
      <template slot="sell_price" slot-scope="slotProps">
        <span>{{ number_format(slotProps.row.sell_price,4) }}</span>
      </template> 
    </CommonTable>
  </div>
</template>
<script>
import Api from "@/api/purchaseSettlement/purchaseRefundOrder";
import { number_format, addClac } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
export default {
  name: "refundOutDetailList",
  components: {
    CommonTable,
  },
  props: {
    src_order_no: {
      type: [String, Number],
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  watch: {
    src_order_no: {
      handler: function (newVal, oldVal) {
        newVal && this.getList();
      },
      deep: true,
      immediate: true,
    },
  },
  methods: {
    number_format,
    addClac,
    getList() {
      this.listLoading = true;
      Api.GetStockoutPurchaseReturnDetailByNo({src_order_no:this.src_order_no}).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.fieldConf = res.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return this.addClac(prev, curr);
        } else {
          return prev;
        }
      }, 0);
    },
    summaryMethod(param){
      const { columns, data } = param;
      let sums = [];
      let values = {};
      values["wdt_amount"] = data.map(item => Number(item["wdt_amount"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        switch (column.property) {
          case "wdt_amount":
            sums[index] = this.sum(values["wdt_amount"]);
            sums[index] = this.number_format(sums[index]);
            break;
        }
      });
      return sums;
    },
  },
};
</script>
