<template>
  <div class="inic-list-wrapper">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.id' clearable filterable remote :remote-method="remoteMethod" placeholder=' INCI名' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in INCI_name_list" :key="item.id" :label="`${item.chinese_name}-${item.english_name}`" :value="item.id" style="height:auto">
          <div>{{item.english_name}}</div>
          <div>{{item.chinese_name}}</div>
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增INCI</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleImport">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />上传INCI
      </el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">下载INCI</el-button>
    </div>
    <CommonTable ref="commonTable" :list="list" :total="total" :fieldConf="fieldConf" :height="height" :listQuery="listQuery" :listLoading="listLoading"
      @refresh="getList" @rightMenuOperation="rightMenuOperation" >
    </CommonTable>
    <Contextmenu  Contextmenu ref="menu">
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
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="210px" class="demo-ruleForm">
        <el-row>
          <el-col :span="8">
            <el-form-item label='序号' prop='inci_id'>
              <el-input placeholder='序号'  v-trim v-model='formdata.inci_id'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='INCI英文名称' prop='english_name'>
              <el-input placeholder='INCI英文名称'  v-trim v-model='formdata.english_name'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='INCI中文名称' prop='chinese_name'>
              <el-input placeholder='INCI中文名称'  v-trim v-model='formdata.chinese_name'></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label='淋洗类产品最高历史使用量(%)' prop='washing_usage'>
              <el-input-number placeholder='淋洗类产品最高历史使用量(%)' class="text-left inputNum w100" v-trim v-model='formdata.washing_usage' :min="0" :controls='false'></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='驻留类产品最高历史使用量(%)' prop='lingering_usage'>
              <el-input-number placeholder='驻留类产品最高历史使用量(%)' class="text-left inputNum w100" v-trim v-model='formdata.lingering_usage' :min="0" :controls="false"></el-input-number>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label='备注' prop='remark'>
              <el-input placeholder='备注'  v-trim v-model='formdata.remark'></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <UploadTemplate ref="uploadTemplate" templateCode='inci_import' @submitFile="submitFile"></UploadTemplate>
  </div>
</template>
<script>
import { GetINCIByName, GetAllINCI, GetINCIByCondition, AddINCIInfo, DeleteINCIRecord, UpdateINCIRecord, ImportINCI } from "@/api/ownbrand";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Contextmenu from "@/components/Contextmenu";
import UploadTemplate from "@/components/UploadTemplate";
import CommonTable from "@/components/CommonTable";
export default {
  name: "InicList",
  components: { Contextmenu, UploadTemplate, CommonTable},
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
      exampleFile: process.env.BASE_Download_API + "/inci.xlsx",
      exampleFileName: "INCI导入模板", // 模板导入实例文件名称
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [], 
      fieldConf: {},
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      formdata1: {},
      file_url: "",
      rules: { 
        inci_id: [
          { required: true, message: "请填写序号", trigger: "change" }
        ],
        english_name: [
          { required: true, message: "请填写INCI英文名称", trigger: "change" }
        ],
        chinese_name: [
          { required: true, message: "请填写INCI中文名称", trigger: "change" }
        ],
        
      },
      INCI_name_list: [],
    };
  },
  mounted() {},
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      GetINCIByCondition(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
          this.fieldConf = response.data.res_content.field_conf;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    getInfo() {
      // GetAllINCI().then(response => {
      //   if (response.data.res_status_code == 0) {
      //     this.INCI_name_list = response.data.res_content;
      //   } else {
      //     this.$message({
      //       type: "error",
      //       message: response.data.res_message
      //     });
      //   }
      // });
    },
    remoteMethod(query) {
      if(query === "") return;
      GetINCIByName({ inci_name: query }).then(response => {
        if (response.data.res_status_code == 0) {
          this.INCI_name_list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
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
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {});
      this.dialogFormVisible = true;
      this.type = "create";
      this.$nextTick(() =>{
        this.$refs.ruleForm.clearValidate()
      })
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({},this.activeTableRow);
      this.dialogFormVisible = true;
      this.type = "edit";
      this.$nextTick(() =>{
        this.$refs.ruleForm.clearValidate()
      })
    },
    //删除
    handleDelete(row) {
      let msg = ''
      row.material_inci_count >0 ? msg = '已被原料关联' : msg = ''
      this.$confirm(`${msg}是否删除?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteINCIRecord(row).then(response => {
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
        });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          if(this.type === 'create') {
            AddINCIInfo(formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogFormVisible = false;
                this.getList();
                this.getInfo();
              } else {
                this.$message({
                  type: "error",
                  message: response.data.res_message
                });
              }
            });
          }else {
            UpdateINCIRecord(formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: "success",
                  message: "保存成功"
                });
                this.dialogFormVisible = false;
                this.getList();
                this.getInfo();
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
    handleImport() { // 导入
      this.file_url = "";
      this.$refs.uploadTemplate.handleOpen();
    },
    handleExport() { // 导出
      GetINCIByCondition({ ...this.listQuery, export_excel: 1 }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    submitFile(path) {
      ImportINCI({ file_path: path }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_message) {
            this.$message({
              type: "warning",
              message: response.data.res_message
            });
          } else {
            this.$message({
              type: "success",
              message: "导入成功"
            });
          }
          this.$refs.uploadTemplate.handleClose();
          this.handleFilter();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading();
      }).catch(res => {
        this.$refs.uploadTemplate.handleChangeSubmitLoading();
      })
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
  }
};
</script>

