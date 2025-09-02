<template>
    <div>
        <div class="filter-container" style="padding-bottom:0px">
            <el-input placeholder='业务模式' v-trim v-model='listQuery.business_mode_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select v-trim v-model='listQuery.income_deliver' clearable filterable placeholder='收入确认时间类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in incomeList1" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.income_business_mode' clearable filterable placeholder='收入确认金额类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in incomeList2" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-select v-trim v-model='listQuery.invoice_rise' clearable filterable placeholder='发票抬头管控' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in invoice_riseList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" v-if="checkPermissionByMeta('addfin_btn',this.$route.meta.page_functions)==='9'" @click="handleAdd">新增</el-button>
        </div>
        <el-alert style="margin-bottom:10px;" title="-" type="warning">
            <template slot='title'>
                <div>改页面信息由IT部门维护，每种业务模式代表着从业务端到财务端间一系列不同的处理逻辑。</div>
                <div>收入确认时间类型：从业务系统向财务系统推送收入确认的必要条件。</div>
                <div>收入确认金额类型：从业务系统向财务系统推送收入暂估的金额，与收入确认的金额一致。</div>
                <div>发票抬头管控：此业务类型收取进项发票时，是否允许发票抬头与客商的抬头不一致。</div>
            </template>
        </el-alert>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-80" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle">
            <el-table-column label='业务模式助记码' sortable="custom" prop='business_mode_code' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_mode_code }}</span>
                </template>
            </el-table-column>
            <el-table-column label='业务模式' sortable="custom" prop='business_mode_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_mode_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='收入确认时间类型' sortable="custom" prop='income_deliver_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.income_deliver_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='收入确认金额类型' sortable="custom" prop='income_business_mode_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.income_business_mode_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='发票抬头管控' sortable="custom" prop='invoice_rise_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.invoice_rise_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='描述' sortable="custom" prop='business_mode_describe' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.business_mode_describe }}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建人' sortable="custom" prop='create_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.create_user_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='创建时间' sortable="custom" prop='create_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.create_time) }}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name }}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.update_time) }}</span>
                </template>
            </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <Contextmenu ref="menu" :offsetY="80">
            <div slot="menuList">
                <el-dropdown-item :disabled="checkPermissionByMeta('addfin_btn',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
                    <span>编辑</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="titleName" :visible.sync="dialogVisible" width="600px" :append-to-body="true">
            <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right" label-width="140px">
                <el-form-item label="业务模式助记码" prop="business_mode_code">
                    <el-input type="text" v-trim v-model="ruleForm.business_mode_code" style="width:100%;"></el-input>
                </el-form-item>
                <el-form-item label="业务模式名" prop="business_mode_name">
                    <el-input type="text" v-trim v-model="ruleForm.business_mode_name" style="width:100%;"></el-input>
                </el-form-item>
                <el-form-item label="收入确认时间类型" prop="income_deliver">
                    <el-select v-trim v-model="ruleForm.income_deliver" clearable filterable placeholder="请选择" style="width:100%;">
                        <el-option v-for="item in incomeList1" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="收入确认金额类型" prop="income_business_mode">
                    <el-select v-trim v-model="ruleForm.income_business_mode" clearable filterable placeholder="请选择" style="width:100%;">
                        <el-option v-for="item in incomeList2" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="发票抬头管控" prop="invoice_rise">
                    <el-select v-trim v-model="ruleForm.invoice_rise" clearable filterable placeholder="请选择" style="width:100%;">
                        <el-option v-for="item in invoice_riseList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="描述" prop="business_mode_describe">
                    <el-input type="textarea" :rows="3" v-trim v-model="ruleForm.business_mode_describe" style="width:100%;"></el-input>
                </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button @click="dialogVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleDiaSure">确 定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
import {
  GetErpaBaseTblByCodeType, // 公用接口
  GetBusinessModeDefinePageList, // 列表
  OperateBusinessModeDefine // 新增编辑
} from "@/api/finance";
import { parseTime } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "busModelDefinedTab",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  data() {
    var validate = (rule, value, callback) => {
      if (value.length > 3) {
        callback(new Error("业务模式助记码不得超过三位"));
      } else {
        callback();
      }
    };
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      },
      list: [],
      titleName: "",
      titleNum: null,
      // 新增编辑
      dialogVisible: false,
      incomeList1: [], // 收入确认时间类型
      incomeList2: [], // 收入确认金额类型
      invoice_riseList: [], // 发票开票抬头管控
      ruleForm: {
        id: null,
        business_mode_name: "",
        income_deliver: "",
        income_business_mode: "",
        invoice_rise: "",
        business_mode_code: "", // 业务模式助记码
        business_mode_describe: "" // 描述
      },
      rules: {
        business_mode_code: [{ validator: validate, trigger: "blur" }]
      }
    };
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    getInfo() {
      GetErpaBaseTblByCodeType({
        iData: "income_deliver"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.incomeList1 = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetErpaBaseTblByCodeType({
        iData: "income_business_mode"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.incomeList2 = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetErpaBaseTblByCodeType({
        iData: "invoice_rise"
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.invoice_riseList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getList() {
      this.listLoading = true;
      GetBusinessModeDefinePageList(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 新增
    handleAdd() {
      this.dialogVisible = true;
      this.titleName = "新增";
      this.titleNum = 0;
      this.ruleForm.id = "";
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        if (this.incomeList1.length > 0) {
          this.$set(this.ruleForm, "income_deliver", this.incomeList1[0].value);
        }
        if (this.incomeList2.length > 0) {
          this.$set(
            this.ruleForm,
            "income_business_mode",
            this.incomeList2[0].value
          );
        }
      });
    },
    // 编辑
    handleEdit(row) {
      this.dialogVisible = true;
      this.titleName = "编辑";
      this.titleNum = 1;
      this.$nextTick(() => {
        this.ruleForm.id = row.id;
        this.ruleForm.business_mode_name = row.business_mode_name;
        this.ruleForm.income_deliver = row.income_deliver;
        this.ruleForm.income_business_mode = row.income_business_mode;
        this.ruleForm.invoice_rise = row.invoice_rise;
        this.ruleForm.business_mode_describe = row.business_mode_describe;
        this.ruleForm.business_mode_code = row.business_mode_code;
      });
    },
    // 新增编辑确定按钮
    handleDiaSure() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          OperateBusinessModeDefine(this.ruleForm).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });
              this.getList();
              this.dialogVisible = false;
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  }
};
</script>

<style scoped>
</style>