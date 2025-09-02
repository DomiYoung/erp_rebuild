<!--
 * @Descripttion: 复出境详情
 * @version: 
 * @Author: cc
 * @Date: 2020-10-27 11:33:20
 * @LastEditors: cc
 * @LastEditTime: 2020-10-27 15:03:12
-->
<template>
  <div>
    <el-table :key="0" ref="table" :span-method="arraySpanMethod" :data="list" border fit stripe highlight-current-row style="width: 100%;" :row-class-name="tableRowStyle" header-cell-class-name="headerstyle2" class="tableStyle2">
      <el-table-column type="index" label=" "></el-table-column>
      <el-table-column label='产品标识' width="100" prop='sku_no' align="left">
        <template slot-scope="scope">
          <p class="mg_0">
            <span>SKU:</span>
            <span class="bold">{{scope.row.sku_no}}</span>
          </p>
          <p class="mg_0">
            <span>备案序号:</span>
            <span>{{scope.row.record_no}}</span>
          </p>
          <p class="mg_0">
            <span>备案产品条码:</span>
            <span>{{scope.row.record_barcode}}</span>
          </p>
        </template>
      </el-table-column>
      <el-table-column label='批次详情' align="center">
        <el-table-column prop="position_no" label="货架">
          <template slot-scope="scope">
            <el-table class="tableStyleTrans" :data="scope.row.details" :show-header="false" border style="width: 100%">
              <el-table-column prop="position_no"></el-table-column>
              <el-table-column prop="stockin_no"></el-table-column>
              <el-table-column prop="expired_date"> </el-table-column>
              <el-table-column prop="position_no">
              </el-table-column>
              <el-table-column prop="out_qty"  align="right">
              </el-table-column>
            </el-table>
          </template>
        </el-table-column>
        <el-table-column prop="stockin_no" label="原收货单号">
        </el-table-column>
        <el-table-column prop="expired_date" label="有效期">
        </el-table-column>
        <el-table-column prop="batch_no" label="批次">
        </el-table-column>
        <el-table-column prop="out_qty" label="数量"  align="right">
        </el-table-column>
      </el-table-column>
      <el-table-column label='小计数量' width="100" prop='total_qty' align="right">
        <template slot-scope="scope">
          <span :class="scope.row.total_qty!==scope.row.apply_qty?'addcolor bold':'bold'">{{ scope.row.total_qty}}</span>
        </template>
      </el-table-column>

    </el-table>
  </div>
</template>

<script>
import Apis from "@/api/bhStockControl/reExitDetail";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "reExitDetailList",
  components: {
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    id: {
      type: [String,Number],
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
      list: [

      ],
      fieldConf: {},
      slotProps: {} // commonTable点击右键回传的当前条对应的所有数据
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getList();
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
      this.listLoading = true;
      Apis.GetReturnExitOrder({
        outsource_bonded_no: this.id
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
    arraySpanMethod({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 2) {
        return [1, 5];
      } else if (
        columnIndex === 3 ||
        columnIndex === 4 ||
        columnIndex === 6||
        columnIndex === 5
      ) {
        return [0, 0];
      }
    },
    // 表格行样式
    tableRowStyle({ row, column, rowIndex, columnIndex }) {
      if (rowIndex % 2 === 0) {
        return "tableGrayBg";
      } else {
        return "tableWhiteBg";
      }
    }
  },
  destroyed() {} //生命周期 - 销毁完成
};
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
.el-table thead.is-group th{
  background: white;
}

</style>