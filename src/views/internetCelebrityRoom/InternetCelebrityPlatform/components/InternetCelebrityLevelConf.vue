<!-- 配置平台粉丝数阶级 -->

<template>
  <div class="container">
    <el-dialog
      title="配置平台粉丝数阶级"
      top="2vh"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="800px"
    >
      <el-form
        class="form"
        ref="formSend"
        :model="formdata"
        :rules="formRules"
        label-position="right"
        label-width="100px"
      >
        <div v-for="(item, index) in formdata.list">
          <div style="font-size: 15px; margin: 10px 0;">
            {{ item[0].platform_name }}
          </div>
          <el-table
            class="tableStyle2"
            :key="index"
            :data="item"
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            header-cell-class-name="headerstyle2"
          >
            <el-table-column
              label="阶级名称"
              :sortable="false"
              prop="level"
              align="center"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.level }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="粉丝数下限"
              :sortable="false"
              prop="fans_lower_limit"
              align="center"
            >
              <template slot-scope="scope">
                <el-input
                  placeholder="粉丝数下限"
                  v-trim v-model="scope.row.fans_lower_limit"
                  clearable
                />
              </template>
            </el-table-column>
            <el-table-column
              label="粉丝数上限"
              :sortable="false"
              prop="fans_upper_limit"
              align="center"
            >
              <template slot-scope="scope">
                <el-input
                  placeholder="粉丝数上限"
                  v-trim v-model="scope.row.fans_upper_limit"
                  clearable
                />
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit()" :loading="btnLoading"
          >确认</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  SaveCelebrityPlatformLevelConfig,
  GetCelebrityPlatformLevelConfig
} from "@/api/internetCelebrityRoom/internetCelebrityPlatform";
export default {
  name: "InternetCelebrityLevelConf",
  props: {},
  data() {
    return {
      dialogVisible: false,
      btnLoading: false,
      formdata: {
        list: []
      },
      formRules: {},
      queryFailed: false
    };
  },
  mounted() {
    this.getInfo();
  },
  methods: {
    getInfo() {},
    // 一维数组分组
    initList(data) {
      let listsMap = {};
      for (let i = 0; i < data.length; i++) {
        const item = data[i];
        if (!listsMap[item.platform_code]) {
          listsMap[item.platform_code] = [item];
        } else {
          listsMap[item.platform_code].push(item);
        }
      }
      let list = Object.values(listsMap);
      this.formdata.list = [...list];
      console.log(this.formdata.list);
    },
    getDetail() {
      GetCelebrityPlatformLevelConfig().then(res => {
        if (res.data.res_status_code == 0) {
          this.initList(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    async handleOpen() {
      this.dialogVisible = true;
      this.getDetail();
      await this.$nextTick();
      this.$refs["formSend"].resetFields();
    },

    handleSubmit() {
      this.$refs["formSend"].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          let formdata = this.formdata.list.flat(Infinity);
          SaveCelebrityPlatformLevelConfig(formdata).then(res => {
            this.btnLoading = false;
            if (res.data.res_status_code == 0) {
              this.dialogVisible = false;
              this.$emit("getList");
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
    }
  }
};
</script>

<style lang="scss" scoped>
.form {
  height: calc(100vh - 200px);
  overflow: scroll;
}
</style>
