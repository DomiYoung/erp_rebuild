<template>
  <!-- 选择数据源 -->
  <div>
    <div class="flex_between_center">
      <el-select v-trim v-model="dataSrouce" class="w100" clearable filterable remote reserve-keyword  :remote-method="remoteMethod" :loading="loading1" placeholder="请选择数据源名称" @change="handleChange">
        <el-option v-for="item in list" :key="item.id" :label="item.name" :value="item.code">
        </el-option>
      </el-select>
      <el-button style="padding: 6px 6px;" class="flex_grow" icon="el-icon-more" @click="handleOpenDialog"></el-button>
    </div>
    <el-dialog
      title="选择数据源"
      top="10vh"
      width="80%"
      :visible.sync="dialogFormVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
    >
      <div class="filter-container">
        <AdvancedSearch
          class="filter-item"
          ref="advancedSearch"
          @clearQuery="clearQuery"
          :isShowMore="false"
        >
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.name"
              placeholder="数据源名称"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.code"
              placeholder="数据源"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.remark"
              placeholder="备注"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            >
            </el-input>
            <el-input
              v-trim v-model="listQuery.create_user"
              placeholder="创建人"
              clearable
              filterable
              style="width: 200px;"
              class="filter-item"
              @keyup.enter.native="handleFilter"
            >
            </el-input>
          </div>
          <div slot="searchButton" class="searchButton">
            <el-button
              v-waves
              class="filter-item"
              type="primary"
              icon="el-icon-search"
              @click="handleFilter"
            ></el-button>
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-plus"
              @click="handleCreate"
              >新建</el-button
            >
          </div>
          <div slot="searchList" class="searchList">
            <el-form
              ref="searchForm"
              :model="listQuery"
              label-position="right"
              label-width="100px"
            >
              <el-row> </el-row>
            </el-form>
          </div>
        </AdvancedSearch>
      </div>
      <CommonTable
        class="data_source_list"
        ref="commonTable"
        :list="list"
        :listQuery="listQuery"
        :total="total"
        :fieldConf="fieldConf"
        height="50vh"
        :listLoading="listLoading"
        @refresh="getList"
        @rightMenuOperation="rightMenuOperation"
        :selection="true"
        :selectInit="selectInit"
        @handleSelectionChangeAll="handleSelectionChangeAll"
        @getSelectionData="getSelectionData"
      >
        <!-- 引用报表数 -->
        <!-- <template slot="asn_stockin_no" slot-scope="slotProps">
          <ReferenceReport
            :report_num="slotProps.row.asn_stockin_no"
          ></ReferenceReport>
        </template> -->
      </CommonTable>
      <span slot="footer">
        <el-button v-waves @click="dialogFormVisible = false">取 消</el-button>
        <el-button v-waves type="primary" @click="handleSure">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog
      :title="type == 'create' ? '新增' : '编辑'"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      width="50%"
    >
      <el-form
        class="dataForm"
        :model="ruleForm"
        ref="ruleForm"
        :rules="rules"
        label-position="right"
        label-width="100px"
        size="medium"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="数据源名称" prop="data_name">
              <el-input
                v-trim v-model="ruleForm.data_name"
                placeholder="请输入数据源名称"
              >
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="数据源" prop="api_name">
              <el-input
                v-trim v-model="ruleForm.api_name"
                placeholder="请输入数据源"
              >
              </el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="备注" prop="data_desc">
              <el-input
                placeholder="请输入内容"
                type="textarea"
                resize="none"
                :autosize="{ minRows: 2, maxRows: 4 }"
                v-trim v-model="ruleForm.data_desc"
              ></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-divider content-position="left">入参配置</el-divider>
        <el-row>
          <el-col class="add">
            <el-button
              class="primary-btn"
              type="primary"
              size="small"
              round
              v-waves
              @click="addData"
              >+ 新增</el-button
            >
          </el-col>
        </el-row>
        <el-row>
          <el-col>
            <el-form :model="ruleForm" ref="form" style="width:100%">
              <el-table
                ref="sourceTable"
                key="1"
                :data="ruleForm.param_list || []"
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
                v-loading="dataLoading"
                height="15vh"
              >
                <el-table-column
                  label="操作"
                  prop="field_code"
                  align="center"
                  width="50px"
                >
                  <template slot-scope="scope">
                    <i
                      class="el-icon-delete ico pointer"
                      style="color:#b74747"
                      @click="delData(scope.$index)"
                    ></i>
                  </template>
                </el-table-column>
                <!-- 入参名称 -->
                <el-table-column label="入参名称">
                  <template slot-scope="scope">
                    <!-- <el-form-item
                      :prop="`param_list[${scope.$index}].param_desc`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'blur'
                        }
                      ]"
                    > -->
                    <el-input
                      @change="onChange"
                      v-trim v-model="scope.row.param_desc"
                      size="mini"
                    ></el-input>
                    <!-- </el-form-item> -->
                  </template>
                </el-table-column>
                <!-- 入参值 -->
                <el-table-column label="入参值">
                  <template slot-scope="scope">
                    <!-- <el-form-item
                      :prop="`param_list[${scope.$index}].param_field_name`"
                      :rules="[
                        {
                          required: true,
                          message: '',
                          trigger: 'blur'
                        }
                      ]"
                    > -->
                    <el-input
                      @change="onChange"
                      v-trim v-model="scope.row.param_field_name"
                      size="mini"
                    ></el-input>
                    <!-- </el-form-item> -->
                  </template>
                </el-table-column>
                <!-- 类型 -->
                <el-table-column label="类型">
                  <template slot-scope="scope">
                    <!-- <el-form-item
                      :prop="`param_list[${scope.$index}].param_type`"
                      :rules="[
                        { required: true, message: '', trigger: 'blur' }
                      ]"
                    > -->
                    <el-select v-trim v-model="scope.row.param_type">
                      <el-option
                        v-for="item in baseInfo.param_field_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      ></el-option>
                    </el-select>
                    <!-- </el-form-item> -->
                  </template>
                </el-table-column>
                <!-- 描述 -->
                <el-table-column label="描述">
                  <template slot-scope="scope">
                    <el-input
                      v-trim v-model="scope.row.param_default_value"
                      size="mini"
                    ></el-input>
                  </template>
                </el-table-column>
              </el-table>
            </el-form>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer">
        <el-button v-waves @click="dialogVisible = false">取 消</el-button>
        <el-button
          v-waves
          type="primary"
          @click="handleDiaSure"
          :loading="loading"
          >确 定</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import waves from "@/directive/waves"; // Waves directive
import { GetReportDataSourceList } from "@/api/finance"
import ReferenceReport from "./ReferenceReport";
import { parseTime, deepClone } from "@/utils/index";
import { GetBaseData } from "@/api/common";
export default {
  name: "DataSource",
  components: { AdvancedSearch, CommonTable, ReferenceReport },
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
      listLoading: false, //加载loading
      loading: false,
      dialogFormVisible: false,
      dialogVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {},
      ruleForm: {
        api_name: "",
        data_name: "",
        data_desc: "",
        param_list: []
      },
      rules: {
        data_name: [
          {
            required: true,
            message: "请选择查询名称",
            trigger: ["change", "blur"]
          }
        ],
        api_name: [
          {
            required: true,
            message: "请选择接口",
            trigger: ["change", "blur"]
          }
        ]
      },
      type: "create",
      baseInfo: {},
      dataLoading: false,
      dataSrouce: undefined,
      multipleSelection:[],
      loading1:false
    };
  },
  created(){
    this.getInfo();
    this.getList()
  },
  methods: {
    // 清空查询条件
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.listQuery.page_no = 0;
      this.handleFilter();
    },
    // 获取列表
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetReportDataSourceList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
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
    // 获取下拉框数据
    async getInfo() {
    //   await GetBaseData({
    //     codetypes: "NcMgtRptDataSrouce"
    //   }).then(response => {
    //     if (response.data.res_status_code == 0) {
    //       this.baseInfo = response.data.res_content;
    //     } else {
    //       this.$message({
    //         type: "error",
    //         message: response.data.res_message
    //       });
    //     }
    //   });
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 弹窗打开
    async handleOpenDialog() {
      this.multipleSelection = [];
      this.dialogFormVisible = true;
      this.listLoading = true;
      this.getList();
    },
    // 确定选择
    handleSure() {
      let source = this.multipleSelection.map(item => item.code)
      source = source.join('@')
      this.$emit("getDataSource", source);
      this.dialogFormVisible = false;
    },
    //新增
    handleCreate() {
      this.dialogVisible = true;
      this.type = "create";
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
        this.ruleForm.param_list = [];
      });
    },
    // 确定新增
    handleDiaSure() {
      this.$refs["ruleForm"].validate(async valid => {
        if (valid) {
          this.loading = true;
          // let response = await UpdateDataSource(this.ruleForm);
          // if (response.data.res_status_code == 0) {
          //   this.dialogVisible = false;
          //   this.getList();
          //   this.$message.success("保存成功");
          // } else {
          //   this.$message.error(response.data.res_message);
          // }
          this.loading = false;
        } else {
          return false;
        }
      });
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 新增参数
    addData() {
      this.ruleForm.param_list.push({
        param_type: "text",
        param_priority: this.ruleForm.param_list.length
      });
    },
    //删除数据
    delData(index) {
      this.ruleForm.param_list.splice(index, 1);
    },
    onChange(value) {
      this.$nextTick(() => {
        if (value) this.$refs["form"].clearValidate();
      });
    },
    selectInit(row, index) {
      return true
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      let cpdata = deepClone(data);
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      let cpData = []; // 子组件返回数据
      cpData = deepClone(data);
      this.multipleSelection = [];
      this.multipleSelection.push(...cpData);
    },
    handleChange(val){
      this.$emit('getDataSource',val)
    },
    remoteMethod(query) {
      if (query !== "") {
        this.loading1 = true;
      //   GetMaterialSkuDrop({
      //     name: query,
      //   }).then(response => {
          this.loading1 = false;
      //     if (response.data.res_status_code == 0) {
      //       this.baseInfo.NcMgtRptDataSrouce = response.data.res_content;
      //     } else {
      //       this.$message({
      //         type: "error",
      //         message: response.data.res_message,duration:"5000"
      //       });
      //     }
      //   });
      } else {
      }
    },
  }
};
</script>

<style lang="scss" scoped>
// /deep/ .data_source_list .el-table__body tr.current-row > td {
//   background-color: #b8cfce !important;
// }
.add {
  display: flex;
  justify-content: flex-end;
  padding-bottom: 10px;
}
</style>
