<template>
  <!-- BD详情 -->
  <div>
    <el-row :gutter="10">
      <el-col :span="12">
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span>基础信息</span>
            <!-- <el-button
              style="float: right; padding: 3px 0"
              type="text"
              @click="handleEdit()"
              >编辑</el-button
            > -->
          </div>
          <div class="info-container">
            <el-form :model="objInfo" label-width="80px" label-position="right">
              <el-row>
                <el-col :span="24" v-for="item in propList" :key="item.prop">
                  <el-form-item
                    v-if="item.prop == 'celebrity_name'"
                    :label="item.label"
                    :prop="item.prop"
                  >
                    <span
                      class="cp spantext"
                      @click="handleOpenDetail(objInfo)"
                      >{{ objInfo[item.prop] }}</span
                    >
                  </el-form-item>
                  <el-form-item v-else :label="item.label" :prop="item.prop">
                    {{ objInfo[item.prop] }}
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </el-card>
      </el-col>
      <el-col :span="12" v-loading="listLoading">
        <el-card class="box-card" shadow="never">
          <div slot="header" class="clearfix">
            <span>跟进记录</span>
          </div>
          <div class="record-container">
            <el-card class="box-card bgcf9fafc" shadow="never">
              <FllowRecord
                :bdId="objInfo.id"
                @handleRefresh="handleRefresh"
              ></FllowRecord>
            </el-card>
            <div v-for="item in list" :key="item.id">
              <el-card class="box-card" shadow="never" style="margin-top:10px">
                <div slot="header" class="clearfix">
                  <span class="fz13">{{ item.follow_people_name }}</span> -
                  <span class="fz13">{{ item.way_name }}跟进</span>
                  <el-dropdown style="float: right; padding: 3px 0">
                    <span class="cp">
                      {{ parseTime(item.update_time_yyyymmdd)
                      }}<i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        @click.native="handleEditRecord(item)"
                        icon="el-icon-edit"
                        >编辑</el-dropdown-item
                      >
                      <el-dropdown-item
                        @click.native="handleDelRecord(item)"
                        icon="el-icon-delete"
                        >删除</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
                <div class="record-item">
                  <div v-if="item.content">{{ item.content }}</div>
                  <div v-if="item.file_list[0]">
                    <UploadFile
                      :isAllow="false"
                      :files="item.file_list[0] && item.file_list[0].file_url"
                      :filenames="
                        item.file_list[0] && item.file_list[0].file_name
                      "
                      id="record"
                      :maxFiles="1"
                      :disabled="true"
                    >
                    </UploadFile>
                  </div>
                  <span>写跟进时间 : {{ parseTime(item.follow_time) }}</span>
                </div>
              </el-card>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    <el-dialog
      title="写跟进"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      top="15vh"
      width="40%"
    >
      <FllowRecord
        :bdId="bdId"
        v-if="dialogFormVisible"
        :recordInfo="formdata"
        @handleRefresh="handleRefresh"
      ></FllowRecord>
    </el-dialog>
  </div>
</template>

<script>
import UploadFile from "@/components/UploadFile";
import CommonTable from "@/components/CommonTable";
import BDTask from "./BDTask";
import FllowRecord from "./FllowRecord";
import {
  GetCelebrityBdRecordsListByBdId,
  SaveCelebrityBdFollowRecords,
  DeleteCelebrityBdFollowRecords
} from "@/api/internetCelebrityRoom/internetCelebrityBD";
import { parseTime } from "@/utils/index";

export default {
  name: "BDDetail",
  components: {
    CommonTable,
    BDTask,
    FllowRecord,
    UploadFile
  },
  props: {
    objInfo: {
      type: Object
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      listLoading: false, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        bd_id: null
      }, //搜索条件
      list: [],
      propList: [
        {
          label: "系统编号",
          prop: "bd_no"
        },
        {
          label: "BD标题",
          prop: "title"
        },
        {
          label: "拓展类型",
          prop: "bd_type_name"
        },
        {
          label: "对应红人",
          prop: "celebrity_name"
        },
        {
          label: "跟进状态",
          prop: "bd_status_name"
        },
        {
          label: "负责人",
          prop: "responsible_name"
        },
        {
          label: "备注",
          prop: "remark"
        },
        {
          label: "创建人",
          prop: "creator"
        },
        {
          label: "创建时间",
          prop: "create_time_yyyymmdd"
        }
      ],
      bdId: null,
      formdata: {},
      dialogFormVisible: false
    };
  },
  watch: {
    objInfo: {
      handler(val) {
        if (val && val.id) {
          this.listQuery.bd_id = val.id;
          this.getList();
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {},
  methods: {
    parseTime,
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      GetCelebrityBdRecordsListByBdId({
        ...listQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 编辑跟进记录
    handleEditRecord(row) {
      this.dialogFormVisible = true;
      this.bdId = row.bd_id;
      this.formdata = Object.assign({}, row);
    },
    // 删除跟进记录
    handleDelRecord(item) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          this.listLoading = true;
          DeleteCelebrityBdFollowRecords(item).then(response => {
            this.listLoading = false;
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "已删除"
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
        .catch(err => {
          console.log(err);
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    handleRefresh(val) {
      if (val) {
        this.dialogFormVisible = false;
        this.getList();
      }
    },
    // 详情
    handleOpenDetail(row) {
      this.$router.push({
        path: "internetCelebrityDetail",
        query: {
          id: row.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: "internetCelebrityLibrary"
        }
      });
    }
  }
};
</script>

<style lang="scss" scoped>
.hlDetail-card-class.padding-10-container .el-card {
  margin-top: 0 !important;
}
.bgcf9fafc {
  background-color: #f9fafc;
}
.fz13 {
  font-size: 13px;
  display: inline-block;
  padding: 4px 0;
}
.spantext {
  color: #027db4;
}
.record-container {
  height: 74vh;
  overflow: hidden;
  overflow-y: auto;
  /deep/ {
    .el-card {
      margin-bottom: 5px;
    }
    .el-card__header {
      padding: 2px 10px;
    }
  }
}
.record-item {
  div {
    margin-bottom: 5px;
    font-size: 13px;
  }
  span {
    font-size: 13px;
    color: #aaaaaa;
  }
}
.mr10 {
  margin-right: 5px;
}
.dfx {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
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
}
</style>
