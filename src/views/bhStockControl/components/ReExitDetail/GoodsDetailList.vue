<!--
 * @Descripttion: 货品详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-07 09:58:28
-->
<template>
    <div>
        <el-table :key="0" ref="table" show-summary :summaryMethod="getSum" :data="formdata.skuinfos" border fit 
        stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle2" class="tableStyle2">
            <el-table-column label='源单单号' width="120" sortable prop='source_no' align="left">
                <template slot-scope="scope">
                    <span>{{scope.row.source_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='货品编号' width="90" sortable prop='wdt_spec_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.wdt_spec_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='备案编号' width="120" sortable prop='sku_no' align="left">
                <template slot-scope="scope">
                    <span class="redpre" v-if="!scope.row.sku_no">缺少备案编号</span>
                    <span v-else> {{ scope.row.sku_no }}</span>
                </template>
            </el-table-column>
            <el-table-column label="备案产品条码" prop="barcode" align="left" width="120">
              <template slot-scope="scope">
                <span>{{ scope.row.barcode }}</span>
              </template>
            </el-table-column>
            <el-table-column label='货品名称' prop='goods_name' sortable align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='库存数' width="80" sortable prop='goods_stock_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_stock_num}}</span>
                </template>
            </el-table-column>
            <el-table-column label='数量' width="70" sortable prop='goods_num' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_num}}</span>

                </template>
            </el-table-column>
            <el-table-column label='批次号' width="180" sortable prop='batch_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.batch_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='备注' sortable prop='remark' width="200" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.remark}}</span>
                </template>
            </el-table-column>
        </el-table>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/reExitDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import { parseTime, amountFormat, deepClone, addClac, } from "@/utils/index";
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
            values["goods_stock_num"] = data.map(item => Number(item["goods_stock_num"]));
            values["goods_num"] = data.map(item => Number(item["goods_num"]));
            values["sku_no"] = data.map(item => item["sku_no"]);

            columns.forEach((column, index) => {
                if(index === 0) {
                    sums[index] = '合计';
                    return;
                }
                switch(column.property) {
                    case "sku_no":
                        sums[index] = this.sumType(values["sku_no"]);
                        break;
                    case "goods_num":
                        sums[index] = this.sum(values["goods_num"]);
                    break;
                    case "goods_stock_num":
                        sums[index] = this.sum(values["goods_stock_num"]);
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
        sumType(val) {
            var setData = new Set();
            if(val.length>0) {
                let i = 0;
                while(i < val.length) {
                    val[i]&&setData.add(val[i]);
                    i++;
                }
                return setData.size + '种';
            }else{
                return 0+'种'
            }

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