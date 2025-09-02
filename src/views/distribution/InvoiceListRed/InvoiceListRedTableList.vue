<template>
  <div>
    <!-- 发票列表【开红票相关】 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch
          ref="advancedSearch"
          class="filter-item"
          @clearQuery="clearQuery"
        >
          <div slot="searchHeader">
            <el-input
              v-trim
              v-model="listQuery.bill_No"
              placeholder="申请单号"
              clearable
              filterable
              class="filter-item"
              style="width: 140px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.trade_no"
              placeholder="订单号"
              clearable
              filterable
              class="filter-item"
              style="width: 120px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.invoice_no"
              placeholder="发票号码"
              clearable
              filterable
              class="filter-item"
              style="width: 120px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.red_invoice_code"
              placeholder="对应红票发票号码"
              clearable
              filterable
              class="filter-item"
              style="width: 140px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim
              v-model="listQuery.head_name"
              placeholder="发票抬头"
              clearable
              filterable
              class="filter-item"
              style="width: 120px"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-model="listQuery.provider_company_code"
              filterable
              clearable
              placeholder="销方"
              style="width: 160px"
              class="filter-item"
            >
              <el-option
                v-for="item in ProviderList"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>

            <el-select
              v-model="listQuery.invoice_type"
              filterable
              clearable
              placeholder="发票类型"
              style="width: 150px;"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-select
              v-model="listQuery.red_rush"
              filterable
              clearable
              placeholder="业务类型"
              style="width: 150px;"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_red_rush"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-select
              v-model="listQuery.invoice_from"
              filterable
              clearable
              placeholder="业务模块"
              style="width: 120px;"
              class="filter-item"
            >
              <el-option
                v-for="item in baseInfo.source_order_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>

            <el-date-picker
              v-model="listQuery.start_time"
              value-format="yyyy-MM-dd 00:00:00"
              style="width: 130px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="发票时间开始"
              @keyup.enter.native="handleFilter"
              required
              :picker-options="{
                disabledDate: time => {
                  return time.getTime() > dayjs(listQuery.end_time).valueOf();
                }
              }"
            />

            <el-date-picker
              v-model="listQuery.end_time"
              value-format="yyyy-MM-dd 23:59:59"
              style="width: 130px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="发票时间结束"
              @keyup.enter.native="handleFilter"
              required
              :picker-options="{
                disabledDate: time => {
                  return time.getTime() < dayjs(listQuery.start_time).valueOf();
                }
              }"
            />
          </div>
          <div slot="searchButton">
            <el-button
              v-waves
              type="primary"
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              style="margin-left: 5px"
              @click="handleFilter"
            />
            <el-button
              v-waves
              :loading="exportFlag"
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-download"
              @click="handleExport()"
              >导出</el-button
            >
          </div>
          <div slot="searchList" class="filter-container">
            <el-form
              ref="searchForm"
              :model="listQuery"
              label-position="right"
              label-width="120px"
            >
              <el-row>
                <el-col :span="12">
                  <el-form-item label="待红冲/作废状态" prop="asn_stockin_no">
                    <el-select
                      v-model="listQuery.is_need_cancle"
                      filterable
                      clearable
                      placeholder="待红冲/作废状态"
                      style="width: 130px;"
                      class="filter-item"
                    >
                      <el-option
                        v-for="item in baseInfo.invoice_is_need_cancle"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </AdvancedSearch>
        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="tableHeight"
          style="padding-top: 10px"
          @rightMenuOperation="rightMenuOperation"
          @refresh="getList"
        />
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item
              size="mini"
              icon="el-icon-view"
              @click.native="handleOpenDetail(activeTableRow)"
            >
              <span>查看详情</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="+activeTableRow.red_rush === 0"
              size="mini"
              icon="el-icon-s-promotion"
              @click.native="
                handleInvoiceRedRush(activeTableRow, { operation_type: '2' })
              "
            >
              <span>整单红冲</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="+activeTableRow.red_rush === 0"
              size="mini"
              icon="el-icon-s-promotion"
              @click.native="
                handleReturnRedRush(activeTableRow, { operation_type: '2' })
              "
            >
              <span>退货部分红冲</span>
            </el-dropdown-item>
            <el-dropdown-item
              v-if="cancelStatus"
              size="mini"
              icon="el-icon-delete"
              @click.native="
                handleInvoiceRedRush(activeTableRow, { operation_type: '1' })
              "
            >
              <span>作废</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Apis from "@/api/commonPage/commonList.js";
import Contextmenu from "@/components/Contextmenu";
import { GetBaseData } from "@/api/common";
import { exportBlob } from "@/utils/index";
import resizableTableMixin from "@/utils/resizableTableMixin";

import {
  GetProviders, // 销方
  CreateCheck
} from "@/api/distributionStatement/distributionStatementTableList";
import waves from "@/directive/waves"; // Waves directive
import dayjs from "dayjs";
export default {
  name: "InvoiceListRedTableList",
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        start_time: dayjs()
          .subtract(30, "day")
          .format("YYYY-MM-DD 00:00:00"),
        end_time: dayjs().format("YYYY-MM-DD 23:59:59")
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {},
      ProviderList: [],
      exportFlag: false,
      rules: {
        start_time: [
          { required: true, message: "请选择开始时间", trigger: "change" }
        ],
        end_time: [
          { required: true, message: "请选择结束时间", trigger: "change" }
        ]
      }
    };
  },
  computed: {
    cancelStatus() {
      return (
        this.activeTableRow.is_can_red === 1 &&
        (this.activeTableRow.invoice_type === 1 ||
          this.activeTableRow.invoice_type === 2)
      );
    }
  },
  watch: {
    // 监测变化
  },
  created() {},

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo();
    this.getList();
    this.$nextTick(() => {
      this.resizeTable();
    });
    // 监听窗口调整大小事件
    window.addEventListener("resize", this.resizeTable);
  },
  updated() {
    // 页面更新时干些事情
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener("resize", this.resizeTable);
  },
  activated() {
    // 进入缓存页面时，重新计算表格高度
    if (this.oldHeight) return;
    this.$nextTick(() => {
      this.resizeTable();
    });
  },
  methods: {
    dayjs,
    // 方法
    exportBlob,
    /**
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      if (!this.listQuery.start_time || !this.listQuery.end_time) {
        this.$message.warning("请选择开始时间和结束时间");
        return;
      }

      this.listQuery.page_no = 1;
      this.getList();
    },

    getList() {
      this.listLoading = true;
      const { page_size, page_no, ...Query } = this.listQuery;
      const PageInfo = {
        page_size,
        page_no
      };
      const paramsObj = {
        module: "invoice",
        params: {
          DocModel: "ErpaInvoiceApplication",
          queryName: "ErpaCustomerInvoiceCodeList",
          Query,
          ...PageInfo
        }
      };
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code === "0") {
          const list = res.data.res_content.data_list;
          this.list = list;
          this.field_conf = res.data.res_content.field_conf;
          this.total = res.data.res_content.total_count;
        } else {
          this.$message.error(res.data.res_message);
        }
      });
    },

    clearQuery() {
      this.$refs["searchForm"].resetFields();
    },

    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      const backPath = "invoiceListRedTableList";
      const { t: parentT } = this.$route.query;
      const query = {
        id: obj.id,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 查看
        parent_t: parentT,
        backPath
      };
      const path = obj.isPartial ? "ReturnPartialRedemptionDetails" : "viewInvoiceListRedDetail"
      this.$router.push({ path, query });
    },

    /**
     * @description: 校验单据
     * @param {*} ids
     * @param {*} isOffline
     * @return {*}
     */
    async CreateCheck(id, invoiceFrom) {
      return await CreateCheck({ id, ...invoiceFrom }).then(res => {
        if (res.data.res_status_code !== "0") {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
        return +res.data.res_status_code;
      });
    },

    /**
     * @description: 发票红冲
     * @return {*}
     */
    async handleInvoiceRedRush(obj, options) {
      const { operation_type } = options;
      const checkLinkResult = await this.CreateCheck(obj.id, {
        invoiceFrom: "HP"
      }); // 校验
      const currentTime = Date.now();

      const query = {
        id: obj.id,
        t: currentTime,
        parent_t: this.$route.query.t,
        invoice_type: "003", // 发票来源（HP）
        operation_type, // 操作类型 1、红票 作废（当月发票） 2、红票 红冲（跨月发票）
        backPath: "invoiceListRedTableList",
        IsPartial: true
      };

      if (checkLinkResult < 1) {
        this.$router.push({ path: "createInvoiceListRed", query });
      }
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    async getInfo() {
      GetBaseData({
        codetypes:
          "erpa_customer_invoice_type,erpa_customer_invoice_red_rush,source_order_type,invoice_is_need_cancle"
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });

      // 销方主体下拉
      const res = await GetProviders();
      this.ProviderList =
        res.data.res_status_code === "0" ? res.data.res_content : [];
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation({ row: tableRow, column, event }) {
      this.$refs.menu.openMenu(tableRow, column, event);
      this.activeTableRow = tableRow;
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    async handleExport() {
      this.exportFlag = true;
      const { page_size, page_no, ...Query } = this.listQuery;
      const PageInfo = {
        page_size,
        page_no
      };
      const paramsObj = {
        module: "invoice",
        params: {
          DocModel: "ErpaInvoiceApplication",
          queryName: "ErpaCustomerInvoiceCodeList",
          Query,
          ...PageInfo
        }
      };
      try {
        const res = await Apis.ExportDocumentList(paramsObj);
        this.exportFlag = false;
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: "error",
            message: res.data.res_message,
            duration: "1000"
          });
        } else {
          this.exportBlob(res);
        }
      } catch (err) {
        console.log(err);
      }
    },

    /**
     * @description: 退货部分红冲
     * @param {*} obj
     * @param {*} options
     * @return {*}
     */
    async handleReturnRedRush(obj, options) {
      const { operation_type } = options;
      const checkLinkResult = await this.CreateCheck(obj.id, {
        invoiceFrom: "HP"
      }); // 校验
      const currentTime = Date.now();

      const query = {
        id: obj.id,
        t: currentTime,
        parent_t: this.$route.query.t,
        invoice_type: "003", // 发票来源（HP）
        operation_type, // 操作类型 1、红票 作废（当月发票） 2、红票 红冲（跨月发票）
        backPath: "invoiceListRedTableList",
        IsPartial: true
      };

      if (checkLinkResult < 1) {
        this.$router.push({ path: "ReturnPartialRedemptionDetails", query });
      }
    },

    async validateTable() {
      const valid = await this.$refs.plxTable.validate(true);
      return !valid;
    }
  }
};
</script>
<style scoped lang="scss"></style>
