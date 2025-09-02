<template>
  <div class="bottom-container">
    <!-- 不结算金额 -->
    <el-table  v-loading="listLoading2" :key="tableKey" ref="table" :data="list" :height="height" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
      <el-table-column label="运单号" prop="logistics_no" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" prop="trade_no" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="目的地" prop="area" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.area }}</span>
        </template>
      </el-table-column>
      <el-table-column label="物流公司账单重量" prop="logistics_weight" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.logistics_weight,3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="物流公司账单金额" prop="logistics_amount" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.logistics_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="不结算金额" prop="unsettled_amount" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.unsettled_amount) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList(listQuery)" />
  </div>
</template>
<script>
import Api from "@/api/repertory/freightReconciliation";
import Pagination from "@/components/Pagination";
import { number_format } from "@/utils/index";
export default {
  name:"diffAmount",
  components: { Pagination },
  props: {
    freightData:{
      type:Object
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data(){
    return{
      total:0,
      tableKey:11,
      listLoading2:true,
      listQuery:{
        page_size: 50,
        page_no: 1,
      },
      list:[],
    }
  },
  methods:{
    number_format,
    getList(listQuery){
      this.listLoading2 = true;
      Api.GetFreightStatementDetailList(listQuery).then((res) => {
        this.listLoading2 = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.list_unsettled_amount.data_list;
          this.total = res.data.res_content.list_unsettled_amount.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
  },
  watch:{
    freightData: {
      handler(newValue, oldValue) {
        if(newValue.type==0&& newValue.status!==3){
          this.listQuery.freight_statement_detail_type = 1
          this.listQuery.statement  = newValue;
          this.getList(this.listQuery)
        }
      },
      deep: true,
      immediate: true
    }
  }
};
</script>