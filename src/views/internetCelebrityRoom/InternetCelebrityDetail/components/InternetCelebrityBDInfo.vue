<template>
  <div>
    <el-table class="tableStyle2" v-loading="listLoading" :key="tableKey" height="60vh" ref="table" :data="list" style="width: 100%;" border  fit highlight-current-row stripe header-cell-class-name="headerstyle2">
      <el-table-column label='编号' prop='编号' align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.bd_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label='任务标题' prop='title' align="left" min-width="150">
        <template slot-scope="scope">
          <span class="cp back_url_color" @click="handleView(scope.row)">{{ scope.row.title}}</span>
        </template>
      </el-table-column>
      <el-table-column label='类型' prop='bd_type_name' align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.bd_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='最近跟进时间' prop='last_records_time' align="left" min-width="130">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.last_records_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='最近跟进记录' prop='last_records' align="left" min-width="300">
        <template slot-scope="scope">
          <span>{{ scope.row.last_records }}</span>
        </template>
      </el-table-column>
      <el-table-column label='跟进状态' prop='bd_status_name' align="left" min-width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.bd_status_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='负责人' prop='responsible_name' align="left" min-width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.responsible_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' prop='creation_time' align="left" min-width="130">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.creation_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' prop='remark' align="left" min-width="200">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>

<script>
import {
  GetCelebrityBdList
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; 
export default {
  name: 'InternetCelebrityBDInfo',
  components: { Pagination },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    celebrity_id: {
      type: [String, Number],
      reqiure: true
    }
  },
  data () {
    return {
      tableKey: 1,
      listLoading: false,
      list: [],
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //搜索条件
    }
  },
  mounted() {
    this.getList();
  },
  methods: {
    getList() {
      this.listLoading = true;
      GetCelebrityBdList({celebrity_id: this.celebrity_id}).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,duration:"5000"
          });
        }
      });
    },
    // BD详情
    handleView(row) {
      this.$router.push({
        path: "internetCelebrityBDDetail",
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: "internetCelebrityBD"
        }
      });
    },
    parseTime,
    amountFormat,
  }
}
</script>
