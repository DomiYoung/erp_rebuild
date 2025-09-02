<template>
  <!-- 资产列表 -->
  <div>
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.asset_type' clearable filterable placeholder='请选择资产类型' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in asset_type" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.owner' clearable filterable placeholder='请选择持有人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in ownerList" :key="item.owner" :label="item.owner" :value="item.owner">
        </el-option>
      </el-select>
      <el-input placeholder='经办人' v-trim v-model='listQuery.handler_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.user_department_name' clearable filterable placeholder='使用部门' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in departmentList" :key="item.user_department_name" :label="item.user_department_name" :value="item.user_department_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.is_deleted' filterable placeholder='请选择使用状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_deleted_list" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='资产名称/编码/资产信息' v-trim v-model='listQuery.asset_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <el-checkbox label="查看已删除" v-trim v-model="listQuery.is_deleted" :true-label="1" :false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column label=" " type="index" width="50">
      </el-table-column>
      <el-table-column label='资产编码' width="140" sortable="custom" prop='asset_serial_no' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.asset_serial_no}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='资产类型' sortable="custom" prop='asset_type' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.asset_type=='PHE'">
            <i class="el-icon-mobile-phone addcolor
" />手机</span>
          <span v-if="scope.row.asset_type=='SIM'">
            <i class="el-icon-postcard minuscolor" />手机卡</span>
        </template>
      </el-table-column> -->
      <el-table-column label='资产名称' width="190" sortable="custom" prop='asset_name' align="left">
        <template slot-scope="scope">
          <el-tag type="danger" v-if="scope.row.asset_type=='PHE'">
            <i class="el-icon-mobile-phone addcolor">手机</i>
          </el-tag>
          <el-tag type="success" v-if="scope.row.asset_type=='SIM'">
            <i class="el-icon-postcard minuscolor">手机卡</i>
          </el-tag>
          <span>{{ scope.row.asset_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='持有人' width="100" sortable="custom" prop='owner' align="left">
        <template slot-scope="scope">
          <span class="underline cp minuscolor" @click="handleLookOwner(scope.row)">{{ scope.row.owner}}</span>
        </template>
      </el-table-column>
      <el-table-column label='经办人' width="100" sortable="custom" prop='handler_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.handler_name}}</span>
          </br>
          <span>{{ scope.row.handler_number}}</span>
        </template>
      </el-table-column>
      <el-table-column label='使用部门' width="130" sortable="custom" prop='user_department_name' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.user_department_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='资产信息' min-width="200" sortable="custom" prop='attr1' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.asset_type=='SIM'">运营商：{{ scope.row.attr1}}</span>
          <span v-if="scope.row.asset_type=='SIM'">套餐资费：{{ scope.row.attr2}}</span>
          <span v-if="scope.row.asset_type=='PHE'">套餐费用：{{ scope.row.attr2}}</span>
        </template>
      </el-table-column>
      <el-table-column label='是否添入至公司统付' width="150" sortable="custom" prop='move_company_unified_payment' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.move_company_unified_payment==1">是</span>
          <span v-if="scope.row.move_company_unified_payment==0">否</span>
        </template>
      </el-table-column>
      <el-table-column label='合约期' width="150" sortable="custom" prop='contract_period_start' align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.contract_period_start && scope.row.contract_period_start!='0001-01-01T00:00:00'">{{ parseTime(scope.row.contract_period_start,'{y}-{m}-{d}') }} ~ {{ parseTime(scope.row.contract_period_end,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label='资产用途' width="240" sortable="custom" prop='asset_usage' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.asset_usage}}</span>
        </template>
      </el-table-column>
      <el-table-column label='使用状态' width="100" sortable="custom" prop='is_deleted' align="center">
        <template slot-scope="scope">
          <el-tag type="success" v-if="scope.row.is_deleted == 0">使用中</el-tag>
          <el-tag type="danger" v-if="scope.row.is_deleted == 1">已回收</el-tag>
          <el-tag type="info" v-if="scope.row.is_deleted == 2">已作废</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='创建信息' width="130" sortable="custom" prop='asset_usage' align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user_name}}</div>
          <div>{{parseTime(scope.row.create_datetime)}}</div>
        </template>
      </el-table-column>
      <el-table-column label='更新信息' width="130" sortable="custom" prop='asset_usage' align="left">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name}}</div>
          <div>{{parseTime(scope.row.update_datetime)}}</div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" :disabled="activeTableRow.is_deleted!==0?true:false" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document-checked" :disabled="activeTableRow.is_deleted!==0?true:false" @click.native="handleTackBack(activeTableRow)">
          <span>归档收回</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-s-release " :disabled="activeTableRow.is_deleted!==0?true:false" @click.native="handleCancellation(activeTableRow)">
          <span>作废处理</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-delete" :disabled="activeTableRow.is_deleted==1?true:false" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="company_asset_tbl" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="600px">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="140px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label='使用部门' prop='user_department_name'>
              <el-select v-trim v-model='formdata.user_department_name' clearable filterable placeholder='请选择使用部门' style="width:100%" @change="handleGetownerList">
                <el-option v-for="item in departmentList" :key="item.user_department_name" :label="item.user_department_name" :value="item.user_department_name">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='持有人' prop='owner'>
              <el-select v-trim v-model='formdata.owner' clearable filterable placeholder='请选择持有人' style="width: 100%;">
                <el-option v-for="item in ownerByDepartmentList" :key="item.owner" :label="item.owner" :value="item.owner">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='资产类型' prop='asset_type'>
              <el-select v-trim v-model='formdata.asset_type' clearable filterable placeholder='选择资产类型' style="width: 100%;">
                <el-option v-for="item in asset_type" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="24">
            <el-form-item label='资产编码' prop='asset_serial_no'>
              <el-input placeholder='资产编码' v-trim v-model='formdata.asset_serial_no'></el-input>
            </el-form-item>
          </el-col> -->
          <el-col :span="24">
            <el-form-item :label='formdata.asset_type=="PHE"?"品牌及型号":"手机号"' prop='asset_name' :rules="[
              { required: true, message: `请填写${formdata.asset_type=='PHE'?'品牌及型号':'手机号'}`, trigger: 'blur' },
            ]">
              <el-input :placeholder='formdata.asset_type=="PHE"?"品牌及型号":"手机号"' v-trim v-model='formdata.asset_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.asset_type=='SIM'" :span="24">
            <el-form-item label='运营商' prop='attr1'>
              <el-input placeholder='运营商' v-trim v-model='formdata.attr1'></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.asset_type=='SIM'" :span="24">
            <el-form-item label='经办人' prop='handler_name'>
              <el-input placeholder='经办人' v-trim v-model='formdata.handler_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col v-if="formdata.asset_type=='SIM'" :span="24">
            <el-form-item label='经办人身份证' prop='handler_number'>
              <el-input placeholder='经办人身份证' v-trim v-model='formdata.handler_number'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='是否添入至公司统付' prop='move_company_unified_payment'>
              <el-radio v-trim v-model="formdata.move_company_unified_payment" :label="1">是</el-radio>
              <el-radio v-trim v-model="formdata.move_company_unified_payment" :label="0">否</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='套餐费用' prop='attr2'>
              <el-input placeholder='套餐费用' v-trim v-model='formdata.attr2'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='合约期' prop='contract_period_date'>
              <el-date-picker v-trim v-model="formdata.contract_period_date" style="width:100%;" type="daterange" value-format="yyyy-MM-dd" range-separator="——" placeholder="选择合约期" start-placeholder="合约开始日期" end-placeholder="合约结束日期"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='资产用途' prop='asset_usage'>
              <el-input type="textarea" rows="2" placeholder='资产用途' v-trim v-model='formdata.asset_usage'></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="this.activeTableRow.owner+'保管资产一览'" :visible.sync="dialogTreeVisible" :append-to-body="true" width="80%">
      <el-row :gutter="20" style="height:400px;overflow:auto">
        <el-col :span="12">
          <p class="fz-m bold">手机</p>
          <el-row v-for="(item,i) in phoneList" :key="i" :gutter="5" class="phoneList">
            <el-col :span="4">{{ item.asset_name }}</el-col>
            <el-col :span="6" class="minuscolor bold"> （{{ item.asset_serial_no }}）</el-col>
            <el-col :span="14">【{{ item.asset_usage }}】</el-col>
          </el-row>
          <div v-if="phoneList.length==0" class="flex_center_center color444">暂无数据</div>
        </el-col>
        <el-col :span="12">
          <p class="fz-m bold">手机卡</p>
          <el-row v-for="(item,i) in simList" :key="i" :gutter="5" class="phoneList">
            <el-col :span="4">{{ item.asset_name }}</el-col>
            <el-col :span="6" class="minuscolor bold"> （{{ item.asset_serial_no }}）</el-col>
            <el-col :span="14">【{{ item.asset_usage }}】</el-col>
          </el-row>
          <div v-if="simList.length==0" class="flex_center_center color444">暂无数据</div>
        </el-col>
      </el-row>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTreeVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetCompanyAssetFullList,
  AddCompanyAssetInfo,
  UpdateCompanyAssetInfo,
  ExportCompanyAssetInfoList,
  GetOwnerByDepartment,
  GetDepartmentList,
  UpdateStatuByID
} from "@/api/personnelmanagement";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "assetManagement",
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
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        is_deleted: 0
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      dialogTreeVisible: false,
      phoneList: [],
      simList: [],
      formdata: {
        asset_type: "PHE",
        move_company_unified_payment: 1
      },
      rules: {
        user_department_name: [
          { required: true, message: "请选择使用部门", trigger: "change" }
        ],
        owner: [{ required: true, message: "请选择持有人", trigger: "change" }],
        asset_type: [
          { required: true, message: "请选择资产类型", trigger: "change" }
        ],
        attr1: [{ required: true, message: "请填写运营商", trigger: "blur" }]
      },
      asset_type: [
        { value: "PHE", name: "手机" },
        { value: "SIM", name: "手机卡" }
      ],
      defaultProps: {
        children: "children",
        label: "asset_name"
      },
      ownerList: [],
      ownerByDepartmentList: [],
      is_deleted_list: [
        { label: "全部使用状态", value: -1 },
        { label: "使用中", value: 0 },
        { label: "已回收", value: 1 },
        { label: "已作废", value: 2 }
      ],
      departmentList: []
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
    parseTime,
    // 获取列表
    getList() {
      this.listLoading = true;
      GetCompanyAssetFullList(this.listQuery).then(response => {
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
      // 获取持有人
      GetOwnerByDepartment({ user_department_name: "" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ownerList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      // 获取部门
      GetDepartmentList({ user_department_name: "" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.departmentList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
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
    // 获取部门对应的持有人
    handleGetownerList() {
      this.$set(this.formdata, "owner", "");
      GetOwnerByDepartment({
        user_department_name: this.formdata.user_department_name
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ownerByDepartmentList = res.data.res_content;
          this.$nextTick(() => {
            this.$refs["ruleForm"].clearValidate();
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 编辑时根据部门获取持有人
    getOwnerByDepartment() {
      if (!this.formdata.user_department_name)
        this.formdata.user_department_name = "";
      GetOwnerByDepartment({
        user_department_name: this.formdata.user_department_name
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.ownerByDepartmentList = res.data.res_content;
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
      this.formdata = Object.assign({}, { asset_type: "PHE" });
      this.dialogFormVisible = true;
      this.type = "create";
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
      });
    },
    // 编辑
    async handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow);
      if (
        this.formdata.contract_period_start &&
        this.formdata.contract_period_start != "0001-01-01T00:00:00"
      ) {
        this.$set(this.formdata, "contract_period_date", [
          this.formdata.contract_period_start,
          this.formdata.contract_period_end
        ]);
      }
      await this.getOwnerByDepartment();
      this.dialogFormVisible = true;
      this.type = "edit";
      this.$nextTick(() => {
        this.$refs["ruleForm"].clearValidate();
      });
    },
    // 归档回收
    handleTackBack() {
      this.$confirm("确认回收该资产吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      })
        .then(() => {
          UpdateStatuByID({ id: this.activeTableRow.id, is_deleted: 1 }).then(
            response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "回收成功"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            }
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消操作"
          });
        });
    },
    // 报废处理
    handleCancellation() {
      this.$confirm("确认作废该资产吗？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消"
      })
        .then(() => {
          UpdateStatuByID({ id: this.activeTableRow.id, is_deleted: 2 }).then(
            response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "作废成功"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            }
          );
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消操作"
          });
        });
    },
    //删除
    handleDelete() {
      this.$prompt("删除请输入作废原因", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputPattern: /\S/,
        inputErrorMessage: "作废理由不能为空"
      })
        .then(({ value }) => {
          this.activeTableRow.deleted_reason = value;
          DeleteCompanyAssetInfo(this.activeTableRow).then(response => {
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
          // 合约期
          if (this.formdata.contract_period_date) {
            formdata.contract_period_start = this.formdata.contract_period_date[0];
            formdata.contract_period_end = this.formdata.contract_period_date[1];
          } else {
            formdata.contract_period_start = "";
            formdata.contract_period_end = "";
          }
          if (this.type == "create") {
            AddCompanyAssetInfo(formdata).then(response => {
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
            UpdateCompanyAssetInfo(formdata).then(response => {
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
          }
        } else {
          return false;
        }
      });
    },
    handleLookOwner(row) {
      this.activeTableRow = row;
      this.dialogTreeVisible = true;
      GetCompanyAssetFullList({
        owner: this.activeTableRow.owner,
        is_deleted: 0,
        page_size: 9999,
        page_no: 1
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          let phoneList = [];
          let simList = [];
          response.data.res_content.data_list.forEach(element => {
            if (element.asset_type == "PHE") {
              phoneList.push(element);
            }
            if (element.asset_type == "SIM") {
              simList.push(element);
            }
          });
          this.phoneList = phoneList;
          this.simList = simList;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 导出
    handleDownload() {
      ExportCompanyAssetInfoList({
        ...this.listQuery
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
      this.$refs.table.setCurrentRow(row); // 选中当前行
    }
  }
};
</script>
<style scoped lang="scss">
.phoneList {
  padding: 5px 3px;
  border-radius: 5px;
}
.phoneList:hover {
  background: #eee;
}
/* 用来设置当前页面element全局table 选中某行时的背景色*/
/deep/.el-table__body tr.current-row > td {
  background-color: #f0f9eb !important;
}
</style>

