<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-06 14:01:20
-->
<template>
    <div class="app-container padding-10-container">
       <div class="filter-container">
          <AdvancedSearch class="filter-item" ref="advancedSearch" @clearQuery="clearQuery">
            <div slot="searchHeader">
              <el-select v-trim v-model='listQuery.source_type' class="filter-item" clearable style="width: 150px;" placeholder='推送类型' @keyup.enter.native="handleFilter">
                  <el-option v-for="item in baseInfo.wms_push_log_type" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
              </el-select>
              <el-input placeholder='请输入备案编号' v-trim v-model='listQuery.sku_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input placeholder='请输入货品名称' v-trim v-model='listQuery.goods_name' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input placeholder='请输入erp源单单号' v-trim v-model='listQuery.erp_source_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input placeholder='请输入源单单号' v-trim v-model='listQuery.source_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-input placeholder='请输入旺店通单号' v-trim v-model='listQuery.wdt_no' clearable filterable class="filter-item" style="width: 180px;" @keyup.enter.native="handleFilter" />
              <el-select v-trim v-model='listQuery.push_status' class="filter-item"  collapse-tags
              clearable style="width: 150px;" placeholder='推送状态' @keyup.enter.native="handleFilter"
              multiple
              >
                  <el-option v-for="item in baseInfo.wms_push_wdt_status" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
              </el-select>
            </div>
            <div slot="searchButton" class="searchButton">
              <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"></el-button>
            </div>
            <div slot="searchList" class="filter-container">
                <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
                  <el-row>
                    <el-col :span="12">
                        <el-form-item label="异常原因" prop="error_reason">
                          <el-input placeholder='请输入异常原因' v-trim v-model='listQuery.error_reason' clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="出库仓库" prop="from_warehouse">
                          <el-select v-trim v-model='listQuery.from_warehouse' class="w100" clearable placeholder='请选择' @keyup.enter.native="handleFilter">
                              <el-option v-for="item in wms_outsource_bonded_warehouse" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                              </el-option>
                          </el-select>
                        </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                        <el-form-item label="处理次数" prop="submit_count_bengin">
                          <el-row>
                            <el-col :span="11">
                              <el-input placeholder='请输入' v-trim v-model='listQuery.submit_count_bengin' clearable onkeyup="this.value=this.value.replace(/\D/g,'')" class="filter-item" @keyup.enter.native="handleFilter" />
                            </el-col>
                            <el-col :span=2 class="text-center">
                              <span style="vertical-align: -5px;">至</span>
                            </el-col>
                            <el-col :span="11">
                              <el-input placeholder='请输入' v-trim v-model='listQuery.submit_count_end' onkeyup="this.value=this.value.replace(/\D/g,'')" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                            </el-col>
                          </el-row>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="入库仓库" prop="to_warehouse">
                          <el-select v-trim v-model='listQuery.to_warehouse' class="w100" clearable placeholder='请选择' @keyup.enter.native="handleFilter">
                              <el-option v-for="item in wms_outsource_bonded_warehouse" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                              </el-option>
                          </el-select>
                        </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row>
                    <el-col :span="12">
                        <el-form-item label="推送人" prop="create_user_name">
                          <el-input placeholder='请输入' v-trim v-model='listQuery.create_user_name' clearable filterable class="filter-item" @keyup.enter.native="handleFilter" />
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="推送日期" prop="time">
                          <el-date-picker value-format="yyyy-MM-dd" :unlink-panels="false" style="width: 100%;vertical-align: middle;margin-bottom: 10px;" v-trim v-model="listQuery.time" type="daterange" @keyup.enter.native="handleFilter" range-separator="——" start-placeholder="推送日期" end-placeholder="结束日期">
                          </el-date-picker>
                        </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
            </div>
          </AdvancedSearch>
        </div>
      <CommonTable :list="list" :total="total" :fieldConf="fieldConf" height="72vh" :listLoading="listLoading" @refresh="getList">
          <template slot="submit_num" slot-scope="slotProps">
              <a @click="handleOpenDetail(slotProps.row)" target="_blank" rel="noopener noreferrer">{{slotProps.row.submit_num}}</a>
          </template>
          <template slot="push_status" slot-scope="slotProps">
              <tag :scene="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
          </template>
      </CommonTable>
      <!-- 详细推送日志 -->
      <Recombination ref="Recombination" top="2vh" width="1000" :title="'详细推送日志'" :iconFlag="false" @handleBeforeClose="handleBeforeClose">
        <div slot="body">
          <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
              <PushLogDetail v-if="dialogVisible" 
              :objData="detailData"
              @handleCloseThat="handleCloseThat"/>
          </transition>
        </div>
      </Recombination>
    </div>
</template>

<script>
import "@/styles/bhStockControl/index.scss";
import Apis from "@/api/bhStockControl/pushLogList";
import { GetBaseData, GetBaoHongWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import Recombination from "@/components/Recombination";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import PushLogDetail from '../components/PushLogDetail'; // 推送日志
export default {
  name: "pushLogList",
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    Recombination,
    PushLogDetail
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
        direction: "",
        submit_count_bengin: '',
        from_warehouse: '',
        error_reason: '',
        submit_count_end: '',
        to_warehouse: '',
        create_user_name: '',
        push_status:["4","3"],
      }, //搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      baseInfo: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      wms_outsource_bonded_warehouse: [], // 仓库
      detailData: {}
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
    checkPermissionByMeta,
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      this.listQuery['push_status']&&( listQuery['push_status'] = this.listQuery['push_status'].join(',') );
      
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_begin = listQuery.time[0];
        listQuery.create_time_end = listQuery.time[1];
      } else {
        listQuery.create_time_begin = "";
        listQuery.create_time_end = "";
      };
      
      Apis.GetPushWdtLogList({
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
          "wms_push_log_type,wms_push_wdt_status"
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
      // 目标仓库列表
      await GetBaoHongWarehouseList({}).then(response => {
          if (response.data.res_status_code == 0) {
              this.wms_outsource_bonded_warehouse = response.data.res_content;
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
     * @description: 清空筛选项
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs["searchForm"].resetFields();
      this.$set(this.listQuery, 'submit_count_end', '');
      this.handleFilter();
    },
    /**
     * @description: 查看详情
     * @param {*} obj
     * @return {*}
     */
    handleOpenDetail(obj) {
      this.detailData = obj;
      this.$refs.Recombination.handleOpenDialog();
      this.dialogVisible = true;
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type} 
     * @return {type} 
     */
    handleCloseThat(val) {
        this.detailData = {};
        this.$refs.Recombination.handleClose();
        this.dialogVisible = false;
    },
    /**
     * @description: 
     * @param {*}
     * @return {*}
     */
    handleBeforeClose() {
        this.detailData = [];
        this.dialogVisible = false;
    },
    /**
     * @description: 
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      let returnVal = [];
      this.baseInfo.wms_push_wdt_status&&this.baseInfo.wms_push_wdt_status.forEach(element => {
        if ( element.value == row.push_status ) {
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