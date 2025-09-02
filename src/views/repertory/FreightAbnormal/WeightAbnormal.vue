<template>
  <div>
    <!-- 重量异常 -->
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.update_user_id' filterable clearable placeholder='请选择更新人' style="width: 200px;" class="filter-item">
        <el-option v-for="item in updateUserList" :key="item.update_user_id" :label="item.update_name" :value="item.update_user_id"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.status' filterable clearable placeholder='请选择状态' style="width: 200px;" class="filter-item">
        <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleBatchReRun" :disabled="multipleSelection&&multipleSelection.length>0?false:true">批量重跑</el-button>
    </div>
    <el-table v-loading="listLoading" ref="table" :data="weightList" :height="height" border fit stripe
      highlight-current-row style="width: 100%;" :row-key="getRowKey" @select="handleSelection" @select-all="handleSelectionChangeAll" @row-contextmenu="openMenu" @row-click="openMenu"
      header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="40" :reserve-selection="true"></el-table-column>
      <el-table-column label="货品编码" prop="goods_no" align="left" width="150" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品名称" prop="goods_name" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="重量" prop="weight" align="right" width="150" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.weight == 0 ? 0:number_format(scope.row.weight,3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" prop="exception_status" align="center" width="150" sortable>
        <template slot-scope="scope">
          <el-tag type="info" v-if="scope.row.exception_status=='1'">未处理</el-tag>
          <el-tag type="success" v-if="scope.row.exception_status=='2'">已处理</el-tag>
          <el-tag type='warning' v-if="scope.row.exception_status=='3'">重跑中</el-tag>
          <el-tag type='danger' v-if="scope.row.exception_status=='4'">重跑失败</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" prop="create_time_yyyymmdd" width="200" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.create_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" prop="update_name" width="150" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" prop="update_time_yyyymmdd" width="200" align="left" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.update_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-refresh" v-if="activeTableRow.exception_status=='1'||activeTableRow.exception_status=='4'" @click.native="handleRun(activeTableRow)">
          <span>重跑数据</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="order_freight_abnormal_tbl" :id="activeTableRow.goods_no"/>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>

</template>  
<script>
import { GetBaseDataByCodetype } from "@/api/common";
import Api from "@/api/repertory/freightAbnormal";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Log from "@/components/Log";
import Contextmenu from "@/components/Contextmenu";
import { number_format } from "@/utils/index";
export default {
  name:"weightAbnormal",
  directives: { waves },
  components: { Pagination, Contextmenu, Log },
  props:{
    height:{
      type:Number
    }
  },
  data(){
    return{
      listLoading: false,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
      },
      weightList: [],
      activeTableRow: {},
      statusList: [],
      updateUserList: [],
      multipleSelection:[],
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods:{
    number_format,
    getInfo(){
      Api.GetFreightStatementUpdateList().then(res =>{
        if (res.data.res_status_code == 0) {
          this.updateUserList = res.data.res_content; 
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
      GetBaseDataByCodetype({ codetype: "OrderFreightAbnormalStatus" }).then((response) => {
        if (response.data.res_status_code == 0) {
            this.statusList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        } 
      });
    },
    getList(){
      this.listLoading = true
      Api.GetOrderFreightWeightAbnormalList(this.listQuery).then((res) => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.weightList = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    handleFilter(){
      this.listQuery.page_no = 1
      this.getList()
    },
    //导出
    handleExport(){
      Api.ExportOrderFreightWeightAbnormal(this.listQuery).then(res =>{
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
    // 单行重跑
    handleRun(row){
      let list = {}
      list.list_order_abnormal = []
      list.list_order_abnormal.push(row)
      this.runNewData(list)
    },
    // 批量重跑
    handleBatchReRun(){
      let list = {}
      list.list_order_abnormal = this.multipleSelection
      this.runNewData(list)
    },
    runNewData(list){
      this.listLoading = true
      list.abnormal_type = 1
      Api.AnewAbnormalData(list).then(res => {
        if(res.data.res_status_code == 0){
          this.$message({
            type:'success',
            message:'重跑成功！'
          })
          this.getList();
        }else{
          this.$message({
            type:'error',
            message:res.data.res_message
          })
        }
        this.listLoading = false
        this.$refs.table.clearSelection();
      })
    },
    getRowKey(row) {
      return row.goods_no;
    },
    // 选中事件
    handleSelection(val,row){
      this.multipleSelection = val;
      if(row.exception_status == 1||row.exception_status == 4){
        this.multipleSelection = val;
      }else{
        this.$refs["table"].toggleRowSelection(row, false);
        this.$message({
          type: "error",
          message: "未处理或重跑失败状态才可重跑",
        });
      }
    },
    //全选
    handleSelectionChangeAll(val){
      let flag = val.every(item => {
        return item.exception_status == 1 || item.exception_status == 4;
      });
      if(flag){
        this.multipleSelection = val;
      }else{
        this.multipleSelection = [];
        this.$refs["table"].clearSelection();
        return this.$message({
          type: "error",
          message: "未处理或重跑失败状态才可重跑",
          duration:"5000"
        });
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
}
</script>  