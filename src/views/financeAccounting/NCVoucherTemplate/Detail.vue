<template>
  <div
    :loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container" align="middle">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <el-button
                    v-rainbow-sparkle
                    size="mini"
                    class="custom-button hasIcon-btn color333"
                    type="default"
                    icon="el-icon-back"
                    @click="closeCurrentPage"
                  >返回</el-button>
                  <el-button
                    v-if="!isReadOnly"
                    v-rainbow-sparkle
                    type="primary"
                    class="custom-button hasIcon-btn primary-btn"
                    @click="saveTemplate"
                  >保存</el-button>
                  <el-button
                    v-if="
                      isReadOnly &&
                        [0, 2].includes(Number(templateForm.status))
                    "
                    v-rainbow-sparkle
                    v-preventReClick
                    size="mini"
                    icon="el-icon-edit"
                    class="custom-button hasIcon-btn primary-btn"
                    type="primary"
                    @click="toEdit"
                  >去编辑</el-button>
                </el-col>
                <el-col :span="4" class="el-dropdown-container">
                  <el-dropdown
                    v-if="isReadOnly"
                    trigger="click"
                    style=""
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link">
                      操作
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        icon="el-icon-tickets"
                        @click.native="handleCopyOpr"
                      >复制</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
                <el-col :span="8" />
              </el-row>
            </el-col>
            <el-col
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="flex_start_center"
            >
              <slot name="formTopRightSlots"></slot>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <!-- 模板信息 -->
        <el-form
          ref="templateForm"
          :model="templateForm"
          :rules="rules"
          label-width="100px"
        >
          <el-card shadow="hover" class="template-info">
            <el-divider content-position="left">模板信息</el-divider>
            <el-row>
              <el-col :span="8">
                <el-form-item label="模板名称" prop="name">
                  <el-input
                    v-model="templateForm.name"
                    :disabled="isReadOnly"
                    placeholder="请输入模板名称"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="模板编码" prop="code">
                  <el-input
                    v-model="templateForm.code"
                    disabled
                    placeholder="请输入模板编码"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="业务单据" prop="business_type_code">
                  <el-select
                    v-model="templateForm.business_type_code"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                    @change="changeBusinessTypeCode"
                  >
                    <el-option
                      v-for="item in documentOptions"
                      :key="item.strValue"
                      :label="item.strKey"
                      :value="item.strValue"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="模板分类" prop="template_type">
                  <el-select
                    v-model="templateForm.template_type"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                  >
                    <el-option
                      v-for="item in baseInfo.voucher_template_type"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="16">
                <el-form-item label="模板说明">
                  <el-input
                    v-model="templateForm.remark"
                    :disabled="isReadOnly"
                    placeholder="请输入备注"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>

          <!-- 数据筛选 -->
          <el-card shadow="hover" class="data-filter">
            <el-divider content-position="left">数据筛选</el-divider>
            <div v-if="!isReadOnly" class="import-opr-container">
              <el-button
                type="primary"
                class="hasIcon-btn primary-btn"
                icon="el-icon-plus"
                round
                @click="addConditionRow"
              >新增行</el-button>
              <el-button
                :disabled="selectedConditionRows.length <= 0"
                type="default"
                icon="el-icon-delete"
                round
                @click="removeConditionRows"
              >删除行</el-button>
            </div>

            <el-table
              :data="templateForm.condition_detail"
              :disabled="isReadOnly"
              border
              @selection-change="handleConditionSelection"
            >
              <el-table-column v-if="!isReadOnly" type="selection" width="40" />
              <el-table-column prop="is_and" label="条件关系" width="100">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'condition_detail.' + scope.$index + '.is_and'"
                    :rules="{
                      required: true,
                      message: '请选择条件关系',
                      trigger: 'change'
                    }"
                  >
                    <el-select
                      v-model="scope.row.is_and"
                      :disabled="isReadOnly"
                      filterable
                      class="full-width"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in baseInfo.is_and"
                        :key="item.value"
                        :label="item.name"
                        :value="+item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column prop="field_name" label="业务字段" width="200">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'condition_detail.' + scope.$index + '.field_name'"
                    :rules="{
                      required: true,
                      message: '请选择业务字段',
                      trigger: 'change'
                    }"
                  >
                    <el-select
                      v-model="scope.row.field_name"
                      :disabled="isReadOnly"
                      filterable
                      class="full-width"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in fieldOptions"
                        :key="item.value"
                        :label="item.text"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column prop="rules_type" label="匹配规则" width="150">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'condition_detail.' + scope.$index + '.rules_type'"
                    :rules="{
                      required: true,
                      message: '请选择匹配规则',
                      trigger: 'change'
                    }"
                  >
                    <el-select
                      v-model="scope.row.rules_type"
                      :disabled="isReadOnly"
                      filterable
                      class="full-width"
                      placeholder="请选择"
                    >
                      <el-option
                        v-for="item in baseInfo.voucher_rules_type"
                        :key="item.value"
                        :label="item.name"
                        :value="+item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>

              <el-table-column prop="target_value" label="匹配值" width="200">
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'condition_detail.' + scope.$index + '.target_value'"
                    :rules="{
                      required: true,
                      message: '请输入匹配值',
                      trigger: ['change', 'blur']
                    }"
                  >
                    <el-input
                      v-model="scope.row.target_value"
                      :disabled="isReadOnly"
                      class="full-width"
                      placeholder="请输入匹配值"
                    />
                  </el-form-item>
                </template>
              </el-table-column>
            </el-table>
          </el-card>

          <!-- 凭证信息 -->
          <el-card shadow="hover" class="voucher-info">
            <el-divider content-position="left">凭证信息</el-divider>
            <el-row>
              <el-col :span="6">
                <el-form-item label="核算主体" prop="info.orgcode">
                  <el-select
                    v-model="templateForm.info.orgcode"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="店铺" prop="info.shop">
                  <el-select
                    v-model="templateForm.info.shop"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="凭证类别" prop="info.voucher_type">
                  <el-select
                    v-model="templateForm.info.voucher_type"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                  >
                    <el-option
                      v-for="item in baseInfo.voucher_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="凭证日期" prop="info.createdate">
                  <el-select
                    v-model="templateForm.info.createdate"
                    :disabled="isReadOnly"
                    filterable
                    placeholder="请选择"
                    class="full-width"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-card>

          <!-- 凭证明细 -->
          <el-card shadow="hover" class="voucher-detail">
            <el-divider content-position="left">凭证明细</el-divider>
            <div v-if="!isReadOnly" class="import-opr-container">
              <el-button
                v-if="templateForm.business_type_code"
                type="primary"
                class="hasIcon-btn primary-btn"
                icon="el-icon-plus"
                round
                @click="addDetailRow"
              >新增行</el-button>
              <el-button
                :disabled="selectedDetailRows.length <= 0"
                type="default"
                icon="el-icon-delete"
                round
                @click="removeDetailRows"
              >删除行</el-button>
            </div>

            <el-table
              :data="templateForm.detail_list"
              :disabled="isReadOnly"
              border
              @selection-change="handleDetailSelection"
            >
              <el-table-column v-if="!isReadOnly" type="selection" width="40" />
              <el-table-column
                prop="line_no"
                label="行号"
                width="60"
                align="left"
              >
                <template
                  slot-scope="scope"
                >{{ scope.row.line_no || scope.$index + 1 }}
                </template>
              </el-table-column>
              <el-table-column prop="remark" label="摘要">
                <template slot-scope="scope">
                  <FormulaEditor
                    :valid-list="validList"
                    :default-props="defaultProps"
                    :editor-value="scope.row.remark"
                    :is-read-only="isReadOnly"
                    :class="[
                      'formula-editor-custom',
                      { 'read-only': isReadOnly }
                    ]"
                    type="input"
                    @submit="
                      resultObj => editorSubmit(scope.row, 'remark', resultObj)
                    "
                    @update="
                      value => updateEditorValue(scope.row, 'remark', value)
                    "
                  />
                </template>
              </el-table-column>
              <el-table-column prop="debit_credit" label="借贷方" width="90">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.debit_credit"
                    :disabled="isReadOnly"
                    class="full-width"
                    filterable
                  >
                    <el-option
                      v-for="item in baseInfo.debit_credit"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                prop="account_source"
                label="科目来源"
                width="120"
              >
                <template slot-scope="scope">
                  <el-form-item
                    :prop="'detail_list.' + scope.$index + '.account_source'"
                    :rules="{
                      required: true,
                      message: '请选择科目来源',
                      trigger: 'change'
                    }"
                  >
                    <el-select
                      v-model="scope.row.account_source"
                      :disabled="isReadOnly"
                      filterable
                      class="full-width"
                      @change="handleAccountSourceChange(scope.row)"
                    >
                      <el-option
                        v-for="item in baseInfo.business_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column prop="target_value" label="入参目标值">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.target_value"
                    :disabled="isTargetValueDisabled(scope.row)"
                    filterable
                    class="full-width"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="account_title" label="科目">
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.account_title"
                    :disabled="isAccountTitleDisabled(scope.row)"
                    filterable
                    class="full-width"
                    placeholder="请输入"
                  />
                </template>
              </el-table-column>
              <el-table-column prop="currency" label="币种">
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.currency"
                    :disabled="isReadOnly"
                    filterable
                    class="full-width"
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column prop="totalmny" label="原币金额">
                <template slot-scope="scope">
                  <FormulaEditor
                    :valid-list="validList"
                    :editor-value="scope.row.totalmny"
                    :default-props="defaultProps"
                    :is-read-only="isReadOnly"
                    :class="[
                      'formula-editor-custom',
                      { 'read-only': isReadOnly }
                    ]"
                    type="input"
                    @submit="
                      resultObj =>
                        editorSubmit(scope.row, 'totalmny', resultObj)
                    "
                    @update="
                      value => updateEditorValue(scope.row, 'totalmny', value)
                    "
                  />
                </template>
              </el-table-column>
              <el-table-column prop="localtotalmny" label="本币金额">
                <template slot-scope="scope">
                  <FormulaEditor
                    :valid-list="validList"
                    :default-props="defaultProps"
                    :editor-value="scope.row.localtotalmny"
                    :is-read-only="isReadOnly"
                    :class="[
                      'formula-editor-custom',
                      { 'read-only': isReadOnly }
                    ]"
                    type="input"
                    @submit="
                      resultObj =>
                        editorSubmit(scope.row, 'localtotalmny', resultObj)
                    "
                    @update="
                      value =>
                        updateEditorValue(scope.row, 'localtotalmny', value)
                    "
                  />
                </template>
              </el-table-column>
            </el-table>
          </el-card>

          <!-- 核算项目 -->
          <el-card shadow="hover" class="assisting-detail">
            <el-divider content-position="left">核算项目</el-divider>
            <div v-if="!isReadOnly" class="import-opr-container">
              <el-button
                type="primary"
                class="hasIcon-btn primary-btn"
                icon="el-icon-plus"
                round
                @click="addAssistingRow"
              >新增行</el-button>
              <el-button
                :disabled="selectedAssistingRows.length <= 0"
                type="default"
                icon="el-icon-delete"
                round
                @click="removeAssistingRows"
              >删除行</el-button>
            </div>

            <el-table
              :data="templateForm.assisting_detail"
              :disabled="isReadOnly"
              border
              @selection-change="handleAssistingSelection"
            >
              <el-table-column v-if="!isReadOnly" type="selection" width="40" />
              <el-table-column prop="line_no" label="行号" width="60">
                <template slot-scope="scope">{{ scope.$index + 1 }}</template>
              </el-table-column>
              <el-table-column
                prop="master_line_no"
                label="凭证行号"
                width="120"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.master_line_no"
                    :disabled="isReadOnly"
                    placeholder="请输入凭证行号"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="account_item_type"
                label="核算项目类型"
                width="200"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.account_item_type"
                    :disabled="isReadOnly"
                    filterable
                  >
                    <el-option
                      v-for="item in accountItemTypeOptions"
                      :key="item.strValue"
                      :label="item.strKey"
                      :value="item.strValue"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                prop="account_item_src"
                label="核算项目来源"
                width="200"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.account_item_src"
                    filterable
                    @change="handleAccountSrcChange(scope.row)"
                  >
                    <el-option
                      v-for="item in baseInfo.account_item_src"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                prop="account_item_name"
                label="核算项目名称"
                width="200"
              >
                <template slot-scope="scope">
                  <el-select
                    v-model="scope.row.account_item_name"
                    :disabled="isReadOnly || ['',1].includes(scope.row.account_item_src)"
                    filterable
                    placeholder="请选择"
                  >
                    <el-option
                      v-for="item in fieldOptions"
                      :key="item.value"
                      :label="item.text"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column
                prop="account_item_value"
                label="核算项目固定值"
                width="120"
              >
                <template slot-scope="scope">
                  <el-input
                    v-model="scope.row.account_item_value"
                    :disabled="isReadOnly || ['',0].includes(scope.row.account_item_src)"
                    placeholder="请输入"
                  />
                </template>
              </el-table-column>
            </el-table>
          </el-card>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
import {
  Save,
  GetVoucherTemplateById,
  GetVoucherFieldList,
  GetSelectVoucherFieldList
} from '@/api/financeAccounting/NCVoucherTemplate'
import FormulaEditor from '@/components/LowCodeComponents/v1.0/FormulaEditor'
import { EexcuteDataSource } from '@/api/system'
import { GetBaseData } from '@/api/common'

export default {
  components: {
    FormulaEditor
  },
  data() {
    return {
      loading: true,
      id: null,
      baseInfo: {},
      defaultProps: {
        children: 'child',
        label: 'text',
        value: 'value'
      },
      isReadOnly: false, // 用于控制表格是否只读
      templateForm: {
        name: '',
        template_type: null,
        business_type_code: '',
        remark: '',
        condition_detail: [],
        detail_list: [],
        assisting_detail: [],
        info: {
          orgcode: '',
          voucher_type: '',
          createdate: ''
        }
      },
      fieldOptions: [],
      selectedConditionRows: [],
      selectedDetailRows: [],
      selectedAssistingRows: [],
      // 模拟的下拉框选项
      c: {},
      documentOptions: [],
      accountItemTypeOptions: [],
      validList: [],
      rules: {
        name: [
          { required: true, message: '模板名称不能为空', trigger: 'blur' }
        ],
        business_type_code: [
          { required: true, message: '业务单据不能为空', trigger: 'change' }
        ],
        template_type: [
          { required: true, message: '模板分类不能为空', trigger: 'change' }
        ],
        'info.orgcode': [
          { required: true, message: '核算主体不能为空', trigger: 'change' }
        ],
        'info.voucher_type': [
          { required: true, message: '凭证类别不能为空', trigger: 'change' }
        ],
        'info.createdate': [
          { required: true, message: '凭证日期不能为空', trigger: 'change' }
        ],
        target_value: [
          { validator: this.validateTargetValue, trigger: 'change' }
        ],
        account_title: [
          { validator: this.validateAccountTitle, trigger: 'blur' }
        ]
      },
      CONDITION_TEMPLATE: {
        is_and: '',
        field_name: '',
        rules_type: '',
        target_value: ''
      },

      DETAIL_TEMPLATE: {
        line_no: 0,
        remark: '',
        debit_credit: 'debit', // 默认值
        account_source: '',
        target_value: '',
        account_title: '',
        currency: '', // 默认值
        totalmny: '', // 默认值
        taxrate: '' // 默认值
      },

      ASSISTING_TEMPLATE: {
        line_no: 0,
        account_item_type: '',
        account_item_name: '',
        account_item_value: '',
        account_item_src: ''
      }
    }
  },
  created() {
    this.initializeData()
  },
  methods: {
    /**
     * @description: 动态验证 target_value 是否必填
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 回调函数
     */
    validateTargetValue(rule, value, callback) {
      if (this.currentRow.account_source !== 1 && !value) {
        callback(new Error('入参目标值不能为空'))
      } else {
        callback()
      }
    },

    /**
     * @description: 动态验证 account_title 是否必填
     * @param {Object} rule 规则
     * @param {String} value 值
     * @param {Function} callback 回调函数
     */
    validateAccountTitle(rule, value, callback) {
      if (this.currentRow.account_source === 1 && !value) {
        callback(new Error('科目不能为空'))
      } else {
        callback()
      }
    },

    /**
     * @description: 获取业务单据列表
     * @param {String} query 查询条件
     */
    async getVoucherBusinessList(query) {
      try {
        const response = await EexcuteDataSource({
          data_source_code: 'GetVoucherBusinessList',
          keyword_value: query || ''
        })
        if (Number(response.data.res_status_code) === 0) {
          const listData = response.data.res_content
          this.documentOptions = listData
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取业务单据下拉数据源失败')
      }
    },

    /**
     * @description: 获取核算项目列表
     * @param {String} query 查询条件
     */
    async getAssistingAccountBaseList(query) {
      try {
        const response = await EexcuteDataSource({
          data_source_code: 'GetAssistingAccountBaseList',
          keyword_value: query || ''
        })
        if (Number(response.data.res_status_code) === 0) {
          const listData = response.data.res_content
          this.accountItemTypeOptions = listData
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('获取核算项目列表失败')
      }
    },

    /**
     * @description: 获取基础数据
     */
    async getInfo() {
      try {
        const res = await GetBaseData({
          codetypes:
            'voucher_template_type,voucher_rules_type,voucher_type,business_type,debit_credit,is_and,account_item_src'
        })
        this.baseInfo = res.data.res_content
      } catch (error) {
        this.$message.error('获取模板分类失败')
        throw error
      }
    },

    // 处理核算项目开源改变
    handleAccountSrcChange(row) {
      if (Number(row.account_item_src) === 0) {
        row.account_item_value = '' // 清空核算项目固定值
      } else {
        row.account_item_name = '' // 清空核算项目名称
      }
    },

    /**
     * @description: 处理科目来源改变
     * @param {Object} row 行数据
     */
    handleAccountSourceChange(row) {
      if (Number(row.account_source) === 1) {
        row.target_value = '' // 清空入参目标值
      } else {
        row.account_title = '' // 清空科目
      }
    },

    /**
     * @description: 判断入参目标值是否禁用
     * @param {Object} row 行数据
     */
    isTargetValueDisabled(row) {
      return Number(row.account_source) === 1 || this.isReadOnly
    },

    /**
     * @description: 判断科目是否禁用
     * @param {Object} row 行数据
     */
    isAccountTitleDisabled(row) {
      return Number(row.account_source) !== 1 || this.isReadOnly
    },

    /**
     * @description: 业务单据改变 重新获取业务字段列表
     */
    changeBusinessTypeCode() {
      // 保存当前的模板名称
      const currentName = this.templateForm.name

      // 重置表单数据
      this.templateForm = {
        name: currentName, // 保留模板名称
        template_type: null,
        business_type_code: this.templateForm.business_type_code, // 保留新选择的业务单据
        remark: '',
        condition_detail: [],
        detail_list: [],
        assisting_detail: [],
        info: {
          orgcode: '',
          voucher_type: '',
          createdate: ''
        }
      }

      // 清空字段选项
      this.fieldOptions = []

      // 重新获取业务字段列表
      this.fetchAndUpdateVoucherFields()
    },

    /**
     * @description: 获取业务字段列表并更新模板详情
     * @param {Object} res  模板详情
     */
    async fetchAndUpdateVoucherFields(res) {
      const { business_type_code } = res
        ? res.data.res_content
        : this.templateForm
      try {
        const [treeRes, flatRes] = await Promise.all([
          GetVoucherFieldList({
            name: '',
            code: business_type_code,
            field_type: ''
          }),
          GetSelectVoucherFieldList({
            name: '',
            code: business_type_code,
            field_type: ''
          })
        ])
        this.validList = treeRes.data.res_content
        this.fieldOptions = flatRes.data.res_content
      } catch (error) {
        this.$message.error('获取业务字段列表失败')
        throw error
      } finally {
        if (res) {
          this.templateForm = res.data.res_content
          if (this.$route.query.type === '4') {
            this.templateForm['code'] = ''
          }
        }
      }
    },

    /**
     * @description: 获取模板详情
     */
    async getDetail() {
      try {
        const res = await GetVoucherTemplateById({ id: this.id })
        await this.fetchAndUpdateVoucherFields(res)
      } catch (error) {
        this.$message.error('获取模板信息失败')
        throw error
      }
    },

    /**
     * @description: 检查路由中的 type 参数，用于判断是否只读模式
     */
    checkRouteType() {
      const type = this.$route.query.type // 获取路由中的 type 参数，默认为 'edit'
      this.isReadOnly = Number(type) === 3 // 如果 type 是 view，则只读模式
    },

    /**
     * @description: 通用新增行方法
     * @param {Array} list 要添加到的列表
     * @param {Object} template 模板对象
     */
    addRow(list, template) {
      const newRow = Object.assign({}, template)
      newRow.line_no = list.length + 1 // 设置 line_no

      // 可选项和必填项检查逻辑
      // if (!newRow.account_item_type && template === this.ASSISTING_TEMPLATE) {
      // }

      list.push(newRow)
    },

    /**
     * @description: 新增筛选条件行
     */
    addConditionRow() {
      this.addRow(this.templateForm.condition_detail, this.CONDITION_TEMPLATE)
    },

    /**
     * @description: 删除筛选条件选中的条件行
     */
    removeConditionRows() {
      for (let i = this.selectedConditionRows.length - 1; i >= 0; i--) {
        const row = this.selectedConditionRows[i]
        const index = this.templateForm.condition_detail.indexOf(row)
        if (index !== -1) {
          this.templateForm.condition_detail.splice(index, 1)
        }
      }
      this.selectedConditionRows = []
    },

    /**
     * @description: 处理筛选条件条件行的选择变化
     * @param {Array} selected 选中的行
     */
    handleConditionSelection(selected) {
      this.selectedConditionRows = selected
    },

    /**
     * @description: 新增凭证明细行
     */
    addDetailRow() {
      this.addRow(this.templateForm.detail_list, this.DETAIL_TEMPLATE)
    },

    /**
     * @description: 删除选中的凭证明细行
     */
    removeDetailRows() {
      for (let i = this.selectedDetailRows.length - 1; i >= 0; i--) {
        const row = this.selectedDetailRows[i]
        const index = this.templateForm.detail_list.indexOf(row)
        if (index !== -1) {
          this.templateForm.detail_list.splice(index, 1)
        }
      }
      this.selectedDetailRows = []
    },

    /**
     * @description: 处理凭证明细行的选择变化
     * @param {Array} selected 选中的行
     */
    handleDetailSelection(selected) {
      this.selectedDetailRows = selected
    },

    /**
     * @description: 新增核算项目行
     */
    addAssistingRow() {
      this.addRow(this.templateForm.assisting_detail, this.ASSISTING_TEMPLATE)
    },

    /**
     * @description: 删除选中的核算项目行
     */
    removeAssistingRows() {
      for (let i = this.selectedAssistingRows.length - 1; i >= 0; i--) {
        const row = this.selectedAssistingRows[i]
        const index = this.templateForm.assisting_detail.indexOf(row)
        if (index !== -1) {
          this.templateForm.assisting_detail.splice(index, 1)
        }
      }
      this.selectedAssistingRows = []
    },

    /**
     * @description: 处理核算项目行的选择变化
     * @param {Array} selected 选中的行
     */
    handleAssistingSelection(selected) {
      this.selectedAssistingRows = selected
    },

    /**
     * @description: 保存模板
     */
    saveTemplate() {
      if (!this.isValidTemplateData()) {
        return
      }

      this.$refs.templateForm.validate(this.handleFormValidation)
    },

    /**
     * @description: 检查模板数据是否有效
     * @return {boolean} 是否有效
     */
    isValidTemplateData() {
      if (
        this.templateForm.condition_detail.length <= 0 ||
        this.templateForm.detail_list.length <= 0
      ) {
        this.$message.error('数据筛选、凭证明细不能为空')
        return false
      }
      return true
    },

    /**
     * @description: 表单验证
     * @param {boolean} valid 是否有效
     */
    handleFormValidation(valid) {
      if (!valid) {
        this.$message.error('请填写所有必填项')
        return
      }

      const saveData = this.prepareSaveData()
      this.submitSaveData(saveData)
    },

    /**
     * @description: 准备保存数据
     * @return {Object} 保存数据
     */
    prepareSaveData() {
      const saveData = {
        ...this.templateForm,
        detail_list: this.templateForm.detail_list.map(item => ({
          ...item,
          remark: item.remark
        }))
      }

      if (this.$route.query.type === '4') {
        saveData.id = 0
        saveData.status = 0
      }

      return saveData
    },

    /**
     * @description: 提交保存数据
     * @param {Object} saveData 保存数据
     */
    submitSaveData(saveData) {
      Save(saveData)
        .then(this.handleSaveResponse)
        .catch(() => {
          this.$message.error('保存失败')
        })
    },

    /**
     * @description: 处理保存响应
     * @param {Object} res 响应数据
     */
    handleSaveResponse(res) {
      const { res_status_code, res_message } = res.data
      if (Number(res_status_code) === 0) {
        this.$message.success('保存成功')
        this.closeCurrentPage()
      } else {
        this.$message.error(res_message)
      }
    },

    /**
     * @description: 编辑器提交
     * @param {Object} row  行数据
     * @param {String} field  字段
     * @param {Object} resultObj  编辑器返回的结果对象
     */
    editorSubmit(row, field, resultObj) {
      const { value } = resultObj
      this.$set(row, field, value)
    },

    /**
     * @description: 更新编辑器值
     * @param {Object} row  行数据
     * @param {String} field  字段
     * @param {String} value  值
     */
    updateEditorValue(row, field, value) {
      this.$set(row, field, value)
    },

    /**
     * @description: 关闭当前页面
     */
    closeCurrentPage() {
      this.$router.push({
        path: 'nCVoucherTemplate',
        query: {
          t: +new Date()
        }
      })
    },

    /**
     * @description: 去编辑
     */
    toEdit() {
      this.$router.push({
        path: 'nCVoucherTemplateDetail',
        query: {
          id: this.id,
          type: '2'
        }
      })
    },

    /**
     * @description: 处理复制操作
     */
    handleCopyOpr() {
      // 更新路由，将 type 设置为 4
      this.$router.push({
        path: 'nCVoucherTemplateDetail',
        query: {
          ...this.$route.query,
          type: '4'
        }
      })

      this.isReadOnly = false
      this.$message.success('已复制模板，请修改后保存')
    },

    /**
     * @description: 初始化数据
     */
    async initializeData() {
      try {
        this.loading = true
        await Promise.all([
          this.getInfo(),
          this.getVoucherBusinessList(),
          this.getAssistingAccountBaseList()
        ])
        this.checkRouteType()
        const { id } = this.$route.query
        this.id = id
        if (id && Number(id) !== 0) {
          await this.getDetail()
        }
      } catch (error) {
        console.error('初始化数据失败:', error)
        this.$message.error('初始化数据失败，请刷新页面重试')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped lang="scss">
.button-container {
  display: flex;
  align-items: center;
  padding: 10px;
  background-color: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
}

.left-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.template-info {
  margin-top: 10px;
}

.custom-button {
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  &:active {
    transform: translateY(0);
  }
}

.el-table .el-input {
  width: 100%;
}

/deep/.el-table__row {
  .el-form-item__content {
    margin-left: 0 !important;
  }
}

.full-width {
  width: 100%;
}

/deep/.el-table .el-form-item--mini.el-form-item {
  margin-bottom: 0px !important;
}

.custom-dropdown-button {
  padding: 7px 15px;
  border-radius: 20px;
  background-color: #f5f7fa;
  border-color: #e4e7ed;
  color: #606266;

  &:hover {
    background-color: #e6e8eb;
    color: #409eff;
  }

  .el-icon-arrow-down {
    margin-left: 5px;
  }
}

.rainbow-sparkle-button {
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background-image: radial-gradient(circle, #ff0000 10%, transparent 10%),
      radial-gradient(circle, #ff7f00 10%, transparent 10%),
      radial-gradient(circle, #ffff00 10%, transparent 10%),
      radial-gradient(circle, #00ff00 10%, transparent 10%),
      radial-gradient(circle, #0000ff 10%, transparent 10%),
      radial-gradient(circle, #8b00ff 10%, transparent 10%);
    background-size: 20px 20px;
    background-position: 0 0, 10px 10px, 5px 5px, 15px 15px, 20px 20px,
      25px 25px;
    opacity: 0;
    transition: opacity 0.3s, transform 0.3s;
    transform: scale(5);
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);

    &::before {
      opacity: 0.7;
      transform: scale(1);
      animation: rainbow-sparkle 1.2s linear infinite;
    }
  }
}

@keyframes rainbow-sparkle {
  0% {
    background-position: 0 0, 10px 10px, 5px 5px, 15px 15px, 20px 20px,
      25px 25px;
    opacity: 0.7;
  }
  100% {
    background-position: 20px 20px, 30px 30px, 25px 25px, 35px 35px, 40px 40px,
      45px 45px;
    opacity: 0;
  }
}

.el-loading-mask {
  background-color: rgba(255, 255, 255, 0.8);
  z-index: 9999;
}

.hlDetail-card-class1.padding-10-container .el-card {
  border: none;
  margin-top: 0px;
  border-radius: 0px;
  padding: 0 20px 20px 20px;
  & .el-card__body {
    padding: 0 10px;
  }
  & .import-opr-container {
    margin-bottom: 10px;
  }
}

.hlDetail-card-class1.padding-10-container {
  background-color: #f5f5f5;
  padding: 0 10px;
}
</style>
