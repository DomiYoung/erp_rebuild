<template>
  <div>
    <el-table v-loading="listLoadingAllDetail" :key="1" ref="tableDetail" :data="listDetail" border fit stripe
      highlight-current-row style="width: 100%;" :height="500 - summaryHeight" :show-summary="summary"
      :summary-method="getSummaries" header-cell-class-name="headerstyle">
      <el-table-column label='仓库' prop='warehouse_name' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出入库单号' prop='stockio_no' sortable align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stockio_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期初数量' prop='old_num' sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.old_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='期末数量' prop='new_num' sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.new_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='类型' prop='typename' sortable align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.typename == '出库'" type="success">{{ scope.row.typename}}</el-tag>
          <el-tag v-if="scope.row.typename == '入库'" type="warning">{{ scope.row.typename}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="数量" prop='num' sortable align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' prop='created' sortable align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.created,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList(listQuery,wareType)" />
    <div slot="footer" class="flex_end_center">
      <el-button @click="handlerCloseDialogDetail()">关闭</el-button>
    </div>
  </div>
</template>

<script>
import { Getwdtstockinfodetail } from "@/api/systemOperation";
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination";

export default {
  name: "MiddleDetailTable",
  components: { Pagination },
  props: {
    detailData: {
      type: Object,
    },
    wareType: {
      type: Number,
    },
  },
  data() {
    return {
      listDetail: [],
      listQuery: {
        page_no: 1,
        page_size: 50,
      },
      total: 0,
      summaryHeight: 0,
      listLoadingAllDetail: false,
      summary: false,
    };
  },
  methods: {
    parseTime,
    getList(query, type) {
      this.listLoadingAllDetail = true;
      Getwdtstockinfodetail({ type: type, ...query }).then((res) => {
        this.listLoadingAllDetail = false;
        if (res.data.res_status_code == 0) {
          this.listDetail = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.tableDetail) {
            this.$refs.tableDetail.bodyWrapper.scrollTop = 0;
          }
          if (this.wareType != 3) {
            this.summary = true
            setTimeout(() => {
              this.$nextTick(() => {          
                this.summaryHeight = 1;
                this.$refs.tableDetail.doLayout();
              });
            }, 300);
          }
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
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    //合计
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["num"] = data.map((item) => Number(item["num"]));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "总计：";
          return;
        }
        switch (column.property) {
          case "num":
            sums[index] = this.sum(values["num"]);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    },
    handlerCloseDialogDetail(){
      this.$emit("handlerCloseDialogDetail")
    }
  },
  watch: {
    detailData: {
      handler: function (newValue, oldValue) {
        this.listQuery = Object.assign({}, newValue);
        this.listQuery.page_no = 1;
        this.listQuery.page_size = 50;
        this.getList(this.listQuery, this.wareType);
        
      },
      immediate: true,
    },
  },
};
</script>
<style scoped>
</style>