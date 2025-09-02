<!--
  使用流水
-->
<template>
    <div>
        <el-table ref="table" show-summary :summaryMethod="getSum" :data="credit_used_list" border fit 
        stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2" class="tableStyle2">
            <el-table-column label="  " align="center"  width="40" type="index"></el-table-column>
            <el-table-column label='源单类型' prop='src_order_type_name' align="left"></el-table-column>
            <el-table-column label='源单单号' prop='src_order_no' align="left"></el-table-column>
            <el-table-column label='对账单号' prop='payment_no' width="160" align="left"></el-table-column>
            <el-table-column label='旺店通采购单号' prop='correlation_no' align="left"></el-table-column>
            <el-table-column label='金额' prop='amount' sortable align="right">
                <template slot-scope="scope">
                    <span>{{ number_format(scope.row.amount,2) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='余额' prop='surplus_amount' sortable align="right">
                <template slot-scope="scope">
                    <span>{{ number_format(scope.row.surplus_amount,2) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='状态' width="70" prop='status_name' align="left"></el-table-column>
            <el-table-column label='备注' width="110" prop='remark' align="left"></el-table-column>
            <el-table-column label='创建人' width="70" prop='create_name' align="left"></el-table-column>
            <el-table-column label='创建时间'  prop='create_time' sortable align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import { number_format, parseTime, addClac, } from "@/utils/index";
export default {
  name: "useRunningWater",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    credit_used_list: {
      type: Array,
    }
  },
  data() {
    return {
        surplus_amount:0,
        amount:0,
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
      number_format,
      addClac,
      parseTime,
        /**
         * @description: 总计
         * @param {type} 
         * @return {type} 
         */
        getSum(param) {
            const {
                columns,
                data
            } = param;
            let sums = [];
            let values = {};
            values["surplus_amount"] = data.map(item => Number(item["surplus_amount"]));
            values["amount"] = data.map(item => item["amount"]);

            columns.forEach((column, index) => {
                if(index === 0) {
                    sums[index] = '合计';
                    return;
                }
                switch(column.property) {
                    case "surplus_amount":
                        sums[index] = this.sum(values["surplus_amount"]);
                         sums[index] = this.number_format(sums[index]);
                        this.$set(
                        this,
                        "surplus_amount",
                        this.sum(values["surplus_amount"])
                        );
                    break;
                    case "amount":
                        sums[index] = this.sum(values["amount"]);
                        sums[index] = this.number_format(sums[index]);
                        this.$set(
                        this,
                        "amount",
                        this.sum(values["amount"])
                        );
                    break;
                    default:
                    break;
                }
            });
            return sums;
        },
        sum(val) {
            return val.reduce((prev, curr) => {
                const value = Number(curr);
                    if (!isNaN(value)) {
                        return this.addClac(prev,curr);
                    } else {
                        return prev;
                    }
            }, 0);
        },
        /**
         * @description: 区分货品种类
         * @param {*}
         * @return {*}
         */
  },
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
</style>