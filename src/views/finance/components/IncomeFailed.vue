<template>
  <div class="income-failed-wrapper">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.error_type' clearable filterable placeholder='错误类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in error_type_list" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='错误字段值' v-trim v-model='listQuery.error_value' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='错误描述' v-trim v-model='listQuery.error_message' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.is_resolved' filterable placeholder='是否解决' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_resolvedList" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleTransit" :disabled="ids_list.length<=0">已处理</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" @selection-change="changeFun" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column
        type="selection"
        width="55">
      </el-table-column>
      <el-table-column label='错误类型' sortable="custom" prop='error_type' align="center">
        <template slot-scope="scope">
          <el-tag type='' v-if="scope.row.error_type=='01'">未获取到店铺编码</el-tag>
          <el-tag type='info' v-if="scope.row.error_type=='02'">未获取到仓库编码</el-tag>
          <el-tag type='warning' v-if="scope.row.error_type=='03'">订单数据异常</el-tag>
          <el-tag type='danger' v-if="scope.row.error_type=='90'">未知错误</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='错误说明' sortable="custom" prop='error_message' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.error_message}}</span>
        </template>
      </el-table-column>
      <el-table-column label='错误字段值' sortable="custom" prop='error_value' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.error_value}}</span>
        </template>
      </el-table-column>
      <!-- 名称 -->
      <el-table-column label='名称' sortable="custom" prop='obj_name' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.obj_name}}</span>
        </template>
      </el-table-column>

      <el-table-column label='是否解决' sortable="custom" prop='is_resolved' align="center">
        <template slot-scope="scope">
          <el-tag type='warning' v-if="scope.row.is_resolved==0">未解决</el-tag>
          <el-tag type='primary' v-if="scope.row.is_resolved==1">已解决</el-tag>
          <el-tag type='info' v-if="scope.row.is_resolved==2">异常数据处理中</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="创建时间" sortable="custom" prop="create_time" align="center"/>
      <el-table-column label='创建人' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name}}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="更新时间" sortable="custom" prop="update_time" align="center"/>
      <el-table-column label='更新人' sortable="custom" prop='remark' align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>已处理</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog title="填写备注" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form :model="form" ref="ruleForm" :rules="rules" label-position="right">
        <el-form-item label="备注" prop="remark">
          <el-input
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 8}"
            placeholder="请输入备注"
            v-trim v-model="form.remark">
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
import { HandleIncomeConvertError, GetIncomeConvertError } from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "IncomeFailed",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
     type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      dialogFormVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        is_resolved:-1
      }, //搜索条件
      list: [], 
      activeTableRow: {},
      error_type_list: [
        {
        label: "未获取到店铺编码",
        value: "01"
        },{
          label: "未获取到仓库编码",
          value: "02"
        },
        {
          label: "订单数据异常",
          value: "03"
        },
        {
          label: "未知错误",
          value: "90"
        }
      ],
      is_resolvedList:[
        {
          label:"全部（是否解决）",
          value:-1
        },
        {
          label:"未解决",
          value:0
        },
        {
          label:"已解决",
          value:1
        },
        {
          label:"异常数据处理中",
          value:2
        },
      ],
      ids_list: [],
      form: {
        ids: "",
        remark: ""
      },
      rules: {
        remark: [
          { required: true, message: "请输入备注", trigger: "blur" }
        ]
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
      GetIncomeConvertError(this.listQuery).then(response => {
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
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time)
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    handleLink(row) {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.form.ids = [];
        this.form.ids.push(row.id);
      })
    },
    handleTransit() {
      this.dialogFormVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.form.ids = this.ids_list;
      })
    },
    changeFun(val) {
      this.ids_list = val.map(item => item.id);
    },
    handleSubmit() {
      let query = { ids: this.form.ids.join(",") + ",", remark: this.form.remark }
      this.$refs["ruleForm"].validate(valid => {
        if(valid) {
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
        }else {
          return false
        }
      })
    }
  }
};
</script>

