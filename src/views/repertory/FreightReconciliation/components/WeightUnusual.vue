<template>
  <div>
    <!-- 重量异常 -->
    <el-table  v-loading="listLoading7" :key="detailType" ref="table" :data="list" :height="height" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
      <el-table-column label="商品编码" prop="goods_no" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" prop="goods_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="重量" prop="weight" align="right" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.weight,3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="exception_status" align="center" sortable>
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.exception_status=='1'">未处理</el-tag>
          <el-tag type="primary" v-if="scope.row.exception_status=='2'">已处理</el-tag>
          <el-tag type='success' v-if="scope.row.exception_status=='3'">重跑中</el-tag>
          <el-tag type='warning' v-if="scope.row.exception_status=='4'">重跑失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" prop="update_time_yyyymmdd" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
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
      listLoading7:false,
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
      this.listLoading7 = true;
      Api.GetFreightStatementDetailList(listQuery).then((res) => {
        this.listLoading7 = false;
        if (res.data.res_status_code == 0) {
          if(res.data.res_content.list_weight_abnormal){
            this.list = res.data.res_content.list_weight_abnormal.data_list;
            this.total = res.data.res_content.list_weight_abnormal.total_count;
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
        if(newValue.status==3){
          this.listQuery.freight_statement_detail_type = this.detailType
          this.listQuery.statement = newValue;
          this.getList(this.listQuery) 
        }
      },
      deep: true,
      immediate: true
    }
  }
};
</script>