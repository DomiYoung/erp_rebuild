<template>
    <div>
        <div class="filter-container">
            <span class="filter-item date-picker-smaller">
                <el-date-picker v-trim v-model="time1" type="monthrange" 
                size="mini"
                value-format="yyyy-MM" format="yyyy-MM" 
                :picker-options="pickerOptions" range-separator="-" start-placeholder="开始日期" 
                end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="changeCreateTime">
                </el-date-picker>
            </span>
            <el-select v-trim v-model='listQuery.nc_warehouse_no' filterable
            reserve-keyword
            value-key="name"
            multiple collapse-tags
            placeholder='仓库' style="width:300px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in nc_warehouse_list" :key="item.value" :label="item.name" :value="item.code">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" :loading="listLoading?true:false" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" ref="table" stripe :key="tableKey" :data="list" 
        @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" border
        fit highlight-current-row style="width: 100%;" height="180" class="tablestyle" header-cell-class-name="headerstyle">
          <template v-for="(item,index) in fieldConf.field_list">
            <el-table-column :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                  <!-- 分仓库长尾存货 -->
                  <!-- 最后一行 特殊处理 加百分比 -->
                  <span v-if="scope.$index >= (list.length-1)">
                    <span v-if="typeOf(scope.row[item.field_code])=='number'&&scope.row[item.field_code]>0">{{ amountFormat(scope.row[item.field_code])}}%</span>
                  </span>
                  <span v-else>
                    <!-- 数量差 价值差 第一行和倒数第二行 倒数第一行为0不显示 -->
                    <span v-if="typeOf(scope.row[item.field_code])=='number'&&scope.row[item.field_code]>0">{{ amountFormat(scope.row[item.field_code])}}</span>
                  </span>
                  <span v-if="typeOf(scope.row[item.field_code])=='string'">{{scope.row[item.field_code]}}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <HeaderContextmenu ref="headerMenu" :method="fieldConf.function_method" @refresh="getList" :offsetX="20" :offsetY="560"></HeaderContextmenu>
        <!-- <CommonTable :list="list" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList"></CommonTable> -->
        <Contextmenu ref="menu">
            <div slot="menuList">
                <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>点击事件</span>
                </el-dropdown-item> -->
            </div>
        </Contextmenu>

        <!-- <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    </div>
</template>
<script>
import { GetInventorysubWarehouse  } from "@/api/finance";
import { GetBaseDataByCondition, GetNcwarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "GetInventorysubWarehouse",
  components: { Pagination, Contextmenu, CommonTable, HeaderContextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    reportType: {
      type: String
    }
  },
  data() {
    return {
      time1: '', // 创建时间
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {

      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      nc_warehouse_list: [],
      pickerOptions: {
          shortcuts: [{
              text: '本月',
              onClick(picker) {
              picker.$emit('pick', [new Date(), new Date()]);
              }
          }, {
              text: '今年至今',
              onClick(picker) {
              const end = new Date();
              const start = new Date(new Date().getFullYear(), 0);
              picker.$emit('pick', [start, end]);
              }
          }, {
              text: '最近六个月',
              onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setMonth(start.getMonth() - 6);
              picker.$emit('pick', [start, end]);
              }
          }, {
              text: '最近三个月',
              onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setMonth(start.getMonth() - 3);
              picker.$emit('pick', [start, end]);
              }
          }
          ]
      },
    };
  },
  mounted() {
    this.$nextTick(()=>{
      this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
        this.$refs.menu.closeMenu();
      });
    })
  },
  created() {
    // 获取信息
    this.getInfo();
    // this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      if (!this.time1 || this.time1.length<=0) {
        this.$message({
          type: "error",
          message: "请选择日期"
        });
        return false;
      }
      if (!this.listQuery.nc_warehouse_no || this.listQuery.nc_warehouse_no.length<=0) {
        this.$message({
          type: "error",
          message: "请选择仓库"
        });
        return false;
      }
      let listQuery = Object.assign({},this.listQuery);
      // 活动开始开始时间，活动开始结束时间
      if (this.time1 && this.time1.length > 0) {
          listQuery.start_date = this.time1[0];
          listQuery.end_date = this.time1[1];
      };
      // 仓库
      this.listQuery['nc_warehouse_no']&& (listQuery['nc_warehouse_no'] = this.listQuery['nc_warehouse_no'].join(','));
      this.listLoading = true;
      GetInventorysubWarehouse({
        ...listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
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
    getInfo() {
      GetNcwarehouseList({ }).then(response => {
        if (response.data.res_status_code == 0) {
          this.nc_warehouse_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },

    handleFilter() {
      //   this.listQuery.page_no = 1;
      this.getList();
    },
    getCurrentMonthLast() {
      var date = new Date();
      var currentMonth = date.getMonth();
      var nextMonth = ++currentMonth;
      var nextMonthFirstDay = new Date(date.getFullYear(), nextMonth, 1);
      var oneDay = 1000 * 60 * 60 * 24;
      var lastTime = new Date(nextMonthFirstDay - oneDay);
      var month = parseInt(lastTime.getMonth() + 1);
      var day = lastTime.getDate();
      if (month < 10) {
        month = "0" + month;
      }
      if (day < 10) {
        day = "0" + day;
      }
      return date.getFullYear() + "-" + month + "-" + day;
    },
    openMenu(row, column, event) {
      //   this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    /**
     * @description: 更改建单时间
     * @param {type} 
     * @return {type} 
     */
    changeCreateTime() {
        this.$set( this.listQuery, 'start_date', (this.time1&&this.time1[0]) || '' );
        this.$set( this.listQuery, 'end_date', (this.time1&&this.time1[1]) || '' );
        this.handleFilter();
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    typeOf(val) {
      return typeof(val)
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"仓库名","model":"warehouse_name","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"物料编码","model":"mater_code"},{"type":"input","placeholder":"上传人","model":"create_user_name"},{"type":"datepicker","placeholder":"时间","model":"start_date"},{"type":"input","placeholder":"组织","model":"orgs_name"}],"add":{"show":false,"link":""},"table":[{"prop":"warehouse_name","content":"warehouse_name","type":"text","label":"仓库名称"},{"prop":"mater_code","content":"mater_code","type":"text","label":"物料编码"},{"label":"物料名称","prop":"mater_name","content":"mater_name","type":"text"},{"prop":"brand","content":"brand","type":"text","label":"品牌名称"},{"prop":"standard","content":"standard","type":"text","label":"规格"},{"prop":"model","content":"model","type":"text","label":"型号"},{"prop":"unit","content":"unit","type":"text","label":"主单位"}],"name":"financialStatement","file":"finance","pagesize":"50","port":"RHSSummaryInquire","iscontextmenu":true,"isCustomize":false}
</script>

