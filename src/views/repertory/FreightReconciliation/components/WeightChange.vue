<template>
  <div>
    <!-- 商品重量更新纪录 -->
    <div class="filter-container" v-if="list&&list.length>0">
      <el-button class="filter-item" type="primary" @click="handleBatchUpdate" :disabled="multipleSelection.length>0?false:true">批量更新</el-button>
    </div>
    <el-table  v-loading="listLoading4" :key="detailType" ref="table" :data="list" :height="height" :row-key="getRowKey" @selection-change="handleSelectionChange" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="40" :reserve-selection="true"></el-table-column>
      <el-table-column label="货品编号" prop="goods_no" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" prop="goods_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品重量" prop="weight" align="right" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.weight,3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品重量更新人" prop="update_user_name" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品重量更新时间" prop="update_time_yyyymmdd" align="left" width="200" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" prop="unsettled_amount" align="center" width="200" sortable>
        <template slot-scope="scope">
          <span class="underline blue cp" @click="handleUpdate(scope.row)">更新对账单</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList()" />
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
      listLoading4:false,
      listQuery:{
        page_size: 50,
        page_no: 1,
      },
      list:[],
      multipleSelection:[],
    }
  },
  methods:{
    number_format,
    getList(){ 
      this.listLoading4 = true;
      Api.GetFreightStatementDetailList(this.listQuery).then((res) => {
        this.listLoading4 = false;
        if (res.data.res_status_code == 0) {
          if(res.data.res_content.list_goods_weight_change){
            this.list = res.data.res_content.list_goods_weight_change.data_list;
            this.total = res.data.res_content.list_goods_weight_change.total_count;
            this.$emit("redTip",this.list)
            this.$nextTick(()=>{
              this.$refs.table.clearSelection()
            })
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    getRowKey(row) {
      return row.goods_no + row.goods_name;
    },
    handleSelectionChange(val){
      this.multipleSelection = val
    },
    handleBatchUpdate(){
      this.update(this.multipleSelection)
    },
    handleUpdate(row){
      let list = []
      list.push(row)
      this.update(list)
    },
    update(list){
      this.listLoading4 = true
      Api.UpdateFreightByChangedProduct(list).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "更新成功",
          });
          this.getList()
          this.$emit("refreshList")      
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
        this.listLoading4 = false
        this.$refs.table.clearSelection()
      });
    }
  },
  watch:{
    freightData: {
      handler(newValue, oldValue) {
        if(newValue.type==0&& newValue.status!==3&& newValue.status!==4){
          this.listQuery.freight_statement_detail_type = this.detailType
          this.listQuery.statement  = newValue;
          this.getList()
          this.$nextTick(()=>{
            this.$refs.table.clearSelection()
          })
        }
      },
      deep: true,
      immediate: true
    }
  }
};
</script>