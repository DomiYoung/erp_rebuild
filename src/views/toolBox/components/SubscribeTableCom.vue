<template>
  <div>
    <el-dialog
      v-if="dialogVisible"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      width="60%"
    >
      <!-- 我的订阅 -->
      <span slot="title">
        <span class="header-main-title">我的订阅</span>
        <el-tooltip
          class="item"
          effect="dark"
          content="查询范围：【我创建的】和【订阅人/抄送人包括我】的订阅；仅创建人能修改/删除订阅"
          placement="right-start"
        >
          <i class="el-icon-warning-outline"></i>
        </el-tooltip>
      </span>
      <el-button
        class="filter-item subscribe_btn"
        type="primary"
        @click="subscribeHandle"
        >新增订阅</el-button
      >
      <!-- 表格 -->
      <CommonTable
        :list="list"
        :total="total"
        :height="'30vh'"
        :list-loading="listLoading"
        :field-conf-method="list_function_method"
        @refresh="getList"
      >
        <template slot="action" slot-scope="slotProps">
          <span
            class="cp edit"
            v-if="slotProps.row.is_own"
            @click="editHandle(slotProps.row)"
          >
            <i class="el-icon-edit icon-area" aria-disabled="true"></i>
          </span>
          <span
            class="cp delete"
            v-if="slotProps.row.is_own"
            @click="deleteHandle(slotProps.row)"
          >
            <i class="el-icon-delete icon-area"></i>
          </span>
        </template>
      </CommonTable>
    </el-dialog>
    <!-- 新增订阅弹框 -->
    <el-dialog
      v-if="dialogAddVisible"
      :close-on-click-modal="false"
      :visible.sync="dialogAddVisible"
      :before-close="handleClose"
      :append-to-body="true"
      title="订阅"
      width="500px"
      top="1vh"
      class="is-create"
    >
      <!-- 表单 -->
      <el-form
        ref="formData"
        :model="formData"
        :rules="rules"
        class="rules"
        label-position="right"
        label-width="135px"
      >
        <el-form-item label="标题" prop="title">
          <el-input v-model.trim="formData.title" placeholder="请输入标题" />
        </el-form-item>
        <el-form-item label="内容" prop="message">
          <el-input v-model.trim="formData.message" placeholder="请输入内容" />
        </el-form-item>
        <!-- 设置订阅查询条件 -->
        <el-divider content-position="left">设置订阅查询条件</el-divider>
        <el-table
          v-loading="dataLoading"
          ref="sourceTable"
          key="1"
          :data="formData['param_list'] || []"
          max-height="180"
          class="tableStyle2"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%"
        >
          <el-table-column label="查询条件" prop="param_desc" width="100" />
          <el-table-column label="类型" prop="private_param_type" width="120">
            <template slot-scope="scope">
              <el-select
                v-if="isDay(scope.row)"
                v-model="scope.row.private_param_type"
                size="mini"
                placeholder="类型"
                @change="paramTypeChange(scope.row)"
              >
                <el-option
                  v-for="item in baseInfo.private_param_type"
                  :key="+item.value"
                  :label="item.name"
                  :value="+item.value"
                />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="默认值">
            <template slot-scope="scope">
              <el-form-item
                :prop="'param_list.' + scope.$index + '.param_default_value'"
                :rules="
                  scope.row.is_required
                    ? [
                        {
                          required: true,
                          message: '请输入',
                          trigger: ['blur', 'change'],
                        },
                      ]
                    : [{ required: false }]
                "
                :show-message="false"
                :label-width="'0'"
              >
                <!-- 固定值显示时间选择器 -->
                <template v-if="isDay(scope.row)">
                  <!-- 日期选择器 -->
                  <template v-if="scope.row.private_param_type === 0">
                    <el-date-picker
                      v-if="scope.row.param_type == 'day'"
                      :placeholder="scope.row.param_desc"
                      v-model="scope.row.param_default_value"
                      clearable
                      format="yyyy-MM-dd"
                      value-format="yyyy-MM-dd"
                      type="date"
                      class="filter-item wth_200"
                      style="width: 200px"
                    />
                    <!-- 选择周 -->
                    <el-date-picker
                      v-if="scope.row.param_type == 'week'"
                      :placeholder="scope.row.param_desc"
                      v-model="scope.row.param_default_value"
                      clearable
                      format="yyyy 第 WW 周"
                      class="filter-item wth_200"
                      style="width: 200px"
                    />
                    <!-- 选择月/年 -->
                    <el-date-picker
                      v-if="
                        scope.row.param_type == 'month' ||
                        scope.row.param_type == 'year'
                      "
                      v-model="scope.row.param_default_value"
                      :placeholder="scope.row.param_desc"
                      :type="scope.row.param_type"
                      :format="
                        scope.row.param_type == 'year' ? 'yyyy' : 'yyyy-MM'
                      "
                      :value-format="
                        scope.row.param_type == 'year' ? 'yyyy' : 'yyyy-MM'
                      "
                      clearable
                      class="filter-item wth_200"
                      style="width: 200px"
                    />
                  </template>
                  <!-- 变量选择 -->
                  <el-input
                    v-trim
                    v-if="scope.row.private_param_type === 1"
                    v-model="scope.row.param_default_value"
                    placeholder="默认值"
                    @change="selectDefaultHandle(scope.row)"
                    class="w100"
                  >
                    <el-select
                      slot="prepend"
                      v-model="scope.row.private_param_select"
                      size="mini"
                      style="width: 105px"
                      clearable
                      placeholder="请选择"
                      @change="selectDefaultHandle(scope.row)"
                    >
                      <el-option
                        v-for="item in baseInfo.new_param_field_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                    <template slot="append">
                      <span v-if="isDay(scope.row)">{{
                        textDisplay(scope.row)
                      }}</span>
                    </template>
                  </el-input>
                </template>
                <!-- 单选/多选/远程单选/远程多选 -->
                <el-checkbox
                  v-else-if="scope.row.param_type == 'checkbox'"
                  v-model="scope.row.param_default_value"
                  true-label="1"
                  false-label="0"
                  >是否选中</el-checkbox
                >
                <el-select
                  v-else-if="
                    scope.row.param_type == 'select' ||
                    scope.row.param_type == 'select_multiple'
                  "
                  v-model="scope.row.param_default_value"
                  :multiple="scope.row.param_type == 'select_multiple'"
                  :remote="scope.row.keyword ? true : false"
                  :remote-method="
                    scope.row.keyword
                      ? (query) => {
                          remoteMethod(query, scope.row);
                        }
                      : () => {}
                  "
                  @change="selectHandle(scope.row)"
                  size="mini"
                  filterable
                  clearable
                  class="filter-item wth_200"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in codeObj[scope.row.id]"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
                <el-input
                  v-trim
                  v-else
                  v-model="scope.row.param_default_value"
                  placeholder="默认值"
                  clearable
                  class="filter-item wth_200"
                  size="mini"
                />
              </el-form-item>
            </template>
          </el-table-column>
        </el-table>
        <!-- 设置订阅方式 -->
        <el-divider content-position="left"
          >设置订阅方式&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</el-divider
        >
        <el-form-item label="无数据是否发送" prop="checked">
          <el-checkbox
            class="w100 filter-item"
            v-model="formData.is_executewithnodata"
            :true-label="1" 
            :false-label="0"
            >是</el-checkbox
          >
        </el-form-item>
        <el-form-item label="订阅人" prop="warning_user_ids">
          <el-select
            v-model.trim="formData.warning_user_ids"
            class="w100 filter-item"
            filterable
            multiple
            clearable
            placeholder="请选择订阅人"
          >
            <el-option
              v-for="item in warning_user_list"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="抄送人" prop="warning_user_cc_ids">
          <el-select
            v-model.trim="formData.warning_user_cc_ids"
            class="w100 filter-item"
            filterable
            multiple
            clearable
            placeholder="请选择抄送人"
          >
            <el-option
              v-for="item in warning_user_list"
              :key="item.id"
              :label="item.user_name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="订阅方式" prop="warning_contact">
          <el-select
            v-model.trim="formData.warning_contact"
            class="wth_150"
            clearable
            filterable
            placeholder="请选择订阅方式"
          >
            <el-option
              v-for="item in baseInfo.warning_page_contact"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-checkbox v-model="formData.is_excel" :true-label="1" :false-label="0">发送附件</el-checkbox>
        </el-form-item>
        <el-form-item label="重复频率频次" :class="['is-required']">
          <div class="flex_between_center execute_num_unit">
            <el-form-item
              prop="execute_num"
              :rules="[
                { required: true, message: '请选择频率', trigger: 'change' },
              ]"
            >
              <el-input
                v-model.trim="formData.execute_num"
                placeholder="重复频率频次"
                class="filter-item"
                style="width: 100%"
                onkeyup="value=value.replace(/^0|[^0-9]/g,'')"
                clearable
              />
            </el-form-item>
            <el-form-item
              prop="execute_unit"
              :rules="[
                {
                  required: true,
                  message: '请选择频次单位',
                  trigger: 'change',
                },
              ]"
            >
              <el-select v-model="formData.execute_unit" placeholder="频次单位"  @change="handleChange">
                <el-option
                  v-for="item in baseInfo.date_text_default_value_new"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </el-form-item>
          </div>
        </el-form-item>
        <el-form-item label="发送当天是否重复" prop="is_repeat">
          <el-select
            v-model.trim="formData.is_repeat"
            class="w100"
            clearable
            filterable
            placeholder="请选择"
            @change="isRepeatHandle"
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="+item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </el-form-item>
        <template v-if="formData.is_repeat">
          <el-form-item label="重复频率" prop="repeat_num">
            <el-input
              v-trim
              v-model="formData.repeat_num"
              oninput="value=value.replace(/^0|[^0-9]/g,'')"
              placeholder="请输入重复频率"
              clearable
              filterable
            >
              <template slot="append">小时</template>
            </el-input>
          </el-form-item>
          <el-form-item label="开始时间" prop="start_time">
            <el-time-picker
              v-model="formData.start_time"
              :picker-options="{
                selectableRange: '00:00:00 - 23:59:59',
              }"
              class="w100"
              format="HH:mm:ss"
              value-format="HH:mm:ss"
              placeholder="开始时间"
              clearable
            />
          </el-form-item>
          <el-form-item label="终止时间" prop="end_time">
            <el-time-picker
              v-model="formData.end_time"
              :picker-options="{
                selectableRange: '00:00:00 - 23:59:59',
              }"
              class="w100"
              format="HH:mm:ss"
              value-format="HH:mm:ss"
              placeholder="终止时间"
              clearable
            />
          </el-form-item>
        </template>
        <el-form-item label="触发时间" prop="execute_time">
          <el-time-picker
            v-if="formData.execute_unit === 'hour' || formData.execute_unit === 'day'"
            v-model="formData.execute_time"
            :picker-options="{
              selectableRange: '00:00:00 - 23:59:59'
            }"
            class="w100"
            format="HH:mm:ss"
            style="width: 100%"
            value-format="HH:mm:ss"
            placeholder="触发时间"
            clearable
          />
          <el-date-picker
            v-if="formData.execute_unit && formData.execute_unit != 'hour' && formData.execute_unit != 'day'"
            v-model="formData.execute_time"
            class="w100"
            type="datetime"
            format="yyyy-MM-dd HH:mm:ss"
            value-format="yyyy-MM-dd HH:mm:ss"
            placeholder="触发时间"
            style="width: 100%"
            clearable
          />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="handleClose">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submitHandle(0)">保存</el-button>
        <el-button type="primary" :loading="triggerLoading" @click="submitHandle(1)"
          >保存并立即触发</el-button
        >
      </span>
    </el-dialog>
  </div>
</template>
<script>
import CommonTable from "@/components/CommonTable";
import { GetBaseData, GetUserList } from "@/api/common";
import { deepClone, parseTime } from "@/utils/index";
import {
  GetPrivateCustomizationList,
  AddPrivateCustomization,
  UpdatePrivateCustomization,
  DeletePrivateCustomization,
} from "@/api/systemApi/subscribeToApi";
import { GetSearchToolParamList, EexcuteDataSource } from "@/api/system";
export default {
  name: "SubscribeTableCom",
  components: {
    CommonTable,
  },
  props: {
    searchId: {
      // 自定义配置id
      type: [Number, String],
      default: "",
    },
    // 多组--报表id
    reportObj: {
      type: Object,
      default: () => {},
    },
    // 多组--tab对应id
    tabId: {
      type: [Number, String],
      default: null,
    },
    // 报表页面的搜索项数据
    param_list: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      dialogVisible: false,
      dialogAddVisible: false,
      dataLoading: false,
      listLoading: false,
      list: [],
      total: 0,
      list_function_method: "GetSubscribelist",
      formData: {
        is_repeat: 0,
        execute_unit:'hour',
        execute_time:'',
        param_list: [],
        warning_user_list: [],
        warning_user_cc_list: [],
        warning_user_cc_ids: [],
        warning_user_ids: [],
      },
      reportId: "",
      rules: {
        title: [
          {
            required: true,
            message: "请输入标题",
            trigger: ["change", "blur"],
          },
        ],
        message: [
          {
            required: true,
            message: "请输入内容",
            trigger: ["change", "blur"],
          },
        ],
        warning_user_ids: [
          {
            required: true,
            message: "请选择订阅人",
            trigger: ["change", "blur"],
          },
        ],
        warning_contact: [
          {
            required: true,
            message: "请选择订阅方式",
            trigger: ["change", "blur"],
          },
        ],
        execute_num: [
          {
            required: true,
            message: "请选择重复频率",
            trigger: ["change", "blur"],
          },
        ],
        is_repeat: [
          {
            required: true,
            message: "请选择是否重复",
            trigger: ["change", "blur"],
          },
        ],
        repeat_num: [
          {
            required: true,
            message: "请输入重复频率",
            trigger: ["change", "blur"],
          },
        ],
        execute_time: [
          {
            required: true,
            message: "选择触发时间",
            trigger: ["change", "blur"],
          },
        ],
        start_time: [
          {
            required: true,
            message: "选择开始时间",
            trigger: ["change", "blur"],
          },
        ],
        end_time: [
          {
            required: true,
            message: "选择结束时间",
            trigger: ["change", "blur"],
          },
        ],
      },
      baseInfo: {},
      // 下拉数据源对象
      codeObj: {},
      // 用户信息数据源
      warning_user_list: [],
      triggerLoading:false,
      submitLoading:false,
      submitObj:{}
    };
  },
  computed: {
    /**
     * @description: 判断是否是时间格式
     */
    isDay() {
      return function (row) {
        const arr = ["day", "year", "month", "week"];
        return arr.includes(row.param_type);
      };
    },

    /**
     * @description: 判断文案显示日还是月
     */
    textDisplay() {
      return function (row) {
        const arr = [
          "MPLUS",
          "MMINUS",
          "CMSPLUS",
          "CMEMINUS",
          "LMSPLUS",
          "LMEMINUS",
          "NMSPLUS",
          "NMEMINUS",
        ];
        return arr.includes(row.private_param_select) ? "月" : "日";
      };
    },
  },
  methods: {
    deepClone,
    parseTime,

    /**
     * @description: 检查频次变化，清空检查时间
     */
    handleChange() {
      if (this.formData.execute_time) {
        this.formData.execute_time = null
      }
    },

    /**
     * @description: 变量选择 切换后需要更新数据
     * @param {Object} row:搜索列表的行数据
     * @return {*}
     */
    selectDefaultHandle(row) {
      const arr = ["TPLUS", "MPLUS", "TMINUS", "MMINUS"];
      if (!arr.includes(row.private_param_select) && +row.param_default_value === 0) {
        row.param_default_value = "";
      }
    },

    /**
     * @description: 初始化下拉值
     */
    initInfo() {
      // 初始化报表id
      if (this.reportObj) {
        this.reportId = this.reportObj.id;
      }

      // 基础下拉
      GetBaseData({
        codetypes:
          "common_bool,param_field_type,warning_page_contact,date_text_default_value_new,private_param_type,new_param_field_type",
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

      // 抄送人，订阅人下拉
      GetUserList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, "warning_user_list", response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 打开弹框
     */
    openHandle() {
      this.dialogVisible = true;
      // 清空下拉源数据
      this.$set(this, "codeObj", {});
      // 初始化
      this.initInfo();
      // 开始调用列表接口
      this.getList();
    },

    /**
     * @description: 获取列表信息
     * @param {*} data:分页信息
     * @return {*}
     */
    getList(data = {}) {
      const Page = {
        page_size: 50,
        page_no: 1,
      };
      const listQuery = data.tableListQuery
        ? { ...Page, ...data.tableListQuery }
        : { ...Page };
      const params = {
        // this.reportId:页面中存在多个报表--对应的单个报表id    this.searchId：页面中只存在一个报表
        search_id: this.reportId || this.searchId,
        order_by: "",
        direction: "",
        ...listQuery,
      };
      this.listLoading = true;
      GetPrivateCustomizationList(params)
        .then((response) => {
          if (response.data.res_status_code === "0") {
            const { data_list = [], total_count = 0 } = response.data.res_content;
            this.list = data_list;
            this.total = total_count;
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        })
        .finally(() => {
          this.listLoading = false;
        });
    },

    /**
     * @description: 关闭订阅弹框
     */
    handleClose() {
      this.dialogAddVisible = false;
      this.resetFields();
    },

    /**
     * @description: 切换发送当天是否重复下拉，情况相关数据
     */
    isRepeatHandle() {
      this.$set(this.formData, "repeat_num", null);
      this.$set(this.formData, "start_time", null);
      this.$set(this.formData, "end_time", null);
    },

    /**
     * @description: 新增订阅
     */
    subscribeHandle() {
      this.codeObj = {};
      this.dialogAddVisible = true;
      // 获取查询条件  this.param_list：报表页面的搜索项
      if (this.param_list) {
        const list = deepClone(this.param_list);
        list.forEach((item) => {
          item.param_default_value = "";
          item.param_default_desc = "";
          item.private_param_type= 0
          item.private_param_select = null
          // 当查询数据中存在下拉源，循环获取下拉数据源
          if (item.data_source_code || item.data_source_id) {
            this.getSourceList(item);
          }
        });
        this.$set(this.formData, "param_list", list);
      }
    },

    /**
     * @description: 远程搜索
     * @param {*} query:搜索内容  item:当前行数据
     * @return {*}
     */
    remoteMethod(query, item) {
      if (query) {
        EexcuteDataSource({
          id: item.data_source_id,
          keyword_value: query,
        }).then((response) => {
          if (response.data.res_status_code == 0) {
            // 多选
            if (item.param_type == "select_multiple") {
              let list = [];
              if (this.codeObj[item.id] && this.codeObj[item.id].length > 0) {
                // 远程搜索  下拉数据源中存在数据，需要过滤已存在strValue的数据，避免数据重复
                const newOptions = response.data.res_content.filter((result) =>!this.codeObj[item.id].some((option) => option.strValue === result.strValue)
                );
                list = [...this.codeObj[item.id], ...newOptions];
              } else {
                // 正常下拉
                list = response.data.res_content;
              }
              // 将对应int类型的code转化为string类型
              this.sonvertStringHandle(item.id, list);
            } else {
              // 将对应code转化为string类型
              this.sonvertStringHandle(item.id, response.data.res_content);
            }
          } else {
            this.$message.error(response.data.res_message);
          }
        });
      }
    },

    /**
     * @description: 获取查询条件对应下拉数据源
     * @param {Object} item:行数据
     */
    getSourceList(item) {
      const { data_source_code, data_source_id, keyword, id } = item;
      if (keyword) {
        this.$set(this.codeObj, id, []);
      } else {
        EexcuteDataSource({ id: data_source_id, data_source_code }).then(
          (response) => {
            if (+response.data.res_status_code === 0) {
              // 将对应code转化为string类型
              this.sonvertStringHandle(id, response.data.res_content);
            } else {
              this.$message.error(response.data.res_message);
            }
          }
        );
      }
    },

    /**
     * @description: 将number对应code转化为string类型  原因：下拉数据源会有包含int类型的数据，但是对应入参字段需要的是string类型
     * @param {*} row
     * @return {*}
     */
    sonvertStringHandle(id, data) {
      const list = data.map((item) => ({
        ...item,
        strValue:
          typeof item.strValue === "number"
            ? item.strValue.toString()
            : item.strValue,
      }));
      this.$set(this.codeObj, id, list);
    },

    /**
     * @description: 获取查询条件下拉code对应的name
     */
    selectHandle(row) {
      // param_default_value:下拉code   param_default_desc:下拉name
      const codeList = this.codeObj[row.id] || [];
      // 类型：单选
      if (row.param_type == "select") {
        if (!row.param_default_value) {
          row.param_default_desc = "";
        } else {
          const foundItem = codeList.find(
            (v) => v.strValue === row.param_default_value
          );
          // 获取下拉code对应的name值，用于列表显示
          row.param_default_desc = foundItem ? foundItem.strKey : "";
        }
      }
       // 类型：多选
      if (row.param_type == "select_multiple") {
        // 空
        if (!row.param_default_value || row.param_default_value.length === 0) {
          row.param_default_value = "";
          row.param_default_desc = "";
        } else {
          // 获取下拉code对应的name值，用于列表显示  多选将数组转化为,号拼接
          const nameList = [];
          row.param_default_value.forEach((v) => {
            const name = codeList.find((item) => item.strValue === v);
            nameList.push(name.strKey);
          });
          row.param_default_desc =
            nameList.length > 0 ? nameList.join(",") : "";
        }
      }
    },

     /**
     * @description:搜索项类型选择 固定值/变量
     */
    paramTypeChange(row) {
      row.param_default_value = "";
    },

    /**
     * @description:重置formData表单数据
     * @param {*} row
     * @return {*}
     */
    resetFields() {
      const obj = {
        is_repeat: 0,
        param_list: [],
        warning_user_list: [],
        warning_user_cc_list: [],
        warning_user_cc_ids: [],
        warning_user_ids: [],
      };
      this.$set(this, "formData", obj);
    },

    /**
     * @description:编辑
     * @param {*} row：订阅行数据
     */
    editHandle(row) {
      this.dialogAddVisible = true;

      // 按照后端需求处理表单数据
      row.execute_time = this.parseTime(new Date(row.execute_time));

      this.formData = deepClone(row);

      // 根据列表返回生成对应的多选数组warning_user_ids,warning_user_cc_ids（订阅人数组，抄送人数组）
      const { warning_user_list, warning_user_cc_list, param_list } =this.formData;
      this.methodExtraction(warning_user_list,"warning_user_ids")
      this.methodExtraction(warning_user_cc_list,"warning_user_cc_ids")
      // 根据报表搜索项匹配编辑数据：如果编辑数据中存在param_default_value，替换掉报表搜索项中的数据
      // 要求：我的订阅弹框-- 搜索项数量和列表搜索项保持一致，搜索项值和编辑数据中的一致
      const list = deepClone(this.param_list);
      const finalList = list.map((item) => {
        // 尝试在param_list(编辑数据)中找到匹配项
        const found = param_list.find((item2) =>item2.param_field_name === item.param_field_name &&item2.param_default_value);

        // 如果找到了匹配项，则使用找到的对象替换页面搜索项中的数据
        if (found) {
          return found;
        } else {
          // 否则清空默认值和描述，返回原始项（清空原因：有的页面是从预警链接进来的，需要清除预警信息）
          item.param_default_value = "";
          item.param_default_desc = "";
          item.private_param_type= 0
          item.private_param_select = null
          return item;
        }
      });
      // 此时，finalList已经是最终的列表
      this.$set(this.formData, "param_list", finalList);
      // 当查询数据中存在下拉源，循环获取下拉数据源
      this.paramsHandle(this.formData.param_list);
    },

    // 方法抽取
    methodExtraction(list,name){
      const ids = list.map((element) => {
          return element.warning_user_id;
        });
      this.$set(this.formData, name, ids);
    },

   /**
     * @description:处理查询条件，获取对应下拉数据源
     */
    paramsHandle(param_list) {
      if (param_list && param_list.length > 0) {
        param_list.forEach((item) => {
          // 特殊点1：多选 需要进行数据类型转化
          if (item.param_type === "select_multiple" && !item.keyword) {
            // 转化字段类型，由string转化为Arrary
            if (item.param_default_value) {
              // 由字符串转化为数据
              if (item.param_default_value.includes(",")) {
                item.param_default_value = item.param_default_value.split(",");
              } else {
                item.param_default_value = [item.param_default_value];
              }
            }
          }
          // 特殊点2：远程搜索  不需要调用接口，直接前端回显
          if (item.keyword) {
            // 单选
            if (item.param_type === "select") {
              const obj = [
                {
                  strKey: item.param_default_desc,
                  strValue: item.param_default_value,
                },
              ];
              this.$set(this.codeObj, item.id, obj);
            }
            // 多选
            if (item.param_type === "select_multiple") {
              if (item.param_default_value) {
                // 将默认值统一转换为数组格式
                item.param_default_value = Array.isArray(item.param_default_value)
                  ? item.param_default_value
                  : item.param_default_value.split(",");

                // 默认描述也统一转换为数组，确保与默认值数组长度一致
                const names = (item.param_default_desc || "").split(",");
                // 合并 值和描述 为对象数组
                const combined = item.param_default_value.map(
                  (value, index) => ({
                    strValue: value,
                    strKey: names[index] || "", // 防止描述数组长度不够
                  })
                );
                // 更新codeObj以反映新的组合
                this.$set(this.codeObj, item.id, combined);
              }
            }
          } else {
            // 单选：直接获取下拉数据源即可
            if (item.data_source_code || item.data_source_id) {
              this.getSourceList(item);
            }
          }
        });
      }
    },

    /**
     * @description:删除
     * @param {*} row
     * @return {*}
     */
    deleteHandle(row) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const params = {
            id: row.id,
            warning_id: row.warning_id,
          };
          DeletePrivateCustomization(params).then((response) => {
            if (response.data.res_status_code === "0") {
              this.$message.success("删除成功!");
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },

    /**
     * @description:保存
     * @param {INT} is_execute:判断按钮类型
     * @return {*}
     */
    submitHandle(is_execute) {
      this.$refs.formData.validate((valid) => {
        if (valid) {
         this.submitObj = deepClone(this.formData)
          //处理订阅人和抄送人
          this.handleWarnUserChange(is_execute);
          // 处理多选
          this.multipleHandle();
        }
      });
    },

     /**
     * @description: 将多选对应的数据由arrary转化为string
     */
     multipleHandle() {
      this.submitObj.param_list.forEach((item) => {
        if (item.param_type === "select_multiple") {
          item.param_default_value =item.param_default_value.length > 0? item.param_default_value.join(","): "";
        }
      });
    },

    /**
     * @description:根据多选数组，处理成后端需要的warning_user_list，warning_user_cc_list数组
       @param {INT} is_execute:判断按钮类型
     */
    async handleWarnUserChange(is_execute) {
      let { warning_user_ids, warning_user_cc_ids } = this.submitObj;

      // 先把 this.warning_user_list 转换为一个 id 为 key 的对象，这样查找的时间复杂度为 O(1)
      const warningUserList = deepClone(this.warning_user_list);
      const userMap = warningUserList.reduce((map, user) => {
        map[user.id] = {
          warning_user_id: user.id,
          warning_user_name: user.user_name,
        };
        return map;
      }, {});
      // 使用 map 对象进行查找，替代 filter 和 map 操作
      if (warning_user_ids && warning_user_ids.length > 0) {
        const warning_user_list = warning_user_ids.map((id) => userMap[id]).filter(Boolean); // 过滤可能的 undefined
        this.$set(this.submitObj, "warning_user_list", warning_user_list);
      }
      if (warning_user_cc_ids && warning_user_cc_ids.length > 0) {
        const warning_user_cc_list = warning_user_cc_ids.map((id) => userMap[id]).filter(Boolean); // 过滤可能的 undefined
        this.$set(this.submitObj, "warning_user_cc_list", warning_user_cc_list);
      }

      // 处理formData数据格式，
      this.submitObj.repeat_num = +this.submitObj.repeat_num;
      this.submitObj.execute_num = +this.submitObj.execute_num;
      this.submitObj.search_id = this.reportId || this.searchId;
      const params = { ...this.submitObj };
      params.is_execute = Boolean(is_execute);
      // 编辑：id   新增：0
      const private_id = this.submitObj.id || 0;
      params.report_url = await this.removePrivateIdFromUrl(window.location.href,private_id);
      this.submit(params,is_execute);
    },

    /**
     * @description: 对发送订阅地址进行处理，1.是否包含private_id  2.是否包含?
     * @param {*} row
     * @return {*}
     */
    removePrivateIdFromUrl(url, newValue) {
      let link;
      if (url.includes("private_id")) {
        const linkStr = "private_id=" + this.$route.query.private_id;
        link = url.replace(linkStr, "private_id=" + newValue);
      } else {
        link = `${url}${url.includes("?") ? "&" : "?"}private_id=${newValue}`;
      }
      return link;
    },

    /**
     * @description:保存
     * @param {*} params:入参
     * @return {*}
     */
    submit(params,is_execute) {
      is_execute ? this.triggerLoading = true : this.submitLoading = true
      const Api = {
        add: AddPrivateCustomization,
        edit: UpdatePrivateCustomization,
      };
      const type = params.id && params.warning_id ? "edit" : "add";
      Api[type](params).then((response) => {
        if (response.data.res_status_code === "0") {
          this.$message.success("保存成功!");
          this.dialogAddVisible = false;
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      }).finally(() => {
        is_execute ? this.triggerLoading = false : this.submitLoading = false
      })
    },
  },
};
</script>
<style lang="scss" scoped>
.subscribe_btn {
  margin: -10px 0px 10px 0px;
}
.quantity-input {
  ::v-deep .el-input-group__append {
    padding: 0 16.5px;
  }
}
.is-create /deep/ {
  .el-dialog__body {
    max-height: 80vh;
    overflow: hidden;
    overflow-y: auto;
  }
  .el-tag {
    border-radius: 10px;
    padding: 0 8px;
  }
}
/deep/ .el-form-item--mini .el-form-item__content {
  line-height: 28px;
}
.execute_num_unit {
  margin-bottom: -15px;
}
.delete {
  margin-left: 10px;
  /deep/.el-icon-delete:before {
    color: red;
    font-size: 16px;
  }
}
.edit {
  /deep/.el-icon-edit:before {
    font-size: 16px;
  }
}
</style>
