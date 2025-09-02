<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/celeb/commonList/platformRecharge/ExpenseApplicationModule"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getApprovePermissionData="getApprovePermissionData"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formTopLeftBtnSlots">
        <tag v-if="+flagType === 3 && formdata.status&&formdata.status_name" :scene="formdata.status_style">
          {{ formdata.status_name }}
        </tag>
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="handleCloseCurrentPage"
        >返回</el-button>
        <el-button
          v-if="+flagType === 3 && +formdata.status === 0
            && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
          v-preventReClick
          :loading="checkLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSubmitCheck"
        >提交审核</el-button>
        <el-button
          v-if="+flagType !== 3 && +formdata.status === 0
            && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
          v-preventReClick
          :loading="submitAndSaveLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSaveAndSubmitCheck"
        >保存并提交审核</el-button>
        <el-button
          v-if="+flagType !== 3"
          v-preventReClick
          :loading="submitAndSaveLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleSubmit"
        >保存</el-button>
        <el-button
          v-if="+flagType == 3 && (+formdata.status === 0 || +formdata.status === 40)
            && checkPermissionByMeta('detailToEditPower',$route.meta.page_functions)=='9'"
          v-preventReClick
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit"
        >去编辑</el-button>

      </template>
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 20"
          icon="el-icon-delete"
          @click.native="handleCancel('shutDown')"
        >作废</el-dropdown-item>
        <el-dropdown-item
          v-if="formdata.status === 20"
          icon="el-icon-circle-close"
          @click.native="handleCancel('close')"
        >关闭</el-dropdown-item>
      </template>
      <template slot="formTopRightBtnSlots">
      </template>

      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" :disabled="flagType === 3" class="form zoomed-page" label-width="100px">
          <el-row :gutter="10">
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="申请单号" prop="expense_no">
                <el-input
                  v-model.trim="formdata.expense_no"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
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
                    v-for="item in baseInfo.celeb_plateform_application_status"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="申请部门" prop="department_code">
                <el-select
                  v-model="formdata.department_code"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in departmentList"
                    :key="+item.id"
                    :label="item.name"
                    :value="+item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="付款公司" prop="payment_company_no">
                <el-select
                  v-model="formdata.payment_company_no"
                  :remote-method="remoteCompany"
                  remote
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  placeholder="请选择"
                  filterable
                  @change="changeCompany"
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
          </el-row>
          <el-row :gutter="10">
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="项目名称" prop="project_name">
                <el-input
                  v-model.trim="formdata.project_name"
                  type="textarea"
                  placeholder="请填写"
                  maxlength="120"
                  clearable
                  autosize
                  show-word-limit
                />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="采购方式" prop="purchase_type">
                <el-select
                  v-model="formdata.purchase_type"
                  filterable
                  clearable
                  disabled
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_purchase_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-model="formdata.currency"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  @change="currencyHandle"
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
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="单据类型" prop="document_id">
                <el-select
                  ref="document"
                  v-model="formdata.document_id"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                  @change="documentChange"
                >
                  <el-option
                    v-for="item in documentList"
                    :key="item.id"
                    :label="item.doc_name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :xs="24" :md="12" :lg="12">
              <el-form-item label="费用事由" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  type="textarea"
                  placeholder="请填写费用事由，不超过480个字符"
                  maxlength="480"
                  clearable
                  autosize
                  show-word-limit
                />
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_auto_pay" :xs="24" :md="12" :lg="12">
              <el-form-item label="付款账户" prop="paymentStr">
                <el-input v-model="formdata.paymentStr" disabled clearable placeholder="付款账户" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :xs="24" :md="12" :lg="12">
              <el-form-item label="汇款码" prop="swift_code">
                <el-input
                  v-model.trim="formdata.swift_code"
                  type="textarea"
                  placeholder="请填写汇款码，不超过100个字符"
                  maxlength="100"
                  clearable
                  autosize
                  show-word-limit
                />
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_auto_pay" :xs="24" :md="6" :lg="6">
              <el-form-item label="付款方式" prop="pay_type">
                <el-input v-model="formdata.pay_type" disabled clearable placeholder="付款方式" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20">
            <el-col :xs="24" :md="24" :lg="24">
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
        </el-form></template>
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
              <span
                v-if="multipleSelection.length"
              >( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-if="formdata.document_id === 1"
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
            >引用系统账户</el-button>
            <el-button
              v-if="formdata.document_id === 2"
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="expenseTypeDocuments()"
            >引用费用类型</el-button>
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
            ref="commonTable"
            :list="formdata.detail_list"
            :total="0"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            :summary-method="summaryMethod"
            field-conf-method="Jinjia.CELEB.API.PlateformRecharge.GetExpenseApplicationEditDetailList"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 品牌 -->
            <template slot="line_no" slot-scope="scope">
              {{ scope.index + 1 }}
            </template>
            <template slot="brand_name" slot-scope="scope">
              <span v-if="flagType === 3 || formdata.document_id === 1">{{
                scope.row.brand_name
              }}</span>
              <el-select
                v-else
                v-model="scope.row.brand_code"
                :remote-method="
                  (query) => {
                    remoteMethod(
                      query,
                      'GetBrandListForRemote',
                      'brandObj',
                      scope.row
                    );
                  }
                "
                clearable
                placeholder="请选择"
                remote
                filterable
                class="filter-item"
                style="width: 100%"
                @change="changeBrand(scope.row, scope.index)"
              >
                <el-option
                  v-for="item in brandObj[scope.row.uuid]"
                  :key="item.strValue"
                  :label="item.strKey"
                  :value="item.strValue"
                />
              </el-select>
            </template>
            <!-- 店铺 -->
            <template slot="shop_name" slot-scope="scope">
              <span v-if="flagType === 3 || formdata.document_id === 1">{{
                scope.row.shop_name
              }}</span>
              <el-select
                v-else
                v-model="scope.row.shop_no"
                :remote-method="
                  (query) => {
                    remoteShopNoMethod(query, 'shopObj', scope.row);
                  }
                "
                filterable
                remote
                clearable
                placeholder="请选择"
                class="filter-item"
                style="width: 100%"
                @change="changeShop(scope.row)"
              >
                <el-option
                  v-for="item in shopObj[scope.row.uuid]"
                  :key="item.strValue"
                  :label="item.strKey"
                  :value="item.strValue"
                />
              </el-select>
            </template>

            <!-- 渠道 -->
            <template slot="sales_channel_name" slot-scope="scope">
              <span
                v-if="
                  flagType === 3 ||
                    formdata.document_id === 1 ||
                    !scope.row.sales_channel_name
                "
              >{{ scope.row.sales_channel_name || "无" }}</span>
              <el-input
                v-else
                v-model="scope.row.sales_channel_name"
                disabled
              />
            </template>

            <!-- spu -->
            <template slot="spu_name" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.spu_name }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.spu_no'"
                :rules="
                  (scope.row.account_type === '1' || formdata.document_id === 2 || scope.row.brand_code === 'B3675' || scope.row.brand_code === 'B033720')
                    ? [{ required: false }]
                    : rules.spu_no
                "
              >
                <SpuChooseModule
                  :nc-id.sync="scope.row.spu_no"
                  :nc-name.sync="scope.row.spu_name"
                  :brand-name="
                    scope.row.account_type !== '3'
                      ? scope.row.brand_name
                      : undefined
                  "
                  :brand-code="
                    scope.row.account_type !== '3'
                      ? scope.row.brand_code
                      : undefined
                  "
                  :system-account-no="
                    scope.row.account_type === '3' && formdata.document_id === 1
                      ? scope.row.system_account_no
                      : undefined
                  "
                />
              </el-form-item>
            </template>
            <!-- 系统余额 -->
            <template slot="amount" slot-scope="scope">
              <span v-if="flagType === 3">{{
                amountFormat(scope.row.amount)
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.amount'"
                :rules="rules.amount"
              >
                <el-input-number
                  v-model="scope.row.amount"
                  v-trim
                  :precision="2"
                  :min="0"
                  :controls="false"
                  class="text-right w100"
                  size="mini"
                  @focus="focus($event)"
                />
              </el-form-item>
            </template>
            <!-- 税率 -->
            <template slot="tax_rate_name" slot-scope="scope">
              <span v-if="flagType === 3 || formdata.document_id === 1">{{
                scope.row.tax_rate_name
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.tax_group'"
                :rules="rules.tax_group"
              >
                <el-select
                  v-model="scope.row.tax_group"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  @change="taxRateChange(scope.row)"
                >
                  <el-option
                    v-for="item in taxRateList"
                    :key="item.tax_group"
                    :label="item.taxrate_name"
                    :value="item.tax_group"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 备注 -->
            <template slot="remark" slot-scope="scope">
              <span v-if="flagType === 3">{{ scope.row.remark }}</span>
              <el-input
                v-else
                v-model="scope.row.remark"
                type="textarea"
                placeholder="请填写备注，不超过150个字符"
                maxlength="150"
                clearable
                autosize
                show-word-limit
              />
            </template>
            <!-- 供应商 -->
            <template slot="provider_name" slot-scope="scope">
              <span v-if="flagType === 3 || formdata.document_id === 1">{{
                scope.row.provider_name
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.provider_no'"
                :rules="
                  formdata.document_id === 1
                    ? [{ required: false }]
                    : rules.spu_no
                "
              >
                <ChooseMain
                  :nc-id.sync="scope.row.provider_no"
                  :is-check-link="false"
                  :nc-name.sync="scope.row.provider_name"
                  :is-need-filter="true"
                />
              </el-form-item>
            </template>
          </CommonTable>
          <div class="dialog-footer color7f fz-m">
            <span>付款总金额</span>
            <span class="orangeColor fz-ll"> {{ amountFormat(request_amount_total) }}</span>
            <span> {{ formdata.currency_name }}</span>
          </div>
        </el-form>
      </template>
    </CommonPage>
    <!-- 选择系统账户 -->
    <ChooseMold
      ref="ChooseMold"
      :show="false"
      :company-no="formdata.payment_company_no"
      @select="selectHandle"
    />
    <!-- 选择费用类型 -->
    <ChooseToolsMold
      ref="ChooseToolsMold"
      :is-show-all="false"
      :show="false"
      @select="selectToolsHandle"
    />
    <!-- 弹框 -->
    <CloseModule ref="CloseModule" :type="type" @submit="submitHandle" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
import SpuChooseModule from '@/views/platformRecharge/PlatformAccount/components/SpuChooseModule' // 关联spu
import { EexcuteDataSource, getPageList } from '@/api/system'
import { amountFormat, createUuid, addClac } from '@/utils/index'
import ChooseMold from '@/views/platformRecharge/PlatformAccount/components/ChooseMold' // 管理系统账户
import ChooseToolsMold from '@/views/platformRecharge/AdvertisingTools/components/ChooseMold' // 管理系统账户
import ChooseMain from '@/components/ChooseMain' // 客商
import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
import { deepClone } from '@/utils'
// import FormApis from '@/api/commonPage/commonForm.js'
import CloseModule from '@/views/platformRecharge/ExpenseApplication/components/CloseModule'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Approvedepartment from '@/components/Approvedepartment'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    UploadFile,
    ChooseMold,
    SpuChooseModule,
    ChooseMain,
    ChooseToolsMold,
    CloseModule,
    Approvedepartment
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        document_id: 1,
        payment_company_no: '',
        detail_list: [],
        purchase_type: '0',
        currency: 'CNY',
        currency_name: '人民币'
      },
      departmentList: [],
      multipleSelection: [],
      addJsonForm: {},
      rules: {
        department_code: [
          {
            required: true,
            message: '请选择申请部门',
            trigger: ['blur', 'change']
          }
        ],
        payment_company_no: [
          {
            required: true,
            message: '请选择付款公司',
            trigger: ['blur', 'change']
          }
        ],
        purchase_type: [
          {
            required: true,
            message: '请选择采购方式',
            trigger: ['blur', 'change']
          }
        ],
        document_id: [
          {
            required: true,
            message: '请选择单据类型',
            trigger: ['blur', 'change']
          }
        ],
        currency: [
          {
            required: true,
            message: '请选择币种',
            trigger: ['blur', 'change']
          }
        ],
        amount: [{ required: true, message: '', trigger: ['blur', 'change'] }],
        spu_no: [{ required: true, message: '', trigger: ['blur', 'change'] }],
        tax_group: [
          { required: true, message: '', trigger: ['blur', 'change'] }
        ],
        provider_no: [
          { required: true, message: '', trigger: ['blur', 'change'] }
        ],
        remark: [
          {
            required: true,
            message: '请输入费用事由',
            trigger: ['blur', 'change']
          }
        ],
        project_name: [
          {
            required: true,
            message: '请输入项目名称',
            trigger: ['blur', 'change']
          }
        ]
      },
      module: 'celeb',
      docModel: 'ExpenseApplicationModule',
      flagType: +this.$route.query.type,
      detailId: this.$route.query.id,
      baseInfo: {},
      brandList: [],
      shopList: [],
      subjectOrCustomersList: [],
      documentList: [],
      taxRateList: [],
      listLoading: false,
      total: 0,
      request_amount_total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      brandObj: {},
      shopObj: {},
      type: '',
      before_document_id: '', // 中介直
      // 飞书审批相关内容
      submitLoading: false,
      revokeLoading: false,
      submitAndSaveLoading: false,
      checkLoading: false,
      FlowForm: {}, // 审批相关参数
      submitType: '',
      approvePermissionData: {} // 判断是否显示审批按钮
    }
  },
  created() {
    this.getInfo()
    this.$set(this, 'before_document_id', this.formdata.document_id)
  },
  methods: {
    addClac,
    deepClone,
    amountFormat,
    checkPermissionByMeta,

    /**
     * @description:  强制渲染
     * @param {type}
     * @return {type}
     */
    forceUpdate() {
      this.$forceUpdate()
    },

    /**
     * @description: 启禁用
     * @param {type}
     * @return {type}
     */
    handleCancel(val) {
      this.type = val
      this.$refs.CloseModule.openHandle()
    },

    /**
     * @description: 保存
     * @param {type}
     * @return {type}
     */
    submitHandle(data) {
      const params = {
        id: +this.$route.query.id,
        table_type: 'head',
        reason: data,
        action_type: this.type
      }
      Api.EditExpenseApplication(params)
        .then((response) => {
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            const formInstance = this.$refs['commonPage']
            formInstance.getDetail(this.formdata.id)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .finally(() => {
          this.$refs.CloseModule.closeHandle()
        })
    },

    /**
     * @description: 引用费用类型
     * @param {type}
     * @return {type}
     */
    expenseTypeDocuments() {
      this.$refs.ChooseToolsMold.handleOpen()
    },

    /**
     * @description: 源字段列表勾选
     * @param {type}
     * @return {type}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },

    taxRateChange(row) {
      if (!row.tax_group) return
      const obj = this.taxRateList.find((v) => v.tax_group === row.tax_group)
      row.tax_rate = obj.taxrate
      row.tax_rate_name = obj.taxrate_name
    },

    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          'celeb_plateform_recharge_tax_rate,purchase_department_code,celeb_plateform_purchase_type,currency,celeb_plateform_application_status,celeb_plateform_application_payment_status'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 单据类型
      Api.GetAllDocmentsType().then((response) => {
        if (response.data.res_status_code === '0') {
          this.documentList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'department_code',
              this.departmentList[0].id
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      Api.GetTaxList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.taxRateList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 根据币种code获取到对应那么
    currencyHandle(val) {
      this.changeField(
        this.baseInfo.currency,
        val,
        'currency_name',
        'value'
      )
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    getList(data = {}) {
      this.listLoading = true
      const query = {
        master_id: this.$route.query.id,
        page_size: 50,
        page_no: 1
      }
      let listQuery = {}
      if (data.tableListQuery) {
        listQuery = Object.assign(query, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = Object.assign({}, query)
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'ExpenseApplicationModule',
        queryName: 'GetExpenseApplicationEditDetailList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, total_count } = res.data.res_content
          this.$set(this.formdata, 'detail_list', data_list)
          if (this.flagType === 2 || this.flagType === 4) {
            // 远程搜索回显数据源处理
            this.remoteEcho()
          }
          this.total = total_count > 10 ? total_count : 0
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 品牌下拉
     * @param {*}
     * @return {*}
     */
    changeBrand(row, index) {
      // 品牌切换时，清除掉spu
      this.formdata.detail_list[index].spu_no = ''
      this.formdata.detail_list[index].spu_name = ''
      const findItem = this.brandObj[row.uuid].find(
        (item) => item['strValue'] === row.brand_code
      )
      if (findItem) {
        row['brand_name'] = findItem.strKey
      }
    },

    /**
     * @description: 店铺下拉
     * @param {*}
     * @return {*}
     */
    changeShop(row) {
      const findItem = this.shopObj[row.uuid].find(
        (item) => item['strValue'] === row.shop_no
      )
      if (findItem) {
        row['shop_name'] = findItem.strKey
        row['sales_channel_name'] = findItem.sales_channel_name
      }
    },

    /**
     * @description: 公司主体
     * @param {*}
     * @return {*}
     */
    changeCompany(val) {
      this.deleteldHandle()
      this.$set(this.formdata, 'detail_list', [])
      this.forceUpdate()
      this.changeField(
        this.subjectOrCustomersList,
        val,
        'payment_company_name',
        'id'
      )
    },

    /**
     * @description: 远程搜索下拉获取code对应那么name
     * @param {*}
     * @return {*}
     */
    changeField(list, value, fieldKey, fieldValue) {
      const findItem = list.find((item) => item[fieldValue] === value)
      if (findItem) {
        this.formdata[fieldKey] = findItem.strKey || findItem.name
      }
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, codeName, key, row) {
      if (query) {
        this.GetGoodsList(query, codeName, key, row)
      } else {
        this.$set(this[key], row.uuid, [])
      }
    },

    GetGoodsList: debounce(async function(query, codeName, key, row) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this.$set(this[key], row.uuid, res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 店铺远程搜索(因为需要渠道，所以拿的是店铺主数据的内容)
     * @param {*} query
     * @return {*}
     */
    remoteShopNoMethod(query, key, row) {
      if (query) {
        const params = {
          DocModel: 'Shop',
          queryName: 'GetShop',
          Query: {
            order_by: '',
            direction: '',
            shop_name: query
          },
          page_size: 50,
          page_no: 1
        }
        getPageList(params)
          .then((res) => {
            if (res.data.res_status_code === '0') {
              const { data_list } = res.data.res_content
              const list = data_list.map(
                ({ shop_name, shop_no, sales_channel_name }) => ({
                  strKey: shop_name,
                  strValue: shop_no,
                  sales_channel_name
                })
              )
              this.$set(this[key], row.uuid, list)
            } else {
              this.$message.error(res.data.res_message)
            }
          })
          .finally(() => {
            this.type = ''
            this.listLoading = false
          })
      } else {
        this.$set(this[key], row.uuid, [])
      }
    },

    /**
     * @description: 引用费用类型确认弹框
     * @param {*} query
     * @return {*}
     */
    selectToolsHandle(data) {
      data.uuid = createUuid(8, 16)
      data.id = 0
      data.tax_group = 'V06'
      data.tax_rate = 0.06
      data.tax_rate_name = '6%进项税，中国'
      // 不是必填项的也需要字段
      data.spu_no = ''
      data.shop_no = ''
      data.brand_code = ''
      data.sales_channel_name = ''
      data.remark = ''
      const s = this.remoteEchoMethod(data)
      const obj = Object.assign(data, s)
      this.formdata.detail_list.push(obj)
      const list = deepClone(this.formdata.detail_list)
      this.$set(this.formdata, 'detail_list', list)
    },

    /**
     * @description: 引用系统账户选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data) {
      const { is_auto_pay, account_no, bank_name, company_body, pay_type } = data
      this.formdata.is_auto_pay = is_auto_pay
      // 付款账户
      this.formdata.paymentStr = `${bank_name} ${company_body} ${account_no}`
      // 付款方式
      this.formdata.pay_type = pay_type
      delete data['status']
      data.id = 0
      data.remark = ''
      this.formdata.detail_list.push(data)
      const list = deepClone(this.formdata.detail_list)
      this.$set(this.formdata, 'detail_list', list)
    },

    /**
     * @description: 远程搜索下拉数据源回显
     * @param {type}
     * @return {type}
     */
    remoteEchoMethod(data) {
      const { uuid, brand_name, brand_code, shop_name, shop_no } = data
      const brandList = brand_code
        ? [this.createListItem(brand_name, brand_code, 'strKey', 'strValue')]
        : []
      this.$set(this.brandObj, uuid, brandList)
      const shopList = shop_no
        ? [this.createListItem(shop_name, shop_no, 'strKey', 'strValue')]
        : []
      this.$set(this.shopObj, uuid, shopList)
    },

    /**
     * @description: 远程搜索下拉数据源回显-通用方法
     * @param {type}
     * @return {type}
     */
    createListItem(key, value, keyField = 'strKey', valueField = 'strValue') {
      const item = {}
      item[keyField] = key
      item[valueField] = value
      return item
    },

    /**
     * @description: 附件出来
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        this.formdata.department_code = Number(this.formdata.department_code)
        this.$set(this, 'before_document_id', this.formdata.document_id)
        // 付款账户
        this.formdata.paymentStr = `${this.formdata.bank_name} ${this.formdata.company_body} ${this.formdata.account_no}`
        this.getList()
        // 付款公司
        this.subjectOrCustomersList = [
          {
            id: this.formdata.payment_company_no,
            name: this.formdata.payment_company_name
          }
        ]
        // 申请部门
        const status = this.departmentList.some(v => v.id === this.formdata.department_code)
        if (!status) {
          const { department_code, department_name } = this.formdata
          const obj = {
            name: department_name,
            id: department_code
          }
          this.$set(this.departmentList, this.departmentList.length, obj)
        }
      }
    },

    /**
     * @description:  品牌，店铺
     * @param {type}
     * @return {type}
     */
    remoteEcho() {
      this.formdata.detail_list.forEach((v) => {
        v.uuid = createUuid(8, 16)
        this.remoteEchoMethod(v)
      })
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments() {
      if (!this.formdata.payment_company_no) {
        return this.$message.warning('请先选择付款公司！')
      }
      this.$refs.ChooseMold.handleOpen()
    },

    /**
     * @description:  单据类型切换清空明细
     * @param {type}
     * @return {type}
     */
    documentChange(val) {
      if (this.formdata.detail_list.length === 0) return
      this.$confirm('您更改单据类型后会清空现有的明细列表，是否继续', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.deleteldHandle()
          this.$set(this, 'before_document_id', val)
          this.$set(this.formdata, 'detail_list', [])
          this.forceUpdate()
        })
        .catch(() => {
          this.$set(this.formdata, 'document_id', this.before_document_id)
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
        .finally(() => {
          this.$refs.document.blur()
        })
    },
    deleteldHandle() {
      const status = this.formdata.detail_list.every(v => v.id === 0)
      if (!status && this.flagType === 2) {
        this.deleteIds = []
        this.formdata.detail_list.forEach(element => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id)
          }
        })
        this.slotDelIds = this.deleteIds.join(',')
      }
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {*} indexArr
     * @return {*}
     */
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(index) < 0) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.formdata, 'detail_list', newList)
          this.forceUpdate()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: form表单必填校验
     * @param {*} indexArr
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            if (this.formdata.detail_list.length === 0) {
              this.$message.error('请至少选择保存一条明细数据')
              return false
            }
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 明细表格必填校验
     * @param {*} indexArr
     * @return {*}
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            this.formdata['detail_list'].forEach((item, index) => {
              item.line_no = index + 1
            })
            const testTableDataCp = Object.assign(
              [],
              this.formdata['detail_list']
            )
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '明细校验不通过'
            })
          }
        })
      })
    },

    /**
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await Api.GetCompanyListByUser({ name: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 合计
     * @param {*}
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map((item) => Number(item['amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
        case 'amount':
          this.$set(this, 'request_amount_total', this.sum(values['amount']))
          sums[index] = this.sum(values['amount'])
          sums[index] = this.amountFormat(sums[index])
          break
        default:
          break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },

    // 低代码页面处理
    handleCloseCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    // 编辑
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    // 保存
    handleSubmit() {
      Promise.all([this.slotsFormValidate(), this.slotsTableValidate()])
        .then((res) => {
          const formInstance = this.$refs['commonPage']
          this.submitAndSaveLoading = true
          formInstance.onSubmit({})
        })
        .catch((err) => {
          return err
        })
      setTimeout(() => {
        this.submitAndSaveLoading = false
      }, 3000)
    },
    // 撤销审批
    // handleRevoke() {
    //   this.slotsformdata = deepClone(this.formdata)
    //   const formInstance = this.$refs['commonPage']
    //   this.revokeLoading = true
    //   formInstance.handleRevoke()
    // },
    onSubmitCheck() {
      let params = {}
      params = {
        docModel: this.docModel,
        id: this.detailId
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      this.checkLoading = true
      Api.CreateApprove({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          const formInstance = this.$refs['commonPage']
          formInstance.spCallBack(1)
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.submitType = 1
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.checkLoading = false
      })
    },
    onSaveAndSubmitCheck() {
      Promise.all([this.slotsFormValidate(), this.slotsTableValidate()])
        .then((res) => {
          this.onSaveAndSubmitCheckHandle()
        })
        .catch((err) => {
          return err
        })
    },
    onSaveAndSubmitCheckHandle() {
      let formData = null
      const delete_ids = this.slotDelIds ? this.slotDelIds : ''
      const data = {
        type: 'submitAndSubmit'
      }
      formData = {
        'DocModel': this.docModel,
        'FormData': JSON.stringify({ ...data, ...this.formdata,
          ...{ detail_list: this.formdata.detail_list, delete_ids }})
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
      this.submitLoading = true
      this.submitAndSaveLoading = true
      Api.SaveAndCreateApprove({ ...formData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else if (+res.data.res_status_code === 99099) {
          // 找不到上级审批人，调用选择部门组件
          this.submitType = 2
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.submitLoading = false
        this.submitAndSaveLoading = false
      })
    },

    getApprovePermissionData(data) {
      if (data) {
        this.approvePermissionData = data.approvePermissionData
      }
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */

    closeCurrentPage() {
      this.$refs['commonPage'].closeCurrentPage()
    },
    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      if (data) {
      // 审批的其他参数统一放到FlowForm里
      // department_id 部门id
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.submitType === 1 ? this.onSubmitCheck() : this.onSaveAndSubmitCheck()
    }

  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  margin: 5px 0 15px 0;
}
@media (max-width: 980px) {
  .zoomed-page {
      /* 修改 el-input 中文本颜色为黑色 */
      /deep/.el-input.is-disabled .el-input__inner {
        color: #303133;
        opacity: 1 !important;
        font-size: 14px;
      }
  }
}
.dialog-footer {
  margin-top: 20px;
  text-align: right;
}
</style>
