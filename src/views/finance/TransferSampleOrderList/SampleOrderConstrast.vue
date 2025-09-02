<!-- 样品单处理 -->
<template>
  <div class="app-tab-container">
    <div class="filter-container">
      <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery" :isShowMore="false">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="请选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
          <el-input placeholder='旺店通单号' v-trim v-model='listQuery.trade_no' clearable filterable style="width: 130px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='原始单号' v-trim v-model='listQuery.tid' clearable filterable style="width: 130px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='转ERP下单旺店通单号' v-trim v-model='listQuery.turn_trade_no' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input placeholder='转ERP下单原始单号' v-trim v-model='listQuery.trun_tid' clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <span class="filter-item">
            <el-date-picker style="width: 180px;" v-trim v-model="listQuery.clearing_month" type="month" placeholder="结算账期" value-format="yyyy-MM" @keyup.enter.native="handleFilter">
            </el-date-picker>
          </span>
           <span class="filter-item">
            <el-date-picker style="width: 180px;" v-trim v-model="listQuery.import_month" type="month" placeholder="导入账期" value-format="yyyy-MM" @keyup.enter.native="handleFilter">
            </el-date-picker>
          </span>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"></el-button>
            <el-button v-waves class="filter-item" type="primary" @click="handleImport">
              <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
            </el-button>
            <el-button class="filter-item" icon="el-icon-download" type="primary" @click="handleExport">导出</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="commonTable" :listQuery="listQuery" :total="total" :list="list" :offsetY="80" height="72vh" :fieldConf="field_conf" :listLoading="listLoading" :selection="false" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="company_fund_account" slot-scope="scope">
        <div v-if="scope.row.company_fund_account_company_body">账户名: {{ scope.row.company_fund_account_company_body }}</div>
        <div v-if="scope.row.company_fund_account_account_no">账户: {{ scope.row.company_fund_account_account_no }}</div>
        <div v-if="scope.row.company_fund_account_bank_name">开户行: {{ scope.row.company_fund_account_bank_name }}</div>
      </template>
      <template slot="cost_type" slot-scope="scope">
        <div>{{ scope.row.charge_status }}</div>
        <div>（{{ scope.row.payment_status }}）</div>
      </template>
    </CommonTable>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
      </div>
    </Contextmenu>
    <!-- 导入 -->
    <el-dialog title="账单导入" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="uploadSend" :model="formdata" :rules="formRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <!-- <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>通用模板</a> -->
          <TemplateLink v-if="dialogUploadVisible" templateCode="transfer_sample_import" />
        </el-form-item>
        <el-form-item label="选择结算账期" prop="Import_month">
          <el-date-picker style="width: 200px;" v-trim v-model="formdata.Import_month" value-format="yyyy-MM" type="month" placeholder="选择月">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile :files="formdata.file_path" id="logo" :acceptedFiles="'.xlsx,'" :maxFiles="1" :disabled='true' @changeFile="changeFile"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()" :loading="btnLoading">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import TemplateLink from "@/components/UploadTemplate/link";
import {
  GetSampleOrderContrast,
  ImportTurnSampleOrder
} from "@/api/onlineCelebrity/transferSampleOrderList";
import { GetShopByClearingShop } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import UploadFile from "@/components/UploadFile";
import _ from "lodash";
export default {
  name: "SampleOrderConstrast",
  components: {
    Pagination,
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    UploadFile,
    TemplateLink
  },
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
      field_conf: {},
      type: "create",
      dialogUploadVisible: false,
      formdata: {
        Import_month: "",
        file_path: ""
      },
      formRules: {
        Import_month: [
          { required: true, message: "请选择月份", trigger: "blur" }
        ],
        file_path: [
          { required: true, message: "请上传文件", trigger: "change" }
        ]
      },
      exampleFile:
        "/erpapi/Uploads/20210324/原单转ERP样品下单订单对应关系报表1_a005a73b-f571-4f4e-864f-cbdb45ed4045.xlsx",
      btnLoading: false,
      shopList: []
    };
  },
  mounted() {
    this.$refs.commonTable.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {
      } else {
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      this.initListQuery();
      GetSampleOrderContrast(this.listQuery).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.field_conf = response.data.res_content.field_conf;
          this.total = response.data.res_content.total_count;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
            duration: "5000"
          });
        }
      });
    },
    getInfo() {
      GetShopByClearingShop({
        shop_type: "Cshop,Tmall",
        realizable_method: -1
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    // 导入button
    async handleImport() {
      this.dialogUploadVisible = true;
      this.btnLoading = false;
      await this.$nextTick();
      this.$refs.uploadSend.resetFields();
    },
    changeFile(i) {
      this.formdata.file_path = i;
    },
    // 提交导入
    submitFile() {
      this.$refs["uploadSend"].validate(valid => {
        if (valid) {
          this.btnLoading = true;
          ImportTurnSampleOrder(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "导入成功"
              });
              this.getInfo();
              this.getList();
              this.dialogUploadVisible = false;
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
            this.btnLoading = false;
          });
        } else {
          return false;
        }
      });
    },
    handleExport() {
      this.initListQuery();
      GetSampleOrderContrast({ ...this.listQuery, export: 1 }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            let a = document.createElement("a");
            a.setAttribute("download", "");
            a.setAttribute("href", response.data.res_content);
            a.click();
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
              duration: "5000"
            });
          }
        }
      );
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    // 右键
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime
  }
};
</script>

