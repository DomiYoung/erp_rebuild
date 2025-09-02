<template>
  <div class="app-container">
    <div class="filter-container">
      <el-date-picker type="month" placeholder='选择月份' v-trim v-model='listQuery.month' value-format="yyyy-MM" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="getInfo">搜索</el-button>
    </div>
    <el-row >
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
    <el-row v-loading="listLoading" :gutter="32">
      <el-col :xs="24" :sm="24" :lg="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>C店账务</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="handlelink('1')">查看账务 ></el-button>
          </div>
          <div class="chart-wrapper">
            <pie-chart :chartdata="datanum" name="C店账务" />
            <div v-for="(item,index) in datanum" :key="index">
              <div class="flex_between_center fz-s">
                <p class="pd10_0 mg_0">{{item.name}}</p>
                <p class="pd10_0 mg_0">{{item.value}}</p>
              </div>
              <el-divider class="mg_0"></el-divider>
            </div>
          </div>
        </el-card>

      </el-col>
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
      <el-col :xs="24" :sm="24" :lg="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>菜鸟仓</span>
            <el-button style="float: right; padding: 3px 0" type="text" @click="handlelink('2')">查看记录 ></el-button>
          </div>
          <div class="chart-wrapper">
            <pie-chart :chartdata="datanum1" name="菜鸟仓" />
            <div v-for="(item,index) in datanum1" :key="index">
              <div class="flex_between_center fz-s">
                <p class="pd10_0 mg_0">{{item.name}}</p>
                <p class="pd10_0 mg_0">{{item.value}}</p>
              </div>
              <el-divider class="mg_0"></el-divider>
            </div>
          </div>
        </el-card>

      </el-col>
      <el-col :xs="24" :sm="24" :lg="8">
        <el-card class="box-card">
          <div slot="header" class="clearfix">
            <span>其他月度账务处理</span>
          </div>
          <div class="chart-wrapper">
            <div>
              <div class="flex_between_center fz-s">
                <!-- 65 是保宏税费统计的id -->
                <router-link to="/dataanalysis/dataOverview?service_id=65" class="flex_between_center fz-s w100">
                  <p class="pd10_0 mg_0">保宏税费统计</p>
                  <p class="pd10_0 mg_0">
                    <i class="el-icon-arrow-right"></i>
                  </p>
                </router-link>
              </div>
              <el-divider class="mg_0"></el-divider>
              <div class="flex_between_center fz-s">
                <router-link to="/finance/monthlyRecognizedIncome" class="flex_between_center fz-s w100">
                  <p class="pd10_0 mg_0">月度确认收入</p>
                  <p class="pd10_0 mg_0">
                    <i class="el-icon-arrow-right"></i>
                  </p>
                </router-link>
              </div>
              <el-divider class="mg_0"></el-divider>
              <div class="flex_between_center fz-s">
                <router-link to="/finance/refundAndToWarehouse" class="flex_between_center fz-s w100">
                  <p class="pd10_0 mg_0">月度退换订单</p>
                  <p class="pd10_0 mg_0">
                    <i class="el-icon-arrow-right"></i>
                  </p>
                </router-link>
              </div>
              <el-divider class="mg_0"></el-divider>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import {
  GetMonthlySummaryForCshop,
  CainiaoStockQueryFlowStatus,
  GetFinanceFlow,
  ConfirmFlowActionCompletion,
  TakeAction
} from "@/api/finance";
import PieChart from "./components/PieChart";
import { parseTime } from "@/utils/index";
export default {
  name: "monthlyAccounting",
  components: { PieChart },
  directives: { waves },
  data() {
    return {
      listQuery: {
        month: parseTime(
          new Date(new Date().getTime() - 30 * 24 * 60 * 60 * 1000),
          "{y}-{m}"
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
      GetMonthlySummaryForCshop(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          var datanum = [];
          datanum.push({
            name: "待处理",
            value: response.data.res_content.inprogress
          });
          datanum.push({
            name: "处理完成",
            value: response.data.res_content.finished
          });
          datanum.push({
            name: "总数",
            value: response.data.res_content.total
          });
          this.datanum = datanum;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      CainiaoStockQueryFlowStatus(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          var datanum = [];
          datanum.push({
            name: "销售出库记录条数",
            value: response.data.res_content.sales_stock_record_num
          });
          datanum.push({
            name: "未匹配销售出库记录条数",
            value: response.data.res_content.sales_stock_record_num_match
          });
          datanum.push({
            name: "采购/调拨出库记录条数",
            value: response.data.res_content.other_stock_record_num
          });
          datanum.push({
            name: "未匹配采购调拨记录条数",
            value: response.data.res_content.other_stock_record_num_match
          });
          this.datanum1 = datanum;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      this.getSteps();
    },
    handlelink(i) {
      if (i == "1") {
        this.$router.push({ name: "monthlyAccountingList" });
      }
      if (i == "2") {
        this.$router.push({ name: "repertoryComparison" });
      }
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
