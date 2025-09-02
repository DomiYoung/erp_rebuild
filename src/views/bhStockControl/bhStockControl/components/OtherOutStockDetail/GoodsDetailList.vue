<!--
 * @Descripttion: 货品详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-02 14:50:41
-->
<template>
    <div>
        <el-table 
        :key="0" ref="table" show-summary :summaryMethod="getSum" :data="formdata.sku_infos" border fit stripe 
        highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2" class="tableStyle2"
        >
            <el-table-column type="index" prop="index" width="40" align="center" label=" "></el-table-column>
            <el-table-column label='备案编号' width="120" prop='sku_no' align="left">
                <template slot-scope="scope">
                    <span> {{ scope.row.sku_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品名称' prop='goods_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='货区货架' prop='position_no' width="140" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.position_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='原收货单号' width="120" prop='stockin_no' align="left">
                <template slot-scope="scope">
                    <span>{{scope.row.stockin_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='批次号' width="120" prop='batch_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.batch_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='生产日期' sortable prop='production_date' width="100" align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.production_date, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label='效期' sortable prop='expired_date' width="80" align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.expired_date, '{y}-{m}-{d}') }}</span>
                </template>
            </el-table-column>
            <el-table-column label='待推旺店通' sortable prop='push_num' width="100" align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.push_num }}</span>
                </template>
            </el-table-column>
            <el-table-column label='出库数' sortable prop='out_qty' width="100" align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.out_qty }}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/reExitDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import { parseTime, amountFormat, deepClone, addClac  } from "@/utils/index";
export default {
  name: "goodsDetailList",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    formdata: {
      type: Object,
      default: {}
    }
  },
  data() {
    return {};
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {},
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    deepClone,
    parseTime,
    amountFormat,
    addClac,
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
    values["out_qty"] = data.map(item => Number(item["out_qty"]));
    values["push_num"] = data.map(item => Number(item["push_num"]));

    columns.forEach((column, index) => {
        if(index === 0) {
            sums[index] = '合计';
            return;
        }
        switch(column.property) {
            case "out_qty":
                sums[index] = this.sum(values["out_qty"]);
                break;
            case "push_num":
                sums[index] = this.sum(values["push_num"]);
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