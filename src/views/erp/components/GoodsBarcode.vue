<template>
  <div>
    <div>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
    </div>
    <el-table v-loading="listLoading" stripe ref="table" :key="tableKey" :data="list" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" @row-contextmenu="openMenu" @row-click="openMenu" border fit highlight-current-row style="width: 100%;" height="120" class="tablestyle" header-cell-class-name="headerstyle">
      <template v-for="(item,index) in field_conf.field_list">
       <el-table-column v-if="item.field_code=='is_master'" :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <el-tag type='primary' v-if="scope.row.is_master=='1'">是</el-tag>
            <el-tag type='info' v-if="scope.row.is_master=='0'">否</el-tag>
          </template>
        </el-table-column>
        <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label='item.field_name' :key="index" :sortable="true" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code]}}</span>
          </template>
        </el-table-column>
      </template>
    </el-table>
    <Contextmenu ref="menu" :offsetX="20" :offsetY="650">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offsetX="20" :offsetY="650" :method="field_conf.function_method" @refresh="getList"></HeaderContextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="160px">
        <el-row :gutter="20">
          <el-col :span="24">
            <el-form-item label="条码" prop="barcode">
              <el-input type="text" placeholder="条码" v-trim v-model="formdata.barcode"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="主条码" prop="is_master">
              <el-checkbox label='主条码' v-trim v-model='formdata.is_master' :true-label='1' :false-label='0'></el-checkbox>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="入库对应数量" prop="target_num">
              <el-input type="number" placeholder="入库对应数量" v-trim v-model="formdata.target_num"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="出库对应数量" prop="out_target_num">
              <el-input type="number" placeholder="出库对应数量" v-trim v-model="formdata.out_target_num"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
// todo
import { GetBarcode, SaveBarcode, RemoveBarcode } from "@/api/erp";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import HeaderContextmenu from "@/components/HeaderContextmenu";
export default {
  name: "PlatformGoods",
  directives: { waves },
  components: { HeaderContextmenu, Contextmenu },
  props: {
    listQuery: {
      type: Object
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      list: [],
      field_conf: {},
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {}
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      var query = { spec_no: this.listQuery.spec_no }; // copy obj
      GetBarcode(query).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.type = "create";
    },
    handleEdit() {
      this.formdata = Object.assign(this.activeTableRow, {});
      this.dialogFormVisible = true;
      this.type = "edit";
    },
    // 提交
    submitApply() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          formdata.target_id = this.listQuery.target_id;
          SaveBarcode(formdata).then(response => {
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
    handleDelete(item) {
      this.formdata = Object.assign({}, item); // copy obj
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          RemoveBarcode(this.formdata).then(response => {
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
            message: "已取消"
          });
        });
    },
    parseTime(row, column) {},
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    }
  },
  watch: {
    listQuery: {
      handler(newValue, oldValue) {
        if (newValue.spec_no !== oldValue.spec_no) {
          this.getList();
        }
      }
    }
  }
};
</script>
