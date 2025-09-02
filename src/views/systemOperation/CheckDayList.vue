<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker v-trim v-model="value1" type="daterange" range-separator="至" start-placeholder="开始日期" value-format="yyyy-MM-dd" style="width: 400px;" end-placeholder="结束日期">
            </el-date-picker>
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='店铺' style="width: 200px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.shop_type' clearable filterable placeholder='店铺类型' style="width: 200px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shop_typeList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.import_status' filterable placeholder='状态' style="width: 200px;" @keyup.enter.native="handleFilter">
                <el-option v-for="item in import_status" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='账单日期' sortable="custom" prop='file_date' align="left" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='店铺号' sortable="custom" prop='shop_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='店铺名称' sortable="custom" prop='shop_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='上传文件路径' sortable="custom" prop='file_name' align="left" width="500">
                <template slot-scope="scope">
                    <el-link type="primary" :href="scope.row.file_name">{{ scope.row.file_name}}</el-link>
                </template>
            </el-table-column>
            <el-table-column label='上传状态' sortable="custom" prop='import_status' align="center">
                <template slot-scope="scope">
                    <el-tag type='success' v-if="scope.row.import_status=='1'">成功</el-tag>
                    <el-tag type='danger' v-if="scope.row.import_status=='2'">失败</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='该日已上传条数' sortable="custom" prop='todaynum' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.todaynum}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetShopByUser, GetBaseDataByCodetype } from "@/api/common";
import { GetDailyBillList } from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "checkDayList",
  components: { Pagination },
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
        direction: "",
        import_status: ""
      }, //搜索条件
      list: [],
      shopList: [],
      shop_typeList: [],
      value1: [parseTime(new Date(new Date().getTime()-7*24*60*60*1000), "{y}-{m}-{d}"),parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}")],
      import_status: [
        { label: "全部(状态)", value: "" },
        { label: "成功", value: "1" },
        { label: "失败", value: "2" }
      ]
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
      if (this.value1) {
        this.listQuery.start_time = this.value1[0];
        this.listQuery.end_time = this.value1[1];
      } else {
        this.listQuery.start_time = "";
        this.listQuery.end_time = "";
      }
      GetDailyBillList(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "shop_type" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_typeList = response.data.res_content;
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
    parseTime(row, column) {
      if (column.property == "file_date") return parseTime(row.file_date);
    }
  }
};
//{"search":[{"type":"select","placeholder":"店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"select","placeholder":"店铺类型","model":"shop_type","data":"shop_typeList","func":"GetBaseDataByCodetype","label":"name","value":"value"}],"add":{"show":false,"link":""},"table":[{"label":"日期","type":"text"},{"prop":"shop_no","label":"店铺号","content":"shop_no","type":"text"},{"label":"店铺名称","prop":"shop_name","content":"shop_name","type":"text"},{"label":"上传文件路径","prop":"file_name","content":"file_name","type":"text"},{"label":"上传状态","prop":"import_status","content":"import_status","type":"tag","enum":[{"type":"success","status_code":"1","status":"成功"},{"type":"danger","status_code":"2","status":"失败"}]}],"name":"checkDayList","file":"systemOperation","pagesize":"50","port":"GetDailyBillList","iscontextmenu":false,"isCustomize":false}
</script>

