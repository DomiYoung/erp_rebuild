<template>
    <div>
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.shop_no' clearable filterable placeholder='选择店铺' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no">
                </el-option>
            </el-select>
            <el-input placeholder='商品编号' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-date-picker type="date" placeholder='活动时间开始' v-trim v-model='listQuery.shelves_time_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-date-picker type="date" placeholder='活动时间结束' v-trim v-model='listQuery.shelves_time_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-select v-trim v-model='listQuery.audit_status' clearable filterable placeholder='审核状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in audit_status" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <!-- <el-select v-trim v-model='listQuery.is_cancel' filterable placeholder='计划状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option label="取消" :value="1">
                </el-option>
                <el-option label="正常" :value="0">
                </el-option>
            </el-select> -->

            <el-input placeholder='活动名称' v-trim v-model='listQuery.title' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
            <el-table-column label='店铺名' sortable="custom" prop='shop_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.shop_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='计划号' sortable="custom" prop='plan_no' width="120" align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.plan_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='活动名称' sortable="custom" prop='plan_title' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.plan_title}}</span>
                </template>
            </el-table-column>
            <el-table-column label='计划日期' sortable="custom" prop='plan_date' width="130" align="center" :formatter="parseTime">
            </el-table-column>
            <el-table-column label='商品编码' width="330"  prop='goods_no' align="left">
                <template slot-scope="scope">
                    <span v-for="item in scope.row.detail_list" :key="item.id" >
                        <span v-if="listQuery.goods_no!==item.goods_no" :style="{color:(item.price_audit_status=='90'?'red':'#444')}">{{ item.goods_no}},</span>
                        <el-tag v-else-if="listQuery.goods_no==item.goods_no&&item.price_audit_status=='90'" type="danger">{{ item.goods_no}}</el-tag>
                        <el-tag v-else>{{ item.goods_no}}</el-tag>
                    </span>
                </template>
            </el-table-column>
            <el-table-column label='待审核商品' sortable="custom" prop='to_audited_goods' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.to_audited_goods}}</span>
                </template>
            </el-table-column>
            <el-table-column label='已审核商品' sortable="custom" prop='audited_goods' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.audited_goods}}</span>
                </template>
            </el-table-column>
            <el-table-column label='驳回商品' sortable="custom" prop='reject_goods' align="center">
                <template slot-scope="scope">
                    <span v-if="scope.row.reject_goods>0" style="color:red">{{ scope.row.reject_goods}}</span>
                    <span v-else>{{ scope.row.reject_goods}}</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label='计划状态' sortable="custom" prop='plan_status' align="center">
                <template slot-scope="scope">
                    <el-tag type='info' v-if="scope.row.plan_status=='00'">取消</el-tag>
                    <el-tag type='primary' v-if="scope.row.plan_status=='10'||scope.row.plan_status=='20'">正常</el-tag>
                </template>
            </el-table-column> -->
            <el-table-column label='状态' sortable="custom" prop='audit_status' align="center">
                <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.audit_status=='00'">取消</el-tag>
                    <el-tag type='primary ' v-if="scope.row.audit_status=='10'">计划待审核</el-tag>
                    <el-tag type='primary' v-if="scope.row.audit_status=='20'">待确认成本</el-tag>
                    <el-tag type='primary' v-if="scope.row.audit_status=='30'">待审核价格</el-tag>
                    <el-tag type='primary' v-if="scope.row.audit_status=='40'">待审核数量</el-tag>
                    <el-tag type='success' v-if="scope.row.audit_status=='50'">全部审核通过</el-tag>
                    <el-tag type='danger' v-if="scope.row.audit_status=='90'">已驳回</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='备注' sortable="custom" prop='remark' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.remark}}</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label='审核备注' sortable="custom" prop='audit_remark' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.audit_remark}}</span>
                </template>
            </el-table-column> -->
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='计划审核人' sortable="custom" prop='audit_name_1' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.audit_name_1}}</span>
                </template>
            </el-table-column>
            <!-- <el-table-column label="操作" fixed="left" align="center" width="230" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" @click="handleDetail(scope.row)" icon="el-icon-edit">详情</el-button>
                    <Log :goods="scope.row.goods_no" :plan="scope.row.plan_no" />
                </template>
            </el-table-column> -->
        </el-table>
        <Contextmenu ref="menu" :offsetY="80" :offsetX="20">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleDetail(activeTableRow)">
                    <span>详情</span>
                </el-dropdown-item>
                <el-dropdown-item icon="el-icon-document">
                    <Log :goods="''" :plan="activeTableRow.plan_no" showType="text" />
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { GetShopByUser } from "@/api/common";
import { GetNewListingOrderList } from "@/api/cstore";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "../components/Log"; // Secondary package based on el-pagination
export default {
  name: "activityList",
  components: { Pagination, Log, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    activeName: {
      type: String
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
        is_cancel: 0,
        shelves_time_from: parseTime(new Date(new Date().getTime()-168*60*60*1000), "{y}-{m}-{d}"),
      }, //搜索条件
      list: [],
      shopList: [],
      audit_status: [
        { label: "取消", value: "00" },
        { label: "计划待审核", value: "10" },
        { label: "待确认成本", value: "20" },
        { label: "待审核数量", value: "40" },
        { label: "全部审核通过", value: "50" },
        { label: "已驳回", value: "90" }
      ],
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
    if (JSON.parse(sessionStorage.getItem("activityList"))) {
      this.listQuery = JSON.parse(sessionStorage.getItem("activityList"));
    }
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      sessionStorage.setItem("activityList", JSON.stringify(this.listQuery));
      GetNewListingOrderList(this.listQuery).then(response => {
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
      if (column.property == "plan_date") return parseTime(row.plan_date);
    },
    handleDetail(item) {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "activityDetail",
        query: {
          id: item.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          activeName: this.activeName
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetShopByUser","value":"shop_no","label":"shop_name"},{"type":"datepicker","placeholder":"活动时间","model":"shelves_time_from"},{"placeholder":"活动时间","model":"shelves_time_to","type":"datepicker"},{"placeholder":"audit_status","type":"input","model":"审核状态"},{"placeholder":"活动名称","model":"title","type":"input"}],"add":{"show":false,"link":""},"table":[{"label":"店铺名","prop":"shop_name","content":"shop_name","type":"text"},{"label":"活动名称","prop":"plan_title","content":"plan_title","type":"text"},{"label":"计划日期","type":"time","prop":"plan_date","content":"plan_date"},{"label":"待审核商品","type":"text","prop":"to_audited_goods","content":"to_audited_goods"},{"label":"已审核商品","type":"text","prop":"audited_goods","content":"audited_goods"},{"label":"驳回商品","type":"text","prop":"reject_goods","content":"reject_goods"},{"label":"计划状态","type":"tag","prop":"plan_status","content":"plan_status","enum":[{"status_code":"00","status":"取消","type":"info"},{"status_code":"10","type":"primary","status":"待审"},{"type":"success ","status_code":"20","status":"已审"}]},{"label":"审核计划","prop":"plan_status","type":"tag","content":"plan_status","enum":[{"status_code":"10","type":"primary","status":"待审核"},{"type":"primary","status_code":"20","status":"一审通过"},{"status_code":"30","status":"二审通过","type":"primary"},{"status":"驳回","status_code":"90","type":"danger"}]},{"label":"备注","prop":"remark","type":"text","content":"remark"},{"label":"审核备注","prop":"audit_remark","content":"audit_remark","type":"text"},{"prop":"create_user_name","content":"create_user_name","type":"text","label":"创建人"},{"label":"一审人","prop":"audit_name_1","content":"audit_name_1","type":"text"},{"label":"二审人","prop":"audit_name_2","content":"audit_name_2","type":"text"}],"name":"newproductList","file":"cstore","pagesize":"50","port":"GetNewListingOrderList"}
</script>

