<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='品牌编号' v-trim v-model='listQuery.brand_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='品牌名称' v-trim v-model='listQuery.brand_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox label='是否停用' v-trim v-model='listQuery.is_disabled' true-label='1' false-label='0'></el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
       <Developing class="filter-item"  title="上传"/>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label='品牌编号' sortable="custom" prop='brand_no' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_no}}</span>
        </template>
      </el-table-column>
      <el-table-column label='品牌名称' sortable="custom" prop='brand_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='是否停用' sortable="custom" prop='is_disabled' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.is_disabled=='0'">否</el-tag>
          <el-tag type='warning' v-if="scope.row.is_disabled=='1'">是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='最后修改时间' sortable="custom" prop='modified' align="center" :formatter="parseTime">
      </el-table-column>
      <el-table-column label='创建时间' sortable="custom" prop='created' align="center" :formatter="parseTime">
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label='品牌编号' prop='brand_no'>
              <el-input placeholder='品牌编号' v-trim v-model='formdata.brand_no'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='品牌名称' prop='brand_name'>
              <el-input placeholder='品牌名称' v-trim v-model='formdata.brand_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='备注' prop='remark'>
              <el-input placeholder='备注' v-trim v-model='formdata.remark'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='是否停用' prop='is_disabled'>
              <el-checkbox v-trim v-model='formdata.is_disabled' true-label='1' false-label='0'>是否停用</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBrand, SaveBrand, RemoveBrand } from "@/api/erp";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Developing from "@/components/Developing";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "erpBrandList",
  components: { Pagination, Contextmenu,Developing},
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
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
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
      GetBrand(this.listQuery).then(response => {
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
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.type = "create";
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow);
      this.dialogFormVisible = true;
      this.type = "edit";
    },
    //删除
    handleDelete() {
      this.$confirm("是否删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          RemoveBrand(this.activeTableRow).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功"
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
            message: "已取消操作"
          });
        });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          SaveBrand(formdata).then(response => {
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
        } else {
          return false;
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "modified") return parseTime(row.modified);
      if (column.property == "created") return parseTime(row.created);
    }
  }
};
//{"search":[{"type":"input","placeholder":"品牌编号","model":"brand_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"brand_name","type":"input","placeholder":"品牌名称"},{"type":"checkbox","placeholder":"是否停用","model":"is_disabled","true_label":"1","false_label":"0"}],"button":{"add":true,"delete":true,"edit":true},"table":[{"label":"品牌编号","type":"text","prop":"brand_no","content":"brand_no","edit_info":{"type":"input","placeholder":"品牌编号","model":"brand_no","isRequire":true},"is_edit":true},{"label":"品牌名称","type":"text","prop":"brand_name","content":"brand_name","edit_info":{"placeholder":"品牌名称","type":"input","model":"brand_name"},"is_edit":true},{"label":"备注","type":"text","prop":"remark","content":"remark","edit_info":{"type":"input","model":"remark","placeholder":"备注"},"is_edit":true},{"label":"是否停用","type":"tag","prop":"is_disabled","content":"is_disabled","enum":[{"type":"primary","status_code":"0","status":"否"},{"type":"warning","status_code":"1","status":"是"}],"edit_info":{"type":"checkbox","placeholder":"是否停用","model":"is_disabled","true_label":"1","false_label":"0"},"is_edit":true},{"label":"最后修改时间","prop":"modified","content":"modified","type":"time","edit_info":{}},{"label":"创建时间","prop":"created","content":"created","type":"time","edit_info":{}}],"edit_list":[{"type":"input","placeholder":"品牌编号","model":"brand_no","isRequire":true,"label":"品牌编号"},{"placeholder":"品牌名称","type":"input","model":"brand_name","label":"品牌名称"},{"type":"input","model":"remark","placeholder":"备注","label":"备注"},{"type":"checkbox","placeholder":"是否停用","model":"is_disabled","true_label":"1","false_label":"0"}],"name":"erpBrandList","file":"erp","pagesize":"50","port":"GetBrand","saveport":"SaveBrand","deleteport":"RemoveBrand","iscontextmenu":true}
</script>

