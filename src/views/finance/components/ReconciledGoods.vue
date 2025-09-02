<template>
  <!-- 已对账商品 -->
  <div class="container">
    <div class="filter-container">
      <AdvancedSearch
        class="filter-item"
        ref="advancedSearch"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <span class="filter-item date-picker-smaller">
            <el-date-picker
              v-trim v-model="listQuery.year_month"
              type="month"
              value-format="yyyy-MM"
              format="yyyy-MM"
              placeholder="结算账期"
              style="width: 210px;"
            >
            </el-date-picker>
          </span>
          <el-select
            placeholder="结算店铺"
            v-trim v-model="listQuery.shop_no"
            class="filter-item"
            clearable
            multiple
            collapse-tags
            style="width: 230px;"
            @keyup.enter.native="handleFilter"
            filterable
          >
            <el-option
              v-for="item in shopList"
              :key="item.shop_no"
              :label="item.shop_name"
              :value="item.shop_no"
            />
          </el-select>
          <el-input
            placeholder="商品编码"
            v-trim v-model="listQuery.goods_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="商品名称"
            v-trim v-model="listQuery.goods_name"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="JY单号"
            v-trim v-model="listQuery.trade_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            placeholder="原始单号"
            v-trim v-model="listQuery.source_no"
            clearable
            filterable
            class="filter-item"
            style="width: 210px;"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            :loading='listLoading'
            @click="handleFilter"
          ></el-button>
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            @click="handleBatch"
            >批量指定账期</el-button
          >
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-download"
            :loading='downLoading'
            @click="handleDownload"
            >导出</el-button
          >
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="出库时间" prop="consign_time" label-width="80px">
                  <el-date-picker
                    v-trim v-model="listQuery.consign_time"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  label="退款成功时间"
                  prop="refund_successful_time"
                >
                  <el-date-picker
                    v-trim v-model="listQuery.refund_successful_time"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                  >
                  </el-date-picker>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="退款阶段" prop="return_stage" label-width="80px">
                  <el-select
                    v-trim v-model="listQuery.return_stage"
                    class="filter-item"
                    clearable
                    style="width: 337px;"
                    placeholder="退款阶段"
                    @keyup.enter.native="handleFilter"
                    filterable
                  >
                    <el-option
                      v-for="item in refund_stageList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="退款类型" prop="refund_type">
                  <el-select
                    v-trim v-model="listQuery.refund_type"
                    class="filter-item"
                    clearable
                    style="width: 337px;"
                    placeholder="退款类型"
                    @keyup.enter.native="handleFilter"
                    filterable
                  >
                    <el-option
                      v-for="item in goods_rejectedList"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    >
                    </el-option>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      :list="list"
      :total="total"
      :fieldConf="fieldConf"
      :listLoading="listLoading"
      :listQuery="listQuery"
      height="72vh"
      :selection="true"
      @getSelectionData="getSelectionData"
      :selectInit="selectInit"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @selectChange="selectChange"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-view"
          @click.native="handleLook(activeTableRow)"
        >
          <span>指定账期</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            title="操作日志"
            showType="text"
            type="bcst_grouping_unit_tbl"
            :id="activeTableRow.id"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      title="title"
      v-if="dialogAccountVisible"
      :visible.sync="dialogAccountVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="600px"
    >
      <div slot="title">
        <span v-if="type == 'specify'">选择结算账期</span>
        <span v-else>
          批量指定结算账期(已选数量<span style="color:#8bc74f">{{ multipleSelection.length > 0 ? multipleSelection.length : 0 }}</span>)
        </span>
      </div>
      <el-form
        ref="accountPeriodForm"
        :model="formdata"
        label-position="right"
        label-width="110px"
        :rules="rules"
      >
        <el-form-item label="选择结算账期" prop="year_month">
          <el-date-picker
            v-trim v-model="formdata.year_month"
            type="month"
            value-format="yyyy-MM"
            format="yyyy-MM"
            placeholder="选择结算账期"
            style="width: 100%;"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="备注" prop="cs_remark">
          <el-input
            v-trim v-model="formdata.cs_remark"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 6 }"
            resize="none"
            placeholder="请输入内容"
          >
          </el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button v-waves @click="dialogAccountVisible = false">取消</el-button>
        <el-button
          v-waves
          type="primary"
          :loading="customerAuditLoading"
          @click="handleSure(activeTableRow)"
          >确认</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import Contextmenu from "@/components/Contextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import OperationLog from "@/components/OperationLog"; // 操作日志
import Log from "@/components/Log";
import waves from "@/directive/waves"; // Waves directive
import CommonTable from "@/components/CommonTable";
import {
  GetBaseDataByCodetype, // 公用接口
  GetShopByClearingShop
} from "@/api/common";
import { GetReconciledProduct, ExportByMonth } from "@/api/finance";
import { parseTime, deepClone } from "@/utils/index";
export default {
  name: "ReconciledGoods",
  components: {
    Contextmenu,
    AdvancedSearch,
    OperationLog, // 操作日志
    Log,
    CommonTable
  },
  directives: {
    waves
  },
  data() {
    return {
      total: 0,
      activeTableRow: {},
      list: [], // 列表数据
      listLoading: false, //加载loading
      tableListQuery: {},
      listQuery: {
        page_size: 10,
        page_no: 1,
        order_by: "",
        direction: "",
        shop_no: ["059"],
        year_month: parseTime(new Date(new Date().getFullYear(),new Date().getMonth()-1),"{y}-{m}")
      }, //搜索条件
      fieldConf: {},
      shopList: [],
      refund_stageList: [],
      goods_rejectedList: [],
      dialogAccountVisible: false,
      type: "batch",
      formdata: {
        year_month: "",
        cs_remark: ""
      },
      customerAuditLoading: false,
      rules: {
        year_month: [
          { required: true, message: "请选择日期", trigger: "change" }
        ]
      },
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      downLoading:false
    };
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods: {
    parseTime,
    deepClone,
    getList(data = {}) {
      data.tableListQuery?this.tableListQuery = data.tableListQuery:''
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      this.listQuery['shop_no'] && (listQuery['shop_no'] = this.listQuery['shop_no'].join(','));
      GetReconciledProduct({ ...listQuery, ...this.tableListQuery }).then(
        response => {
          this.listLoading = false;
          if (response.data.res_status_code == 0) {
            this.list = response.data.res_content.data_list;
            this.total = response.data.res_content.total_count;
            this.fieldConf = response.data.res_content.field_conf;
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0;
            }
          } else {
            return this.$message({
              type: "error",
              message: response.data.res_message
            });
          }
        }
      );
    },
    // 公用相同请求下拉
    handleGetBaseData(str, obj) {
      GetBaseDataByCodetype({ codetype: str }).then(res => {
        if (res.data.res_status_code == 0) {
          this[obj] = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getInfo() {
      // 结算店铺
      GetShopByClearingShop({
        shop_type: "Cshop,Tmall",
        is_use: true,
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
      // 退款阶段
      this.handleGetBaseData("refund_stage", "refund_stageList");
      // 退款类型
      this.handleGetBaseData("goods_rejected", "goods_rejectedList");
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    // 导出
    handleDownload() {
      this.downLoading = true
      let listQuery = Object.assign({}, this.listQuery);
      this.listQuery['shop_no'] && (listQuery['shop_no'] = this.listQuery['shop_no'].join(','));
      GetReconciledProduct({
        ...listQuery,
        ...this.tableListQuery,
        export: 1
      }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
        this.downLoading = false
      });
    },
    handleLook(row) {
      this.type = "specify";
      this.dialogAccountVisible = true;
      this.formdata = {};
    },
    handleBatch() {
      this.type = "batch";
      if (this.multipleSelection.length <= 0) {
        this.$message.warning("请先选择");
        return;
      }
      this.dialogAccountVisible = true;
      this.formdata = {};
    },
    handleSure() {
      this.$refs["accountPeriodForm"].validate(valid => {
        if (valid) {
          this.customerAuditLoading = true;
          // AddProvider(this.formdata).then(res => {
          //   if (res.data.res_status_code == 0) {
          //     this.$message({
          //       type: "success",
          //       message: "保存成功！"
          //     });
          //     this.dialogAccountVisible = false;
          //     this.getList();
          //   } else {
          //     this.$message({
          //       type: "error",
          //       message: res.data.res_message
          //     });
          //   }
          // });
        } else {
          return false;
        }
        this.customerAuditLoading = false;
      });
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event); // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row;
    },
    handleSelectionChangeAll(data) {
      //   console.log(data);
    },
    selectInit(row, index) {
      return true;
    },
    getSelectionData(data) {
      let cpData = [];
      cpData = deepClone(data);
      this.multipleSelection = [];
      this.multipleSelection.push(...cpData);
    },
    selectChange() {}
  }
};
</script>

<style lang="scss" scoped>
.container {
  padding-top: 10px;
}
/deep/ {
  .el-date-editor--daterange.el-input__inner {
    width: 337px;
  }
  .el-date-editor .el-range-separator {
    width: 8%;
  }
}
</style>
