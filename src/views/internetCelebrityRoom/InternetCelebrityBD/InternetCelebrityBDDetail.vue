<template>
  <!-- 红人BD详情 -->
  <div
    class="padding-10-container app-container hlDetail-card-class"
    v-loading="loading"
  >
    <sticky
      :stickyTop="104"
      :zIndex="10"
      :position="'fixed'"
      style="height: 36px; width:100%"
    >
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col>
            <span>{{ formPaper.title }}</span>
            <el-tag v-if="formPaper.bd_status_name">{{
              formPaper.bd_status_name
            }}</el-tag>
            <el-button
              class="hasIcon-btn color333"
              type="default"
              icon="el-icon-edit"
              size="mini"
              @click="handleEdit"
              >编辑</el-button
            >
            <el-button
              class="hasIcon-btn color333"
              type="default"
              icon="el-icon-delete"
              size="mini"
              @click="handleDel"
              >删除</el-button
            >
          </el-col>
        </div>
      </el-row>
    </sticky>
    <div class="whitebg">
      <el-tabs type="card" v-trim v-model="activeName">
        <el-tab-pane label="BD详情" name="BDDetail">
          <BDDetail :objInfo="formPaper"></BDDetail
        ></el-tab-pane>
        <el-tab-pane label="联系人" name="InternetCelebrityBDContacts">
          <InternetCelebrityBDContacts
            :objInfo="formPaper"
            @refresh="getList"
            v-if="activeName == 'InternetCelebrityBDContacts'"
          ></InternetCelebrityBDContacts>
        </el-tab-pane>
        <el-tab-pane label="操作日志" name="Log">
          <Log
            title="操作日志"
            v-if="activeName === 'Log'"
            showType="text"
            :inDialog="false"
            type="celebrity_bd_tbl"
            detailType="celebrity_bd_records_tbl"
            :id="formPaper.id"
          />
        </el-tab-pane>
      </el-tabs>
    </div>

    <BDTask
      ref="BDTask"
      :title="1"
      :objData="formPaper"
      @handleSuccess="handleSuccess"
    ></BDTask>
  </div>
</template>

<script>
import Sticky from "@/components/Sticky";
import BDTask from "./components/BDTask";
import BDDetail from "./components/BDDetail";
import InternetCelebrityBDContacts from "../components/InternetCelebrityBDContacts";
import {
  GetCelebrityBdList,
  DeleteCelebrityBdTask
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import Log from "@/components/Log";

export default {
  name: "InternetCelebrityBDDetail",
  components: { BDDetail, InternetCelebrityBDContacts, Log, BDTask, Sticky },
  props: {},
  data() {
    return {
      formPaper: {},
      activeName: "BDDetail",
      loading: false,
      listQuery: {}
    };
  },
  mounted() {
    if (this.$route.query.id) {
      this.$set(this.listQuery, "id", this.$route.query.id);
      this.getList();
    }
  },
  methods: {
    getList() {
      this.loading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetCelebrityBdList({
        ...listQuery
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          this.formPaper = Object.assign(
            {},
            response.data.res_content.data_list[0]
          );
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    handleEdit() {
      this.$refs.BDTask.handleDiaOpen();
    },
    handleDel() {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteCelebrityBdTask(this.formPaper).then(response => {
            this.listLoading = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "已删除"
              });
              this.$store.dispatch("delView", this.$route);
              this.$router.push({
                name: "internetCelebrityBD",
                query: {
                  t: +new Date(), //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  backUrl: "internetCelebrityBD"
                }
              });
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        })
        .catch(err => {
          console.log(err);
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    handleSuccess(val) {
      if (val) {
        this.getList();
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.padding-10-container {
  padding: 10px;
}
.hlDetail-card-class.padding-10-container .el-card {
  margin-top: 0 !important;
}
/deep/ {
  .el-card__header {
    padding: 8px 10px;
    // font-size: 14px;
  }
  .el-card__body {
    padding: 10px;
  }
}
/deep/ {
  .el-tabs--border-card > .el-tabs__content {
    padding: 10px;
  }
  .el-tabs {
    margin-top: 5px;
  }
  .el-tabs__header {
    margin: 0 0 8px;
  }
  .el-tabs__item {
    height: 35px;
    line-height: 35px;
  }
}
</style>
