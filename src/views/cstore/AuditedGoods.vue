<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="date" placeholder='开始时间' v-trim v-model='listQuery.date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='结束时间' v-trim v-model='listQuery.date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" @row-contextmenu="openMenu"  @row-click="openMenu" header-cell-class-name="headerstyle">
      <el-table-column label='商品编码' sortable="custom" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span class="cp" style="text-decoration: underline;" @click="getDetail(scope.row)">{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' sortable="custom" width="400" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请数量' sortable="custom" prop='apply_count' align="center">
        <template slot-scope="scope">
          <span >{{ scope.row.apply_count}}</span>
        </template>
      </el-table-column>
      <el-table-column label='待采数量' sortable="custom" prop='actual_count' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.actual_count}}</span>
        </template>
      </el-table-column>
      <el-table-column label='预期到货时间' sortable="custom" prop='arrive_date' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='审核人' sortable="custom" prop='audit_user_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.audit_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='审批时间' sortable="custom" prop='audit_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :model="formdata" label-position="left" label-width="100px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="商品编码" prop="spec_no">
              <el-input type="text" :disabled="type==1?false:true" placeholder="商品编码" v-trim v-model="formdata.spec_no">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="商品名称" prop="goods_name">
              <el-input type="text" disabled="disabled" placeholder="商品名称" v-trim v-model="formdata.goods_name">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="待采数量" prop="actual_count">
              <el-input type="text" placeholder="待采数量" v-trim v-model="formdata.actual_count">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="申请明细" :visible.sync="dialogTableVisible" :append-to-body="true" width="80%">
      <el-table v-loading="listLoading1" :key="0" ref="table" :data="detailList" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="400" header-cell-class-name="headerstyle">
        <el-table-column label='计划号' sortable="custom" prop='plan_no' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.plan_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='店铺名' sortable="custom" prop='shop_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品编码' sortable="custom"  prop='goods_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品名称' sortable="custom" width="350" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品数量' sortable="custom" prop='goods_num' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='上新价' sortable="custom" width="150" prop='shelves_price' align="center">
        </el-table-column>
        <el-table-column label='日常价' sortable="custom" width="150" prop='daily_price' align="center">
        </el-table-column>
        <el-table-column label='计划日期' sortable="custom" width="150" prop='plan_date' align="center">
        </el-table-column>
      </el-table>
      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getStockDetail" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  QueryCshopApprovalGoodsList,
  EditCshopApprovalGoodsNum,
  QueryApprovalGoodsDetail
} from "@/api/cstore";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "AuditedGoods",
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
      dialogFormVisible: false,
      formdata: {},
      type: 1,
      dialogTableVisible:false,
      listLoading1: true,
      detailList: [],
      total1: 0,
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryCshopApprovalGoodsList(this.listQuery).then(response => {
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
    },
    parseTime(row, column) {
      if (column.property == "audit_time") return parseTime(row.audit_time);
      if (column.property == "arrive_date") return parseTime(row.arrive_date);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.type = 2;
      this.formdata = Object.assign({}, item); // copy obj
    },
    submitApply() {
      EditCshopApprovalGoodsNum(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "保存成功"
          });
          this.dialogFormVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getDetail(item) {
      this.dialogTableVisible = true;
      this.listLoading1 = false;
      this.getStockDetail(item);
    },
    getStockDetail(item) {
      this.listQuery1.month = this.listQuery.month;
      this.listQuery1.team = item.team;
      this.listQuery1.id=item.id;
      QueryApprovalGoodsDetail(this.listQuery1).then(response => {
        if (response.data.res_status_code == 0) {
          this.detailList = response.data.res_content;
          this.total1 = response.data.res_content.length;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    }
  }
};
//{"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"datepicker","model":"date_from","placeholder":"开始时间"},{"placeholder":"结束时间","type":"datepicker","model":"date_to"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"商品名称","prop":"goods_name","content":"goods_name","type":"text"},{"prop":"apply_count","content":"apply_count","type":"text","label":"申请数量"},{"label":"待采数量","prop":"actual_count","content":"actual_count","type":"text"},{"prop":"audit_time","content":"audit_time","type":"time","label":"审批时间"},{"label":"到货时间","prop":"arrive_date","content":"arrive_date","type":"time"},{"label":"备注","prop":"remark","type":"text","content":"remark"},{"prop":"audit_user_name","content":"audit_user_name","type":"text","label":"审核人"}],"name":"AuditedGoods","file":"cstore","pagesize":"50","port":"QueryCshopApprovalGoodsList"}
</script>

