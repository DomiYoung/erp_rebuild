<template>
    <div>
        <div class="filter-container">
            <el-input v-trim v-model="listQuery.apply_no" placeholder="申请单号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shoplist" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <!-- <el-date-picker v-trim v-model="listQuery.expect_arrival_date_from" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" />
            <el-date-picker v-trim v-model="listQuery.expect_arrival_date_to" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;" /> -->
            <el-select v-trim v-model="listQuery.apply_status" clearable filterable placeholder="选择状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row style="width: 100%;" @row-contextmenu="openMenu"  @row-click="openMenu" :height="height-50" header-cell-class-name="headerstyle" @sort-change="sortChange">
            <el-table-column label="申请单号" sortable="custom" prop="apply_no" align="center">
                <template slot-scope="scope">
                    <el-popover placement="right" width="750" trigger="click" @show="getGoodslist(scope.row.apply_no)">
                        <div style="max-height:400px;overflow-y:auto">
                            <el-table :data="detailGoods_list">
                                <el-table-column width="150" property="goods_no" label="商品编码" />
                                <el-table-column width="400" property="goods_name" label="商品名称" />
                                <el-table-column width="150" property="apply_num" label="商品数量" />
                            </el-table>
                        </div>
                        <span slot="reference" style="cursor: pointer;">
                            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" />{{ scope.row.apply_no }}</span>
                    </el-popover>
                </template>
            </el-table-column>
            <el-table-column label="店铺" sortable="custom" prop="shop_name" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label="申请备注" sortable="custom" prop="apply_memo" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.apply_memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label="状态" sortable="custom" prop="apply_status" align="center">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.apply_status =='00'" type="warning">已取消</el-tag>
                    <el-tag v-if="scope.row.apply_status =='10'" type="primary">已申请</el-tag>
                    <el-tag v-if="scope.row.apply_status =='20'" type="success ">已审批</el-tag>
                    <el-tag v-if="scope.row.apply_status =='90'" type="warning ">已驳回</el-tag>
                </template>
            </el-table-column>
            <el-table-column label="审核备注" sortable="custom" prop="memo" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.memo }}</span>
                </template>
            </el-table-column>
            <el-table-column label="申请人" sortable="custom" prop="create_user_name " align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name }}</span>
                </template>
            </el-table-column>
            <el-table-column :formatter="parseTime" label="申请日期" sortable="custom" prop="create_time " align="center">
            </el-table-column>
            <el-table-column label="更新人" sortable="custom" prop="update_user_name" align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name }}</span>
                </template>
            </el-table-column>
            <el-table-column :formatter="parseTime" label="更新时间" sortable="custom" prop="update_time " align="center">
            </el-table-column>
            <!-- <el-table-column label="操作" fixed="left" align="center" width="200" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleLink(scope.row)">明细</el-button>
                    <el-button v-if="scope.row.status=='10'&&scope.row.can_edit==1" icon="el-icon-delete" type="danger" size="mini" @click="handleCancel(scope.row)">
                        取消</el-button>
                </template>
            </el-table-column> -->
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleLink(activeTableRow)">
                    <span>明细</span>
                </el-dropdown-item>
                <el-dropdown-item :disabled="(activeTableRow.status=='10'&&activeTableRow.can_edit==1)?false:true" size="mini" icon="el-icon-delete" @click.native="handleCancel(activeTableRow)">
                    <span>取消</span>
                </el-dropdown-item>    
            </div>
        </Contextmenu>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

    </div>
</template>
<script>
import {
  GetDfShopList,
  QueryPurchaseRequestList,
  SaveApplyList,
  CancelApply,
  QueryApplyGoodsList
} from "@/api/warehouse";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "requisitionList",
  components: { Pagination,Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow:{},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
      }, // 搜索条件
      list: [],
      shoplist: [],
      formdata: {},
      formdata1: {},
      dialogTableVisible: false,
      dialogLoading: false,
      status: [
        {
          label: "已取消",
          value: "00"
        },
        {
          label: "已申请",
          value: "10"
        },
        {
          label: "已审批",
          value: "20"
        },
        {
          label: "已驳回",
          value: "90"
        }
      ],
      detailGoods_list: []
    };
  },
  computed: {
    rules: function() {
      const rules = {
        expect_arrival_date: [
          {
            required: true,
            message: "请选择最晚到货日期",
            trigger: "blur"
          }
        ],
        apply_memo: [
          {
            required: true,
            message: "请输入申请备注",
            trigger: "blur"
          }
        ]
      };
      return rules;
    }
  },
  created() {
    // 获取信息
    this.getInfo();
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name));
    }
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery));
      QueryPurchaseRequestList(this.listQuery).then(response => {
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
      GetDfShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shoplist = response.data.res_content;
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
      if (column.property == "expect_arrival_date") {
        return parseTime(row.expect_arrival_date);
      }
      if (column.property == "create_time ") return parseTime(row.create_time);
      if (column.property == "update_time ") return parseTime(row.update_time);
    },
    handleLink(row) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "requisitionDetail",
        query: {
          id: row.apply_no,
          t: +new Date(),
          parent_t: this.$route.query.t,
        }
      });
    },
    handleDel(item) {
      var List = this.formdata.detail_list;
      var i = List.indexOf(item);
      List.splice(i, 1);
      this.formdata.detail_list = List;
    },
    handleCancel(row) {
      this.$confirm("确认取消?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          CancelApply(row).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogTableVisible = false;
              this.$message({
                type: "success",
                message: "取消成功"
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
    
    //
    getGoodslist(i) {
      this.detailGoods_list = [];
      QueryApplyGoodsList({ apply_no: i }).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailGoods_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
            this.$refs.menu.openMenu(row, column, event);
            this.activeTableRow = row;
    }
  }
};
// {"search":[{"type":"input","placeholder":"申请单号","model":"apply_no"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shoplist","func":"GetDfShopList","label":"shop_name","value":"shop_no"},{"type":"datepicker","placeholder":"最晚到货日期","model":"expect_arrival_date_from"},{"type":"datepicker","model":"expect_arrival_date_to","placeholder":"最晚到货日期"}],"add":{"show":false,"link":""},"table":[{"label":"申请单号","prop":"apply_no","content":"apply_no","type":"text"},{"label":"店铺","prop":"shop_name","content":"shop_name","type":"text"},{"label":"最晚到货日期","prop":"expect_arrival_date","content":"expect_arrival_date","type":"time"},{"label":"申请备注","prop":"apply_memo","content":"apply_memo","type":"text"},{"label":"状态","prop":"status ","content":"status ","type":"tag","enum":[{"type":"primary","status_code":"10","status":"已申请"},{"type":"success ","status_code":"20","status":"已审批"},{"type":"warning ","status_code":"90","status":"已驳回"}]},{"label":"审核备注","prop":"memo","content":"memo","type":"text"},{"label":"申请人","prop":"create_user_name ","type":"text","content":"create_user_name "},{"label":"申请日期","prop":"create_time ","content":"create_time ","type":"time"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time ","content":"update_time ","type":"time"}],"name":"ApplyList","file":"warehouse","pagesize":"20","port":"QueryApplyList"}
</script>