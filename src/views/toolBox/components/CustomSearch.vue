<template>
  <div>
    <div class="filter-container">
      <template v-for="(item, index) in param_list">
        <div :key="item.id" style="display: inline-block">
          <!-- 输入框 -->
          <el-input
            v-trim
            v-if="item.param_type == 'text'"
            :placeholder="item.param_desc"
            v-model="value[index]"
            :clearable="!item.is_required"
            filterable
            style="width: 150px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <!-- 下拉框 -->
          <el-select
            v-trim
            v-if="
              item.param_type == 'select' ||
              item.param_type == 'select_multiple'
            "
            :placeholder="item.param_desc"
            v-model="value[index]"
            :multiple="item.param_type == 'select_multiple'"
            :collapse-tags="item.param_type == 'select_multiple'"
            :clearable="!item.is_required"
            :remote="item.keyword ? true : false"
            :remote-method="
              item.keyword
                ? (query) => {
                    remoteMethod(query, item);
                  }
                : () => {}
            "
            :style="{width : item.param_type == 'select_multiple' ?'200px' : '180px'}"
            class="filter-item"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <div v-for="value in searchList" :key="value.id">
              <div v-if="item.id == value.id">
                <el-option
                  v-for="(ele, index) in value.listData"
                  :key="index"
                  :label="ele.strKey"
                  :value="ele.strValue"
                />
              </div>
            </div>
          </el-select>
          <!-- 日期选择器 -->
          <el-date-picker
            v-trim
            v-if="item.param_type == 'day'"
            :placeholder="item.param_desc"
            v-model="value[index]"
            :clearable="!item.is_required"
            format="yyyy-MM-dd"
            value-format="yyyy-MM-dd"
            type="date"
            class="filter-item"
            style="width: 150px"
            @keyup.enter.native="handleFilter"
          />
          <!-- 选择周 -->
          <el-date-picker
            v-trim
            v-if="item.param_type == 'week'"
            v-model="value[index]"
            :placeholder="item.param_desc"
            :type="item.param_type"
            :clearable="!item.is_required"
            format="yyyy 第 WW 周"
            style="width: 150px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <!-- 选择月/年 -->
          <el-date-picker
            v-trim
            v-if="item.param_type == 'month' || item.param_type == 'year'"
            v-model="value[index]"
            :placeholder="item.param_desc"
            :type="item.param_type"
            :format="item.param_type == 'year' ? 'yyyy' : 'yyyy-MM'"
            :value-format="item.param_type == 'year' ? 'yyyy' : 'yyyy-MM'"
            :clearable="!item.is_required"
            style="width: 150px"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <!-- 复选框 -->
          <el-checkbox
            v-trim
            v-if="item.param_type == 'checkbox'"
            v-model="value[index]"
            :checked="item.param_default_value == '1'"
            class="filter-item"
            true-label="1"
            false-label="0"
            @keyup.enter.native="handleFilter"
          >
            {{ item.param_desc }}
          </el-checkbox>
        </div>
      </template>
      <el-button
        v-waves
        :loading="listLoading"
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >
        搜索
      </el-button>
      <el-button
        v-waves
        v-if="initList.export_flag == 1 && queryType == 2"
        :loading="downLoading"
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
        >导出</el-button
      >
      <el-dropdown
        v-if="initList.is_export_task === 1 && queryType == 2"
        class="filter-item"
      >
        <el-button type="primary">
          导出<i class="el-icon-arrow-down el-icon--right"></i>
        </el-button>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item
            type="primary"
            size="mini"
            @click.native="handleEvenNotice(2)"
            >新建导出任务</el-dropdown-item
          >
          <el-dropdown-item
            type="primary"
            size="mini"
            @click.native="viewExportHistory"
            >历史导出记录</el-dropdown-item
          >
        </el-dropdown-menu>
      </el-dropdown>
      <el-button
        v-waves
        v-if="queryType == 2"
        class="filter-item"
        type="primary"
        @click="handleEvenNotice(1)"
        >即时通知</el-button
      >
      <el-button
        v-waves
        v-if="queryType == 2"
        class="filter-item"
        type="primary"
        @click="viewWarnInfo"
      >
        查看预警信息
      </el-button>
      <!-- 我的订阅 -->
      <el-button
        v-if="!isCombination"
        v-waves
        class="filter-item"
        type="primary"
        @click="subscribeHandle"
      >
        我的订阅
      </el-button>

      <el-popover
        v-if="initList.tips"
        class="filter-item"
        placement="right"
        width="400"
        trigger="click"
      >
        <div
          style="overflow: hidden; whtie-space: nowrap; text-overflow: ellipsis"
          v-html="preText(initList.tips)"
        ></div>
        <i slot="reference" class="el-icon-warning-outline pointer"></i>
      </el-popover>
    </div>

    <!-- 即时通知 -->
    <Recombination
      ref="notifyRecombination"
      :is-allow-esc-close="false"
      :width="400"
      :icon-flag="false"
      :is-show-log="false"
      :title="formType > 1 ? '新建导出任务' : '即时通知'"
      top="2vh"
      height="650"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <FormItemModal
            v-if="notifyRecombinationVisiable"
            ref="formItemRef"
            :form-type="formType"
            :query-type="queryType"
            :obj-data="notifyObjData"
            @handleCloseThat="handleCloseThat"
            @formItemHandler="formItemHandler"
          />
        </transition>
      </div>
    </Recombination>
    <!-- 查看历史导出记录 -->
    <Recombination
      ref="Recombination"
      :is-allow-esc-close="false"
      :width="1200"
      :icon-flag="false"
      top="2vh"
      height="650"
      title="历史导出记录"
      @handleBeforeClose="handleBeforeClose"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <ExportRecordList
            v-if="dialogExportRecordVisible"
            :search-id="listQuery.search_id"
            @handleCloseThat="handleCloseThat"
          />
        </transition>
      </div>
    </Recombination>
    <el-dialog
      :visible.sync="dialogWarnVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="查看预警信息"
      width="50%"
    >
      <el-table
        key="2"
        :data="warnList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
      >
        <!-- 预警责任人 -->
        <el-table-column label="预警责任人" prop="warning_user_names" />
        <!-- 预警抄送人 -->
        <el-table-column label="预警抄送人" prop="warning_user_cc_names" />
        <!-- 预警方式 -->
        <el-table-column
          label="预警方式"
          width="80"
          prop="warning_contact_name"
        />
        <!-- 频次 -->
        <el-table-column label="检查频次" width="80" prop="execute_num" />
        <!-- 频次单位 -->
        <el-table-column label="频次单位" width="80" prop="execute_unit_name" />
        <!-- 检查时间 -->
        <el-table-column label="检查时间" width="130">
          <template slot-scope="scope">
            <span>{{
              scope.row.execute_time && parseTime(scope.row.execute_time)
            }}</span>
          </template>
        </el-table-column>
        <!-- 下次检查时间 -->
        <el-table-column label="下次检查时间" width="130">
          <template slot-scope="scope">
            <span>{{
              scope.row.next_execute_time &&
              parseTime(scope.row.next_execute_time)
            }}</span>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
    <!-- 我的订阅弹框 -->
    <SubscribeTableCom
      ref="SubscribeTableCom"
      :search-id="listQuery.search_id"
      :param_list="param_list"
    />
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
import { ExecuteSearchToolInstance, EexcuteDataSource } from "@/api/system";
import { ExistPrivateCustomization } from "@/api/businessCoreData";
import { GetUserList } from "@/api/common";
import { deepClone, parseTime } from "@/utils/index";
import CommonTable from "@/components/CommonTable";
import FormItemModal from "./FormItemModal"; // 表单弹框
import ExportRecordList from "./ExportRecordList"; // 历史导出记录
import Recombination from "@/components/Recombination";
import SubscribeTableCom from "./SubscribeTableCom";

export default {
  name: "CustomSearch",
  directives: { waves },
  components: {
    CommonTable,
    FormItemModal,
    ExportRecordList,
    Recombination,
    SubscribeTableCom,
  },
  props: {
    initList: {
      type: Object, // 自定义配置页面表单数据
    },
    queryType: {
      type: Number, // 0业务核心数据中心 1报表中心-图表 2报表中心-表格
      default: 0,
    },
    listLoading: {
      type: Boolean,
      default: false
    },
    isCombination:{
      type: Boolean,
      default: false
    },
    isJudge:{
      type: Boolean,
      default: true
    },
    activeName:{
      type:String,
      default:''
    }
  },
  data() {
    return {
      formType: 1, // 1 即时通知 2 建立导出任务
      listQuery: {
        search_id: null,
      }, // 搜索条件
      value: [],
      // initList: {},
      param_list: [],
      searchList: [],
      searchLoading: false,
      downLoading: false,
      formdata: {
        send_contact: "email",
        user_list: [],
        user_cc_list: [],
      },
      rules: {
        send_contact: [
          {
            required: true,
            message: "请选择通知方式",
            trigger: "change",
          },
        ],
        user_list: [
          {
            required: true,
            message: "请选择通知人",
            trigger: "change",
          },
        ],
      },
      dialogFormVisible: false,
      subLoading: false,
      user_list: [],
      dialogWarnVisible: false,
      warnList: [],
      oldListQueryValue: [],
      notifyRecombinationVisiable: false, //
      notifyObjData: {}, // 表单弹框参数对象
      dialogExportRecordVisible: false, // 历史导出记录显示隐藏
      oldListQuery:{}
    };
  },
  watch: {
    initList: {
      async handler(newVal, oldVal) {
        if (newVal && newVal.id) {
          this.listQuery = {};
          this.param_list = [];
          this.value = [];
          if (newVal.param_list && newVal.param_list.length) {
            this.param_list = deepClone(newVal.param_list);
          }
          const private_id = await this.getExistPrivateCustomization()
          this.param_list.forEach((item, index) => {
            if (item.param_default_value) {
              this.value[index] = item.param_default_value;
            }
            // 飞书预警数据处理，地址中携带private_id，item.param_type == 'day'直接回显
           
            if (private_id && this.isJudge) {
              const arr = ["day", "year", "month", "week"];
              if (item.param_default_value && arr.includes(item.param_type)) { this.value[index] = item.param_default_value }
            }else {
              if (item.param_default_value && item.param_type == 'day') { this.value[index] = this.getDay(item.param_default_value) }
              if (item.param_default_value && item.param_type == 'year') { this.value[index] = this.getYear(item.param_default_value) }
              if (item.param_default_value && item.param_type == 'week') { this.value[index] = this.getDay(item.param_default_value * 7) }
              if (item.param_default_value && item.param_type == 'month') { this.value[index] = this.timeTransformation(new Date(), Number(item.param_default_value)) }
            }
            if (
              item.param_default_value &&
              item.param_type == "select_multiple"
            ) {
              this.value[index] = item.param_default_value.split(",");
            }
            if (!item.param_default_value) {
              this.value[index] = undefined;
            }
          });
          const selectList = this.param_list.filter((item) => {
            if (
              item.param_type == "select" ||
              item.param_type == "select_multiple"
            )
              return item;
          });
          const selectId = selectList.map((item) => {
            if (
              item.param_type == "select" ||
              item.param_type == "select_multiple"
            )
              return {
                id: item.id,
                data_source_id: item.data_source_id,
                data_source_code: item.data_source_code,
                keyword: item.keyword,
                param_default_value: item.param_default_value,
              };
          });
          this.getInfo(selectId);
          this.listQuery.search_id = newVal.id;
          const status = this.oldListQueryValue &&  this.oldListQueryValue[this.activeName] &&  this.oldListQueryValue[this.activeName].length > 0
          if (status) {
            this.value = [];
            this.value = deepClone(this.oldListQueryValue[this.activeName]);
          }
          this.$emit("refresh", { ...this.initListQuery(), click: "load" });
          if (newVal.warningPageClass && newVal.warningPageClass.length > 0) {
            this.warnList = deepClone(newVal.warningPageClass);
            this.warnList.forEach((element) => {
              if (
                element.warning_user_list &&
                element.warning_user_list.length > 0
              ) {
                const name = element.warning_user_list.map(
                  (e) => e.warning_user_name
                );
                this.$set(element, "warning_user_names", name.join(","));
              }
              if (
                element.warning_user_cc_list &&
                element.warning_user_cc_list.length > 0
              ) {
                const name = element.warning_user_cc_list.map(
                  (e) => e.warning_user_name
                );
                this.$set(element, "warning_user_cc_names", name.join(","));
              }
            });
          }
          this.$emit('getParamsList',this.param_list)
        }
      },
      deep: true,
      immediate: true,
    },
    value: {
      handler(newVal, oldVal) {
        if (newVal) {
          this.listQuery = this.initListQuery();
          this.$emit("getListQuery", this.listQuery);
        }
      },
      deep: true,
      immediate: true,
    },
  },
  deactivated() {
    let list = deepClone(this.value);
    list = list.map(item => {
        if (Array.isArray(item) && item.length === 0) {
          return "";
        }
        return item;
      });
    this.oldListQueryValue[this.activeName] = list
  },
  mounted() {
    this.getUserList();
  },
  methods: {
    deepClone,
    parseTime,
  
    async getExistPrivateCustomization(){
      const {private_id} = this.$route.query
      if (!private_id) return false
      const params = { id:private_id }
      return await ExistPrivateCustomization(params).then((res) => {
        if (+res.data.res_status_code == 0) {
          return res.data.res_content
        }
      })
    },
    initListQuery() {
      this.listQuery = Object.assign({
        ...this.listQuery,
        ...this.transformObject(),
      });
      const listQuery = Object.assign({}, this.listQuery);
      this.param_list.forEach((item, index) => {
        if (
          item.param_type == "week" &&
          this.listQuery[item.param_field_name]
        ) {
          this.$set(listQuery, item.param_field_name, "");
          this.$set(
            listQuery,
            item.param_field_name,
            this.getWeekStartAndEnd(this.listQuery[item.param_field_name])
          );
        }
      });
      return listQuery;
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      if (+this.initList.stop_status === 0) {
        this.$emit("refresh", {
          ...this.initListQuery(),
          click: "handleFilter",
        });
      }
    },
    transformObject() {
      const key = this.param_list.map((item) => {
        return item.param_field_name;
      });
      const obj = {};
      key.map((v, i) => {
        if (!this.value[i] && this.value[i] != 0) this.value[i] = "";
        obj[key[i]] = this.value[i];
      });
      for (const key in obj) {
        if (obj[key] instanceof Array) obj[key] = obj[key].join(",");
      }
      return obj;
    },

    // 导出
    async handleDownload() {
      await this.$confirm(
        "本次导出最多只能导出100000行数据，如有特殊需求请联系管理人员。",
        "确认导出？",
        {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        }
      );
      this.downLoading = true;
      ExecuteSearchToolInstance({
        ...this.listQuery,
        export_flag: "1",
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
        this.downLoading = false;
      });
    },
    // 获取下拉框数据
    getInfo(selectId) {
      this.$nextTick(() => {
        this.searchList = [];
        if (selectId) {
          selectId.forEach((item) => {
            // item.keyword有值则为远程搜索，默认不加载数据；有默认值则将默认值作为keyword_value加载数据
            if (!item.keyword || (item.keyword && item.param_default_value)) {
              EexcuteDataSource({
                id: item.data_source_id,
                data_source_code: item.data_source_code,
                keyword_value: item.param_default_value,
              }).then((response) => {
                if (response.data.res_status_code == 0) {
                   // 将对应code转化为string类型
                  const listData = response.data.res_content.map((item) => ({
                    ...item,
                    strValue:
                      typeof item.strValue === "number"
                        ? item.strValue.toString()
                        : item.strValue,
                  }));
                  this.searchList.push({
                    id: item.id,
                    data_source_id: item.data_source_id,
                    listData,
                  });
                } else {
                  this.$message.error(response.data.res_message);
                }
              });
            }
            if (item.keyword && !item.param_default_value) {
              this.searchList.push({
                id: item.id,
                data_source_id: item.data_source_id,
                listData: [],
              });
            }
            const obj = {};
            const peon = this.searchList.reduce((cur, next) => {
              obj[next.id] ? "" : (obj[next.id] = true && cur.push(next));
              return cur;
            }, []); // 设置cur默认类型为数组，并且初始值为空的数组
            this.searchList = [...peon];
          });
        }
      });
    },
    getUserList() {
      if (+this.queryType === 2) {
        GetUserList().then((response) => {
          if (+response.data.res_status_code === 0) {
            this.user_list = response.data.res_content;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        });
      }
    },
    getDay(day) {
      var today = new Date();
      var targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day;

      today.setTime(targetday_milliseconds);
      var tYear = today.getFullYear();
      var tMonth = today.getMonth();
      var tDate = today.getDate();
      tMonth = this.doHandleMonth(tMonth + 1);
      tDate = this.doHandleMonth(tDate);
      return tYear + "-" + tMonth + "-" + tDate;
    },
    doHandleMonth(month) {
      var m = month;
      if (month.toString().length == 1) {
        m = "0" + month;
      }
      return m;
    },
    // 获取年
    getYear(num) {
      let dateTime = new Date().getFullYear(); /* 获取现在的年份 */
      dateTime = new Date(
        new Date().setFullYear(dateTime + Number(num))
      ).getFullYear();
      return dateTime + "";
    },
    // 求自然月日期
    timeTransformation(date, num, type) {
      const d = new Date(date);
      let day = d.getDate();
      let month = d.getMonth();
      let year = d.getFullYear();
      if (month + num < 0 && Math.abs((month + num) % 12) !== 0) {
        month = (month + num) % 12;
        year =
          Math.abs(num) <= 12 ? year - 1 : year - Math.ceil(Math.abs(num) / 12);
        month = month < 0 ? month + 12 : month;
      } else {
        year = year + parseInt((month + num) / 12);
        month = (month + num) % 12;
      }
      // 0-11 转变为 1-12
      month += 1;
      const maxDayCount = new Date(year, month, 0).getDate();
      day > maxDayCount ? (day = maxDayCount) : "";

      month < 10 ? (month = "0" + month) : "";
      day < 10 ? (day = "0" + day) : "";
      if (type == "week") {
        return year + "-" + month + "-" + day;
      } else {
        return year + "-" + month;
      }
    },
    // 即时通知
    handleEvenNotice(type) {
      // this.dialogFormVisible = true
      this.$refs.notifyRecombination.handleOpenDialog();
      this.notifyRecombinationVisiable = true;
      this.formType = type;
      this.$nextTick(() => {
        const formItemRef = this.$refs["formItemRef"];
        const formInstance = formItemRef && formItemRef.$refs["send"];
        formInstance && formInstance.resetFields();
      });
    },
    /**
     * @description: 表单组件回调处理事件
     * @return {*}
     */
    formItemHandler(params) {
      this.$nextTick(() => {
        this.submitApply(params);
      });
    },
    submitApply(cbparams) {
      const formItemRef = this.$refs.formItemRef;
      const formInstance = formItemRef && formItemRef.$refs["send"];
      formInstance.validate(async (valid) => {
        if (valid) {
          this.subLoading = true;
          const params = {
            ...this.listQuery,
            ...cbparams,
          };
          let otherFlagObj = {};
          /**
           * 1 即时通知
           * 2 异步导出任务
           */
          switch (this.formType) {
            case 1:
              otherFlagObj["send_message"] = 1;
              break;
            case 2:
              otherFlagObj["export_task"] = 1;
              break;
            default:
              break;
          }
          ExecuteSearchToolInstance({
            ...params,
            ...otherFlagObj,
          }).then((res) => {
            otherFlagObj = {}; // 操作完成后，进行清空 保证该参数中操作类型是唯一的 要么是导出 要么是即时通知
            const message = this.formType > 1 ? "已创建" : "已通知";
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: "success",
                message,
              });
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
            this.subLoading = false;
            this.handleCloseThat();
          });
        }
      });
    },
    getWeekStartAndEnd(val) {
      let now = "";
      now = new Date(val); // 日期
      const nowDayOfWeek = now.getDay(); // 本周的第几天
      const nowDay = now.getDate(); // 当前日
      const nowMonth = now.getMonth(); // 当前月
      const nowYear = now.getFullYear(); // 当前年

      const weekStart = this.getWeekStartDate(
        nowYear,
        nowMonth,
        nowDay,
        nowDayOfWeek
      );
      const weekEnd = this.getWeekEndDate(
        nowYear,
        nowMonth,
        nowDay,
        nowDayOfWeek
      );
      this.weekFormat = `${weekStart},${weekEnd}`;
      return this.weekFormat;
    },
    // 获得某一周的开始日期
    getWeekStartDate(nowYear, nowMonth, nowDay, nowDayOfWeek) {
      const weekStartDate = new Date(nowYear, nowMonth, nowDay - nowDayOfWeek);
      return this.timeTransformation(weekStartDate, 0, "week");
    },
    // 获得某一周的结束日期
    getWeekEndDate(nowYear, nowMonth, nowDay, nowDayOfWeek) {
      const weekEndDate = new Date(
        nowYear,
        nowMonth,
        nowDay + (6 - nowDayOfWeek)
      );
      return this.timeTransformation(weekEndDate, 0, "week");
    },
    preText(pretext) {
      return pretext.split("\n").join("<br/>");
    },
    remoteMethod(query, item) {
      if (query) {
        EexcuteDataSource({
          id: item.data_source_id,
          keyword_value: query,
        }).then((response) => {
          if (response.data.res_status_code == 0) {
            // const listData = response.data.res_content;
            const listData = response.data.res_content.map((item) => ({
                    ...item,
                    strValue:
                      typeof item.strValue === "number"
                        ? item.strValue.toString()
                        : item.strValue,
                  }));
            this.searchList.forEach((s) => {
              if (s.id === item.id) {
                this.$set(s, "listData", []);
                this.$set(s, "listData", listData);
              }
            });
          } else {
            this.$message.error(response.data.res_message);
          }
        });
      } else {
        this.searchList.forEach((s) => {
          if (s.id === item.id) {
            this.$set(s, "listData", []);
          }
        });
      }
    },
    viewWarnInfo() {
      this.dialogWarnVisible = true;
    },
    /**
     * @description: 查询历史导出记录
     * @return {*}
     */
    viewExportHistory() {
      this.dialogExportRecordVisible = true;
      this.$nextTick(() => {
        this.$refs.Recombination.handleOpenDialog();
      });
    },
    /**
     * @description: 关闭表单弹窗
     * @return {*}
     */
    handleCloseThat() {
      this.notifyRecombinationVisiable = false;
      this.dialogExportRecordVisible = false;
      this.$refs.notifyRecombination.handleClose();
      this.$refs.Recombination.handleClose();
      this.objData = {};
    },
    handleBeforeClose() {
      this.dialogExportRecordVisible = false;
    },
    // 我的订阅
    subscribeHandle() {
      this.$refs.SubscribeTableCom.openHandle();
    },
  },
};
</script>

<style lang='scss' scoped>
/deep/ {
  .filter-container .filter-item {
    margin-right: 10px;
  }
  .developing {
    display: block;
  }
  .el-button + .el-button {
    margin-left: 0;
  }
}

.recombination {
  /deep/ .recombination_left {
    /deep/ .dialog-footer {
      padding: 0;
    }
  }
}
</style>
