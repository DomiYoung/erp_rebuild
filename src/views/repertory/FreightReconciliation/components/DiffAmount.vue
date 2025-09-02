<template>
  <div>
    <!-- 重量差异调整金额 -->
    <el-table v-loading="listLoading1" :key="tablekey" ref="table" :height="height" :data="list" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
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
      <el-table-column label="货品数量" prop="goods_count" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.goods_count,0) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="差异重量" prop="diff_weight" align="right" sortable>
        <template slot-scope="scope">
          <span :style="{color:scope.row.diff_weight_flag==1?'red':''}">{{ number_format(scope.row.diff_weight,3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="差异金额" prop="diff_amount" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.diff_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否转寄" prop="forward" align="center" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.forward }}</span>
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
      tablekey:10,
      listLoading1:true,
      listQuery:{
        page_size: 50,
        page_no: 1,
      },
      list:[]
    }
  },
  methods:{
    number_format,
    getList(listQuery){
      this.listLoading1 = true;
      Api.GetFreightStatementDetailList(listQuery).then((res) => {
        this.listLoading1 = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.list_diff_amount.data_list;
          this.total = res.data.res_content.list_diff_amount.total_count;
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
        if(newValue.type==0 && newValue.status!==3){
          this.listQuery.freight_statement_detail_type = 0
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
