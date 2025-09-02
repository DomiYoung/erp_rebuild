<template>
    <div>
      <div class="filter-container">
        <el-date-picker type="date" placeholder='监控日期起' v-trim v-model='listQuery.strat_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-date-picker type="date" placeholder='监控日期止' v-trim v-model='listQuery.end_time' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
        <el-input placeholder='task名称' v-trim v-model='listQuery.task_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='方法名' v-trim v-model='listQuery.method_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input placeholder='消耗时间' v-trim v-model='listQuery.consum_time' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <!-- <el-checkbox label='' v-trim v-model='listQuery.isCheck' true-label='true' false-label='false'></el-checkbox> -->
        <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
      </div>
      <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row  @sort-change="sortChange" style="width: 100%;" :height="height-100" header-cell-class-name="headerstyle">

            <el-table-column label='监控时间' width="200" sortable="custom" prop='request_time' align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.request_time)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='task名称' width="200" sortable="custom" prop='task_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.task_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='方法名' sortable="custom" prop='method_name' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.method_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='消耗时间' width="200" sortable="custom" prop='consum_time' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.consum_time}}</span>
                </template>
            </el-table-column>
      </el-table>

      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetTaskTimeConsumList } from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "apiTimeConsumList",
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
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        consum_time:"",
        isCheck:false,
        strat_time:parseTime(
          new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        ),
        end_time:parseTime(new Date(new Date().getTime()),"{y}-{m}-{d}"),
        order_by: "",
        direction: "",
      },
      list: [],
      activeTableRow: {}
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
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
      GetTaskTimeConsumList(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading = false;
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
    getInfo() {},
    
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
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },

    parseTime,
    amountFormat
  }
};
</script>


