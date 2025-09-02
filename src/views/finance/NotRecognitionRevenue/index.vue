<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input clearable placeholder="组织编码" v-trim v-model="listQuery.orgcode" class="filter-item" style="width:200px" ></el-input>
      <el-input clearable placeholder="订单号" v-trim v-model="listQuery.sourcecode" class="filter-item" style="width:200px" ></el-input>
      <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"></el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.sales_channel' clearable filterable placeholder='渠道' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in channelList" :key="item.value" :label="item.value" :value="item.value"></el-option>
      </el-select>
      <el-input clearable placeholder="NC店铺编码" v-trim v-model="listQuery.nc_shop_no" class="filter-item" style="width:200px" ></el-input>
      <el-input clearable placeholder="物流单号" v-trim v-model="listQuery.logistics_no" class="filter-item" style="width:200px" ></el-input>
      <el-select v-trim v-model='listQuery.sign_in_status' clearable placeholder='签收状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in signStatusList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button> 
      <el-button v-waves class="filter-item" :loading="btnLoading" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
    </div>
    <el-table v-loading="listLoading" element-loading-text="数据加载中，请耐心等待" border @row-contextmenu="openMenu" @header-contextmenu="openHeaderMenu"
      @header-dragend="handleDragent" :key="0" ref="table" :data="list" fit :height="height" style="width:100%;" header-cell-class-name="headerstyle">
      <template v-for="(item,index) in field_conf.field_list">
        <el-table-column v-if="item.field_code=='totalmny'" :label='item.field_name' :key="index" sortable
          :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.totalmny) }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else-if="item.field_code=='sign_in_status'" :label='item.field_name' :key="index" sortable
          :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag type='primary' v-if="scope.row.sign_in_status=='未签收'">{{scope.row.sign_in_status}}</el-tag>
            <el-tag type='success' v-else>{{scope.row.sign_in_status}}</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else :label='item.field_name' :key="index" sortable :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> 
  </div>
</template>
<script>
import { GetNotRecognitionRevenueList, ExportNotRecognitionRevenueData } from "@/api/finance";
import { GetShopList,GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; 
import { amountFormat} from "@/utils/index";
export default {
  name:"notRecognitionRevenue",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data(){
    return{
      total:0,
      listQuery:{
        shop_no:"001",
        sales_channel:'CD',
        sign_in_status:0,
        page_size: 50,
        page_no: 1,
      },
      list:[],
      shopList:[],
      channelList:[],
      signStatusList:[
        {value:0,name:"未签收"},
        {value:1,name:"已签收"},
      ],
      field_conf:{},
      listLoading:false,
      btnLoading:false,
    }
  },
  created() {
    this.getList();
    this.getInfo();
  },
  methods:{
    amountFormat,
    getInfo(){
      GetShopList().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "not_recognition_revenue" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.channelList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getList() {
      this.$set(this,'listLoading',true)
      GetNotRecognitionRevenueList(this.listQuery).then((res) => {
        this.$set(this,'listLoading',false)
        if (res.data.res_status_code == 0) { 
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.field_conf = res.data.res_content.field_conf;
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
    handleExport() {
      this.btnLoading = true
      ExportNotRecognitionRevenueData(this.listQuery).then(response => {
        this.btnLoading = false
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content);
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    }
  }
}
</script>