<template>
  <div>
    <div class="filter-container">
      <el-date-picker type="date" placeholder='开始日期' v-trim v-model='listQuery.date_from' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='结束日期' v-trim v-model='listQuery.date_to' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-input placeholder='商品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.group_name' clearable filterable placeholder='分组' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_group_name" :key="item.name" :label="item.name" :value="item.name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.brand_code' clearable filterable placeholder='选择品牌' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="'brand_'+item.brand_code" :label="item.brand_name" :value="item.brand_code">
        </el-option>
      </el-select>
      <!-- <el-select v-trim v-model='listQuery.is_internal' filterable placeholder='是否总代' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_internal" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-check" @click="handleCost('40')">确认成本</el-button>
      <el-button v-waves class="filter-item" type="danger" icon="el-icon-close" @click="handleMuCheck('90')">驳回</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu" @row-click="openMenu" @selection-change="handleSelectionChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="55" :selectable="selectable">
      </el-table-column>
      <el-table-column label='计划号' sortable="custom" width="120" prop='plan_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.plan_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌' sortable="custom" prop='brand_name' width="120" align="center" :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺' sortable="custom" prop='shop_name' width="120" align="center" :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品编码' sortable="custom" prop='goods_no' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='商品名称' sortable="custom" prop='goods_name' width="300" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' width="120" sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='可用库存' width="100" sortable="custom" prop='avaliable_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请数量' sortable="custom" prop='goods_num' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='预估成本价' sortable="custom" prop='cost_price' width="100" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.cost_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='活动价格' sortable="custom" prop='shelves_price' width="90" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shelves_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='日销价' sortable="custom" prop='daily_price' width="80" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.daily_price}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="110" sortable="custom" prop='price_audit_status' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.price_audit_status=='00'">取消</el-tag>
          <el-tag type='primary ' v-if="scope.row.price_audit_status=='10'">未审核</el-tag>
          <el-tag type='primary' v-if="scope.row.price_audit_status=='20'">待确认成本</el-tag>
          <el-tag type='primary' v-if="scope.row.price_audit_status=='30'">待审核价格</el-tag>
          <el-tag type='primary' v-if="scope.row.price_audit_status=='40'">待审核数量</el-tag>
          <el-tag type='success' v-if="scope.row.price_audit_status=='50'">审核通过</el-tag>
          <el-tag type='danger' v-if="scope.row.price_audit_status=='90'">已驳回</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="120" :offsetX="20">
      <div slot="menuList">
        <el-dropdown-item icon="el-icon-check" @click.native="handleQuicklyCheck(activeTableRow)">
          <span>确认</span>
        </el-dropdown-item>
        <el-dropdown-item icon="el-icon-close" @click.native="handleCheck(activeTableRow)">
          <span>驳回</span>
        </el-dropdown-item>
        <el-dropdown-item icon="el-icon-document">
          <Log :goods="activeTableRow.goods_no" :plan="activeTableRow.plan_no" showType="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="备注" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="100px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="审批备注" prop="audit_remark">
              <el-input type="textarea" placeholder="备注" v-trim v-model="formdata.audit_remark">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="handleQuicklyReject()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="备注" :visible.sync="dialogFormVisible2" :append-to-body="true" width="30%">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="100px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="审批备注" prop="audit_remark">
              <el-input type="textarea" placeholder="备注" v-trim v-model="formdata.audit_remark">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button type="primary" @click="handleQuicklyReject1()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="确认成本价" :visible.sync="dialogFormVisible1" :append-to-body="true" width="30%">
      <el-form ref="send" :model="formdata1" label-position="left" label-width="100px">
        <el-row>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="默认成本" prop="cost_price">
              <el-input type="text" placeholder="默认成本" v-trim v-model="formdata1.cost_price">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="采购周期" prop="purchase_cycle">
              <el-input type="text" placeholder="采购周期" v-trim v-model="formdata1.purchase_cycle">
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24" style="padding:0 10px 0 0 ">
            <el-form-item label="备注" prop="audit_remark">
              <el-input type="textarea" placeholder="备注" v-trim v-model="formdata1.audit_remark">
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button type="primary" @click="submitCost()">确定</el-button>
      </div>
    </el-dialog>

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  QueryCshopApprovalPlanGoodsCost,
  ApprovalGoodsNum,
  ConfrimGoodsCost,
  QuicklyConfrimGoodsCost,
  GetCshopShelvesPlanLogData
} from "@/api/cstore";
import { GetBaseDataByCodetype, GetBrandList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "../components/Log"; // Secondary package based on el-pagination
export default {
  name: "tobeconfirmed",
  components: { Pagination, Contextmenu, Log },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {}, // 右击记录得值
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        approval_type: "10",
        // is_internal: "",
        date_from: parseTime(
          new Date(new Date().getTime() - 168 * 60 * 60 * 1000),
          "{y}-{m}-{d}"
        )
      }, //搜索条件
      list: [],
      brand_group_name: [],
      multipleSelection: [],
      formdata: {},
      dialogFormVisible: false,
      dialogFormVisible1: false,
      dialogFormVisible2: false,
      formdata1: {},
      brandList: [],
      activeTableRow: {},
      is_internal: [
        { label: "总代", value: "Y" },
        { label: "非总代", value: "N" },
        { label: "全部", value: "" }
      ]
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  computed: {
    rules: function() {
      const rules = {
        audit_remark: [
          {
            required: true,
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
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryCshopApprovalPlanGoodsCost(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "brand_group_name" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_group_name = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content;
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
    parseTime,
    handleSelectionChange(val) {
      let isCheck = true;
      val.forEach(element => {
        if (element.goods_no !== val[0].goods_no) {
          isCheck = false;
        }
      });
      if (isCheck) {
        this.multipleSelection = val;
      } else {
        this.$refs.table.clearSelection();
      }
    },
    selectable(row, index) {
      if (row.price_audit_status == "20") {
        if (this.multipleSelection.length > 0) {
          if (this.multipleSelection[0].goods_no == row.goods_no) {
            return true;
          } else {
            return false;
          }
        } else {
          return true;
        }
      } else {
        return false;
      }
    },
    handleCheck(item) {
      this.multipleSelection = [];
      this.multipleSelection.push(item);
      this.dialogFormVisible = true;
      this.formdata1.price_audit_status = status;
    },
    submitApply() {
      var formdata = {};
      formdata = this.formdata;
      formdata.detail_list = this.multipleSelection;
      ApprovalGoodsNum(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "审核成功"
          });
          this.dialogFormVisible = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleMuCheck() {
      if (this.multipleSelection.length == 0) {
        this.$message({
          type: "error",
          message: "请至少选中一个商品"
        });
        return false;
      }
      this.dialogFormVisible2 = true;
      this.formdata.price_audit_status = "90";
    },
    handleCost(status) {
      if (this.multipleSelection.length == 0) {
        this.$message({
          type: "error",
          message: "请至少选中一个商品"
        });
        return false;
      }
      this.formdata1.price_audit_status = status;
      this.$set(
        this.formdata1,
        "cost_price",
        this.multipleSelection[0].cost_price
      );
      this.$set(
        this.formdata1,
        "purchase_cycle",
        this.multipleSelection[0].purchase_cycle
      );
      this.dialogFormVisible1 = true;
    },
    submitCost() {
      var formdata = {};
      formdata = this.formdata1;
      formdata.detail_list = this.multipleSelection;
      formdata.goods_no = this.multipleSelection[0].goods_no;
      ConfrimGoodsCost(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
          });
          this.dialogFormVisible1 = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleQuicklyCheck(item) {
      item.price_audit_status = "40";
      item.auth_page = 1;
      QuicklyConfrimGoodsCost(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "已确认"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleQuicklyReject() {
      this.formdata.price_audit_status = "90";
      this.formdata.auth_page = 1;
      this.formdata.detail_list = this.multipleSelection;
      this.formdata.goods_no = this.formdata.detail_list[0].goods_no;
      ConfrimGoodsCost(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "已驳回"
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
    handleQuicklyReject1() {
      var formdata = {};
      formdata = this.formdata;
      formdata.detail_list = this.multipleSelection;
      formdata.goods_no = this.multipleSelection[0].goods_no;
      ConfrimGoodsCost(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "修改成功"
          });
          this.dialogFormVisible2 = false;
          this.getList();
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
//{"search":[{"model":"date_from","placeholder":"开始日期","type":"datepicker"},{"placeholder":"结束日期","model":"date_to","type":"datepicker"},{"model":"goods_no","placeholder":"商品编码","type":"input"},{"placeholder":"分组","model":"group_name","type":"select","data":"brand_group_name","func":"GetBaseDataByCodetype","label":"name","value":"name"}],"add":{"show":false,"link":""},"table":[{"prop":"plan_no","content":"plan_no","type":"text","label":"计划号"},{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"label":"商品名称","prop":"goods_name","content":"goods_name","type":"text"},{"prop":"goods_num","content":"goods_num","type":"text","label":"申请数量"},{"prop":"cost_price","content":"cost_price","type":"text","label":"预估成本价"},{"prop":"shelves_price","content":"shelves_price","type":"text","label":"上新价格"},{"prop":"daily_price","content":"daily_price","type":"text","label":"日销价"},{"prop":"num_audit_status","content":"num_audit_status","type":"tag","label":"数量审核状态","enum":[{"type":"primary","status_code":"10","status":"未审核"},{"type":"success ","status_code":"20","status":"通过"},{"type":"danger","status_code":"90","status":"不通过"}]},{"prop":"price_audit_status","content":"price_audit_status","label":"价格审核状态","type":"tag","enum":[{"type":"primary","status_code":"10","status":"未审核"},{"type":"success ","status":"通过","status_code":"20"},{"type":"danger","status_code":"90","status":"不通过"}]},{"label":"价格审核时间","prop":"price_audit_time","content":"price_audit_time","type":"time"},{"prop":"price_audit_remark","content":"price_audit_remark","type":"text","label":"价审备注"},{"label":"价审人","prop":"price_audit_user_name","content":"price_audit_user_name","type":"text"},{"prop":"remark","content":"remark","type":"text","label":"备注"}],"name":"quantityGoods","file":"cstore","pagesize":"50","port":"QueryCshopApprovalPlanGoods"}
</script>

