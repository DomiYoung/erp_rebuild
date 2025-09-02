<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-select
            v-model="listQuery.shop_no"
            :remote-method="
              (query) => {
                remoteMethod(query, 'GetShopListForRemote', 'shopList');
              }
            "
            filterable
            remote
            clearable
            placeholder="请选择店铺"
            class="filter-item"
          >
            <el-option
              v-for="item in shopList"
              :key="item.strValue"
              :label="item.strKey"
              :value="item.strValue"
            />
          </el-select>
          <el-select v-model="listQuery.company_code" clearable filterable placeholder="请选择主体" class="filter-item">
            <el-option v-for="item in companyList" :key="item.code" :label="item.name" :value="item.code"/>
          </el-select>
          <el-input v-model="listQuery.user_id" class="filter-item wth_180" clearable placeholder="请输入支付宝账号" />
          <el-input v-model="listQuery.mch_id" class="filter-item wth_180" clearable placeholder="请输入商户号" />
          <el-select v-model="listQuery.action_flag" clearable filterable placeholder="请选择状态" class="filter-item">
            <el-option v-for="item in baseInfo.action_flag" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton" >
            <el-button v-waves class="filter-item primary-btn hasIcon-btn" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <div>
              <el-button v-waves  class="filter-item primary-btn hasIcon-btn" icon="el-icon-plus" round
            type="primary" @click="handleCreate()">新增</el-button>
            <el-button v-waves :loading="exportLoading" class="filter-item hasIcon-btn"
            round
            type="default"
            icon="el-icon-download" @click="uploadHandle()">导出</el-button>
            </div>

          </div>
      </AdvancedSearch>
    </div>
    <!-- 表格 -->
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      :height="tableHeight"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDisabled">
          <span>{{activeTableRow.action_flag ? '禁用' : '启用'}}</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增弹框 -->
    <addAccountCom ref="addAccountCom" :operationType="operationType" :detailObj="detailObj" @submit="submitHandle"/>
  </div>
</template>

<script>
import { debounce } from "lodash";
import AdvancedSearch from "@/components/AdvancedSearch";
import CommonTable from "@/components/CommonTable";
import Contextmenu from "@/components/Contextmenu";
import { GetBaseData } from "@/api/common";
import { EexcuteDataSource } from "@/api/system";
import resizableTableMixin from "@/utils/resizableTableMixin";
import addAccountCom from "./components/addAccountCom";
import { GetCompanyList } from "@/api/distributionStatement/distributionStatementTableList";
import getListUploadMinix from "@/utils/mixins/getListUploadMinix";
import { exportBlob } from "@/utils/index";
import waves from "@/directive/waves"; // Waves directive
import FormApis from "@/api/commonPage/commonForm.js";
export default {
  name: "AlipayAccountConfiguration",
  directives: {
    waves,
  },
  components: {
    CommonTable,
    AdvancedSearch,
    Contextmenu,
    addAccountCom,
  },
  mixins: [resizableTableMixin, getListUploadMinix],
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
      }, //搜索条件
      exportLoading: false,
      listLoading: false,
      total: 0,
      field_conf: {},
      list: [],
      operationType: "",
      detailObj: {},
      activeTableRow: {},
      shopList: [],
      baseInfo: {},
      companyList: [],
    };
  },
  created() {
    this.getInfo();
    this.getList();
  },
  methods: {
    exportBlob,
    /**
     * @description: 右键操作
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },

    /**
     * @description: 新增保存
     */
    submitHandle(item) {
      // 信息 默认启用
      if (this.operationType === "add") {
        item.action_flag = 1;
      }
      // 禁用
      if (this.operationType === "disable") {
        item.action_flag = Number(!item.action_flag);
      }
      const formData = {
        docModel: "AlipayAccountConfig",
        formData: JSON.stringify({ ...item }),
      };
      const params = {
        module: "nc",
        params: { ...formData },
      };
      FormApis.SaveDocument(params)
        .then((res) => {
          if (res.data.res_status_code === "0") {
            this.$message({
              type: "success",
              message: "操作成功！",
            });
            this.getList();
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message,
            });
          }
        })
        .finally(() => {
          this.$refs.addAccountCom.resetForm();
        });
    },

    /**
     * @description: 新增保存
     */
    handleDisabled() {
      const status = this.activeTableRow.action_flag ? "禁用" : "启用";
      this.$confirm(`确认${status}该数据?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(async () => {
        this.operationType = "disable";
        this.submitHandle(this.activeTableRow);
      });
    },

    /**
     * @description: 编辑
     */
    handleEdit() {
      this.operationType = "edit";
      this.detailObj = { ...this.activeTableRow };
      this.$refs.addAccountCom.openHandle();
    },

    /**
     * @description: 数据初始化
     */
    async getInfo() {
      await GetBaseData({
        codetypes: "action_flag",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
      await GetCompanyList().then((res) => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 搜索
     */
    handleFilter() {
      this.getList();
    },

    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    handleCreate() {
      this.operationType = "add";
      this.$nextTick(() => {
        this.$refs.addAccountCom.openHandle();
      });
    },

    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    // 公共方法：构造分页查询参数
    buildPageQueryParams(listQuery) {
      const pageInfo = {
        page_size: listQuery.page_size,
        page_no: listQuery.page_no,
      };
      return {
        module: "nc",
        params: {
          docModel: "AlipayAccountConfig",
          queryName: "GetAlipayAccountConfigList",
          ...pageInfo,
          query: listQuery,
        },
      };
    },

    /**
     * @description: 店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list);
      } else {
        this[list] = [];
      }
    },

    GetGoodsList: debounce(async function (query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || "",
        });
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content;
        } else {
          this.$message.error(res.data.res_message);
        }
      } catch (err) {
        this.$message({
          type: "error",
          message: "下拉数据源获取数据异常",
        });
      }
    }, 500),
  },
};
</script>
