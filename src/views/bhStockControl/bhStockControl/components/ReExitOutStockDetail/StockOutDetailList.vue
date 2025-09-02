<!--
 * @Descripttion: 出库单详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-02 14:16:13
-->
<template>
    <div>
        <CommonTable :list="list" :total="total" :summaryMethod="summaryMethod" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
            <template slot="expired_date" slot-scope="slotProps">
                <span>{{ parseTime(slotProps.row.expired_date, '{y}-{m}-{d}') }}</span>
            </template>
            <template slot="production_date" slot-scope="slotProps">
                <span>{{ parseTime(slotProps.row.production_date, '{y}-{m}-{d}') }}</span>
            </template>
        </CommonTable>
    </div>
</template>

<script>
import Apis from "@/api/bhStockControl/reExitOutStockDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import { parseTime,addClac } from "@/utils/index";
export default {
  name: "stockOutDetailList",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    id: {
      type: String,
      default: ""
    }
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
        direction: ""
      }, //搜索条件
      list: [],
      fieldConf: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
      this.getList()
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    checkPermissionByMeta,
    parseTime,
    addClac,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList() {
      this.listLoading = true;
      Apis.GetReturnExitWdtStockOutDetail({
        stock_out_no: this.id
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 总计
     * @param {type} 
     * @return {type} 
     */
    summaryMethod(param) {
        const {
            columns,
            data
        } = param;
        let sums = [];
        let values = {};
        values["stock_out_num"] = data.map(item => Number(item["stock_out_num"]));
        columns.forEach((column, index) => {
            if(index === 0) {
                sums[index] = '合计';
                return;
            }
            switch(column.property) {
                case "stock_out_num":
                    sums[index] = this.sum(values["stock_out_num"]);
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