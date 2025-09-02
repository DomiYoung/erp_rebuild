<template>
    <div>
        <div class="filter-container">
            <el-date-picker type="date" placeholder='访问时间起' v-trim v-model='listQuery.request_time_start' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='访问时间止' v-trim v-model='listQuery.request_time_end' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-input placeholder='用户名' v-trim v-model='listQuery.user_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table :key="99" border fit stripe ref="table"  :data="list"  highlight-current-row @sort-change="sortChange" style="width:100%;" header-cell-class-name="headerstyle" :height="height">
            <el-table-column label='用户名' sortable="custom" width="250" prop='user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='访问时间' sortable="custom" width="250" prop='request_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.request_time)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='访问页面' sortable="custom" width="350" prop='page_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.page_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='访问链接' sortable="custom" prop='request_url' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.request_url}}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>

<script>
import { GetInterfaceList } from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "interfaceRecord",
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
      total: 0,
      tableKey: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 20,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: []
    };
  },
  created() {
    this.getList();
  },
  methods: {
    parseTime,
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    getList() {
      let listQuery = Object.assign({}, this.listQuery);
      GetInterfaceList(listQuery).then(response => {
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
            message: response.data.res_message,
            duration:0,
            showClose: true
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
    }
  }
};
</script>