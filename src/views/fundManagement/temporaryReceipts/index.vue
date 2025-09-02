<template>
  <div>
  <div class="app-container padding-10-container">
    <div v-if="multipleSelection.length === 0" class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item search mg_bom_20"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader" class="promotion-date">
          <el-date-picker
           v-model="receivablesTimeList"
            value-format="yyyy-MM-dd"
            type="daterange"
            style="width: 220px; vertical-align: middle; margin-bottom: 10px"
            range-separator="——"
            start-placeholder="交易日期起"
            end-placeholder="交易日期止"
            :clearable="false"
            @change="handleFilter"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-model="tmsClassification"
            class="filter-item wth_150"
            clearable
            collapse-tags
            filterable
            multiple
            placeholder="分类"
            @change="tmsClassificationHandle"
          >
            <el-option
              v-for="item in tmsBusinessTypeList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
          <el-select
            v-model="business_type"
            class="filter-item wth_150"
            clearable
            multiple
            collapse-tags
            filterable
            placeholder="业务类型"
          >
            <el-option
              v-for="item in businessTypeList"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
          <el-select
            v-model="listQuery.identify_status"
            class="filter-item wth_100"
            clearable
            filterable
            placeholder="识别状态"
          >
            <el-option
              v-for="item in baseInfo.income_identity_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.remit_claim_status"
            class="filter-item wth_100"
            clearable
            filterable
            placeholder="认领状态"
          >
            <el-option
              v-for="item in baseInfo.remit_claim_status_tms"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.nc_postdata_status"
            class="filter-item wth_100"
            clearable
            filterable
            disabled
            placeholder="推送状态"
          >
            <el-option
              v-for="item in baseInfo.nc_postdata_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-model="listQuery.process_status"
            class="filter-item wth_100"
            clearable
            filterable
            placeholder="处理状态"
          >
            <el-option
              v-for="item in baseInfo.receivables_process_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.receipts_order_no"
            class="filter-item wth_150"
            placeholder="流水号"
            clearable
            filterable
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.remark"
            class="filter-item wth_150"
            placeholder="摘要"
            clearable
            filterable
            @keyup.enter.native="handleFilter"
          />
          <el-checkbox
            :true-label="1"
            :false-label="0"
            v-model="listQuery.is_disabled"
            class="wth_180 filter-item"
            >只看暂收款</el-checkbox
          >
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            icon="el-icon-search"
            class="filter-item primary-btn hasIcon-btn"
            type="primary"
            @click="handleFilter"
          />
          <el-button
            class="filter-item hasIcon-btn"
            :loading="exportLoading"
            icon="el-icon-download"
            round
            @click="uploadHandle"
            >导出</el-button
          >
        </div>
        <div slot="searchList" class="filter-container">
          <el-form
            ref="searchForm"
            :model="listQuery"
            label-position="right"
            label-width="100px"
          >
            <el-row>
              <el-col :span="12">
                <el-form-item label="本方户名" prop="receivables_company">
                  <el-select
                    v-model.trim="listQuery.receivables_company"
                    class="filter-item w100"
                    clearable
                    filterable
                    remote
                    :remote-method="
                      (query) => {
                        remoteSource(query, 'receivables_company');
                      }
                    "
                    placeholder="选择本方户名"
                  >
                    <el-option
                      v-for="item in sourceObj['receivables_company']"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="本方开户行" prop="receivables_bank">
                  <el-select
                    v-model.trim="listQuery.receivables_bank"
                    class="filter-item w100"
                    clearable
                    filterable
                    remote
                    :remote-method="
                      (query) => {
                        remoteSource(query, 'receivables_bank');
                      }
                    "
                    placeholder="选择本方开户行"
                  >
                    <el-option
                      v-for="item in sourceObj['receivables_bank']"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="对方账号" prop="payer_no">
                  <el-input
                    v-trim
                    v-model="listQuery.payer_no"
                    class="filter-item w100"
                    placeholder="请输入对方账号"
                    clearable
                    filterable
                  />
                </el-form-item>
                <el-form-item label="单据号" prop="nc_postdata_no">
                  <el-input
                    v-trim
                    v-model="listQuery.nc_postdata_no"
                    class="filter-item w100"
                    placeholder="请输入单据号"
                    clearable
                    filterable
                  />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="本方账号" prop="receivables_bank_no">
                  <el-input
                    v-trim
                    v-model="listQuery.receivables_bank_no"
                    class="filter-item w100"
                    placeholder="请输入本方账号"
                    clearable
                    filterable
                  />
                </el-form-item>
                <el-form-item label="对方户名" prop="payer">
                  <el-select
                    v-model.trim="listQuery.payer"
                    class="filter-item w100"
                    clearable
                    filterable
                    remote
                    :remote-method="
                      (query) => {
                        remoteSource(query, 'payer');
                      }
                    "
                    placeholder="选择对方户名"
                  >
                    <el-option
                      v-for="item in sourceObj['payer']"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
                <el-form-item label="对方开户行" prop="payer_bank">
                  <el-select
                    v-model.trim="listQuery.payer_bank"
                    class="filter-item w100"
                    clearable
                    filterable
                    remote
                    :remote-method="
                      (query) => {
                        remoteSource(query, 'payer_bank');
                      }
                    "
                    placeholder="选择对方开户行"
                  >
                    <el-option
                      v-for="item in sourceObj['payer_bank']"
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
    </div>
    <!-- 表格 -->
    <el-row v-if="multipleSelection.length > 0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container"
          >已选择 {{ multipleSelection.length }} 项,合计金额{{
            total_amount
          }}</span
        >
        <div class="opr-button-container">
          <el-button round @click="pushNCHandle" :loading="pushLoaidng">推送NC</el-button>
        </div>
      </el-col>
    </el-row>
    <CommonTable
      ref="table"
      :height="height"
      :total="total"
      :list="list"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :selection="true"
      @refresh="getList"
      @rowClick="rowClick"
      @getSelectionData="SelectionChange"
      @rightMenuOperation="rightMenuOperation"
      @handleSelectionChangeAll="SelectionChange"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          :disabled="activeTableRow.process_status !== 0 && activeTableRow.process_status !== 2"
          icon="el-icon-view"
          @click.native="handleClaim(activeTableRow)"
        >
          <span>重新认领</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            :is-custom="true"
            :custom-data="customData"
            :is-low-code-type="true"
            title="操作日志"
            api-log-type="BusinessLog"
            show-type="text"
            type="receivables_records_tbl"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
    <BottomPopover
      v-if="visible"
      ref="BottomPopover"
      :visible.sync="visible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <div slot="header">
        <el-tabs
          v-trim
          v-model="activeTabName"
          class="topTab"
          type="border-card"
        >
          <el-tab-pane label="红冲日志" name="details" />
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper ladder-table">
        <CommonTable
          ref="commonTable"
          :total="0"
          :list="detailObj.list"
          :field-conf="detailObj.field_conf"
          :list-loading="detailObj.listLoading"
          :offset-y="clientHeight-80"
          :height="bottomPopoverHeight-30"
          @refresh="getDetailList"
        />
      </div>
    </BottomPopover>
    
    <!-- 认领弹框 -->
    <ClaimCom ref="ClaimCom"
      :id="id"
      :disTypes="disTypes"
      :detailObj="activeTableRow"
      @submit="getList" />
    <!-- 推送NC弹框 -->
    <el-dialog
      v-if="visibleNC"
      title="推送NC"
      :visible.sync="visibleNC"
      :close-on-click-modal="false"
      :append-to-body="true"
      width="20%"
      @close="closeModal"
    >
      <el-form ref="form" :model="formData" :rules="rules" label-width="0px">
        <el-form-item
          label="确认账期"
          label-width="80px"
          prop="accounting_period"
        >
          <el-date-picker
            v-model.trim="formData.accounting_period"
            type="date"
            placeholder="请选择"
            class="w100"
            clearable
            value-format="yyyy-MM-dd"
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="visibleNC = false">取 消</el-button>
        <el-button type="primary" :loading="saveLoading" @click="saveClickLook"
          >保存</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
        
<script>
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import waves from "@/directive/waves"; // Waves directive
import BottomPopover from "@/components/BottomPopover";
import ClaimCom from "@/views/finance/ReceivableRecords/components/ClaimCom";
import {
  GetDistinctData,
  GetTmsBusinessClassification,
} from "@/api/finance";
import { debounce } from "lodash";
import { GetBaseData } from "@/api/common";
import Log from "@/components/Log";
import getListUploadMinix from "@/utils/mixins/getListUploadMinix";  // 列表，导出，明细混入
import resizableTableMixin from '@/utils/resizableTableMixin'
import { GetTmsClassification,BatchWriteOffDataToNC } from "@/api/fundManagement";
export default {
  mixins: [getListUploadMinix,resizableTableMixin],
  data() {
    return {
      listQuery: {
        page_no: 1,
        page_size: 50,
        is_disabled: 1,
        nc_postdata_status: "1",
        receivables_time: "",
      },
      business_type: ["SK078"],
      tmsClassification:[],
      tmsBusinessTypeList: [],
      businessTypeList:[],
      receivablesTimeList: [],
      exportLoading: false,
      multipleSelection: [],
      activeTabName: "details",
      total: 0,
      list: [],
      listLoading: false,
      visible: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      field_conf: {},
      detailObj: {
        total: 0,
        field_conf: {},
        list: [],
        listLoading: false,
      },
      customData: { serviceCode: "doc", table: "receivables_records_tbl" },
      id: null,
      sourceObj: {},
      baseInfo: {},
      activeTableRow: {},
      total_amount: 0,
      saveLoading: false,
      pushLoaidng:false,
      visibleNC: false,
      formData: {},
      rules: {
        accounting_period: [
          {
            required: true,
            message: "请选择账期",
            trigger: ["blur", "change"],
          },
        ],
      },
      disTypes:''
    };
  },
  components: {
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    BottomPopover,
    ClaimCom,
    Log,
  },
  directives: {
    waves,
  },
  created() {
    this.getTimeInfo()
    this.getInfo();
    this.getList();
  },
  computed: {
    // 表格高度
    height() {
      return this.visible ? 'calc(100vh - ' + (this.bottomPopoverHeight + 200) + 'px)': this.tableHeight 
    }
  },
  methods: {
    /**
     * @description: 日期初始化
     */
    getTimeInfo(){
      // 需求描述：默认日期范围 本年度第一天 - 当前年月日
      // 初始化时间  开始时间 当前日期
      const today = new Date();
      const year = today.getFullYear();
      // 设置为当前年的第一天
      const firstDayOfYear = "01-01";
      const currentDay = today.getDate().toString().padStart(2, "0");
      const currentMonth = (today.getMonth() + 1).toString().padStart(2, "0");
      // 格式化日期
      const formattedFirstDayOfYear = `${year}-${firstDayOfYear}`;
      const formattedToday = `${year}-${currentMonth}-${currentDay}`;
      this.receivablesTimeList = [formattedFirstDayOfYear, formattedToday];
    },

    /**
     * @description: 高级搜索情况
     */
    clearQuery() {
      this.listQuery.receivables_company = "";
      this.listQuery.receivables_bank = "";
      this.listQuery.payer_no = "";
      this.listQuery.nc_postdata_no = "";
      this.listQuery.payer = "";
      this.listQuery.payer_bank = "";
      this.listQuery.receivables_bank_no = "";
    },

    /**
     * @description: 搜索
     */
    handleFilter() {
      this.getList();
      this.visible = false;
    },

    /**
     * @description: 搜索项级联  分类--业务分类
     */
    tmsClassificationHandle (val){
      const params = val.map(v =>v).join(',');
      GetTmsBusinessClassification({types:params}).then((response) => {
        if (response.data.res_status_code === "0") {
          this.business_type = []
          this.businessTypeList = response.data.res_content
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 初始化下拉数据
     */
    getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          "receivables_process_status,tms_claim_rule_tbl,tms_business_classification_rule_tbl,code_type,income_identity_status,nc_postdata_status,remit_claim_status_tms",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      })
      // 业务类型下拉数据源
      GetTmsBusinessClassification().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.businessTypeList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      })
      // 分类下拉数据源
      GetTmsClassification().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.tmsBusinessTypeList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      })
    },
    
    /**
     * @description: 店铺远程搜索
     * @param {String} 搜索项，对应下拉key
     * @return {*}
     */
    remoteSource(query, key) {
      if (query) {
        this.GetSourceList(query, key);
      } else {
        this.$set(this.sourceObj, key, []);
      }
    },

    GetSourceList: debounce(async function (query, key) {
      try {
        const res = await GetDistinctData({
          keywords: query || "",
          field: key,
        });
        if (+res.data.res_status_code === 0) {
          this.$set(this.sourceObj, key, res.data.res_content);
        } else {
          this.$message.error(res.data.res_message);
        }
      } catch(err){
          this.$message({
            type: 'error',
            message: '下拉数据源获取数据异常'
          })
        }
    }, 500),

    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    // 公共方法：构造分页查询参数
    buildPageQueryParams(listQuery) {
      listQuery.receivables_time_start = `${this.receivablesTimeList[0]} 00:00:00`;
      listQuery.receivables_time_end = `${this.receivablesTimeList[1]} 23:59:59`;
      listQuery.business_type = this.business_type.join(",");
      listQuery.tms_classification = this.tmsClassification.join(",");
      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no,
      };
      return {
        module: "nc",
        params: {
          docModel: "ReceivableRecords",
          queryName: "GetReClaimReceivableRecords",
          ...pageInfo,
          query: listQuery,
        },
      };
    },
    
   /**
     * @description: 多选数据
     * @param {Arrary} 多选数组
     * @return {*}
     */
    SelectionChange(data){
      this.multipleSelection = data;
      const total_amount = this.multipleSelection.reduce(
        (accumulator, currentValue) => accumulator + currentValue.amount,
        0
      );
      this.total_amount=total_amount.toFixed(2)
    },

    /**
     * @description: 右键操作
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },

    /**
     * @description: 关闭头部浮窗
     */
    closeFloatHeader() {
      this.multipleSelection = [];
      this.$refs.table.$emit("tableclearSelection", "");
    },

    /**
     * @description: 推送NC
     */
    pushNCHandle() {
      const status = this.multipleSelection.every((v) => v.process_status === 1);
      if (status) {
        // 选择的数据交易日期在本月，直接调用
        const dataTimeStatus = this.multipleSelection.every((v) => this.isCurrentMonth(v.receivables_time));
        if (dataTimeStatus) {
          // 直接调用推送NC的接口
          this.saveClickLook()
        }else {
          // 选择的数据交易日期跨月，弹出日期选择框
          this.visibleNC = true;
        }
      } else {
        this.$message({
          type: "error",
          message: "请选择处理中的数据推送NC",
        });
      }
    },

    /**
     * @description: 进行日期判断，选择的数据交易日期是否在本月
     */
    isCurrentMonth(dateString) {
      // 解析输入的日期字符串
      const date = new Date(dateString);
      const now = new Date();
      
      // 获取当前年份和月份
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth();
      
      // 获取目标日期的年份和月份
      const targetYear = date.getFullYear();
      const targetMonth = date.getMonth();
      
      return currentYear === targetYear && currentMonth === targetMonth;
    },

    /**
     * @description: 关闭推送NC弹框
     */
    closeModal() {
      this.visibleNC = false;
    },

    /**
     * @description: 确认账期弹框保存
     */
    saveClickLook() {
      const ids = this.multipleSelection.map((v) => v.id);
      const params = { 
        ids,
        date: this.formData.accounting_period
      };
      this.saveLoading = true;
      this.pushLoaidng = true
      BatchWriteOffDataToNC(params)
        .then((res) => {
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: "success",
              message: "推送成功",
            });
            this.visibleNC = false;
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
          }
        })
        .finally(() => {
          this.saveLoading = false;
          this.pushLoaidng = false
        });
    },

    /**
     * @description: 重新认领弹框
     */
    handleClaim(row) {
      this.id = row.id;
      this.disTypes = "temporaryReceipts";
      this.$nextTick(() => {
        this.$refs.ClaimCom.openHandle();
      });
    },

    /**
     * @description: 行点击，获取明细
     */
    rowClick(childProps) {
      this.visible = true;
      const { row } = childProps;
      this.getDetailList(row);
    },

    // 公共方法：构造分页查询参数
    buildDetailParams(row) {
      const params = {
        DocModel: "ReceivableRecords",
        queryName: "GetReClaimReceivableRecordsDetail",
        page_size: 100,
        page_no: 1,
        Query: {
          id: row.id
        }
      }
      return {
        module: 'nc',
        params: { ...params }
      }
    }
  },
};
</script>
