<template>
  <div class="app-container">
    <div class="filter-container">
      <el-row type="flex" justify="space-between">
        <el-col :span="15">
          <el-input placeholder='模板ID' v-trim v-model='listQuery.template_code' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='合同模板名称' v-trim v-model='listQuery.template_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='描述' v-trim v-model='listQuery.template_desc' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='创建人' v-trim v-model='listQuery.create_user_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </el-col>
        <el-col :span="1">
          <el-button v-waves class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleAdd">新建</el-button>
        </el-col>
      </el-row>
    </div>
    <!-- 自定义表头 -->
    <CommonTable ref="commonTable" :total="total" :list="list" height="72vh" :fieldConf="fieldConf" :listLoading="listLoading" :selection="false" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="template_file_url" slot-scope="slotProps">
        <el-link :href="BASE_CDN_API+slotProps.row.template_file_url" type="primary" target="_blank" download="下载">点击下载</el-link>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-refresh" @click.native="handleUpdateTemplate(activeTableRow)">
          <span>更新模板</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-tickets" @click.native="handleHistoricalVersion(activeTableRow)">
          <span>历史版本</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log title='操作日志' showType="text" type="upload_template_tbl" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增模态框 -->
    <el-dialog title="新增" :close-on-click-modal="false" :visible.sync="dialogVisibleAdd" width="900px" top="5vh" :append-to-body="true">
      <el-form class="ruleFormAdd" :model="formAdd" ref="formAdd" label-width="68px">
        <el-form-item label="上传模板" prop="template_file_url">
          <!-- 文件模板 -->
          <UploadFile ref="mychild" :files="formAdd.template_file_url" :filenames="formAdd.template_name" :maxFiles="9999" :disabled="true" :isAllow="true" @changeFileName="changeFileName" @changeFile="changeFile"></UploadFile>
        </el-form-item>
        <el-form-item label="补充信息">
        </el-form-item>
        <el-table ref="tableFileName" :data="formAdd.list" border fit stripe highlight-current-row :height="200" :cell-class-name="cellClassName" class="tableStyle3" header-cell-class-name="headerstyle2">
          <el-table-column label='操作' prop='template_name' align="center" width="50px">
            <template slot-scope="scope">
              <i class="el-icon-delete addcolor cp" @click="templateDeletion(scope.$index)"></i>
            </template>
          </el-table-column>
          <el-table-column label='模板ID' align="left">
            <template slot-scope="scope">
              <el-form-item :prop="`list[${scope.$index}].template_code`" :show-message="false" :label-width="'0'" :rules="[
                        {
                          required: true,
                          message: '请填写ID',
                          trigger: 'blur',
                        }
                      ]">
                <el-input @change="onChange" placeholder="请输入模板ID" v-trim v-model="scope.row.template_code"></el-input>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column label='模板名称' prop='template_name' align="left">
            <template slot-scope="scope">
              <el-form-item :prop="`list[${scope.$index}].template_name`" :show-message="false" :label-width="'0'" :rules="[
                        {
                          required: true,
                          message: '请填写模板名称',
                          trigger: 'blur',
                        }
                      ]">
                <el-input placeholder="请输入模板名称" v-trim v-model="scope.row.template_name"></el-input>
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column label='文件地址' prop='template_file_url' align="left">
            <template slot-scope="scope">
              <el-link :href="BASE_CDN_API+scope.row.template_file_url" type="primary" target="_blank" download="下载">点击下载</el-link>

            </template>
          </el-table-column>
          <el-table-column label='描述' prop='template_desc' align="left">
            <template slot-scope="scope">
              <el-form-item prop="template_desc" :show-message="false" :label-width="'0'">
                <el-input placeholder="请输入描述" v-trim v-model="scope.row.template_desc"></el-input>
              </el-form-item>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAdd = false">取 消</el-button>
        <el-button type="primary" :disabled="this.formAdd.list.length?false:true" @click="handleAddSave('formAdd')">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 编辑与更新模板模态框 -->
    <el-dialog :title="operationType==0?'编辑':'更新'" :close-on-click-modal="false" :visible.sync="dialogOperation" width="400px" :append-to-body="true">
      <el-form :model="ruleForm" :rules="rulesAdd" ref="ruleForm" label-width="80px" class="demo-ruleForm">
        <el-form-item label="模板ID">
          <span>{{ruleForm.template_code}}</span>
        </el-form-item>
        <el-form-item v-if="operationType==0" label="模板名称" prop="template_name">
          <el-input v-trim v-model="ruleForm.template_name"></el-input>
        </el-form-item>
        <el-form-item v-if="operationType==0" label="描述" prop="template_desc">
          <el-input type="textarea" v-trim v-model="ruleForm.template_desc"></el-input>
        </el-form-item>
        <el-form-item v-if="operationType==1" label="上传模板" prop="template_file_url">
          <UploadFile ref="addchild" :limit="1" :files="ruleForm.template_file_url" :filenames="ruleForm.template_name" :maxFiles="1" :disabled="true" :isAllow="true" @changeFile="changeRuleFormFile"></UploadFile>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogOperation = false">取 消</el-button>
        <el-button type="primary" :loading="btnLoading" :disabled="activeTableRow.template_file_url!=ruleForm.template_file_url||activeTableRow.template_name!=ruleForm.template_name||activeTableRow.template_desc!=ruleForm.template_desc?false:true" @click="handleOperation('ruleForm')">确 定</el-button>
      </span>
    </el-dialog>
    <!-- 历史版本模态框 historylist -->
    <el-dialog title="历史版本" :close-on-click-modal="false" :visible.sync="dialogHistoricalVersion" width="600px" :append-to-body="true">
      <el-table :data="historylist " border style="width: 100%" :height="200">
        <el-table-column prop="template_version_no" label="版本号">
        </el-table-column>
        <el-table-column prop="template_file_url" label="文件地址">
          <template slot-scope="scope">
            <el-link :href="BASE_CDN_API+scope.row.template_file_url" type="primary" target="_blank" download="下载">点击下载</el-link>
          </template>
        </el-table-column>
        <el-table-column prop="update_user_name" label="更新人">
          <template slot-scope="scope">
            <span>{{scope.row.update_user_name}}</span>
          </template>
        </el-table-column>
        <el-table-column prop="update_time" label="更新时间">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.update_time,'{y}-{m}-{d} {h}:{i}:{s}')}}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getHistoryList" />
    </el-dialog>

  </div>
</template>
<script>
import {
  AddTemplates, // 新增模板AddTemplates
  GetTemplateList, // 模板列表GetTemplateList
  GetTaskBaseDataListId, // 根据模板id获取模板信息GetTemplateByMaterialImport
  UpdateTemplate, // 更新模板UpdateTemplate
  GetTemplateHistoryById, // 查看模板历史版本GetTemplateHistoryByid
  EditTemplateInfo //编辑模板信息
} from "@/api/systemOperation";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
export default {
  name: "documentTemplate",
  components: {
    Pagination,
    UploadFile,
    Contextmenu,
    Log,
    CommonTable
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  created() {
    this.getList();
  },
  data() {
    return {
      TemplateInformation: "", //模板信息
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //搜索条件
      list: [],
      // 新增合同模板
      dialogVisibleAdd: false,
      formAdd: {
        template_code: "", // 模板ID
        template_name: "", // 模板名称
        template_file_url: "", // 合同模板地址
        list: []
      },
      rulesAdd: {
        template_code: [
          { required: true, message: "请输入模板ID", trigger: "change" }
        ],
        template_name: [
          { required: true, message: "请添加模板名称", trigger: "change" }
        ],
        template_file_url: [
          { required: true, message: "请上传文件", trigger: "change" }
        ]
      },
      rules: {},
      activities: [],
      flagRepeat: false, // 新增确定避免重复
      ruleForm: {}, // 编辑与更新模板模态框 数据源
      dialogOperation: false,
      dialogHistoricalVersion: false, //历史记录
      operationType: "", //操作类型  0位编辑  1为更新
      historylist: [], //历史模板
      list: [],
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      BASE_CDN_API: process.env.BASE_CDN_API,
      btnLoading: false
    };
  },
  methods: {
    parseTime,
    amountFormat,
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetTemplateList({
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
    ploadTemplateInformation() {
      this.$refs.uploadTemplate.handleOpen();
    },
    onChange(value) {
      this.$nextTick(() => {
        if (value) this.$refs["formAdd"].clearValidate();
      });
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    // 编辑
    handleEdit(item) {
      this.dialogOperation = true;
      this.operationType = 0;
      this.ruleForm = Object.assign({}, item);
    },
    // 更新
    handleUpdateTemplate(item) {
      this.dialogOperation = true;
      this.operationType = 1;
      this.$nextTick(() => {
        this.ruleForm = Object.assign({}, item);
      });
    },
    // 历史版本
    handleHistoricalVersion(e) {
      this.dialogHistoricalVersion = true;
      this.getHistoryList(e);
    },
    // 编辑与更新模态框保存
    handleOperation(formName) {
      this.$refs[formName].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          if (this.operationType == 0) {
            //编辑
            let date = {
              id: this.activeTableRow.id,
              template_name: this.ruleForm.template_name,
              template_desc: this.ruleForm.template_desc
            };
            EditTemplateInfo(date).then(res => {
              this.dialogOperation = false;
              if (res.data.res_status_code == 0) {
                this.getList();
                this.$message({
                  type: "success",
                  message: "操作成功！"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          } else if (this.operationType == 1) {
            //更新
            UpdateTemplate(this.ruleForm).then(res => {
              this.dialogOperation = false;
              if (res.data.res_status_code == 0) {
                this.getList();
                this.$message({
                  type: "success",
                  message: "操作成功！"
                });
                this.getList();
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message
                });
              }
            });
          }
          this.btnLoading = false;
        } else {
          return false;
        }
      });
    },
    // 新增模态框模板删除
    templateDeletion(e) {
      this.$refs.mychild.deleteimg(e);
    },
    // 历史模板
    getHistoryList(e) {
      GetTemplateHistoryById({ id: e.id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.historylist = response.data.res_content.data_list;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },

    // 点击新增按钮
    handleAdd() {
      this.dialogVisibleAdd = true;
      this.$nextTick(() => {
        this.$refs["formAdd"].resetFields();
        this.formAdd.list = [];
      });
    },
    // 点击新增确定按钮
    handleAddSave(formAdd) {
      this.$refs[formAdd].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          AddTemplates({ template_list: this.formAdd.list }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "操作成功！"
              });
              this.dialogVisibleAdd = false;
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
          this.btnLoading = false;
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    // 上传合同模板
    changeFile(i) {
      this.formAdd.template_file_url = i;
    },
    changeRuleFormFile(i) {
      this.ruleForm.template_file_url = i;
    },
    changeRuleFileName(i) {
      this.ruleForm.template_name = i;
    },

    // 合同模板上传名称
    changeFileName(i) {
      this.formAdd.template_name = i;
      this.formAdd.list = [];
      if (this.formAdd.template_name) {
        let fileUrl = this.formAdd.template_file_url.split(",");
        let fileUrlName = this.formAdd.template_name.split(",");
        fileUrl.forEach((item, index) => {
          let obj = {};
          obj.template_file_url = item;
          obj.template_name = fileUrlName[index].slice(
            0,
            fileUrlName[index].indexOf(".pdf")
          );
          this.formAdd.list.push(obj);
        });
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (columnIndex == 1 || columnIndex == 2 || columnIndex == 4) {
        return "inputCell";
      }
    }
  }
};
</script>

<style lang="scss" scoped>
/deep/ .el-table__body-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
}
</style>
    