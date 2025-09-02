<template>
  <div>
    <!-- 手工帐金额 -->
    <el-table  v-loading="listLoading5" :key="detailType" ref="table" :data="list" :height="height" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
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
      <el-table-column label="类型" prop="manual_type_name" align="center" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.manual_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算金额" prop="logistics_amount" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.logistics_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="remark" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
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
    detailType:{
      type:Number
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data(){
    return{
      total:0,
      listLoading5:false,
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
      this.listLoading5 = true;
      Api.GetFreightStatementDetailList(listQuery).then((res) => {
        this.listLoading5 = false;
        if (res.data.res_status_code == 0) {
          if(res.data.res_content.list_manual_amount){
            this.list = res.data.res_content.list_manual_amount.data_list;
            this.total = res.data.res_content.list_manual_amount.total_count;
          }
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
        if(newValue.type == 1){
          this.listQuery.freight_statement_detail_type = this.detailType
          this.listQuery.statement = newValue;
          this.$nextTick(()=>{
            this.getList(this.listQuery)
          })
        }
      },
      deep: true,
      immediate: true
    }
  }
};
</script>