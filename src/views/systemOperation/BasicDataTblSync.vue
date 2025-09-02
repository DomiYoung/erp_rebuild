<template>
  <div class="app-container">
    <div style="width:1000px;">
      <el-form :model="formdata" ref="send" :rules="rules" label-width="120px" label-position="right">
        <el-form-item label="类型" prop="nc_import_file_type">
          <el-select v-trim v-model='formdata.nc_import_file_type' style="width:400px" filterable placeholder='NC上传类型' @change="changeFileType">
            <el-option v-for="item in file_type" :key="item.value" :label="item.name" :value="item.value">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item v-if="exampleFile" label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile :files="formdata.nc_import_file" id="logo" :maxFiles="9999" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div class="detail_bottom">
        <el-col :span="24" class="pd20_0 flex_center_center">
          <el-button @click="reSet">重 置</el-button>
          <el-button type="primary" :loading="loading" @click="handleSure">确 定</el-button>
        </el-col>
      </div>

    </div>
  </div>
</template>


<script>
import {
  NcBillImport // 同步基础类型数据
} from "@/api/systemOperation";
import { GetBaseDataByCodetype } from "@/api/common";
import { parseTime } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
import UploadFile from "@/components/UploadFile";
export default {
  name: "basicDataTblSync",
  directives: { waves },

  components: {
    UploadFile
  },
  data() {
    return {
      loading: false,
      formdata: {
        nc_import_file_type: "", // 名称
        nc_import_file: "" // 名称
      },
      file_type: [],
      rules: {
        nc_import_file_type: [
          {
            required: true,
            message: "请选择类型",
            trigger: "blur"
          }
        ]
      },
      exampleFile: ""
    };
  },
  created() {
    this.getInfo();
  },
  methods: {
    getInfo() {
      GetBaseDataByCodetype({ codetype: "nc_import_file_type" }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.file_type = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        }
      );
    },
    // 同步表
    handleBtnSyncTbl() {
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["send"].resetFields();
      });
    },
    changeFile(i) {
      this.$set(this.formdata, "nc_import_file", i);
    },
    changeFileType(i) {
      this.file_type.forEach(element => {
        if (element.value == i) {
          if (element.memo) {
            this.$set(
              this,
              "exampleFile",
              process.env.BASE_Download_API + "Templates/" + element.memo
            );
          } else {
            this.$set(this, "exampleFile", "");
          }
        }
      });
    },
    // 确定
    handleSure() {
      this.$refs["send"].validate(valid => {
        this.loading = true;
        if (valid) {
          NcBillImport({
            nc_import_file: this.formdata.nc_import_file.split(","),
            nc_import_file_type: this.formdata.nc_import_file_type
          }).then(res => {
            this.loading = false;
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "上传成功"
              });
              this.reSet();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // 重置
    reSet() {
      this.formdata.nc_import_file_type = "";
      this.formdata.nc_import_file = "";
    }
  }
};
</script>


<style scoped>
.box-card {
  width: 400px;
  height: 400px;
}
</style>