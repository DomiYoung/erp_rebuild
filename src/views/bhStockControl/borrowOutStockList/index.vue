<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-02 15:49:31
-->
<template>
    <div class="app-container padding-10-container">
      <div class="filter-container">
          <el-select v-trim v-model='listQuery.warehouse_no' class="filter-item" clearable style="width: 150px;" placeholder='选择仓库' @keyup.enter.native="handleFilter">
              <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
          </el-select>
          <el-input placeholder='请输入借用单号' v-trim v-model='listQuery.stockchange_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input placeholder='请输入备案编号' v-trim v-model='listQuery.wdt_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-input placeholder='请输入货品编号' v-trim v-model='listQuery.wdt_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
          <el-date-picker value-format="yyyy-MM-dd" :unlink-panels="false" v-trim v-model="listQuery.time" style="width: 220px;vertical-align: middle;margin-bottom: 10px;" type="daterange" @keyup.enter.native="handleFilter" range-separator="——" start-placeholder="制单日期" end-placeholder="结束日期">
          </el-date-picker>
          <el-select v-trim v-model='listQuery.status' class="filter-item" multiple collapse-tags clearable style="width: 150px;" placeholder='订单状态' @keyup.enter.native="handleFilter">
              <el-option v-for="item in baseInfo.wms_stockout_other_status" :key="item.value" :label="item.name" :value="item.value">
              </el-option>
          </el-select>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
        </div>
        <CommonTable :list="list" :total="total" :fieldConf="fieldConf" height="72vh" :listLoading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
            <template slot="stock_out_no" slot-scope="slotProps">
                <a @click="handleOpenDetail(slotProps.row)" target="_blank" rel="noopener noreferrer">{{slotProps.row.stock_out_no}}</a>
            </template>
            <template slot="status" slot-scope="slotProps">
                <tag :type="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
            </template>
            <template slot="stock_date" slot-scope="slotProps">
                <span>{{ parseTime(slotProps.row.stock_date, '{y}-{m}-{d}') }}</span>
            </template>
            <template slot="sku_nos" slot-scope="slotProps">
              <div v-if="slotProps.row.sku_nos">
                    <el-popover placement="left" :width="slotProps.row.sku_nos.split(',').length>4?'270':'135'" trigger="hover">
                    <el-row :gutter="8">
                        <el-col v-for="(item,index) in slotProps.row.sku_nos.split(',')" :key="index" :span="slotProps.row.sku_nos.split(',').length>4?12:24">{{item}}</el-col>
                    </el-row>
                    <span v-show="slotProps.row.sku_nos&&slotProps.row.sku_nos.split(',').length>1" class="primarycolor cp" slot="reference">({{slotProps.row.sku_nos.split(',').length}}){{slotProps.row.sku_nos.split(',')[0]}}</span>
                </el-popover>
                <span v-show="slotProps.row.sku_nos&&slotProps.row.sku_nos.split(',').length==1" class="primarycolor cp">{{slotProps.row.sku_nos.split(',')[0]}}</span>
              </div>
            </template>
        </CommonTable>
        <Contextmenu ref="menu">
            <div slot="menuList">
                <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
                    <span>详情</span>
                </el-dropdown-item>
            </div>
        </Contextmenu>
    </div>

</template>

<script>
import "@/styles/bhStockControl/index.scss";
import Apis from "@/api/bhStockControl/borrowOutStockList";
import { GetBaseData } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import Recombination from "@/components/Recombination";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: "BorrowOutStockList",
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      time1: "",
      tableKey: 0,
      total: 0,
      listLoading: false, //加载loading
      dialogVisible: false, //
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: ""
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      baseInfo: [],
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      btnPrev: false,
      btnNext: false,
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo();
    this.getList();
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  methods: {
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign(this.listQuery, {});
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_begin = listQuery.time[0];
        listQuery.create_time_end = listQuery.time[1];
      } else {
        listQuery.create_time_begin = "";
        listQuery.create_time_end = "";
      }
      Apis.GetOtherStockOutLendList({
        ...listQuery, ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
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
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          "wms_stockout_other_status,wms_outsource_bonded_warehouse"
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign(this.listQuery, {});
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_begin = listQuery.time[0];
        listQuery.create_time_end = listQuery.time[1];
      } else {
        listQuery.create_time_begin = "";
        listQuery.create_time_end = "";
      }
      Apis.GetOtherStockOutLendList({
        ...listQuery, ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list;
          this.fieldConf = response.data.res_content.field_conf;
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
    /**
     * @description: 清空筛选项
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.handleFilter();
    },
    rightMenuOperation(childProps) {
      let { row, column, event } = childProps;
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    /**
     * @description: 查看详情
     * @param {*} obj
     * @return {*}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
          if (obj.id === item.id) {
            this.listindex = index;
          }
      });
      const arr = this.$getMenuChangeToStatus(
          this.list.length,
          this.listQuery.page_no,
          this.listQuery.page_size,
          this.listindex,
          this.total
      );
      [this.btnPrev, this.btnNext] = arr;
      this.$router.push({
        path: "viewBorrowOutStockDetail",
        query: {
          id: obj.id,
          type:'view',
          btnPrev: this.btnPrev,
          btnNext: this.btnNext,
          t: +new Date(),
          backUrl:'borrowOutStockList'
        }
      });
    },
    changeType(row) {
      let returnVal = [];
      this.baseInfo.wms_stockout_other_status&&this.baseInfo.wms_stockout_other_status.forEach(element => {
        if (element.value == row.status) {
          returnVal.push(element.name);
          returnVal.push(element.style_label);
        }
      });
      return returnVal;
    },
  },
  //beforeCreate() {}, //生命周期 - 创建之前
  //beforeMount() {}, //生命周期 - 挂载之前
  //beforeUpdate() {}, //生命周期 - 更新之前
  //updated() {}, //生命周期 - 更新之后
  //beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {} //生命周期 - 销毁完成
  //activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style lang='scss' scoped>
    /deep/ .advancedBtn {
        margin: 0px 0 -20px 0;
    }
</style>