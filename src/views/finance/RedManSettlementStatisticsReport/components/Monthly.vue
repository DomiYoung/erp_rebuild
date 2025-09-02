<template>
<!-- 月份统计 -->
  <div>
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader" style="margin-right:10px">
          <el-select v-trim v-model='listQuery.shop_nos' class="filter-item " style="width: 220px;" @keyup.enter.native="handleFilter" filterable multiple collapse-tags clearable placeholder='请选择店铺'>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"></el-option>
          </el-select>
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.year" style="width: 100px;" format="yyyy" value-format="yyyy" type="year" placeholder="选择年"  @keyup.enter.native="handleFilter" filterable clearable></el-date-picker>
          </span>
          <span class="filter-item">
            <el-date-picker v-trim v-model="listQuery.monthly" style="width: 150px;" format="MM" value-format="MM" type="month" placeholder="选择月"  @keyup.enter.native="handleFilter"  filterable clearable></el-date-picker>
          </span>
        </div>
        <div slot="searchButton">
          <el-button v-waves icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
        </div>
        <div  slot="searchList" class="searchList"  >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :summaryMethod="summaryMethod" :listQuery="listQuery" :total="total" :list="list" height="72vh" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="shop_name" slot-scope="slotProps">
        <span class="underline cp" @click="handleDetails(slotProps.row)">{{ slotProps.row.shop_name }}</span>
      </template>
      <template slot="kol_percentage" slot-scope="slotProps">
        <span>{{ slotProps.row.kol_percentage }}</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetails(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="activeTableRow.shop_name" :visible.sync="dialogDetailVisible" width="60%" :append-to-body="true" top="2vh">
      <el-row :gutter="20">
        <el-col :span="6"><span>成交金额: </span><span>{{ activeTableRow.total_bill_amount ? this.number_format(activeTableRow.total_bill_amount) : '-' }}</span></el-col>
        <el-col :span="6"><span>KOL服务费: </span><span>{{ activeTableRow.kol_service_amount ? this.number_format(activeTableRow.kol_service_amount) : '-' }}</span></el-col>
        <el-col :span="6"><span>已付金额: </span><span>{{ activeTableRow.paid_amount ? this.number_format(activeTableRow.paid_amount) : '-' }}</span></el-col>
        <el-col :span="6"><span>服务费占比: </span><span>{{ activeTableRow.kol_percentage ? activeTableRow.kol_percentage : '-' }}</span></el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6"><span>售后退款: </span><span>{{ activeTableRow.refund_amount ? this.number_format(activeTableRow.refund_amount) : '-' }}</span></el-col>
        <el-col :span="6"><span>累积成交金额: </span><span>{{ activeTableRow.total_bill_amount_sum ? this.number_format(activeTableRow.total_bill_amount_sum) : '-' }}</span></el-col>
        <el-col :span="6"><span>累积应付服务费: </span><span>{{ activeTableRow.kol_service_amount_sum ? this.number_format(activeTableRow.kol_service_amount_sum) : '-' }}</span></el-col>
        <el-col :span="6"><span>累积已付服务费: </span><span>{{ activeTableRow.paid_amount_sum ? this.number_format(activeTableRow.paid_amount_sum) : '-' }}</span></el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="6"><span>累积未付服务费: </span><span>{{ activeTableRow.un_paid_amount_sum ? this.number_format(activeTableRow.un_paid_amount_sum) : '-' }}</span></el-col>
      </el-row>
      <el-row>
        <el-date-picker v-trim v-model="year" format="yyyy" value-format="yyyy" type="year" placeholder="选择年"></el-date-picker>
        <el-button v-waves icon="el-icon-search" @click="handleSearch" type="primary"></el-button>
      </el-row>
      <el-row>
        <div id="chart" style="width: 100%;height:400px;" v-loading="loading1"></div>
      </el-row>
      <el-row>
        <el-col :span="12">
          <div id="pie1" style="width: 100%;height:300px;display:inline-block" v-loading="loading2"></div>
        </el-col>
        <el-col :span="12">
          <div id="pie2" style="width: 100%;height:300px;display:inline-block" v-loading="loading3"></div>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
import echarts from "echarts";
import waves from "@/directive/waves"; // Waves directive
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import { number_format, addClac } from '@/utils/index'
import {
  GetShopByClearingShop
} from "@/api/common";
import { GetCshopSettleList } from '@/api/finance'

export default {
name: 'Monthly',
components: { AdvancedSearch, Contextmenu, CommonTable, },
directives: { waves },
data() {
  return {
    tableKey: 0,
    total: 0,
    listLoading: false, // 加载loading
    listQuery: {
      page_size: 50,
      page_no: 1,
      order_by: '',
      direction: '',
      query_type: 'Monthly'
    }, // 搜索条件
    list: [],
    activeTableRow: {},
    fieldConf: {},
    slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
    shopList: [],
    dialogDetailVisible: false,
    chart_x: [],
    chart_monthly: [],
    chart_quarter: [],
    chart_halfYear: [],
    year:null,
    loading1: false,
    loading2: false,
    loading3: false,
  }
},
created() {
  // 获取信息
  this.getInfo();
  this.getList()
},
methods:{
  getInfo() {
    GetShopByClearingShop({shop_type:'Cshop,Tmall',realizable_method:-1,is_kol_clearing:1}).then(response => {
      if (response.data.res_status_code == 0) {
      this.shopList = response.data.res_content;
      } else {
      this.$message({
        type: "error",
        message: response.data.res_message
      });
      }
    });
  },
  // 获取列表
  getList(data = {}) {
    let { tableListQuery = {} } = data;
    this.listLoading = true
    if(this.listQuery.shop_nos){
      this.listQuery.shop_no = this.listQuery.shop_nos.join()
    }
    GetCshopSettleList({...this.listQuery, ...tableListQuery}).then(response => {
      this.listLoading = false
      if (response.data.res_status_code == 0) {
        this.list = response.data.res_content.data_list
        this.fieldConf = response.data.res_content.field_conf;
        this.total = response.data.res_content.total_count
        if (this.$refs.table) {
          this.$refs.table.bodyWrapper.scrollTop = 0
        }
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message, duration: '5000'
        })
      }
    })
  },
  handleFilter() {
    this.listQuery.page_no = 1
    this.getList()
  },
  clearQuery() {
    this.$refs['searchForm'].resetFields();
    this.handleFilter()
  },
  rightMenuOperation(childProps) {
    let { row, column, event } = childProps;
    this.$refs.menu.openMenu(row, column, event);
    // this.$refs.table.setCurrentRow(row); // 选中当前行
    this.activeTableRow = row;
  },
  // 查看
  handleDetails(row) {
    this.dialogDetailVisible = true
    this.$nextTick(()=>{
      let year = this.activeTableRow.date.substring(0,4)
      this.year = year
      let shop_no = this.activeTableRow.shop_no
      this.getMonthlyList(year,shop_no)
      this.getQuarterList(year,shop_no)
      this.getHalfYearList(year,shop_no)
    })
  },
  initChart(){
    var myChart = echarts.init(document.getElementById('chart'));
    // 指定图表的配置项和数据
    var option = {
      xAxis: {
        type: 'category',
        data: this.chart_x,
      },
      yAxis: {
        type: 'value',
        axisLine: {
          show: false
        },
        splitLine:{
          lineStyle:{
            type: 'dashed'
          }
        }
      },
      series: [{
        data: this.chart_monthly,
        type: 'line'
      }],
      tooltip: {
      trigger: "axis",
        axisPointer: {
          type: 'none'
        }
      },
      color: '#6084f9'
    };
    // 使用刚指定的配置项和数据显示图表。
    myChart.setOption(option);
  },
  initPieChart(){
    var myPieChart = echarts.init(document.getElementById('pie1'));
    // 指定图表的配置项和数据
    var option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        bottom: 'bottom',
        icon: 'circle'
      },
      series: [
        {
          type: 'pie',
          radius: '50%',
          data: this.chart_quarter,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          label:{ 
            show: true, 
            formatter: '{b} : {d}%'
            // formatter: '{b} : {c} ({d}%)'
          }, 
          labelLine: {show:true}
        }
      ],
      color: ['#eed95d','#8fa9fb','#9dd3d3','#9dd691']
    };
    // 使用刚指定的配置项和数据显示图表。
    myPieChart.setOption(option);
  },
  initPieChart2(){
    var myPieChart1 = echarts.init(document.getElementById('pie2'));
    // 指定图表的配置项和数据
    var option = {
      tooltip: {
        trigger: 'item'
      },
      legend: {
        orient: 'vertical',
        bottom: 'bottom',
        icon: 'circle'
      },
      series: [
        {
          type: 'pie',
          radius: '50%',
          data: this.chart_halfYear,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          label:{ 
            show: true, 
            // formatter: '{b} : {c} ({d}%)' 
            formatter: '{b} : {d}%'
          }, 
          labelLine: {show:true}
        }
      ],
      color: ['#9dd3d3','#7897fa']
    };
  // 使用刚指定的配置项和数据显示图表。
  myPieChart1.setOption(option);
  },
  getMonthlyList(year,shop_no){
    this.loading1 = true
    GetCshopSettleList({ 
      query_type: 'Monthly',
      shop_no,
      year,
      order_by: 'date'
      }).then(response => {
      this.loading1 = false
      if (response.data.res_status_code == 0) {
        let chart_x = [];
        let chart_monthly = [];
        if(response.data.res_content.data_list.length > 0){
          response.data.res_content.data_list.forEach(item =>{
            chart_x.push(item.date)
            chart_monthly.push(item.total_bill_amount)
          })
          this.chart_x = chart_x; //x 轴
          this.chart_monthly = chart_monthly; // y轴
        }else{
          this.chart_x = []
          this.chart_monthly= []
        }
        this.$nextTick(()=>{
          this.initChart()
        })
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message, duration: '5000'
        })
      }
    })
  },
  getQuarterList(year,shop_no){
    this.loading2 = true
    GetCshopSettleList({ 
      query_type: 'Quarter',
      shop_no,
      year
      }).then(response => {
      this.loading2 = false
      if (response.data.res_status_code == 0) {
        let chart_quarter = [];
        response.data.res_content.data_list.forEach(item =>{
          chart_quarter.push({
            name:item.date,
            value:item.total_bill_amount,
            tooltip: {
              formatter: '{b} : {d}%' 
            }
          })
        })
        this.chart_quarter = chart_quarter
        this.$nextTick(()=>{
          this.initPieChart()
        })
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message, duration: '5000'
        })
      }
    })
  },
  getHalfYearList(year,shop_no){
    this.loading3 = true
    GetCshopSettleList({ 
      query_type: 'HalfYear',
      shop_no,
      year
      }).then(response => {
      this.loading3 = false
      if (response.data.res_status_code == 0) {
        let chart_halfYear = [];
        response.data.res_content.data_list.forEach(item =>{
          chart_halfYear.push({
            name:item.date,
            value:item.total_bill_amount,
            tooltip: {
              formatter: '{b} : {d}%' 
            }
          })
        })
        this.chart_halfYear = chart_halfYear
        this.$nextTick(()=>{
          this.initPieChart2()
        })
      } else {
        this.$message({
          type: 'error',
          message: response.data.res_message, duration: '5000'
        })
      }
    })
  },
  handleSearch(){
    let shop_no = this.activeTableRow.shop_no
    this.getMonthlyList(this.year,shop_no)
    this.getQuarterList(this.year,shop_no)
    this.getHalfYearList(this.year,shop_no)
  },
  /**
   * @description: 总计
   * @param {type} 
   * @return {type} 
   */
  summaryMethod(param) {
    const {
      columns,
      data
    } = param;
    let sums = [];
    let values = {};
    values["total_bill_amount"] = data.map(item => Number(item["total_bill_amount"])); //成交金额 
    values["refund_amount"] = data.map(item => Number(item["refund_amount"])); // 售后退款
    values["kol_service_amount"] = data.map(item => Number(item["kol_service_amount"])); // kol服务费
    columns.forEach((column, index) => {
      if(index === 0) {
        sums[index] = '合计';
        return;
      }
      switch(column.property) {
        case "total_bill_amount":
          sums[index] = this.number_format(this.sum(values["total_bill_amount"]));
        break;
        default:
        break;
      }
      switch(column.property) {
        case "refund_amount":
          sums[index] = this.number_format(this.sum(values["refund_amount"]));
        break;
        default:
        break;
      }
      switch(column.property) {
        case "kol_service_amount":
          sums[index] = this.number_format(this.sum(values["kol_service_amount"]));
        break;
        default:
        break;
      }
      switch(column.property) {
        case "kol_percentage":
          sums[index] = this.number_format((this.sum(values["kol_service_amount"]) / this.sum(values["total_bill_amount"])) * 100) + '%';
        break;
        default:
        break;
      }
    });
    
    return sums;
  },
  sum(val) {
    return val.reduce((prev, curr) => {
      const value = Number(curr);
        if (!isNaN(value)) {
          return this.addClac(prev,curr);
        } else {
          return prev;
        }
    }, 0);
  },
  addClac,
  number_format
}
}
</script>

<style lang="scss" scoped>
.filter-container {
  padding-bottom: 10px;
  margin-top: 10px;
}
.el-row{
  margin-bottom: 10px;
  span {
    color: #616266;
    font-size: 18px;
    padding-right: 10px;
  }
}
</style>