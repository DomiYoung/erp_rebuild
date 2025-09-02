<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='货品编码' v-trim v-model='listQuery.goods_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='单号' v-trim v-model='listQuery.order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='ERP订单号' v-trim v-model='listQuery.erp_order_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-date-picker type="date" placeholder='出入库时间' v-trim v-model='listQuery.from_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='出入库时间' v-trim v-model='listQuery.to_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>

      <el-select v-trim v-model="listQuery.order_type" clearable placeholder="单据类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in order_type" :key="item.value" :label="item.name" :value="item.name" />
      </el-select>
      <el-checkbox label='特殊' v-trim v-model='listQuery.is_special' :true-label='1' :false-label='0' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu"  @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='单号' width="150" sortable="custom" prop='order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='LP单号' width="120" sortable="custom" prop='lp_order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.lp_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='货品编码' width="100" sortable="custom" prop='goods_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='货品名称' :show-overflow-tooltip="true" width="250" sortable="custom" prop='goods_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库名称' width="120" sortable="custom" prop='warehouse_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出入库时间' width="125" sortable="custom" prop='stockout_time' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='标记' width="90" sortable="custom" prop='stock_type' align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_special==1" type="primary" size="mini">特殊标记</el-tag>
          <el-tag v-if="scope.row.is_special==0" type="primary" size="mini">正常标记</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='单据类型' width="90" sortable="custom" prop='order_type' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.order_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='库存类型' width="90" sortable="custom" prop='stock_type' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stock_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出入数量' width="90" sortable="custom" prop='goods_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结存数量' width="90" sortable="custom" prop='existence_num' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.existence_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='ERP订单号' width="140" sortable="custom" prop='erp_order_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.erp_order_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='外部流水号' width="140" sortable="custom" prop='outer_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.outer_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' :show-overflow-tooltip="true" width="140" sortable="custom" prop='remark' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='导入时间' width="130" sortable="custom" prop='import_time' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
        <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handelMark(activeTableRow)">
                <span>标记</span>
            </el-dropdown-item>
        </div>
    </Contextmenu>
    <el-dialog title="上传" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" label-position="left" label-width="180px">
        <el-form-item label="上传文件">
          <UploadFile :files="file_url" v-if="dialogFormVisible" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>

      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog title="标记" :visible.sync="dialogFormVisible2" :append-to-body="true">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="180px">
        <el-form-item label="是否特殊标记">
          <el-checkbox label='是否特殊标记' v-trim v-model='formdata.is_special' :true-label='1' :false-label='0'></el-checkbox>
        </el-form-item>
        <el-form-item label="备注">
          <el-input type="textarea" v-trim v-model="formdata.remark"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button type="primary" @click="submitApply2()">确认</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  QueryCainiaoStockChangeList,
  ImportCainiaoStockOutInfo,
  SpecialStockMark
} from "@/api/inventory";
import { GetBaseDataByCodetype } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
export default {
  name: "cainiaoRepertory",
  components: { Pagination, UploadFile, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API:process.env.BASE_CDN_API,
      activeTableRow:{},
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
      order_type: [],
      dialogFormVisible: false,
      dialogFormVisible2: false,
      file_url: "",
      formdata: {},
      rules: {
        remark: [
          {
            required: true,
            message: "请输入备注",
            trigger: "blur"
          }
        ]
      }
    };
  },
  created() {
    // 获取信息
    
    var year = new Date().getFullYear();
    var month = new Date().getMonth();
    if (month == 0) {
      month = 12;
      year = year - 1;
    }
    if (month < 10) {
      month = "0" + month;
    }
    var firstDay = year + "-" + month + "-" + "01"; //上个月的第一天
    var myDate = new Date(year, month, 0); //上个月最后一天
    var lastDay = year + "-" + month + "-" + myDate.getDate(); //上个月的最后一天
    this.$set(this.listQuery, "from_date", firstDay);
    this.$set(this.listQuery, "to_date", lastDay);
    this.getInfo();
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
      QueryCainiaoStockChangeList(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: "cainiao_order_type" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.order_type = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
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
      if (column.property == "stockout_time")
        return parseTime(row.stockout_time);
      if (column.property == "import_time") return parseTime(row.import_time);
    },
    handleOpen() {
      this.dialogFormVisible = true;
    },
    changeFile(i) {
      this.file_url = i;
    },
    submitApply() {
      ImportCainiaoStockOutInfo({
        filePath: this.BASE_CDN_API + this.file_url
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "导入成功"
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
    handelMark(item) {
      this.dialogFormVisible2 = true;
      this.formdata = Object.assign({}, item);
    },
    submitApply2() {
      SpecialStockMark(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "标记成功"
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
//{"search":[{"type":"input","placeholder":"货品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"input","placeholder":"单号","model":"order_no"},{"model":"erp_order_no","placeholder":"ERP订单号","type":"input"},{"placeholder":"出入库时间","type":"datepicker","model":"from_date"},{"type":"datepicker","model":"to_date","placeholder":"出入库时间"}],"add":{"show":false,"link":""},"table":[{"prop":"order_no","content":"order_no","type":"text","label":"单号"},{"prop":"lp_order_no","content":"lp_order_no","type":"text","label":"LP单号"},{"prop":"goods_no","content":"goods_no","type":"text","label":"货品编码"},{"prop":"goods_name","content":"goods_name","type":"text","label":"货品名称"},{"prop":"warehouse_name","type":"text","content":"warehouse_name","label":"仓库名称\t"},{"prop":"stockout_time","content":"stockout_time","type":"time","label":"出入库时间"},{"prop":"order_type","content":"order_type","type":"text","label":"单据类型"},{"prop":"stock_type","content":"stock_type","type":"text","label":"库存类型"},{"prop":"goods_num","content":"goods_num","type":"text","label":"出入数量"},{"prop":"existence_num","content":"existence_num","type":"text","label":"结存数量\t"},{"prop":"erp_order_no","content":"erp_order_no","label":"ERP订单号","type":"text"},{"label":"外部流水号","prop":"outer_no","content":"outer_no","type":"text"},{"prop":"import_time","content":"import_time","type":"time","label":"导入时间"}],"name":"cainiaoRepertory","file":"inventory","pagesize":"50","port":"QueryCainiaoStockChangeList"}
</script>

