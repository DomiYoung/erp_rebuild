<template>
    <div class="income-failed-wrapper">
        <div class="filter-container">
            <el-select v-trim v-model='listQuery.error_type' clearable filterable placeholder='错误类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in error_type_list" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
            </el-select>
            <el-input placeholder='错误字段值' v-trim v-model='listQuery.error_value' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='错误描述' v-trim v-model='listQuery.error_message' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleTransit" :disabled="ids_list.length<=0">确认转换异常</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu" @selection-change="changeFun" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column type="selection" width="55">
            </el-table-column>
            <template v-for="(item,index) in field_conf.field_list">
                <el-table-column v-if="item.field_code=='error_type'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <el-tag type='info' v-if="scope.row[item.field_code]=='01'">未获取到对应编码</el-tag>
                        <el-tag type='warning' v-if="scope.row[item.field_code]=='02'">数据处理出错</el-tag>
                        <el-tag type='danger' v-if="scope.row[item.field_code]=='03'">未知错误</el-tag>
                    </template>
                </el-table-column>
                <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                    <template slot-scope="scope">
                        <span>{{ scope.row[item.field_code]}}</span>
                    </template>
                </el-table-column>
            </template>
        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
                    <span>确认转换异常</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog title="填写备注" :visible.sync="dialogFormVisible" :append-to-body="true">
            <el-form :model="form" ref="ruleForm" :rules="rules" label-position="right">
                <el-form-item label="备注" prop="remark">
                    <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 8}" placeholder="请输入备注" v-trim v-model="form.remark">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="handleSubmit">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>
<script>
import { HandleIncomeConvertError, GetIncomeConvertError,GetIncomeConvertErrorTest} from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "test",
  components: { Pagination, Contextmenu,HeaderContextmenu},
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
      dialogFormVisible: false,
      listQuery: {
        page_size: 1,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      error_type_list: [
        {
          label: "未获取到对应编码",
          value: "01"
        },
        {
          label: "数据处理出错",
          value: "02"
        },
        {
          label: "未知错误",
          value: "03"
        }
      ],
      ids_list: [],
      form: {
        ids: "",
        remark: ""
      },
      rules: {
        remark: [{ required: true, message: "请输入备注", trigger: "blur" }]
      },
      field_conf: {
      }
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
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetIncomeConvertErrorTest(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf=response.data.res_content.field_conf;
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openHeaderMenu(column, event){
        this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
        this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    handleLink(row) {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.form.ids = [];
        this.form.ids.push(row.id);
      });
    },
    handleTransit() {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.form.ids = this.ids_list;
      });
    },
    changeFun(val) {
      this.ids_list = val.map(item => item.id);
    },
    handleSubmit() {
      let query = {
        ids: this.form.ids.join(",") + ",",
        remark: this.form.remark
      };
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          this.$confirm("确认收入转换异常?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(() => {
              HandleIncomeConvertError(query).then(response => {
                if (response.data.res_status_code == 0) {
                  this.dialogFormVisible = false;
                  this.getList();
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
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
        } else {
          return false;
        }
      });
    }
  }
};
</script>

