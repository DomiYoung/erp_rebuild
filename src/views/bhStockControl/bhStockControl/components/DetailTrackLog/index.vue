<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2021-01-06 14:03:06
-->
<template>
  <div class="detailTrackLog">
    <CommonTable ref="CommonTable" :height="height" :list="list" :total="total" :fieldConf="fieldConf" :listLoading="listLoading" @refresh="getList">
      <template slot="push_status" slot-scope="slotProps">
        <tag :scene="changeType(slotProps.row)[1]">{{changeType(slotProps.row)[0]}}</tag>
      </template>
          <template slot="submit_num" slot-scope="slotProps">
              <a @click="handleOpenDetail(slotProps.row)" target="_blank" rel="noopener noreferrer">{{slotProps.row.submit_num}}</a>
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
import { GetBaseData } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import AdvancedSearch from "@/components/AdvancedSearch";
import Contextmenu from "@/components/Contextmenu";
import CommonTable from "@/components/CommonTable";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import Recombination from "@/components/Recombination";
import PushLogDetail from '../PushLogDetail'; // 推送日志

export default {
  name: "detailTrackLog",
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
  props: {
    no: {
      type: String,
      default: ""
    },
    height: {
      type: [Number, String],
    },
    dialogVisibleLog: {
      type: Boolean,
      default: false
    },
    sourceType:{
      type:Number
    }
  },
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
      baseInfo: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      baseCodes: [
        {
          name: "wms_push_wdt_status"
        }
      ],
      detailData: {}
    };
  },
  computed: {
    
  },
  watch: {
  },
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
      this.$nextTick(() => {
        this.no && this.getInfo();
        this.no && this.getList();
      });
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes: "wms_push_wdt_status"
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
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      let { tableListQuery = {} } = data;
      this.listLoading = true;
      let listQuery = Object.assign(this.listQuery, {});
      listQuery.erp_source_no = this.no;
      // 创建时间
      if (listQuery.time && listQuery.time.length > 0) {
        listQuery.create_time_begin = listQuery.time[0];
        listQuery.create_time_end = listQuery.time[1];
      } else {
        listQuery.create_time_begin = "";
        listQuery.create_time_end = "";
      }
      if(this.sourceType){
        listQuery.source_type = this.sourceType
      }
      Apis.GetPushWdtLogList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false;
        if (response.data.res_status_code == 0) {
          this.$nextTick(() => {
            this.list = response.data.res_content.data_list;
            this.fieldConf = response.data.res_content.field_conf;
            this.total = response.data.res_content.total_count;
            if (this.$refs.table) {
              this.$refs.table.bodyWrapper.scrollTop = 0;
            }
          });
          this.$nextTick(() => {
            // this.doLayout();
          });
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
     * @description:
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      let returnVal = [];
      this.baseInfo.wms_push_wdt_status &&
        this.baseInfo.wms_push_wdt_status.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name);
            returnVal.push(element.style_label);
          }
        });
      return returnVal;
    },
    doLayout() {
      this.$refs.CommonTable.doLayout();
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
        this.detailData = {};
        this.dialogVisible = false;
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
<style  lang='scss' scoped>
.detailTrackLog {
  /deep/ .el-table__body-wrapper {
    overflow-y: auto;
  }
}
</style>
