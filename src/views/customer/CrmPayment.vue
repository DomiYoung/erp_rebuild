<template>
    <div class="app-container">
        <div class="filter-container">
            <el-input placeholder='微信昵称' v-trim v-model='listQuery.icon' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='手机号' v-trim v-model='listQuery.phone' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-input placeholder='原始订单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
            <el-select placeholder="状态" v-trim v-model='listQuery.status' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option label="未支付" :value="0">
                </el-option>
                <el-option label="已支付" :value="1">
                </el-option>
            </el-select>
            <el-date-picker type="date" placeholder='支付红包时间起' v-trim v-model='listQuery.give_out_time_from' value-format="yyyy-MM-dd" clearable filterable style="width: 200px;" class="filter-item"></el-date-picker>
            <el-date-picker type="date" placeholder='支付红包时间止' v-trim v-model='listQuery.give_out_time_to' value-format="yyyy-MM-dd" clearable filterable style="width: 200px;" class="filter-item"></el-date-picker>
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        </div>
        <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
            <el-table-column label='微信昵称' sortable="custom" prop='nick_name' align="left">
                <template slot-scope="scope">
                    <div class="flex_start_center">
                        <el-avatar :src="scope.row.icon"></el-avatar>
                        <span class="mg_0_10">{{ scope.row.nick_name}}</span>
                    </div>
                </template>
            </el-table-column>
            <el-table-column label='手机号' sortable="custom" prop='phone' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.phone}}</span>
                </template>
            </el-table-column>
            <el-table-column label='原始订单号' sortable="custom" prop='trade_no' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.trade_no}}</span>
                </template>
            </el-table-column>
            <el-table-column label='红包状态' sortable="custom" prop='status' align="center">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.status==0">未支付</el-tag>
                    <el-tag type="success" v-if="scope.row.status==1">已支付</el-tag>
                </template>
            </el-table-column>
            <el-table-column label='红包金额' sortable="custom" prop='bonus' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.bonus}}</span>
                </template>
            </el-table-column>
            <el-table-column label='实际支付金额' sortable="custom" prop='give_out_bonus' align="right">
                <template slot-scope="scope">
                    <span>{{ scope.row.give_out_bonus}}</span>
                </template>
            </el-table-column>
            <el-table-column label='支付红包时间' sortable="custom" prop='give_out_time' align="left">
                <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.give_out_time)}}</span>
                </template>
            </el-table-column>
            <el-table-column label='付款微信号' sortable="custom" prop='service_wechat_id' align="left">
                <template slot-scope="scope">
                    <span>{{ scope.row.service_wechat_id}}</span>
                </template>
            </el-table-column>

        </el-table>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-edit" :disabled="activeTableRow.status?true:false" @click.native="handleEdit(activeTableRow)">
                    <span>发放红包</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
        <el-dialog :title="type=='create'?'新增':'发放红包'" :visible.sync="dialogFormVisible" :append-to-body="true" width="30%">
            <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="130px" class="demo-ruleForm">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label='原始订单号' prop='trade_no'>
                            <el-input placeholder='原始订单号' v-trim v-model='formdata.trade_no'></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label='实际支付红包' prop='give_out_bonus'>
                            <el-input placeholder='实际支付红包' v-trim v-model='formdata.give_out_bonus'></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label='付款微信号' prop='service_wechat_id'>
                            <el-select placeholder="请选择付款微信号" v-trim v-model='formdata.service_wechat_id' style="width:85%;">
                                <el-option v-for="item in wechatList" :key="item.wechat_id" :label="item.wechat_id" :value="item.wechat_id">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取消</el-button>
                <el-button type="primary" @click="submitApply('ruleForm')">保存</el-button>
            </div>
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
</template>
<script>
import {
  GetRecordList,
  SaveRecord,
  GetServiceWechatList
} from "@/api/customer";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "crmPayment",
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
      wechatList: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {},
      rules: {
        trade_no: [
          { required: true, message: "请填写原始订单号", trigger: "change" }
        ],
        give_out_bonus: [
          { required: true, message: "请填写实际支付红包", trigger: "change" }
        ],
        service_wechat_id: [
          { required: true, message: "请选择付款微信号", trigger: "change" }
        ]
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
      GetRecordList(this.listQuery).then(response => {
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
      GetServiceWechatList().then(response => {
        if (response.data.res_status_code == 0) {
          this.wechatList = response.data.res_content;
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
    // 编辑
    handleEdit() {
      this.formdata = Object.assign({}, this.activeTableRow);
      this.dialogFormVisible = true;
      this.type = "edit";
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          let formdata = Object.assign({}, this.formdata);
          SaveRecord(formdata).then(response => {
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime
  }
};
//{"search":[{"type":"input","placeholder":"手机号","model":"phone","dataname":"","func":"","label":"","value":"","format":""}],"button":{"add":false,"delete":false,"edit":true},"table":[{"label":"微信昵称","prop":"nick_name","type":"text","content":"nick_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"手机号","prop":"phone","type":"text","content":"phone","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"订单号","prop":"order_no","type":"text","content":"order_no","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"订单号","placeholder":"订单号","model":"order_no","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"红包金额","prop":"bonus","type":"text","content":"bonus","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"订单号","placeholder":"订单号","model":"order_no","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"crmPayment","file":"customer","pagesize":"50","port":"GetRecordList","saveport":"SaveRecord","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

