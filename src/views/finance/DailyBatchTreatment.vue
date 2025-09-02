<template>
    <div class="app-container">
        <div class="filter-container">
            <el-date-picker type="date" placeholder='选择日期' v-trim v-model='listQuery.month' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getInfo">搜索</el-button>
        </div>
        <el-row>
            <div v-for="(item,index) in todoList" :key="index">
                <div class="flex_start_center" style="padding:20px 0;">
                    <span class="steps-title fz-m bold pd0_10" style="min-width:150px">{{item.name}}
                        <i class="el-icon-document cp" title="操作记录" @click="openDocumentDialog(item)" />
                    </span>
                    <el-steps :space="450" :active="item.active" finish-status="success">
                        <el-step class="cp" v-for="(a,b) in item.list" :key="b" :title="a.name" :description="a.description" @click.native="openDialog(a,item,b,index)"></el-step>
                    </el-steps>
                </div>
            </div>
        </el-row>
        <el-dialog :title="activeItem.name" :visible.sync="dialogTableVisible" :append-to-body="false" :modal-append-to-body="false">
            <el-alert title="注意" :description="activeItem.description" type="success">
            </el-alert>
            <el-progress :percentage="percentage" :format="format"></el-progress>
            <div v-for="(item,index) in activeItem.detail_list" :key="index">
                <div style="margin:10px 0;">
                    <span class="fz-m bold">{{item.des}}</span>
                    <el-link v-if="item.link" :href="item.link" type="primary">点击前往操作</el-link>
                    <el-button v-if="item.button" type="primary" size="mini" @click="doOperation(item)">{{item.button}}</el-button>
                    <el-popover placement="top" width="160" v-trim v-model="item.visible">
                        <p>确认已经完成了吗？</p>
                        <div style="text-align: right; margin: 0">
                            <el-button size="mini" type="text" @click="item.visible = false">取消</el-button>
                            <el-button type="primary" size="mini" @click="haveDone(item)">确定</el-button>
                        </div>
                        <el-button slot="reference" :disabled="item.status=='1'?true:false" type="primary" icon="el-icon-check" size="mini" @click="item.visible=true">{{item.status=='0'?'确认完成':'已完成'}}</el-button>
                    </el-popover>

                </div>
            </div>
        </el-dialog>
        <el-dialog title="日志" :visible.sync="dialogTableVisible1" :append-to-body="true">
            <el-table stripe :key="1" :data="list" border fit highlight-current-row style="width: 100%;" height="400">
                <el-table-column label="序号" type="index" prop="id" align="center">
                </el-table-column>
                <el-table-column label="操作员" width="100" align="center">
                    <template slot-scope="scope">
                        <span>{{ scope.row.action_by}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作" align="left">
                    <template slot-scope="scope">
                        <span>{{ scope.row.memo}}</span>
                    </template>
                </el-table-column>
                <el-table-column label="操作时间" width="150" align="left" prop="time">
                </el-table-column>
            </el-table>
        </el-dialog>
    </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import {
  GetFinanceFlow,
  ConfirmFlowActionCompletion,
  TakeAction
} from "@/api/finance";
import { parseTime } from "@/utils/index";
export default {
  name: "dailyBatchTreatment",
  directives: { waves },
  data() {
    return {
      listQuery: {
        month: parseTime(
          new Date(new Date().getTime()),
          "{y}-{m}-{d}"
        )
      }, //搜索条件
      listLoading: true,
      datanum: [],
      datanum1: [],
      todoList: [],
      activeItem: {},
      activeListItem: {},
      dialogTableVisible: false,
      dialogTableVisible1: false,
      visible: false,
      percentage: 0,
      activeStepId: -1, //点开的是第几步
      activeId: -1, //点开的是第几步
      list: [] //日志
    };
  },
  created() {
    this.getInfo();
  },
  methods: {
    parseTime,
    getInfo() {
     
      this.getSteps();
    },
    getSteps() {
      GetFinanceFlow(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.todoList = response.data.res_content;
          if (this.activeId > -1) {
            this.getActiveItem();
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    openDialog(item, activeListItem, activeId, activeStepId) {
      this.activeItem = item;
      this.activeListItem = activeListItem;
      this.activeId = activeId;
      this.activeStepId = activeStepId;
      let all = item.detail_list.length;
      let doit = 0;
      item.detail_list.forEach(element => {
        if (element.status == "1") doit = doit + 1;
      });
      this.percentage = (doit / all).toFixed(2) * 100;
      this.dialogTableVisible = true;
    },
    openDocumentDialog(item) {
      this.dialogTableVisible1 = true;
      this.list = item.log;
    },
    format(percentage) {
      return percentage == 100
        ? "您的进度已完成"
        : `您的进度已完成了${percentage}%，请继续其他操作`;
    },
    haveDone(item) {
      ConfirmFlowActionCompletion({
        month: this.listQuery.month,
        action_id: item.action_id,
        flow_name: this.activeListItem.flow_name
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "确认成功!"
          });
          this.getSteps();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    doOperation(item) {
      TakeAction({
        month: this.listQuery.month,
        action_id: item.action_id,
        flow_name: this.activeListItem.flow_name
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "操作成功!"
          });
          this.getSteps();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 刷新数据
    getActiveItem() {
      this.activeListItem = this.todoList[this.activeStepId];
      this.activeItem = this.activeListItem.list[this.activeId];
      let all = this.activeItem.detail_list.length;
      let doit = 0;
      this.activeItem.detail_list.forEach(element => {
        if (element.status == "1") doit = doit + 1;
      });
      this.percentage = (doit / all).toFixed(2) * 100;
    }
  }
};
</script>

<style rel="stylesheet/scss" lang="scss" scoped>
.el-divider--horizontal {
  margin: 0;
}
</style>
