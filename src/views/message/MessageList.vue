<template>
    <div class="app-container">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='请选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-input placeholder='手机号' v-trim v-model='listQuery.phone' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-checkbox label='不看催讨短信' v-trim v-model='listQuery.need_idcard_message' true-label='' :false-label='1' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='店铺名'  width="150"  sortable="custom" prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='手机号' width="100" sortable="custom" prop='phone' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.phone}}</span>
                </template>
            </el-table-column>
            <el-table-column label='信息内容' sortable="custom" prop='template' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.template}}</span>
                </template>
            </el-table-column>
            <el-table-column label='回复内容' sortable="custom" prop='receive_message' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.receive_message}}</span>
                </template>
            </el-table-column>
            <el-table-column label='状态' width="100" sortable="custom" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.status=='1'">发送成功</el-tag>
                    <el-tag type='danger' v-if="scope.row.status=='2'">发送失败</el-tag>
                    <el-tag type='success ' v-if="scope.row.status=='3'">已回复</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='发送时间' width="130" sortable="custom" prop='send_time' align="center" :formatter="parseTime">
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetMessageList } from "@/api/message";
import { GetShopByUser } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
export default {
  name: "messageList",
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
        need_idcard_message:''
      }, //搜索条件
      list: [],
      shopList: []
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
      GetMessageList(this.listQuery).then(response => {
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
      if (column.property == "send_time") return parseTime(row.send_time);
    }
  }
};
//{"search":[{"type":"select","placeholder":"请选择店铺","model":"shop_no","dataname":"","func":"GetShopByUser","label":"shop_name","value":"shop_no","format":"","data":"shopList"},{"type":"input","placeholder":"phone","model":"手机号"}],"add":{"show":false,"link":""},"table":[{"prop":"shop_name","type":"text","label":"店铺名","content":"shop_name"},{"prop":"template","content":"template","type":"text","label":"信息内容"},{"label":"手机号","prop":"phone","content":"phone","type":"text"},{"label":"回复内容","prop":"receive_message","content":"receive_message","type":"text"},{"label":"状态","prop":"status","content":"status","type":"tag","enum":[{"type":"primary","status_code":"1","status":"发送成功"},{"type":"danger","status_code":"2","status":"发送失败"},{"type":"success ","status_code":"3","status":"已回复"}]},{"prop":"send_time","content":"send_time","type":"time","label":"发送时间"}],"name":"messageList","file":"warehouse","pagesize":"50","port":"GetMessageList"}
</script>

