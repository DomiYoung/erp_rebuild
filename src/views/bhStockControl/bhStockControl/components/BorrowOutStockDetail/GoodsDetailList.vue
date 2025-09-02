<!--
 * @Descripttion: 复出境详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-11-27 20:30:40
-->
<template>
  <div>
    <el-table :key="0" ref="table" :span-method="objectSpanMethod" show-summary :summaryMethod="getSum" :data="list" border fit highlight-current-row style="width: 100%;" :row-class-name="rowClass" header-cell-class-name="headerstyle2" class="tableStyle2">
      <el-table-column prop="index" width="40" align="center" label=" "></el-table-column>
      <el-table-column label='备案编号' width="100" prop='sku_no' align="left">
        <template slot-scope="scope">
            <span>{{scope.row.sku_no}}</span>
        </template>
      </el-table-column>
    <el-table-column label='货品名称' prop='goods_name' align="left">
        <template slot-scope="scope">
            <span>{{scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='批次详情' align="center">
        <el-table-column prop="position_no" label="货架" width="150">
        </el-table-column>
        <el-table-column prop="stockin_no" label="原收货单号" width="150">
        </el-table-column>
        <el-table-column prop="expired_date" label="有效期" width="150">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.expired_date, '{y}-{m}-{d}')}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="batch_no" label="批次" width="120">
        </el-table-column>
        <el-table-column prop="out_qty" label="数量" align="right" width="100">
        </el-table-column>
      </el-table-column>
      <el-table-column label='小计数量' width="100" prop='total_num' align="right" >
        <template slot-scope="scope">
          <span>{{ scope.row.total_num}}</span>
          <!-- <span :class="scope.row.total_num!==scope.row.apply_qty?'addcolor bold':'bold'">{{ scope.row.total_qty}}</span> -->
        </template>
      </el-table-column>

    </el-table>
  </div>
</template>

<script>
import "@/styles/bhStockControl/index.scss";
import Apis from "@/api/bhStockControl/reExitDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import { parseTime, addClac  } from "@/utils/index";
export default {
  name: "goodsDetailList",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    id: {
      type: [String, Number],
      default: ""
    },
    formdata: {
      type: Object,
      default: {}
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
      list: [
       
      ],
      fieldConf: {},
      spanArr: [],
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  computed: {},
  watch: {
    'formdata.sku_infos': {
      handler: function( newVal, oldVal ) {
        if(newVal) {
          let list = [];
          newVal.forEach(element => {
            if (element.details.length >= 1) {
              element.details.forEach(item => {
                this.$set(item, "goods_name", element.goods_name);
                this.$set(item, "total_num", element.total_num);
                this.$set(item, "sku_no", element.sku_no);
                list.push(item)
              });
            }
          });
          this.list = list;
          this.formatting();
          this.initMsodvlist();
        }
      },
      deep: true,
      immediate: true
    }
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.listLoading = true;
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList() {
      Apis.GetReturnExitOrder({
        outsource_bonded_no: this.id
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          let list = [];
          response.data.res_content.data_list.forEach(element => {
            if (element.details.length >= 1) {
              element.details.forEach(item => {
                this.$set(item, "apply_qty", element.apply_qty);
                this.$set(item, "materials_no", element.materials_no);
                this.$set(item, "sku_no", element.sku_no);
                this.$set(item, "total_qty", element.total_qty);
                list.push(item)
              });
              this.$nextTick(() => {
                  this.$refs.table&&this.$refs.table.doLayout();
              });
            }
          });
          this.list = list;
          this.formatting();
          this.initMsodvlist();
          // this.fieldConf = response.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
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
    values["total_num"] = data.map(item => Number(item["total_num"]));

    columns.forEach((column, index) => {
        if(index === 0) {
            sums[index] = '合计';
            return;
        }
        switch(column.property) {
            case "total_num":
                sums[index] = this.sum(values["total_num"]);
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
    // 表格行样式
    rowClass({ row, rowIndex }) {
      console.log(row.index);
      if (row.index % 2 == 0) {
        return "warning_color";
      }
    },
    formatting() {
      this.spanArr = [];
      let contactDot = 0;
      this.list.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1);
        } else {
          if (item.sku_no === this.list[index - 1].sku_no) {
            this.spanArr[contactDot] += 1;
            this.spanArr.push(0);
          } else {
            contactDot = index;
            this.spanArr.push(1);
          }
        }
      });
    },
    initMsodvlist() {
      let index = 1;
      this.list.forEach((item, i) => {
        if (i == 0) {
          this.$set(item, "index", index);
        } else {
          if (item.sku_no === this.list[i - 1].sku_no) {
            this.$set(item, "index", this.list[i - 1].index);
          } else {
            index = index + 1;
            this.$set(item, "index", index);
          }
        }
      });
    },
    // 合并行
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 0 || columnIndex == 1 || columnIndex == 7) {
        const _row = this.spanArr[rowIndex];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col
        };
      }
    },

    parseTime
  },
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
.el-table thead.is-group th {
  background: white;
}
</style>
<style>
.warning_color td {
  background: #f3f3f3;
}

</style>
