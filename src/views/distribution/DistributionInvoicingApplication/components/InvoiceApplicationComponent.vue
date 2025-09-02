<!-- 开票申请 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row class="import-opr-container row-bg">
      <el-col :span="20">开票申请信息</el-col>
    </el-row>
    <el-form
      ref="ruleForm"
      :model="formdata"
      :rules="rules"
      :disabled="orderFlag === 3"
      class="pd10"
      label-width="135px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="客户主体" prop="company_name">
            <el-input
              v-model="formdata.company_name"
              v-trim
              disabled
              placeholder="请输入客户主体"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="客户名称" prop="buyer_nick">
            <el-input
              v-model="formdata.buyer_nick"
              v-trim
              disabled
              placeholder="请输入客户名称"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="账户属性" prop="head_type">
            <el-select
              v-model="formdata.head_type"
              clearable
              disabled
              placeholder="请输入账户属性"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.agency_cust_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="红蓝类型" prop="red_rush">
            <el-select
              v-model="formdata.red_rush"
              clearable
              disabled
              placeholder="请输入红蓝类型"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_red_rush"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="6">
          <el-form-item label="发票类型" prop="invoice_type">
            <el-select
              v-model="formdata.invoice_type"
              clearable
              placeholder="请输入发票类型"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.code"
                :label="item.name"
                :value="+item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6" />
        <el-col :span="6">
          <el-form-item label="销方主体" prop="provider_company_name">
            <el-input
              v-model="formdata.provider_company_name"
              v-trim
              disabled
              placeholder="请输入销方主体"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- 【发票抬头】和【社会信用统一代码】账户属性为个人：可修改账户属性为公司，不可修改 -->
        <el-col :span="6">
          <el-form-item
            :rules="ordinaryInvoiceRules"
            label="发票抬头"
            prop="head_name"
          >
            <el-input
              v-model="formdata.head_name"
              v-trim
              placeholder="请输入发票抬头"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :rules="
              formdata.invoice_type !== 3
                ? rules.duty_paragraph
                : [{ required: false }]
            "
            label="社会统一信用代码"
            prop="duty_paragraph"
          >
            <el-input
              v-model="formdata.duty_paragraph"
              v-trim
              placeholder="请输入社会统一信用代码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>

        <el-col :span="6">
          <el-form-item label="邮箱地址" prop="mailbox">
            <el-input
              v-model="formdata.mailbox"
              v-trim
              placeholder="请输入邮箱地址"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="formdata.invoice_from === '41'">
        <el-col :span="6">
          <el-form-item label="业务类型" prop="business_type">
            <el-cascader
              ref="bussinessCascader"
              v-model="formdata.business_types"
              :props="lazyProps"
              separator="-"
              clearable
              collapse-tags
              style="width: 100%"
              popper-class="el-cascader-class"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="品牌" prop="brand_code">
            <el-select
              v-model="formdata.brand_code"
              v-trim
              :remote-method="
                query => {
                  remoteMethod(
                    query,
                    'GetNormalBrandListForRemote',
                    'brandList'
                  );
                }
              "
              clearable
              placeholder="请选择"
              remote
              filterable
              class="w100"
            >
              <el-option
                v-for="item in brandList"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="店铺" prop="shop_no">
            <el-select
              v-model="formdata.shop_no"
              :remote-method="
                query => {
                  remoteMethod(query, 'GetShopListForRemote', 'shopList');
                }
              "
              filterable
              remote
              clearable
              placeholder="请选择"
              class="w100"
            >
              <el-option
                v-for="item in shopList"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="6">
          <el-form-item label="价税合计" prop="trade_amount">
            <el-input
              v-model="formdata.trade_amount"
              v-trim
              disabled
              placeholder="请输入价税合计"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="不含税金额" prop="notax_amount">
            <el-input
              v-model="formdata.notax_amount"
              v-trim
              disabled
              placeholder="请输入不含税金额"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="税额" prop="tax">
            <el-input
              v-model="formdata.tax"
              v-trim
              disabled
              placeholder="请输入税额"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <!-- 开红票且关联蓝票的场景下，显示且必填，否则不显示 -->
          <el-form-item
            v-if="formdata.red_rush == 1 && formdata.ref_invoice_id > 0"
            label="是否退票"
            prop="is_refund"
          >
            <el-select
              v-model="formdata.is_refund"
              disabled
              clearable
              placeholder="请选择是否退票"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_is_refund"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="formdata.red_rush == 1">
        <el-col :span="6">
          <el-form-item label="蓝票号码" prop="ref_invoice_no">
            <el-input
              v-model="formdata.ref_invoice_no"
              v-trim
              disabled
              placeholder="请输入蓝票号码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票代码" prop="ref_invoice_code">
            <el-input
              v-model="formdata.ref_invoice_code"
              v-trim
              disabled
              placeholder="请输入蓝票代码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="蓝票日期" prop="ref_invoice_date">
            <el-date-picker
              v-model="formdata.ref_invoice_date"
              v-trim
              disabled
              type="date"
              placeholder="请选择蓝票日期"
              style="width:100%;"
              value-format="yyyy-MM-dd"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col
          v-if="formdata.red_rush != 1 && formdata.operation_type !== 2"
          :span="12"
        >
          <el-form-item
            :label="label"
            :rules="
              formdata.operation_type ? rules.remark : [{ required: false }]
            "
            prop="remark"
          >
            <el-input
              v-model="formdata.remark"
              v-trim
              :rows="3"
              :placeholder="placeholder"
              clearable
              filterable
              type="textarea"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="红冲原因" prop="red_rush_remark">
            <el-select
              v-model="formdata.red_rush_remark"
              clearable
              placeholder="请选择红冲原因"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.invoice_red_rush_reason"
                :key="item.value"
                :label="item.name"
                :value="item.value + ''"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="是否抵扣" prop="is_deduction">
            <el-select
              v-model="formdata.is_deduction"
              clearable
              placeholder="请选择是否抵扣"
              filterable
              style="width:100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_is_deduction"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="红字信息单号"
            prop="red_apply_no"
            :rules="[
              {
                required: formdata.is_deduction > 0,
                message: '请输入红字信息单号',
                trigger: 'blur'
              }
            ]"
          >
            <el-input
              v-model="formdata.red_apply_no"
              v-trim
              placeholder="请输入红字信息单号"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            label="uuid"
            prop="red_confirm_id"
            :rules="[
              {
                required: formdata.is_deduction > 0,
                message: '请输入uuid',
                trigger: 'blur'
              }
            ]"
          >
            <el-input
              v-model="formdata.red_confirm_id"
              v-trim
              placeholder="请输入uuid"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>

      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item
            :rules="
              invoiceTypeCom ? rules.prove_image_url : [{ required: false }]
            "
            label="一般纳税人证明"
            prop="prove_image_url"
          >
            <UploadFile
              id="prove_image_url"
              :is-allow="orderFlag !== 3"
              :files="formdata.prove_image_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeImageUrl"
            />
          </el-form-item>
        </el-col>
        <!-- 红票的时候才显示红色通知单 -->
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item
            :rules="
              formdata.is_deduction
                ? rules.red_application_form_url
                : [{ required: false }]
            "
            label="红字通知单"
            prop="red_application_form_url"
          >
            <UploadFile
              id="red_application_form_url"
              :is-allow="orderFlag !== 3"
              :files="formdata.red_application_form_url"
              :accepted-files="'.jpg,.gif,.png'"
              :max-files="1"
              :disabled="true"
              @changeFile="changeImageRedUrl"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-row class="import-opr-container row-bg list">
      <el-col :span="2">开票明细</el-col>
      <el-col :span="20">
        <el-button
          class="filter-item hasIcon-btn"
          type="default"
          round
          size="mini"
          icon="el-icon-upload2"
          @click="handleImportDetail(1)"
        >导入</el-button>
        <el-button
          :loading="exportFlag"
          class="filter-item hasIcon-btn"
          type="default"
          round
          size="mini"
          icon="el-icon-download"
          @click="handleExport()"
        >导出</el-button>
        <el-col />
      </el-col>
    </el-row>
    <el-row>
      <el-col :span="24">
        <!-- 表格功能 -->
        <ux-grid
          ref="plxTable"
          :data="formdata.detail_list"
          :summary-method="summaryMethod"
          :highlight-current-row="false"
          :show-overflow="true"
          class="uxgrid"
          fit
          stripe
          show-summary
          border
        >
          <ux-table-column
            type="index"
            title=" "
            field="index"
            width="50"
            align="center"
          />
          <ux-table-column
            v-for="(item, index) in headerData"
            :key="index"
            :title="item.field_name"
            :width="item.field_width"
            :field="item.field_code"
            :align="item.text_align"
            :min-width="item.field_width"
          >
            <template slot="header" slot-scope="{ column }">
              <th>
                <el-tooltip
                  v-if="item.memo"
                  :content="content(item.memo)"
                  class="item"
                  effect="dark"
                  placement="top-start"
                >
                  <span>
                    <span>{{ column.title }}</span>
                    <i class="el-icon-info"></i>
                  </span>
                </el-tooltip>
                <span v-else>{{ column.title }}</span>
              </th>
            </template>
            <template slot-scope="scope">
              <span>{{ scope.row[item.field_code] }}</span>
            </template>
          </ux-table-column>
        </ux-grid>
      </el-col>
    </el-row>
    <el-row v-show="invoiceFlag" class="import-opr-container row-bg">
      <el-row class="import-opr-container row-bg invoice">
        <el-col :span="20">invoice形式发票文件</el-col>
      </el-row>
      <el-col :span="24">
        <el-table
          key="2"
          :data="tableList"
          stripe
          border
          fit
          highlight-current-row
          style="width:50%"
        >
          <el-table-column label="序号" type="index" prop="id" align="center" />
          <el-table-column label="发票号码" prop="invoice_no" align="left" />
          <el-table-column label="开票日期" prop="invoice_date" align="left" />
          <el-table-column label="操作" align="left">
            <template slot-scope="scope">
              <el-button
                v-if="formdata.status === 10"
                type="primary"
                size="mini"
                round
                class="button_upload"
                @click="handleImportDetail(2, scope.row)"
              ><i class="el-icon-upload el-icon--left">上传</i></el-button>
              <el-button
                type="primary"
                size="mini"
                round
                class="button_upload"
                @click="previewHandle(scope.row.invoice_image_url)"
              ><i class="el-icon-upload el-icon--left">预览</i></el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-col>
    </el-row>
    <UploadTemplate
      ref="importDetail"
      :template-code="templateCode"
      :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx,.csv'"
      @submitFile="submitDetailList"
    />
  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import {
  Detail, // 开票申请列表查看详情
  DetailImport,
  GetInvoiceTypeByCompany,
  ImportInvoice,
  GetInvoiceDetail,
  GetErpaBaseList
} from '@/api/distributionStatement/distributionStatementTableList'
import { ExportDetail } from '@/api/distributionStatement/distributionStatementTableList'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  exportBlob,
  convertStringToObj,
  addClac,
  number_format
} from '@/utils/index'
import { GetBaseDataInt } from '@/api/common'
import ApiForm from '@/api/commonPage/commonForm.js'
import UploadTemplate from '@/components/UploadTemplate'
import { GetUserListField } from '@/api/erpCommon'
import _ from 'lodash'
import { EexcuteDataSource } from '@/api/system'
export default {
  name: 'InvoiceApplicationComponent',
  components: {
    UploadFile,
    UploadTemplate
  },
  directives: {
    waves
  },

  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    const self = this
    return {
      formdata: {
        detail_list: [],
        business_types: [],
        business_type: ''
      },
      headerData: [],
      fieldConfMethod: 'InvoicingDetails',
      tableList: [],
      multipleSelection: [],
      total: 0,
      baseInfo: {},
      exportFlag: false,
      templateCode: '',
      BASE_CDN_API: process.env.BASE_CDN_API,
      importInvoiceId: '',
      placeholder: '',
      label: '',
      rules: {
        duty_paragraph: [
          {
            required: true,
            message: '社会统一信用代码不能为空',
            trigger: 'blur'
          }
        ],
        is_refund: [
          {
            required: true,
            message: '请选择是否退票',
            trigger: 'blur'
          }
        ],
        remark: [
          {
            required: true,
            message: '请输入原因',
            trigger: 'blur'
          }
        ],
        red_application_form_url: [
          {
            required: true,
            message: '请上传红字通知单',
            trigger: 'blur'
          }
        ],
        prove_image_url: [
          {
            required: true,
            message: '请上传一般纳税人证明',
            trigger: 'blur'
          }
        ],
        is_deduction: [
          {
            required: true,
            message: '请选择是否抵扣',
            trigger: 'blur'
          }
        ],
        red_rush_remark: [
          {
            required: true,
            message: '请选择红冲原因',
            trigger: 'change'
          }
        ],
        business_type: [
          {
            required: true,
            message: '请选择业务类型',
            trigger: 'change'
          }
        ]
      },
      shopList: [], // 店铺数据源
      brandList: [], // 品牌数据源
      // 懒加载数据
      lazyProps: {
        lazy: true,
        leaf: 'isLeaf', // 标记是否是叶子节点的字段
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node && node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
              self.generateData(node, resolve)
            }
            return
          }
          self.generateData(node, resolve)
        }
      }
    }
  },
  computed: {
    /**
     *  发票类型为增值税发票，这些选项必填
     * 电话
     * 地址
     * 银行账户
     * 注册地址
     * 开户行
     * 统一社会信用代码
     */
    specialInvoiceRules() {
      return [
        {
          required: !!(
            +this.formdata.invoice_type === 1 ||
            +this.formdata.invoice_type === 4 ||
            +this.formdata.invoice_type === 5
          ),
          message: '不能为空',
          trigger: 'blur'
        }
      ]
    },

    /**
     *   普票规则
     *   统一社会信用代码，抬头 必填
     */
    ordinaryInvoiceRules() {
      return [
        {
          required: !!(
            +this.formdata.invoice_type === 0 ||
            +this.formdata.invoice_type === 2 ||
            +this.formdata.invoice_type === 6
          ),
          message: '不能为空',
          trigger: 'blur'
        }
      ]
    },

    /**
     *   非形式发票按钮判断
     */
    invoiceFlag() {
      return (
        this.orderFlag === 3 &&
        this.formdata.status !== 0 &&
        this.formdata.invoice_type === 3
      )
    },

    /**
     *   是否红冲
     */
    isRed() {
      return this.formdata.red_rush === 1 && this.formdata.operation_type === 2
    },

    /**
     *   表头轻提示
     */
    content() {
      return function(val) {
        return this.convertStringToObj(val)['HeaderInfo']
      }
    },

    /**
     *   只有下面三种专票需要必传，其他无需必传。 全电专票 增值税专用发票（纸质） 增值税专用发票（电子）
     */
    invoiceTypeCom() {
      return (
        +this.formdata.invoice_type === 1 ||
        +this.formdata.invoice_type === 4 ||
        +this.formdata.invoice_type === 7
      )
    }
  },
  watch: {
    objData: {
      handler: async function(newValue, oldValue) {
        this.formdata
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            await this.invoiceType(list.provider_company_code)
            this.formdata = Object.assign({}, list)
            if (this.formdata.business_types) {
              this.lazyProps.lazyLoad(this.firstNode, this.firstResolve)
            }
            // 处理品牌，店铺，客户主体
            this.remoteEchoMethod()
            this.isCancelHandle()
            if (this.invoiceFlag) {
              this.getImportInvoice(id)
            }
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    const { id, type } = this.$route.query
    /**  只有去编辑修改时候才会进到这里 */
    id && +type === 2 && this.getDetail({ id })
    this.getInfo()
    this.getFieldList()
  },
  mounted() {},
  methods: {
    addClac,
    number_format,
    exportBlob,
    checkPermissionByMeta,
    convertStringToObj,

    /**
     * @description: 获取表头信息
     * @return {*}
     */
    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod }).then(
        response => {
          if (response.data.res_status_code === '0') {
            this.$set(this, 'headerData', response.data.res_content.field_list)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },

    /**
     * @description: 级联子节点生成
     * @param {*} node 子节点
     * @param {*} resolve
     * @return {*}
     */
    async generateData(node, resolve) {
      const { data = {}, level } = node
      const { value } = data
      const params = {
        code_type: value || 'NoSrcOrderBusinessType'
      }
      try {
        const response = await GetErpaBaseList(params)
        const res_content = response.data.res_content || []
        const nodes = res_content.map(item => {
          return {
            label: item.name,
            value: `${item.code_type}_${item.value}`,
            // 二级节点直接标记为叶子节点
            isLeaf: level === 1
          }
        })
        resolve(nodes)
      } catch (error) {
        console.error('Error:', error)
      }
    },

    /**
     * @description: 远程搜索下拉数据源回显
     * @param {type}
     * @return {type}
     */
    remoteEchoMethod() {
      const {
        brand_name,
        brand_code,
        shop_name,
        shop_no,
        head_code,
        company_name
      } = this.formdata
      this.brandList = [
        this.createListItem(brand_name, brand_code, 'strKey', 'strValue')
      ]
      this.shopList = [
        this.createListItem(shop_name, shop_no, 'strKey', 'strValue')
      ]
      this.clientDatasets = [
        this.createListItem(company_name, head_code, 'name', 'code')
      ]
    },
    createListItem(key, value, keyField = 'strKey', valueField = 'strValue') {
      const item = {}
      item[keyField] = key
      item[valueField] = value
      return item
    },

    // 远程搜到品牌
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    GetGoodsList: _.debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 上传图片
     * @param {*} i
     * @return {*}
     */
    changeImageUrl(i) {
      this.formdata.prove_image_url = i
    },

    changeImageRedUrl(i) {
      this.formdata.red_application_form_url = i
    },

    /**
     * @description: 获取详情
     * @param {type}
     * @return {type}
     */
    getDetail(el) {
      const params = {
        id: el.id
      }
      Detail(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          await this.invoiceType(
            response.data.res_content.provider_company_code
          )

          this.formdata = Object.assign({}, list)
          if (this.formdata.business_types) {
            this.lazyProps.lazyLoad(this.firstNode, this.firstResolve)
          }
          // 处理品牌，店铺，客户主体
          this.remoteEchoMethod()
          this.isCancelHandle()
          this.$emit('updateFormdata', this.formdata) // 向组件抛出数据，用于保存并提交按钮的控制
          this.$emit('closeLoading', false) // 关闭详情loading
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 形式发票列表
     * @param {type}
     * @return {type}
     */
    getImportInvoice(id) {
      const params = {
        invoice_id: id
      }
      GetInvoiceDetail(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          this.tableList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 判断是否是作废还是红冲
     * @param {type}
     * @return {type}
     */
    isCancelHandle() {
      this.label = this.formdata.operation_type
        ? this.formdata.operation_type === 1
          ? '作废原因'
          : '红冲原因'
        : '备注'
      this.placeholder = `请输入${this.label}`
    },

    /**
     * @description: 获取下拉数据源
     * @return {*}
     */
    invoiceType(company_code) {
      return new Promise((resolve, reject) => {
        const params = { company_code }
        GetInvoiceTypeByCompany(params).then(response => {
          if (+response.data.res_status_code === 0) {
            this.baseInfo.erpa_customer_invoice_type =
              response.data.res_content
            resolve(response) // 当操作成功时解析 Promise
          }
        })
      })
    },

    /**
     * @description: 获取下拉数据源
     * @return {*}
     */
    getInfo() {
      GetBaseDataInt({
        codetypes:
          'agency_cust_type,erpa_customer_invoice_red_rush,erpa_customer_invoice_is_refund,erpa_customer_invoice_is_deduction,invoice_red_rush_reason'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 合计
     * @param {*} param
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      // 使用 getValues 方法获取预先计算的合计值
      const values = this.getValues(data)
      columns.forEach((column, index) => {
        if (column.property === 'index') {
          sums[index] = '合计'
        } else if (values[column.property]) {
          const sum = this.sum(values[column.property])
          sums[index] = this.number_format(sum, 2)
        } else {
          sums[index] = ''
        }
      })
      return [sums]
    },

    getValues(data) {
      const keys = ['num', 'paid'] // 确保这里包含了所有需要合计的列
      const values = {}
      keys.forEach(key => {
        values[key] = data.map(item => Number(item[key]))
      })
      return values
    },

    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        return !isNaN(value) ? this.addClac(prev, curr) : prev
      }, 0)
    },

    /**
     * @description：保存
     * @param {type}
     * @return {type}
     */
    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 避免统一身份认证存在空格导致流程出错
          this.formdata.duty_paragraph = this.formdata.duty_paragraph.replace(
            /\s+/g,
            ''
          )
          var data = {}
          data = Object.assign({}, this.formdata)
          const params = {
            docModel: data.docName || 'ErpaInvoiceApplication',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'invoice',
            params: { ...params }
          }
          this.$emit('openSubmitReviewLoading', true)
          ApiForm[
            type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'
          ](paramsObj).then(response => {
            this.$emit('closeSubmitReviewLoading', false)
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        id: +this.$route.query.id
      }
      ExportDetail(params).then(res => {
        this.exportFlag = false
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    },

    numberFormat(row, column) {
      const properties = {
        paid: row.paid,
        tax: row.tax,
        price: row.price
      }
      if (column.property in properties) {
        if (column.property === 'price') {
          return properties[column.property] !== null
            ? number_format(properties[column.property], 4)
            : ''
        } else {
          return properties[column.property] !== null
            ? number_format(properties[column.property])
            : ''
        }
      }
    },

    /**
     * @description: 导入明细
     * @return {*}
     */
    handleImportDetail(type, row) {
      this.templateCode =
        type === 1
          ? 'erpa_customer_invoice_detail_import'
          : 'erpa_customer_invoice_type_file_import'
      this.importInvoiceId = type === 2 && row.id
      if (type === 1) {
        this.$confirm('导入后将覆盖现有开票内容，请谨慎操作！', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.$refs.importDetail.handleOpen()
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消'
            })
          })
      } else {
        this.$refs.importDetail.handleOpen()
      }
    },

    /**
     * @description: 点击导入确定
     * @param {*} path
     * @return {*}
     */
    submitDetailList(file_path) {
      this.templateCode === 'erpa_customer_invoice_detail_import'
        ? this.uploadHandle(file_path)
        : this.invoiceUploadHandle(file_path)
    },

    /**
     * @description: 开票明细导入
     * @param {*} path
     * @return {*}
     */
    uploadHandle(file_path) {
      const params = {
        file_path,
        invoice_id: this.$route.query.id
      }
      DetailImport(params).then(response => {
        const { res_content, res_message } = response.data
        this.$refs.importDetail.handleClose()
        if (response.data.res_status_code === '0') {
          this.formdata.detail_list = res_content
          this.$message({
            type: 'success',
            message: '导入成功'
          })
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
     * @description: 形式导入
     * @param {*} path
     * @return {*}
     */
    invoiceUploadHandle(file_path) {
      this.tableList[0].invoice_image_url = this.BASE_CDN_API + file_path
      const params = {
        file_path,
        invoice_id: this.importInvoiceId
      }
      ImportInvoice(params).then(response => {
        const { res_message } = response.data
        this.$refs.importDetail.handleClose()
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
        } else {
          this.$message.error(res_message)
        }
      })
    },

    /**
     * @description: 预览
     * @param {*} path
     * @return {*}
     */
    previewHandle(url) {
      // window.open(this.BASE_CDN_API + url)
      window.open(url)
    }
  }
}
</script>

<style lang="scss" scoped>
.goodDetail {
  margin-top: 10px;
}
.text-right {
  float: right;
}
.mg_right_10 {
  margin-left: 10px;
}
.tip {
  font-size: 12px;
  color: red;
  position: absolute;
  left: 10.3%;
  top: 30px;
}
.button_upload {
  padding: 4px 10px !important;
}
.invoice {
  margin: 15px 0px;
}
.list {
  display: flex;
  align-items: center;
  margin: -10px 0 10px 0;
}
</style>
