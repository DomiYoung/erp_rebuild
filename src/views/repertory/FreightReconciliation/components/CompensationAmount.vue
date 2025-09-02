<template>
  <div>
    <!-- 物流赔付金额 -->
    <el-table  v-loading="listLoading6" :key="detailType" ref="table" :data="list" :height="height" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
      <el-table-column label="运单号" prop="logistics_no" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" prop="trade_no" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" prop="goods_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="赔付金额" prop="compensation_amount" align="right" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.compensation_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="remark" align="left" width="200" sortable>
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
      listLoading6:false,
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
      this.listLoading6 = true
      Api.GetFreightStatementDetailList(listQuery).then((res) => {
        this.listLoading6 = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.list_compensation_amount.data_list;
          this.total = res.data.res_content.list_compensation_amount.total_count;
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
        if(newValue.type == 2){
          this.listQuery.freight_statement_detail_type = this.detailType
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