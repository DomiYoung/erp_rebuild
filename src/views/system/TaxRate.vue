<template>
    <div class="app-container">
        <div class="filter-container">
            <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button> -->
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height" @row-contextmenu="openMenu"  @row-click="openMenu" header-cell-class-name="headerstyle">
            <el-table-column label='税费种类' sortable="custom" prop='code_type' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='税率' sortable="custom" prop='value' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.value}}</span>
                </template>
            </el-table-column>
            <el-table-column label='备注' sortable="custom" prop='memo' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.memo}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新人' sortable="custom" prop='update_user_name' align="center">
                <template slot-scope="scope">
                    <span>{{ scope.row.update_user_name}}</span>
                </template>
            </el-table-column>
            <el-table-column label='更新时间' sortable="custom" prop='update_time' align="center" :formatter="parseTime">
            </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item
              size="mini"
              icon="el-icon-edit"
              @click.native="handleEdit(activeTableRow)"
            >
              <span>修改</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <el-dialog title="修改" :visible.sync="dialogFormVisible" :append-to-body="true">
            <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
                <el-form-item label="税率" prop="value">
                    <el-input type="number" placeholder="最晚到货日期" v-trim v-model="formdata.value"></el-input>
                </el-form-item>
                <el-form-item label="备注" prop="memo">
                    <el-input type="textarea" autosize placeholder="请输入备注" v-trim v-model="formdata.memo">
                    </el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply('send')">保存</el-button>
            </div>
        </el-dialog>
        <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import { QueryTaxRateConfig,UpdateTaxRateConfig } from "@/api/system";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "taxRate",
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
      formdata: {}
    };
  },
  computed: {
    rules: function() {
      const rules = {
        value: [
          {
            required: true,
            message: "请填写税率",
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryTaxRateConfig(this.listQuery).then(response => {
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
      if (column.property == "update_time") return parseTime(row.update_time);
    },
    handleEdit(item) {
      this.dialogFormVisible = true;
      this.formdata = Object.assign({}, item); // copy obj
    },
    submitApply(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.$confirm("确认修改吗，修改税率会导致商品价格变动，请慎重做税费修改?", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "error"
          })
            .then(() => {
              UpdateTaxRateConfig(this.formdata).then(response => {
                if (response.data.res_status_code == 0) {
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
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: "已取消"
              });
            });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    }
  }
};
//{"search":[],"add":{"show":false,"link":""},"table":[{"label":"税费种类","content":"name","prop":"code_type","type":"text"},{"prop":"value","content":"value","type":"text","label":"税率"},{"prop":"memo","content":"memo","type":"text","label":"备注"},{"label":"更新人","prop":"update_user_name","content":"update_user_name","type":"text"},{"label":"更新时间","prop":"update_time","type":"time","content":"update_time"}],"name":"taxRate","file":"tax","pagesize":"20","port":"QueryTaxRateConfig"}
</script>

