<template>
  <div class="stay-open-invoice">
    <div class="filter-container">
      <el-select v-trim v-model='listQuery.shop_name' clearable filterable placeholder='店铺名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in shop_list" :key="index" :label="item.shop_name" :value="item.shop_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.company_name' clearable filterable placeholder='单位名称' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in compay_list" :key="index" :label="item.company_name" :value="item.company_name">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.phone' clearable filterable placeholder='收件人电话' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in phone_list" :key="index" :label="item.phone" :value="item.phone">
        </el-option>
      </el-select>
      <el-select v-trim v-model='listQuery.account_type' clearable filterable placeholder='帐户来源' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="(item,index) in account_type_list" :key="index" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @sort-change="sortChange" style="width: 100%;" :height="height-summaryHeight" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle" :summary-method="getSummaries" :show-summary="summary" >
      <el-table-column label='申请时间' sortable="custom" prop='create_time' align="center" :formatter="parseTime" width="100px">
      </el-table-column>
      <el-table-column label='申请人' sortable="custom" prop='apply_user_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.apply_user_name}}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='所属部门' sortable="custom" prop='department_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.department_name}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label='账户来源' sortable="custom" prop='account_type' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.account_type | getaccount_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='店铺名称' sortable="custom" prop='shop_name' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='订单编号/收款单单号' width="200px" sortable="custom" prop='trade_no' align="center" :show-overflow-tooltip="true">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label='发票种类' sortable="custom" prop='invoice_type' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_type | getinvoice_type}}</span>
        </template>
      </el-table-column>
      <el-table-column label='单位名称' sortable="custom" prop='company_name' align="center" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.company_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='地址、电话' sortable="custom" align="center" :show-overflow-tooltip="true" width="130px">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_address }}<br>{{scope.row.phone}}</span>
        </template>
      </el-table-column>
      <el-table-column label='纳税人识别号' sortable="custom" prop='taxpayer_identifier' align="center" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.taxpayer_identifier}}</span>
        </template>
      </el-table-column>
      <el-table-column label='开户行及账户' sortable="custom" align="center" :show-overflow-tooltip="true" width="160px">
        <template slot-scope="scope">
          <span>{{ scope.row.bank}}<br>{{scope.row.account}}</span>
        </template>
      </el-table-column>
      <el-table-column label='申请金额' sortable="custom" prop='trade_amount' align="center" width="100px">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_amount}}</span>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' align="center" :show-overflow-tooltip="true" width="150px">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='下载明细' sortable="custom" prop='file_address' align="center" width="100px">
        <template slot-scope="scope">
          <a :href="scope.row.file_address" style=""><svg-icon class-name="link" icon-class="link" /> 点击下载</a>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-close"
          @click.native="handleRejectBtn(activeTableRow)"
        >
          <span>驳回</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleSetBtn(activeTableRow)"
        >
          <span>设置已开票</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog title="驳回原因" :visible.sync="dialogVisible" width="600px" :append-to-body="true">
      <el-form class="ruleForm" :model="ruleForm" ref="ruleForm" :rules="rules" label-position="right">
        <el-form-item label="驳回原因" prop="reject_remark" label-width="80px">
          <el-input
            type="textarea"
            :rows="3"
            placeholder="请输入驳回原因"
            v-trim v-model="ruleForm.reject_remark">
          </el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSubmit">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import * as distribution from "@/api/distribution";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination";
import Contextmenu from "@/components/Contextmenu";
export default {
  name: "StayOpenInvoiceDisp",
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
    type: Number
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      dialogVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        shop_name: "", // 店铺名称 
        company_name:"", // 单位名称
        phone: "", // 收件人电话
        applicate_user_id: "", // 申请人
        invoice_status: "01", // 待开票
        account_type: ""
      }, //搜索条件
      list: [], 
      compay_list: [],
      phone_list: [],
      companyname_list: [],
      shop_list: [],
      account_type_list: [{label: "分销", value: "0"}, {label: "代发", value: "1"}, {label: "小程序", value: "2"}],
      ruleForm: {
        id: "",
        reject_remark: ""
      },
      rules: {
        reject_remark: [{ required: true, message: "请输入驳回原因", trigger: "blur" }],
      },
      summary: false,
      summaryHeight: 0
    };
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
 },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true;
      distribution.GetApplicateInvoice(this.listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          if (this.$refs.table) { 
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
          this.$nextTick(() => {
            this.summary = true;
            this.summaryHeight=1;
            this.$refs.table.doLayout();
          })
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      distribution.GetCompanyName().then(res => { // 店铺名称
        if (res.data.res_status_code == 0) {
          this.compay_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      distribution.GetReceiverPhone().then(res => { // 收件人电话
        if (res.data.res_status_code == 0) {
          this.phone_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      distribution.GetShopName().then(res => { // 店铺名称
        if (res.data.res_status_code == 0) {
          this.shop_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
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
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    },
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values['trade_amount'] = data.map(item => Number(item['trade_amount']));
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '单页合计：';
          return;
        }
        switch (column.property) {
          case 'trade_amount':
            sums[index] = this.sum(values['trade_amount']);
            sums[index] = this.amountFormat(sums[index]);
            break;

          default:
            sums[index] = "";
            break;
        }
      })
      return sums;
    },
    amountFormat,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime(row, column) {
      if (column.property == 'create_time') return parseTime(row.create_time);
    },
    handleRejectBtn(row) { // 驳回
      this.ruleForm.id = row.id;
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["ruleForm"].resetFields();
      })
    },
    handleSubmit() { // 确认驳回
      distribution.SetRejectInvoiceStatus(this.ruleForm).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "驳回成功"
          });
          this.dialogVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
    },
    handleSetBtn(row) {
      this.$confirm("确定设置已开票?", "提示", {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        distribution.OpenSendMessageToUser({id:row.id}).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "设置成功"
            });
            this.getList();
            this.$parent.$refs['HasOpenInvoiceDisp'].getList()
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        })
      }).catch(() => {})
    }
  },
  filters: {
    getinvoice_type(val) {
      return val === "01" ? "增值税普通发票" : "增值税专用发票"
    },
    getaccount_type(val) {
      switch(val) {
        case "0":
          val = "分销"
        break
        case "1":
         val = "代发"
        break
        case "2":
         val = "小程序"
        break
      }
      return val;
    }
  }
};
</script>

<style lang="scss" scoped>
.footer-wrapper {
  text-align: right;
}
</style>
