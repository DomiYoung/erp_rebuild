<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.type' style="width:200px;" class="filter-item" clearable filterable
        placeholder='选择类型'>
        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"></el-option>
      </el-select>
      <el-input placeholder='接口名称' v-trim v-model='listQuery.connect_name' clearable filterable style="width: 200px;"
        class="filter-item" />
      <el-input placeholder='接口地址' v-trim v-model='listQuery.connect_path' clearable filterable style="width: 200px;"
        class="filter-item" />
      <el-input placeholder='描述' v-trim v-model='listQuery.description' clearable filterable style="width: 200px;"
        class="filter-item" />
      <el-button v-waves type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter">搜索</el-button>
      <el-button v-waves type="primary" icon="el-icon-plus" class="filter-item" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleReset(listQuery.type)">重置</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row
      @row-contextmenu="openMenu" @row-click="openMenu" style="width: 100%;" :height="height-100" :row-key="getRowKeys" :expand-row-keys="expands"
       @expand-change="exChange" header-cell-class-name="headerstyle">
       <!-- 查看明细 -->
      <el-table-column type="expand">
        <template slot-scope="scope">
          <el-table v-loading="scope.row.detaiListLoading" ref="table2" :data="detaiList" border fit stripe highlight-current-row class="detailTable" >
            <el-table-column label='接口名称' width="200" sortable prop='connect_name' align="left"></el-table-column>
            <el-table-column label='接口地址' width="350" sortable prop='connect_path' align="left"></el-table-column>
            <el-table-column label='描述' sortable prop='description' align="left"></el-table-column>
            <el-table-column label='当前请求数' width="120" sortable prop='request_num' align="right"></el-table-column>
            <el-table-column label='允许最大请求数' width="130" sortable prop='allow_max_num' align="right"></el-table-column>
            <el-table-column label='超出提示信息' sortable prop="request_memo" align="left"></el-table-column>
            <el-table-column label='类型' sortable prop="type" align="center"></el-table-column>
            <el-table-column label='操作' width="100" sortable prop="operation_name" align="left"></el-table-column>
          </el-table>
          <pagination v-show="detailTotal > 50" style="margin-left:50px;" :small="true" :total="detailTotal" :page.sync="detailistQuery.page_no" :limit.sync="detailistQuery.page_size"
          @pagination="getDetail(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column label='接口名称' width="250" sortable prop='connect_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.connect_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='接口地址' width="350" sortable prop='connect_path' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.connect_path}}</span>
        </template>
      </el-table-column>
      <el-table-column label='描述' width="150" sortable prop='description' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.description}}</span>
        </template>
      </el-table-column>
      <el-table-column label='允许最大请求数' width="120" sortable prop='allow_max_num' align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.allow_max_num}}</span>
        </template>
      </el-table-column>
      <el-table-column label='超出提示信息' width="200" sortable prop='request_memo' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.request_memo}}</span>
        </template>
      </el-table-column>
      <el-table-column label='类型' sortable prop='type' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='操作' width="100" sortable prop='operation_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.operation_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建人' sortable prop='create_user_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建时间' sortable prop='create_time' align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
      <el-table-column label='修改人' sortable prop='update_user_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='修改时间' sortable prop='update_time' align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d}')}}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 新增或编辑 -->
    <el-dialog :title="titleName" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true"
      width="700px">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="right" label-width="140px">
        <el-form-item label="接口名称" prop="connect_name">
          <el-input type="text" style="width: 90%" v-trim v-model="formdata.connect_name" placeholder='请输入接口名称' clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="接口地址" prop="connect_path">
          <el-input type="text" style="width: 90%" v-trim v-model="formdata.connect_path" placeholder='请输入接口地址' clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input type="text" style="width: 90%" v-trim v-model="formdata.description" placeholder='请输入描述内容' clearable>
          </el-input>
        </el-form-item>
        <el-form-item label="允许最大请求数" prop="allow_max_num">
          <el-input type="number" style="width: 90%" v-trim v-model="formdata.allow_max_num" placeholder='请输入允许最大请求数'
            clearable></el-input>
        </el-form-item>
        <el-form-item label="超出提示信息" prop="request_memo">
          <el-input type="text" style="width: 90%" v-trim v-model="formdata.request_memo" placeholder='请输入超出提示信息'
            clearable></el-input>
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-select v-trim v-model='formdata.type' clearable filterable placeholder='请选择类型' style="width:90%">
            <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="操作" prop="type">
          <el-select v-trim v-model='formdata.operation' clearable filterable placeholder='请选择操作类型' style="width:90%">
            <el-option v-for="item in operationList" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">保存</el-button>
      </div>
    </el-dialog>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh" @click.native="handleReset(activeTableRow.id)">
          <span>重置</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDel(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>

</template>
<script>
import {
  GetConnectRequestLimitList,
  DeleteConnectRequestLimitData,
  ResetConnectRequestLimitData,
  UpdateConnectRequestLimitData,
  GetConnectRequestLimitSingleData,
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
import { parseTime } from "@/utils/index";
export default {
  name: "callLimitTraffic",
  directives: { waves },
  components: { Pagination, Contextmenu },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      tableKey2:0,
      total: 0,
      detailTotal:0,
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
      },
      detailistQuery:{
        page_size: 50,
        page_no: 1,
        id:""
      },
      list: [],
      typeList: [
        { value: "Api", name: "Api" },
        { value: "Task", name: "Task" },
        { value: "Job", name: "Job" },
      ],
      operationList: [
        { value: 1, name: "通知" },
        { value: 2, name: "禁用" },
        { value: 3, name: "通知并禁用" },
      ],
      titleName: null,
      dialogVisible: false,
      dialogDetailVisible:false,
      formdata: {},
      rules: {
        connect_path: [{ required: true, message: "请输入接口地址", trigger: "blur" }],
        allow_max_num: [{ required: true, message: "请输入允许最大请求数", trigger: "blur" }],
      },
      detaiList: [],
      expands: [],
      getRowKeys: (row) => {
        return row.id 
      },
    };
  },
  created() {
    // 获取信息
    this.getList();
  },
  methods: {
    parseTime,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetConnectRequestLimitList(this.listQuery).then((response) => {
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
            message: response.data.res_message,
          });
        }
      });
    },
    getDetail(row) {
      row.detaiListLoading = true
      GetConnectRequestLimitSingleData(this.detailistQuery).then((response) => {
        row.detaiListLoading = false
        if (response.data.res_status_code == 0) {
          this.detaiList = response.data.res_content.data_list;
          this.detailTotal = response.data.res_content.total_count;
          this.$refs.table.doLayout();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    exChange(row, rowList){
      if (rowList.length) {
        this.expands = []
        if (row) {
        this.expands.push(row.id)
      }
      this.detailistQuery.id = row.id
      this.getDetail(row) // 查看明细
      } else {
        this.expands = []
      }
    },
    //新增
    handleAdd() {
      this.titleName = "新增";
      this.dialogVisible = true;
      this.$refs["send"].clearValidate();
      for (let key in this.formdata) {
        this.formdata[key] = "";
      }
    },
    // 修改
    handleEdit(row) {
      this.titleName = "修改";
      this.formdata = Object.assign({}, row);
      this.dialogVisible = true;
    },
    //保存
    submitApply() {
      this.$refs["send"].validate((valid) => {
        if (valid) {
          UpdateConnectRequestLimitData(this.formdata).then((response) => {
            if (response.data.res_status_code == 0) {
              this.dialogVisible = false;
              this.$message({
                type: "success",
                message: "操作成功",
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
              });
            }
          });
        }
      });
    },
    // 删除
    handleDel(row) {
      this.$confirm("确认删除该条数据吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          DeleteConnectRequestLimitData({
            id: row.id,
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功！",
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },
    // 重置
    handleReset(Id,Type) {
      let txtTrue = false
      if(Id || Type){ 
        txtTrue = true
      } else{
        txtTrue == false
        this.$message({
          type: "error",
          message: "请选择类型",
        });
      }
      if(txtTrue == true){
        this.$confirm("确认重置吗?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          ResetConnectRequestLimitData({type:Type,id:Id}).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "重置成功！",
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = Object.assign({}, row);
    },
  },
};
</script>
<style lang="scss" scoped>
/deep/ input::-webkit-outer-spin-button,
/deep/ input::-webkit-inner-spin-button {
  -webkit-appearance: none !important;
}
/deep/ input[type="number"] {
  -moz-appearance: textfield;
}
/deep/.el-table__expanded-cell {
  padding: 0;
  .el-input--mini .el-input__inner{
    height: 22px;
    line-height: 22px;
  }
}
/deep/.el-table th.gutter {
  display: table-cell !important;
}
/deep/.detailTable{
  max-height: 600px;
  width:97%;
  margin-left:50px;
  overflow:hidden;
  .sort-caret.ascending {
    border-bottom-color: #c0c4cc;
  }
  .ascending .sort-caret.ascending {
    border-bottom-color: #4D939F;
  }
  .sort-caret.descending {
    border-top-color: #c0c4cc;
  }
  .descending .sort-caret.descending {
    border-top-color: #4D939F;
  } 
}

</style>