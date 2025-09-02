<template>
  <div>
    <el-form
      :inline="true"
      :model="formPaper"
      ref="formPaper"
      :rules="rulesPaper"
    >
      <el-row>
        <el-col>
          <el-form-item prop="content">
            <el-input
              class="w100"
              type="textarea"
              :rows="2"
              v-trim v-model="formPaper.content"
              clearable
              placeholder="填写跟进内容"
              :validate-event="false"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="10" class="mb10">
        <el-col :span="4">
          <el-form-item prop="way">
            <el-select
              v-trim v-model="formPaper.way"
              class="w100"
              clearable
              filterable
              placeholder="跟进方式"
              :validate-event="false"
            >
              <el-option
                v-for="item in baseInfo['CelebrityBdWay']"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item prop="status">
            <el-select
              v-trim v-model="formPaper.status"
              class="w100"
              clearable
              filterable
              placeholder="跟进状态"
              :validate-event="false"
            >
              <el-option
                v-for="item in baseInfo['CelebrityBdStatus']"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="4">
          <el-form-item prop="follow_time">
            <el-date-picker
              v-trim v-model="formPaper.follow_time"
              clearable
              format
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="时间"
              :validate-event="false"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="16" style="padding-left:5px">
          <UploadFile
            :files="formPaper.file_list[0] && formPaper.file_list[0].file_url"
            :filenames="
              formPaper.file_list[0] && formPaper.file_list[0].file_name
            "
            :acceptedFiles="'.jpg,.gif,.png,.xlsx,.xls'"
            :maxFiles="1"
            :isAllow="true"
            :disabled="true"
            @changeFile="changeFile"
            @changeFileName="changeFileName"
          ></UploadFile>
        </el-col>
        <el-col class="dfx" :span="8">
          <el-button type="primary" @click="submitRecord">提交</el-button>
        </el-col>
      </el-row>
    </el-form>
  </div>
</template>

<script>
import UploadFile from "@/components/UploadFile";
import { GetBaseData } from "@/api/common";
import { parseTime, deepClone } from "@/utils";
import { SaveCelebrityBdFollowRecords } from "@/api/internetCelebrityRoom/internetCelebrityBD";
export default {
  name: "FllowRecord",
  components: { UploadFile },
  data() {
    return {
      baseInfo: {},
      formPaper: {
        content: "",
        way: "",
        status: "",
        follow_time: null,
        file_list: [
          {
            file_url: "",
            file_name: "",
            file_type: ""
          }
        ],
        bd_id: null
      },
      rulesPaper: {
        content: [
          {
            required: true,
            message: "请输入内容",
            trigger: ["blur", "change"]
          }
        ],
        way: [
          {
            required: true,
            message: "请选择跟进方式",
            trigger: "blur"
          }
        ],
        status: [
          {
            required: true,
            message: "请选择跟进状态",
            trigger: "blur"
          }
        ],
        follow_time: [
          {
            required: true,
            message: "请选择跟进时间",
            trigger: "change"
          }
        ]
      }
    };
  },
  props: {
    bdId: {
      type: Number
    },
    recordInfo: {
      type: Object
    }
  },
  watch: {
    recordInfo: {
      handler(val) {
        if (val) {
          this.formPaper = Object.assign({}, val);
          this.formPaper.follow_time = this.parseTime(
            this.formPaper.follow_time
          );
          if (this.formPaper.file_list.length == 0) {
            this.formPaper.file_list.push({
              file_url: "",
              file_name: "",
              file_type: ""
            });
          }
        } else {
          this.formPaper = {
            content: "",
            way: "",
            status: "",
            follow_time: null,
            file_list: [
              {
                file_url: "",
                file_name: "",
                file_type: ""
              }
            ],
            bd_id: null
          };
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo();
  },
  methods: {
    parseTime,
    deepClone,
    async getInfo() {
      await GetBaseData({
        codetypes: "CelebrityBdStatus,CelebrityBdType,CelebrityBdWay"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    changeFile(i) {
      this.file_url = i;
    },
    changeFileName(i) {
      let fileName = i.lastIndexOf("."); //取到文件名开始到最后一个点的长度
      let fileNameLength = i.length; //取到文件名长度
      let fileFormat = i.substring(fileName + 1, fileNameLength); //截取后缀名
      this.file_type = fileFormat;
      this.file_name = i;
    },
    // 保存跟进记录
    submitRecord() {
      let obj = deepClone(this.formPaper);
      obj.file_list.forEach((item, index) => {
        if (index == 0) {
          this.$set(item, "file_url", this.file_url);
          this.$set(item, "file_name", this.file_name);
          this.$set(item, "file_type", this.file_type);
        }
      });
      this.$set(obj, "bd_id", this.bdId);
      this.$refs["formPaper"].validate(valid => {
        if (valid) {
          SaveCelebrityBdFollowRecords({ ...obj }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.$refs["formPaper"].resetFields();
              this.$emit("handleRefresh", true);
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
    }
  }
};
</script>

<style lang="scss" scoped>
.record-item {
  div {
    margin-bottom: 5px;
  }
  span {
    font-size: 14px;
    color: #aaaaaa;
  }
}
.dfx {
  position: absolute;
  right: 0;
  bottom: 5px;
  text-align: right;
}
/deep/ {
  .el-form-item--mini .el-form-item__label,
  .el-form-item--mini .el-form-item__content {
    width: 100%;
    line-height: 28px !important;
  }
  .el-form-item--mini.el-form-item {
    margin-bottom: 13px;
    width: 100%;
  }
  .el-date-editor.el-input,
  .el-date-editor.el-input__inner {
    width: 180px;
  }
}
.mb10 /deep/ .el-form-item--mini.el-form-item {
  margin-bottom: 7px;
}
</style>
