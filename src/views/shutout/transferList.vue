<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='流水号' v-trim v-model='listQuery.serial_no' clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" @row-contextmenu="openMenu"  @row-click="openMenu" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='流水号' sortable="custom" prop='serial_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.serial_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' sortable="custom" prop='flag' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.flag=='0'">待处理</el-tag>
          <el-tag type='success ' v-if="scope.row.flag=='1'">已处理</el-tag>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
          <div slot="menuList">
              <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpen(activeTableRow)">
                  <span>详情</span>
              </el-dropdown-item>
              <el-dropdown-item :disabled="activeTableRow.flag=='0'?false:true" size="mini" icon="el-icon-goods" @click.native="handleAllocate(activeTableRow)">
                  <span>调拨</span>
              </el-dropdown-item>    
          </div>
    </Contextmenu>
    <el-dialog title="调拨单" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="商品编码" prop="spec_no">
          <el-input type="text" placeholder="商品编码" @keyup.enter.native="getGood()" v-trim v-model="formdata.spec_no">
          </el-input>
        </el-form-item>
        <el-form-item label="商品名称" prop="goods_name">
          <el-input type="text" disabled placeholder="商品名称" v-trim v-model="formdata.goods_name">
          </el-input>
        </el-form-item>
        <el-form-item label="最大调拨数量" prop="avaliable_num">
          <el-input type="text" disabled placeholder="最大调拨数量" v-trim v-model="formdata.avaliable_num">
          </el-input>
        </el-form-item>
        <el-form-item label="申请数量" prop="num">
          <el-input-number size="mini" v-trim v-model="formdata.num" :min="0" :max="formdata.avaliable_num"></el-input-number>
        </el-form-item>
        <el-form-item label="申请平台" prop="platform">
          <el-select v-trim v-model="formdata.platform" clearable placeholder="申请平台">
            <el-option v-for="item in platform" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog title="调拨单详细" :visible.sync="dialogTableVisible" :append-to-body="true">
      <el-table v-loading="listLoading2" :key="tableKey" :data="formlist" border fit stripe highlight-current-row @sort-change="sortChange2" style="width: 100%;" height="500">
        <el-table-column label='商品编码' width="100" sortable="custom" prop='spec_no' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.spec_no}}</span>
          </template>
        </el-table-column>
        <el-table-column label='商品名称' width="300" sortable="custom" prop='goods_name' align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='申请数量' width="100" sortable="custom" prop='num' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.num}}</span>
          </template>
        </el-table-column>
        <el-table-column label='平台' width="100" sortable="custom" prop='platform' align="center">
          <template slot-scope="scope">
            <span>{{platformChange(scope.row.platform)}}</span>
          </template>
        </el-table-column>
        <el-table-column label='申请人' width="100" sortable="custom" prop='create_user_name' align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name}}</span>
          </template>
        </el-table-column>
        <el-table-column label='申请时间'  sortable="custom" prop='create_time' :formatter="parseTime" align="center">
        </el-table-column>
      </el-table>
      <pagination v-show="formtotal>0" :total="formtotal" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getDetail" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="dialogTableVisible = false">确定</el-button>
      </div>
    </el-dialog>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  TGAllocateList,
  RequestGoodsInfo,
  GetTGAllocateDetail,
  SaveAllocateApply,
  TuiGangAllocate
} from "@/api/shutout";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "transferList",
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
      listLoading: true, //加载loading
      listLoading2: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      dialogFormVisible: false, //弹窗，
      dialogTableVisible: false,
      platform: [
        { label: "分销", value: "0" },
        { label: "平台", value: "1" },
        { label: "C店", value: "2" }
      ],
      formdata: {},
      formlist: [],
      formtotal: 0
    };
  },
  computed: {
    rules: function() {
      const rules = {
        spec_no: [
          {
            required: true,
            message: "请填写商品编码",
            trigger: "blur"
          }
        ],
        num: [
          {
            required: true,
            message: "请填写申请数量",
            trigger: "blur"
          }
        ],
        platform: [
          {
            required: true,
            message: "请选择平台",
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
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      TGAllocateList(this.listQuery).then(response => {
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
    sortChange2(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery2.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery2.direction = "asc";
      } else {
        this.listQuery2.direction = "";
      }
      this.listQuery2.order_by = prop;
      this.getDetail();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleOpen(row) {
      this.dialogTableVisible = true;
      this.listQuery2.serial_no = row.serial_no;
      this.listLoading2 = true;
      this.getDetail();
    },
    getDetail() {
      GetTGAllocateDetail(this.listQuery2).then(response => {
        if (response.data.res_status_code == 0) {
          this.formlist = response.data.res_content.data_list;
          this.formtotal = response.data.res_content.total_count;
          this.listLoading2 = false;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getGood() {
      RequestGoodsInfo({ apply_spec_no: this.formdata.spec_no }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.formdata = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        if(this.platform.length > 0) {
          this.$set(this.formdata, 'platform', this.platform[0].value);
        }
        this.$refs["send"].clearValidate();
      });
    },
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          var form = this.formdata;
          SaveAllocateApply(form).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false;
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        }
      });
    },
    handleAllocate(item){
      TuiGangAllocate(item).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "调拨成功"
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
    platformChange(item) {
      var k = "";
      this.platform.forEach(i => {
        if (i.value == item) {
          k = i.label;
        }
      });
      return k;
    },
    parseTime(row, column) {
      if (column.property === "create_time") return parseTime(row.create_time);
    },
    openMenu(row, column, event) {
        this.$refs.menu.openMenu(row, column, event);
        this.activeTableRow = row;
    }
  }
};
//{"search":[{"type":"input","placeholder":"流水号","model":"serial_no"}],"add":{"show":false,"link":""},"table":[{"label":"流水号","type":"text","prop":"serial_no","content":"serial_no"},{"label":"状态","type":"tag","prop":"flag","content":"flag","enum":[{"type":"primary","status_code":"0","status":"待处理"},{"type":"success ","status_code":"1","status":"已处理"}]}],"name":"transferList","file":"shutout","pagesize":"20","port":"TGAllocateList"}
</script>

