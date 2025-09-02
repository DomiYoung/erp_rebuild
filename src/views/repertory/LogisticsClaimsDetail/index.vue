<template>
  <!-- 物流赔付导入明细 -->
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="month" placeholder='请选择账期' v-trim v-model='listQuery.process_month' value-format="yyyy-MM"
        class="filter-item" style="width: 200px;"></el-date-picker>
      <el-input class="filter-item" placeholder='请输入运单号' v-trim v-model='listQuery.logistics_no' clearable filterable style="width: 200px;" />  
      <el-select v-trim v-model='listQuery.warehouse_no' filterable clearable placeholder='请选择发货仓库' style="width: 200px;" class="filter-item">
        <el-option v-for="item in warehouseList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.logistics_name' filterable clearable placeholder='请选择结算承运商' style="width: 200px;" class="filter-item">
        <el-option v-for="item in logisticList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' filterable clearable placeholder='请选择结算状态' style="width: 200px;" class="filter-item">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-upload2" @click="handleExport">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="detaiList" border fit stripe highlight-current-row style="width: 100%;" header-cell-class-name="headerstyle">
      <el-table-column label="账期" prop="process_month" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.process_month }}</span>
        </template>
      </el-table-column>
      <el-table-column label="运单号" prop="logistics_no" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货仓库" prop="warehouse_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算承运商" prop="logistics_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="产品" prop="goods_name" width="600" align="left" sortable>
        <template slot-scope="scope">
          <el-popover placement="left" width="600px" trigger="hover">
            <ul style="padding:0 10px 0 20px">
              <li v-for="(item,index) in scope.row.goods_name.split(',')" :key="index">{{item}}</li>
            </ul>
            <span v-show="scope.row.goods_name.split(',').length>1" class="cp" slot="reference">
              ({{scope.row.goods_name.split(',').length}}){{scope.row.goods_name.split(',')[0]}}</span>
          </el-popover>
          <span v-show="scope.row.goods_name&&scope.row.goods_name.split(',').length==1"
            class="cp">{{scope.row.goods_name.split(',')[0]}}</span>
        </template>
      </el-table-column>
      <el-table-column label="结算状态" prop="process_month" align="center" sortable>
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.detail_status_view=='0'">未结算</el-tag>
          <el-tag type='success' v-if="scope.row.detail_status_view=='1'">已结算</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="赔付金额" prop="freight" align="right" sortable>
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.freight) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="remark" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getDetail()" />  
  </div>  
</template>   
<script>
import { getWarehouseList, getLogisticList } from "@/api/repertory/utils";
import Api from "@/api/repertory/logisticsClaims";
import {GetBaseDataByCodetype} from '@/api/common'
import waves from "@/directive/waves";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import { amountFormat } from "@/utils/index";
export default {
  name:"logisticsClaimsDetail",
  components: { Pagination },
  directives: { waves },
  data(){
    return{
      tableKey:0,
      total:0,
      listQuery:{
        process_month: "",
        warehouse_no:"",
        logistics_name:"",
        logistics_no:"",
        status:"",
        page_size: 50,
        page_no: 1,
      },
      warehouseList:[],
      logisticList:[],
      statusList:[],
      detaiList:[],
      listLoading:false,
    }
  },
  created(){
    let data = this.$route.query.data
    this.listQuery.process_month = data.process_month
    this.listQuery.logistics_no = data.logistics_no
    this.listQuery.warehouse_no = data.warehouse_no
    this.listQuery.logistics_name = data.logistics_name
    this.listQuery.page_size = 50
    this.listQuery.page_no = 1
    // 判断是否结算状态
    if(data.status == 3){
      this.listQuery.status = "1"
    }else{
      this.listQuery.status = "0"
    }
    this.getDetail()
    this.getInfo();
  },
  methods:{
    amountFormat,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data;
      });
      getLogisticList().then((data) => {
        this.logisticList = data;
      });
      GetBaseDataByCodetype({ codetype: "BillSettlementStatus" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.statusList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDetail(){
      this.listLoading = true
      Api.GetLogisticsCompensationDetailList(this.listQuery).then(res =>{
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.detaiList = res.data.res_content.data_list; 
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    //查询
    handleFilter(){
      this.listQuery.page_no = 1
      this.getDetail()
    },
    //导出
    handleExport(){
      Api.ExportLogisticsBillDetai(this.listQuery).then(res =>{
        if(res.data.res_status_code == 0){
          window.open(res.data.res_content);
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
      })
    },
  },
}
</script>   