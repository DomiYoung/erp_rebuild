<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.realizable_method' clearable filterable placeholder='店铺类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
              <el-option v-for="item in shop_type_list" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.is_process' clearable filterable placeholder='处理状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in is_process" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.is_push' clearable filterable placeholder='推送状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in is_push" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-date-picker type="month" placeholder='月份' value-format="yyyy-MM" v-trim v-model='listQuery.year_month' class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button class="filter-item el-icon-plus" type="primary" @click="handleNewTask" :disabled="ids_list.length<=0">创建任务</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" @selection-change="changeFun" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
          <el-table-column
            type="selection"
            width="55">
          </el-table-column>
          <el-table-column label='店铺号' sortable="custom" prop='shop_no' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.shop_no }}</span>
              </template>
          </el-table-column>
          <el-table-column label='店铺名' sortable="custom" prop='shop_name' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.shop_name}}</span>
              </template>
          </el-table-column>
          <el-table-column label='店铺类型' sortable="custom" prop='realizable_method_name' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.realizable_method_name}}</span>
              </template>
          </el-table-column>
          <el-table-column label='年/月' sortable="custom" prop='year' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.year}}/{{ scope.row.month}}</span>
              </template>
          </el-table-column>
          <el-table-column label='处理状态' sortable="custom" prop='is_process' align="center">
              <template slot-scope="scope">
                  <el-tag type='primary' v-if="scope.row.is_process=='01'">待处理</el-tag>
                  <el-tag type='info' v-if="scope.row.is_process=='02'">处理中</el-tag>
                  <el-tag type='success' v-if="scope.row.is_process=='03'">已处理</el-tag>
                  <el-tag type='danger' v-if="scope.row.is_process=='90'">处理失败</el-tag>
              </template>
          </el-table-column>
          <el-table-column label='推送状态' sortable="custom" prop='is_push' align="center">
              <template slot-scope="scope">
                  <el-tag type='primary' v-if="scope.row.is_push=='01'">待推送</el-tag>
                  <el-tag type='info' v-if="scope.row.is_push=='02'">推送中</el-tag>
                  <el-tag type='success' v-if="scope.row.is_push=='03'">已推送</el-tag>
              </template>
          </el-table-column>
          <el-table-column label='处理人' sortable="custom" prop='process_user_id' align="center">
              <template slot-scope="scope">
                  <span>{{ scope.row.process_user_name}}</span>
              </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
                    <span>创建转换任务</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import {
  GetMonthlyIncomeConfirmationProgressData,
  MonthlyIncomeProcessing
} from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "monthlyRecognizedIncome",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      shopList: [],
      is_process: [
        { label: "待处理", value: "01" },
        { label: "处理中", value: "02" },
        { label: "已处理", value: "03" }
      ],
      is_push: [
        { label: "待推送", value: "01" },
        { label: "推送中", value: "02" },
        { label: "已推送", value: "03" }
      ],
      activeTableRow: {},
      ids_list: [],
      shop_type_list: [],
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetMonthlyIncomeConfirmationProgressData(this.listQuery).then(
        response => {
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
        }
      );
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;        
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "realizable_method" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_type_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    changeFun(val) {
      this.ids_list = val.map(item => item.id);
    },
    handleCheck(item) {
      this.$confirm("确认创建转换任务?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          MonthlyIncomeProcessing({ ids: `${item.id},` }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消"
          });
        });
    },
    handleNewTask() {
      this.$confirm("确认创建转换任务?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
      .then(() => {
        MonthlyIncomeProcessing({ ids: this.ids_list.join(",")+"," }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "操作成功"
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        });
      })
      .catch(() => {
        this.$message({
          type: "info",
          message: "已取消"
        });
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"datepicker","placeholder":"选择月份","model":"year_month"}],"add":{"show":false,"link":""},"table":[{"label":"店铺名","prop":"shop_name","type":"text","content":"shop_name"},{"label":"年_月","prop":"year","content":"year","type":"text"},{"label":"处理状态","prop":"is_process","content":"is_process","type":"tag","enum":[{"type":"primary","status_code":"01","status":"待处理"},{"type":"primary","status_code":"02","status":"处理中"},{"type":"success ","status_code":"03","status":"已处理"}]},{"label":"推送状态","prop":"is_push","content":"is_push","type":"tag","enum":[{"type":"primary","status_code":"01","status":"待推送"},{"type":"primary","status_code":"02","status":"推送中"},{"type":"success ","status_code":"03","status":"已推送"}]},{"label":"处理人","prop":"process_user_id","type":"text","content":"process_user_name"}],"name":"monthlyRecognizedIncome","file":"finance","pagesize":"50","port":"GetMonthlyIncomeConfirmationProgressData"}
</script>

