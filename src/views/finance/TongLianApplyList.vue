<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder='申请单号' v-trim v-model='listQuery.apply_id' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='申请单流水' v-trim v-model='listQuery.meraplid' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.lockflg' clearable placeholder='锁定方' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in lockflg" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.search_state' clearable placeholder='状态' filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in search_state" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.payccy' clearable placeholder='支付币种' filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.stlccy' clearable placeholder='结算币种' filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
        </el-option>
      </el-select>
      <el-date-picker type="date" placeholder='申请订单开始日期' v-trim v-model='listQuery.start_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-date-picker type="date" placeholder='申请订单结束日期' v-trim v-model='listQuery.end_date' value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"></el-date-picker>
      <el-input placeholder='汇款用途' v-trim v-model='listQuery.purpose' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves :disabled="multipleSelection?false:true" class="filter-item" type="primary" icon="el-icon-refresh" @click="handleRefresh">同步数据</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @selection-change="handleSelectionChange" @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height-50" header-cell-class-name="headerstyle">
      <el-table-column type="selection" width="55">
      </el-table-column>
      <el-table-column label='申请单流水号' width="150" sortable="custom" prop='meraplid' align="left" fixed="left">
        <template slot-scope="scope">
          <span>{{ scope.row.meraplid}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请单号' width="100" sortable="custom" prop='applyId' align="left" fixed="left">
        <template slot-scope="scope">
          <span>{{ scope.row.applyId}}</span>
        </template>
      </el-table-column>
      <el-table-column label='批次号' width="100" sortable="custom" prop='groupId' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.groupId}}</span>
        </template>
      </el-table-column>
      <el-table-column label='锁定方' width="100" sortable="custom" prop='lockflg' align="center">
        <template slot-scope="scope">
          <el-tag type='success' v-if="scope.row.lockflg=='S'">锁定支付金额</el-tag>
          <el-tag type='primary' v-if="scope.row.lockflg=='B'">锁定结算金额</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='支付金额' width="100" sortable="custom" prop='payamount' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.payamount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结算金额' width="100" sortable="custom" prop='stlamount' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.stlamount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='手续费' width="100" sortable="custom" prop='fee' align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.fee)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='汇率' width="100" sortable="custom" prop='exchrate' align="right">
        <template slot-scope="scope">
          <span>{{amountFormat( scope.row.exchrate)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='状态' width="100" sortable="custom" prop='state' align="center">
        <template slot-scope="scope">
          <el-tag type='primary' v-if="scope.row.state=='00'">待同步</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='01'">待审核（初审）</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='03'">待确认付款</el-tag>
          <el-tag type='danger' v-if="scope.row.state=='04'">到账金额不符</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='05'">处理中</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='09'">待结汇</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='10'">结汇处理中</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='12'">待收款</el-tag>
          <el-tag type='danger' v-if="scope.row.state=='14'">失败待修改</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='15'">修改待审批</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='16'">待复核</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='17'">待重发</el-tag>
          <el-tag type='primary' v-if="scope.row.state=='20'">待收汇</el-tag>
          <el-tag type='danger' v-if="scope.row.state=='02'">审核不通过</el-tag>
          <el-tag type='success' v-if="scope.row.state=='06'">处理成功</el-tag>
          <el-tag type='danger' v-if="scope.row.state=='07'">处理失败</el-tag>
          <el-tag type='info' v-if="scope.row.state=='11'">交易已关闭</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='支付币种' width="100" sortable="custom" prop='payccy' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.payccy}}</span>
        </template>
      </el-table-column>
      <el-table-column label='结算币种' width="100" sortable="custom" prop='stlccy' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.stlccy}}</span>
        </template>
      </el-table-column>
      <el-table-column label='附言' width="100" sortable="custom" prop='ps' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.ps}}</span>
        </template>
      </el-table-column>
      <el-table-column label='汇款用途' width="100" sortable="custom" prop='purpose' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.purpose}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' width="100" sortable="custom" prop='remark' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='受益人' width="100" sortable="custom" prop='acctno' align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.acctno}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请订单开始日期' sortable="custom" prop='start_date' align="left" width="135">
        <template slot-scope="scope">
          <span>{{ scope.row.start_date}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请订单结束日期' sortable="custom" prop='end_date' align="left" width="135">
        <template slot-scope="scope">
          <span>{{ scope.row.end_date}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-lock" @click.native="handleLock(activeTableRow)">
          <span>锁汇询价</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-finished" @click.native="handleFinished(activeTableRow)">
          <span>执行申请单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="40%">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="150px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label='申请订单开始日期' prop='from_time'>
              <el-date-picker type="date" placeholder='申请订单开始日期' v-trim v-model='formdata.from_time' value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="14">
            <el-form-item label='申请订单结束日期' prop='end_time'>
              <el-date-picker type="date" placeholder='申请订单结束日期' v-trim v-model='formdata.end_time' value-format="yyyy-MM-dd"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <el-button :disabled="formdata.from_time&&formdata.end_time?false:true" type="primary" @click="searchAmount" icon="el-icon-search">查询金额</el-button>
            <span class="fz-s" v-loading="isAmount">￥{{amountFormat(amount)}}</span>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label='锁定方' prop='lockflg'>
              <el-select v-trim v-model='formdata.lockflg' clearable placeholder='锁定方'>
                <el-option v-for="item in lockflg" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='支付币种' prop='payccy'>
              <el-select v-trim v-model='formdata.payccy' clearable placeholder='支付币种'>
                <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='结算币种' prop='stlccy'>
              <el-select v-trim v-model='formdata.stlccy' clearable placeholder='结算币种'>
                <el-option v-for="item in currency_list" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='附言' prop='ps'>
              <el-input placeholder='附言' type="textarea" v-trim v-model='formdata.ps'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='汇款用途' prop='purpose'>
              <el-input placeholder='汇款用途' type="textarea" v-trim v-model='formdata.purpose'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label='备注' prop='remark'>
              <el-input placeholder='备注' type="textarea" v-trim v-model='formdata.remark'></el-input>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'锁汇询价'" :visible.sync="dialogFormVisible1" :append-to-body="true" width="40%">
      <el-form :model="LockInfo" label-width="150px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label='交易金额' prop='amount'>
             <p class="fz-s bold mg_0">{{amountFormat(LockInfo.amount)}}</p>
            </el-form-item>
          </el-col>
           <el-col :span="24">
            <el-form-item label='交易币种' prop='feeCurrency'>
             <p class="fz-s bold mg_0">{{LockInfo.feeCurrency}}</p>
            </el-form-item>
          </el-col>
           <el-col :span="24">
            <el-form-item label='结算金额' prop='settleAmount'>
             <p class="fz-s bold mg_0">{{amountFormat(LockInfo.settleAmount)}}</p>
            </el-form-item>
          </el-col>
           <el-col :span="24">
            <el-form-item label='结算币种' prop='settleCurrency'>
             <p class="fz-s bold mg_0">{{LockInfo.settleCurrency}}</p>
            </el-form-item>
          </el-col>
           <el-col :span="24">
            <el-form-item label='汇率' prop='fxrate'>
             <p class="fz-s bold mg_0">{{LockInfo.fxrate}}</p>
            </el-form-item>
          </el-col>
           <el-col :span="24">
            <el-form-item label='手续费' prop='fee'>
             <p class="fz-s bold mg_0">{{amountFormat(LockInfo.fee)}}</p>
            </el-form-item>
          </el-col>
        </el-row>
         <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogFormVisible1 = false">我知道了</el-button>
      </div>
      </el-form>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import { GetBaseDataByCodetype } from "@/api/common";
import {
  QueryApplyList,
  DepartApply,
  PreCalcApplyAmount,
  ApplyExec,
  ApplyLock,
  SyncApply
} from "@/api/finance";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "tongLianApplyList",
  components: { Pagination, Contextmenu },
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
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      currency_list: [],
      amount: 0,
      isAmount: false,
      multipleSelection: [],
      LockInfo: {},
      dialogFormVisible1: false,
      search_state: [
        {
          name: "处理中",
          value: "00"
        },
        {
          name: "审核不通过",
          value: "02"
        },
        {
          name: "处理成功",
          value: "06"
        },
        {
          name: "处理失败",
          value: "07"
        },
        {
          name: "交易已关闭",
          value: "11"
        }
      ],
      lockflg: [
        {
          name: "锁定结算金额",
          value: "B"
        },
        {
          name: "锁定支付金额",
          value: "S"
        }
      ],
      rules: {
        end_time: [
          {
            required: true,
            message: "请填写申请订单结束日期",
            trigger: "change"
          }
        ],
        from_time: [
          {
            required: true,
            message: "请填写申请订单开始日期",
            trigger: "change"
          }
        ],
        lockflg: [
          { required: true, message: "请填写锁定方", trigger: "change" }
        ],
        payccy: [
          { required: true, message: "请填写支付币种", trigger: "change" }
        ],
        stlccy: [
          { required: true, message: "请填写结算币种", trigger: "change" }
        ]
        // ps: [{ required: true, message: "请填写附言", trigger: "change" }],
        // purpose: [
        //   { required: true, message: "请填写汇款用途", trigger: "change" }
        // ],
        // remark: [{ required: true, message: "请填写备注", trigger: "change" }]
      }
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      QueryApplyList(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.total = response.data.res_content.total_count;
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
    getInfo() {
      GetBaseDataByCodetype({ codetype: "currency" }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currency_list = response.data.res_content;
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
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          DepartApply(formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "保存成功"
              });
              this.dialogFormVisible = false;
              this.getList();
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
    },
    // 查询金额
    searchAmount() {
      this.isAmount = true;
      PreCalcApplyAmount({
        from_time: this.formdata.from_time,
        end_time: this.formdata.end_time
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.isAmount = false;
          this.amount = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 询价锁汇
    handleLock() {
      ApplyLock({
        apply_id: this.activeTableRow.applyId
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible1=true;
          this.LockInfo = response.data.res_content;
          this.$message({
            message: "锁汇成功",
            type: "success"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 执行
    handleFinished() {
      ApplyExec({
        apply_id: this.activeTableRow.applyId
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            message: "执行成功",
            type: "success"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 同步数据
    handleRefresh() {
      let apply_nos=[];
      this.multipleSelection.forEach(element => {
        apply_nos.push(element.applyId)
      });
      SyncApply({
        apply_nos: apply_nos
      }).then(response => {
        if (response.data.res_status_code == 0) {
         this.getList();
          this.$message({
            type: "success",
            message: "同步成功",
          });
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
      // this.multipleSelection
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == "start_date") return parseTime(row.start_date);
      if (column.property == "end_date") return parseTime(row.end_date);
    },
    amountFormat
  }
};
//{"search":[{"type":"input","placeholder":"申请单号","model":"apply_id","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"申请单流水","model":"meraplid","type":"input"},{"type":"input","placeholder":"选择锁定方","model":"lockflg"},{"placeholder":"状态","type":"input","model":"search_state"},{"placeholder":"支付币种","type":"input","model":"payccy"},{"placeholder":"结算币种","type":"input","model":"stlccy"},{"type":"datepicker","placeholder":"申请订单开始日期","model":"start_date"},{"type":"datepicker","placeholder":"申请订单结束日期","model":"end_date"},{"type":"input","placeholder":"汇款用途","model":"purpose"}],"button":{"add":true,"delete":false,"edit":false},"table":[{"label":"申请单流水号","prop":"meraplid","type":"text","content":"meraplid","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"申请单号","prop":"applyId","type":"text","content":"applyId","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"批次号","prop":"groupId","type":"text","content":"groupId","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"锁定方","prop":"lockflg","type":"tag","content":"lockflg","is_edit":true,"enum":[{"status_code":"S","status":"结算金额","type":"success"},{"type":"primary","status_code":"B","status":"锁定支付"}],"edit_info":{"type":"input","label":"锁定方","placeholder":"锁定方","model":"lockflg","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"支付金额","prop":"payamount","type":"text","content":"payamount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"结算金额","prop":"stlamount","type":"text","content":"stlamount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"手续费","prop":"fee","type":"text","content":"fee","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"汇率","prop":"exchrate","type":"text","content":"exchrate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"支付币种","prop":"payccy","type":"text","content":"payccy","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"select","label":"name","placeholder":"支付币种","model":"payccy","isRequire":true,"data":"currency_list","func":"GetBaseDataByCodetype","selectlabel":"","value":"value","false_label":"","true_label":""}},{"label":"结算币种","prop":"stlccy","type":"text","content":"stlccy","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"select","label":"name","placeholder":"结算币种","model":"stlccy","isRequire":true,"data":"currency_list","func":"currency_list","selectlabel":"","value":"value","false_label":"","true_label":""}},{"label":"附言","prop":"ps","type":"text","content":"ps","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"附言","placeholder":"附言","model":"ps","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"汇款用途","prop":"purpose","type":"text","content":"purpose","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"汇款用途","placeholder":"汇款用途","model":"purpose","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"备注","prop":"remark","type":"text","content":"remark","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"备注","placeholder":"备注","model":"remark","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"受益人","prop":"acctno","type":"text","content":"acctno","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"状态","prop":"state","type":"tag","content":"state","is_edit":false,"enum":[{"status_code":"01","status":"待审核（初审）","type":"primary"},{"type":"primary","status_code":"03","status":"待确认付款"},{"type":"danger","status_code":"04","status":"到账金额不符"},{"type":"primary","status_code":"05","status":"处理中"},{"type":"primary","status_code":"09","status":"待结汇"},{"type":"primary","status_code":"10","status":"结汇处理中"},{"type":"primary","status_code":"12","status":"待收款"},{"type":"danger","status_code":"14","status":"失败待修改"},{"type":"primary","status_code":"15","status":"修改待审批"},{"type":"primary","status_code":"16","status":"待复核"},{"type":"primary","status_code":"17","status":"待重发"},{"type":"primary","status_code":"20","status":"待收汇"},{"type":"danger","status_code":"02","status":"审核不通过"},{"type":"success","status_code":"06","status":"处理成功"},{"type":"danger","status_code":"07","status":"处理失败"},{"type":"info","status_code":"11","status":"交易已关闭"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"申请订单开始日期","prop":"start_date","type":"time","content":"start_date","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"申请订单开始日期","placeholder":"申请订单开始日期","model":"from_time","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"申请订单结束日期","prop":"end_date","type":"time","content":"end_date","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"申请订单结束日期","placeholder":"申请订单结束日期","model":"end_time","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"申请订单结束日期","placeholder":"申请订单结束日期","model":"end_time","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"申请订单开始日期","placeholder":"申请订单开始日期","model":"from_time","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"锁定方","placeholder":"锁定方","model":"lockflg","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"select","label":"name","placeholder":"支付币种","model":"payccy","isRequire":true,"data":"currency_list","func":"GetBaseDataByCodetype","selectlabel":"","value":"value","false_label":"","true_label":""},{"type":"select","label":"name","placeholder":"结算币种","model":"stlccy","isRequire":true,"data":"currency_list","func":"currency_list","selectlabel":"","value":"value","false_label":"","true_label":""},{"type":"input","label":"附言","placeholder":"附言","model":"ps","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"汇款用途","placeholder":"汇款用途","model":"purpose","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"备注","placeholder":"备注","model":"remark","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"tongLianApplyList","file":"finance","pagesize":"50","port":"QueryApplyList","saveport":"DepartApply","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

