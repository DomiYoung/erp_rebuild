

<template>
  <div>
    <div class="filter-container">
      <el-date-picker type="year" placeholder="选择年" clearable v-trim v-model='listQuery.year' value-format="yyyy" style="width:200px" class="filter-item" @keyup.enter.native="handleFilter"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
      <el-table-column label='订单号' prop="trade_no" align="center">
      </el-table-column>
      <el-table-column label='创建人' prop="create_user_name" align="center">
      </el-table-column>
      <el-table-column label='订单信息' prop="buyer_message" align="center">
      </el-table-column>
      <el-table-column label='下单时间' prop="trade_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.trade_time)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='审核人' prop="checker_id" align="center">
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetOthersStatistics } from "@/api/stock";
import { GetBaseDataByCondition } from "@/api/common";
import checkPermission from "@/utils/permission"; // 权限判断函数
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "List",
  components: { Pagination },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    type: {
      type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      list: [], 
      teamList: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        year: "2019"
      }
    };
  },
  created() {
    // 获取信息

    this.listQuery.type = this.type;
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    checkPermission,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetOthersStatistics(this.listQuery).then(response => {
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
      this.getList();
    }
  },
  watch: {
    type: {
      handler(newValue, oldValue) {
        this.listQuery.type = newValue;
        this.getList();
      },
      deep: true
    }
  }
};
//{"search":[{"type":"datepicker","placeholder":"选择时间","model":"month"},{"placeholder":"选择小组","model":"team","type":"select","data":"teamList","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"label":"月份","prop":"month","content":"month","type":"text"},{"label":"小组名称","prop":"team","content":"team","type":"text"},{"label":"新开发产品数","type":"text"},{"label":"断货产品占比","type":"text"},{"label":"在库销售比","type":"text"},{"label":"销售金额","type":"text"},{"label":"滞销库存金额","type":"text"},{"label":"货款结算方式","type":"text"},{"label":"毛利率","type":"text"},{"label":"奖金总额","content":"total_reward_amount","prop":"total_reward_amount","type":"text"}],"name":"Buying","file":"performance","pagesize":"50","port":"GetPurchaseHistoryListByCondition"}
</script>

