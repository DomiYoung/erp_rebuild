<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/celeb/commonList/platformRecharge/TempConsumeModule"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 后端需求，调用自定义删除方法 -->
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 0"
          icon="el-icon-delete"
          @click.native="handleDelet()"
          >删除</el-dropdown-item
        >
      </template>
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="暂估单号" prop="temp_no">
                <el-input
                  v-model.trim="formdata.temp_no"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  disabled
                  clearable
                  placeholder="草稿"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_temp_consum_status"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="单据类型" prop="doc_type">
                <el-select
                  v-model="formdata.doc_type"
                  filterable
                  disabled
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_temp_consum_type"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="创建方式" prop="create_type">
                <el-select
                  v-model="formdata.create_type"
                  filterable
                  disabled
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_temp_consum_create_type"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="暂估消耗月份" prop="temp_month">
                <el-date-picker
                  style="width: 200px"
                  v-model="formdata.temp_month"
                  :picker-options="pickerOptions"
                  value-format="yyyy-MM"
                  type="month"
                  placeholder="选择月"
                >
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="付款公司" prop="payment_company_no">
                <el-select
                  ref="document"
                  v-model="formdata.payment_company_no"
                  :remote-method="remoteCompany"
                  remote
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  placeholder="请选择"
                  filterable
                  @change="companyHandle"
                >
                  <el-option
                    v-for="item in subjectOrCustomersList"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="供应商" prop="provider_no">
                <ChooseMain
                  :nc-id.sync="formdata.provider_no"
                  :is-need-filter="true"
                  :is-check-link="false"
                  :nc-name.sync="formdata.provider_name"
                  @select="provideNoSelectHandle"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-model="formdata.currency"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  type="textarea"
                  placeholder="请填写备注，不超过120个字符"
                  v-model.trim="formdata.remark"
                  maxlength="120"
                  clearable
                  autosize
                  show-word-limit
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :span="18">
              <el-form-item label="附件" prop="file_list">
                <UploadFile
                  id="logo2"
                  :is-allow="flagType !== 3"
                  :version="2"
                  :files.sync="formdata.file_list"
                  :max-files="9999"
                  :disabled="flagType == 3"
                  class="uploadClas"
                  @changeFileList="uploadFile"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableItemsSlots">
        <el-row v-if="flagType !== 3" class="mg_bom_10">
          <el-col :span="14">
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              round
              type="default"
              icon="el-icon-close"
              @click="handleRemove"
              >删除
              <span v-if="multipleSelection.length"
                >( {{ multipleSelection.length }} )</span
              >
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
              >引用订单明细</el-button
            >
          </el-col>
        </el-row>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :height="tableHeight"
            :list="formdata.detail_list"
            :total="0"
            :isShowIndex="true"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            field-conf-method="Jinjia.CELEB.API.PlateformRecharge.GetTempConsumeDetailList"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 系统余额 -->
            <template slot-scope="scope" slot="amount">
              <span v-if="flagType === 3">{{
                amountFormat(scope.row.amount)
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.amount'"
                :rules="rules.amount"
              >
                <el-input-number
                  v-trim
                  :precision="2"
                  v-model="scope.row.amount"
                  :controls="false"
                  class="text-right w100"
                  size="mini"
                  @focus="focus($event)"
                  @change="inputHandle(scope.row)"
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <!-- 选择系统账户 -->
    <ReferenceOrderDetails
      ref="ReferenceOrderDetails"
      :show="false"
      :detailObj="detailObj"
      @select="selectHandle"
    />
  </div>
</template>
<script>
import CommonPage from "@/views/commonPage/commonForm";
import waves from "@/directive/waves"; // Waves directive
import { GetBaseData } from "@/api/common";
import CommonTable from "@/components/CommonTable";
import UploadFile from "@/components/UploadFile";
import { amountFormat } from "@/utils/index";
import ChooseMain from "@/components/ChooseMain"; // 客商
import Api from "@/api/platformRecharge/index";
import { debounce } from "lodash";
import { getPreviousMonth } from "@/utils";
import ReferenceOrderDetails from "./components/ReferenceOrderDetails";
import Apis from "@/api/commonPage/commonList.js";
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: "Detail",
  components: {
    CommonPage,
    CommonTable,
    UploadFile,
    ChooseMain,
    ReferenceOrderDetails,
  },
  directives: {
    waves,
  },
  mixins: [resizableTableMixin],
  data() {
    return {
      formdata: {
        doc_type: 2,
        payment_company_no: "",
        create_type: 2,
        detail_list: [],
        currency: "CNY",
        currency_name: "人民币",
        temp_month: getPreviousMonth(), //默认前一个月
      },
      multipleSelection: [],
      subjectOrCustomersList: [],
      rules: {
        temp_month: [
          {
            required: true,
            message: "请选择暂估消耗月份",
            trigger: ["blur", "change"],
          },
        ],
        payment_company_no: [
          {
            required: true,
            message: "请选择付款公司",
            trigger: ["blur", "change"],
          },
        ],
        provider_no: [
          {
            required: true,
            message: "请选择供应商",
            trigger: ["blur", "change"],
          },
        ],
        currency: [
          {
            required: true,
            message: "请选择币种",
            trigger: ["blur", "change"],
          },
        ],
        amount: [{ required: true, message: "", trigger: ["blur", "change"] }],
      },
      pickerOptions: this.getTime(),
      module: "celeb",
      docModel: "TempConsumeModule",
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      provider_no_before: "",
      provider_name_before: "",
      payment_company_no_before: "",
      slotDelIds: "", // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: "",
      detailObj: {},
    };
  },
  created() {
    this.getInfo();
  },
  watch: {
    // 监听付款公司id变化，变化后将之前的值赋给payment_company_id_before
    "formdata.payment_company_no": {
      handler(newVal, oldVal) {
        this.payment_company_no_before = oldVal;
      },
      immediate: true,
    },
  },
  methods: {
    amountFormat,

    /**
     * @description:设置暂估消耗月份禁止选择本月以后
     * @param {type}time：当前月
     * @return {type}
     */
    getTime() {
      return {
        disabledDate(time) {
          const end = new Date();
          end.setDate(1);
          // 设置为下个月的第一天
          end.setMonth(end.getMonth() + 1);
          end.setDate(end.getDate() - 1);

          return time.getTime() > end.getTime();
        },
      };
    },

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data;
    },

    /**
     * @description: 明细表格处理
     * @param {type}row：当前行数据
     */
    inputHandle(row) {
      const { amount, storage_amount, unstorage_amount,tax_rate } = row;
      /* 暂估消耗金额(含税)不限制输入正负
        规则：
          1. 负数：暂估消耗明细行金额绝对值必须小于等于订单已入库金额
          2. 正数：暂估消耗明细行金额必须小于等于订单未入库金额
        暂估消耗金额(不含税)计算规则：
          暂估消耗金额(不含税)= 暂估消耗金额(含税)/ （1+税率）
          */
      if (amount < 0) {
        const amounts = Math.abs(amount);
        if (amounts > storage_amount) {
          row.amount = "";
          return this.$message.error(
            "暂估消耗明细行金额绝对值必须小于等于订单已入库金额"
          );
        }else {
          row.amount_no_tax = amount/(1+tax_rate)
        }
      } else {
        if (amount > unstorage_amount) {
          row.amount = "";
          return this.$message.error(
            "暂估消耗明细行金额必须小于等于订单未入库金额"
          );
        }else {
          row.amount_no_tax = amount/(1+tax_rate)
        }
      }
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    getList(data = {}) {
      this.listLoading = true;
      const query = {
        master_id: this.$route.query.id,
        page_size: 50,
        page_no: 1,
      };
      let listQuery = {};
      if (data.tableListQuery) {
        listQuery = Object.assign(query, data.tableListQuery); // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = Object.assign({}, query);
      }
      const { page_size, page_no } = listQuery;
      const PageInfo = {
        page_size,
        page_no,
      };
      const params = {
        docModel: "TempConsumeModule",
        queryName: "GetTempConsumeDetailList",
        ...PageInfo,
        query: listQuery,
      };
      const paramsObj = {
        module: "celeb",
        params: { ...params },
      };
      Apis.GetDocumentPageList(paramsObj).then((res) => {
        if (res.data.res_status_code === "0") {
          const { data_list, total_count } = res.data.res_content;
          this.$set(this.formdata, "detail_list", data_list);
          this.total = total_count > 10 ? total_count : 0;
        } else {
          this.$message.error(res.data.res_message);
        }
      }).finally(() => {
        this.listLoading = false;
      })
    },

    /**
     * @description: 选择付款公司后的数据处理
     * @param {type}
     * @return {type}
     */
    companyHandle(val) {
      const findItem = this.subjectOrCustomersList.find(
        (item) => item.id === this.formdata.payment_company_no
      );
      // 获取公司名
      if (findItem) {
        this.formdata.payment_company_name = findItem.name;
      }
      this.detailListClear(
        val,
        "付款公司",
        "payment_company_no",
        "payment_company_no_before"
      );
    },

    /**
     * @description: 选择供应商后的数据处理
     * @param {type}
     * @return {type}
     */
    provideNoSelectHandle() {
      const { provider_no, provider_name } = this.formdata;
      // 记录当前选择供应商数据，提醒弹框取消后需要复原原数据
      this.$set(this, "provider_no_before", provider_no);
      this.$set(this, "provider_name_before", provider_name);
      this.detailListClear(
        null,
        "供应商",
        "provider_no",
        "provider_no_before",
        "provider_name",
        "provider_name_before"
      );
    },

    /**
     * @description:  单据类型切换清空明细
     * @param {type} val：当前值; title:提醒标题; key:字段编码, key_before:旧字段编码, key_name:字段名, key_name_before:旧字段名
     * @return {type}
     */
    detailListClear(val, title, key, key_before, key_name, key_name_before) {
      if (this.formdata.detail_list.length === 0) return;
      this.$confirm(`您更改${title}后会清空现有的明细列表，是否继续`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          // 获取删除ids
          this.deleteldHandle();
          if (val) {
            this.$set(this, key_before, val);
          } else {
            this.$set(this, key_before, this.formdata[key]);
            this.$set(this, key_name_before, this.formdata[key_name]);
          }
          this.$set(this.formdata, "detail_list", []);
        })
        .catch(() => {
          this.$set(this.formdata, key, this[key_before]);
          if (key_name) {
            this.$set(this.formdata, key_name, this[key_name_before]);
          }

          this.$message({
            type: "info",
            message: "已取消",
          });
        })
        .finally(() => {
          this.$refs.document.blur();
        });
    },

     /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const status = this.formdata.detail_list.every((v) => v.id === 0);
      if (!status && this.flagType === 2) {
        this.deleteIds = [];
        this.formdata.detail_list.forEach((element) => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id);
          }
        });
        this.slotDelIds = this.deleteIds.join(",");
      }
    },

    /**
     * @description: 上传文件处理
     * @param {type}
     * @return {type}
     */
    uploadFile(val) {
      this.$set(this.formdata, "file_list", val);
      this.$refs.formSlots.validateField("file_list");
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          "celeb_plateform_temp_consum_status,celeb_plateform_temp_consum_create_type,celeb_plateform_temp_consum_type,currency",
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
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select();
    },

    /**
     * @description: 引用系统账户选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data) {
      const list = [...this.formdata.detail_list, ...data];
      this.$set(this.formdata, "detail_list", list);
    },

    /**
     * @description: 附件出来
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, "file_list", data.formValue.file_list);
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, "formdata", Object.assign({}, data.formValue));
        // 明细获取
        this.getList();
        // 公司主体回显处理
        this.subjectOrCustomersList = [
          {
            id: this.formdata.payment_company_no,
            name: this.formdata.payment_company_name,
          },
        ];
      }
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments() {
      if (!this.formdata.payment_company_no) {
        return this.$message.warning("请先选择付款公司！");
      }
      if (!this.formdata.provider_no) {
        return this.$message.warning("请先选择供应商！");
      }
      const {
        provider_name,
        provider_no,
        payment_company_name,
        payment_company_no,
      } = this.formdata;
      const list = [];
      // 过滤已经选择的数据
      this.formdata.detail_list.forEach((item) => {
        list.push(item.order_line_no);
      });
      const order_line_nos = list.join(",");
      // 弹框默认初始值
      this.detailObj = {
        provider_name,
        provider_no,
        payment_company_name,
        payment_company_no,
        order_line_nos,
      };
      this.$refs.ReferenceOrderDetails.handleOpen();
    },

    /**
     * @description: 页面假删除
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, "index", index);
      });
      const _multipleSelection = this.multipleSelection.slice(0);
      const indexArr = _multipleSelection.map((item, index) => item.index);
      this.listRowDel(indexArr);
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     */
    listRowDel(indexArr) {
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          const list = this.formdata.detail_list;
          const newList = [];
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element);
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id);
              }
            }
          });
          this.slotDelIds = this.deleteIds.join(",");
          this.$set(this.formdata, "detail_list", newList);
          this.forceUpdate();
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },

    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs["formSlots"].validate((valid) => {
          if (valid) {
            if (this.formdata.detail_list.length === 0) {
              this.$message.error("请至少选择保存一条明细数据");
              return false;
            }
            // 复制的时候，处理明细表格id=0
            if (
              this.formdata.detail_list.length > 0 &&
              (this.flagType === 4 || this.flagType === 1)
            ) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0;
              });
            }
            const testFormDataCp = Object.assign({}, this.formdata);
            resolve({
              type: "form",
              valid,
              formData: testFormDataCp,
            });
          } else {
            reject({
              valid: false,
              message: "表单校验不通过",
            });
          }
        });
      });
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs["tableSlots"].validate((valid) => {
          if (valid) {
            const testTableDataCp = Object.assign(
              [],
              this.formdata["detail_list"]
            );
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0;
              });
            }
            resolve({
              type: "table",
              valid,
              tableData: testTableDataCp,
            });
          } else {
            reject({
              valid: false,
              message: "明细校验不通过",
            });
          }
        });
      });
    },

    /**
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query);
      } else {
        this.subjectOrCustomersList = [];
      }
    },

    /**
     * @description: 远程搜索方法
     * @param {*} query
     * @return {*}
     */
    GetCompanyCode: debounce(async function (query) {
      try {
        const res = await Api.GetCompanyListByUser({ name: query });
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      } catch (err) {
        console.log(err);
      }
    }, 500),

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, "status", 0);
        data.formValue = this.formdata;
      }
    },
    
     /**
     * @description: 整个单据删除
     * @param {*}
     * @return {*}
     */
    handleDelet() {
      const params = {
        id: this.formdata.id,
        docModel: "TempConsumeModule",
      };
      Api.DeleteTempConsum(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: "success",
            message: "删除成功",
          });
          const formInstance = this.$refs["commonPage"];
          formInstance.closeCurrentPage();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
  },
};
</script>
<style lang='scss' scoped>
</style>
