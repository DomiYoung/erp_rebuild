<template>
    <div class="DeliveryNoMatch">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.brand_name' clearable filterable placeholder='商品品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_name">
                </el-option>
            </el-select>
            <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='商品编码' sortable="custom" prop='goods_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品名称'  sortable="custom" prop='goods_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.goods_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='商品品牌'  sortable="custom" prop='brand_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.brand_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='入库仓库'  sortable="custom" prop='warehouse_no' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.warehouse_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='最新入库时间'  sortable="custom" prop='instock_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.instock_time)}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import {
    GetNotMatchWarehouseData,
    ExportNotMatchWarehouseData
} from "@/api/product";
import { GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
components: { Pagination },
directives: { waves },
props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
data(){
        return {
            tableKey: 0,
            total: 0,
            listLoading: true, //加载loading
            listQuery: {
                page_size: 50,
                page_no: 1,
                order_by: "",
                direction: "",
            }, //搜索条件
            list: [],
            brandList:[],
        }
   },
created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
methods:{
    parseTime,
    getList(){
      this.listLoading = true;
      GetNotMatchWarehouseData(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }, 
    getInfo(){
        GetBrandList().then(res => {
            if(res.data.res_status_code == 0){
                this.brandList = res.data.res_content;
            }else{  
                this.$message({
                    type:'error',
                    message:res.data.res_message
                })
            }
        })
        
    },
    handleFilter(){
        this.getList();
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    // 导出
    handleDownload() {
        ExportNotMatchWarehouseData(this.listQuery).then(res => {
            if (res.data.res_status_code == 0) {
            window.open(res.data.res_content);
            } else {
            this.$message({
                type: "error",
                message: res.data.res_message
            });
            }
        });
     },
   }
}
</script>
<style scoped>
    
</style>
