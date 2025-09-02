<!-- 开票申请 -->
 <!-- eslint-disable --> <!-- 放在文件最顶部 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row class="import-opr-container row-bg fz-m">
      <el-col :span="20">开票申请信息</el-col>
    </el-row>
    <el-form
      ref="ruleForm"
      :model="formdata"
      :rules="rules"
      :disabled="isDetail"
      class="pd10"
      label-width="135px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="客户主体" prop="head_code" :rules="Number(formdata.invoice_from) === 41 ? rules.head_code : []">
            <el-input
              v-if="Number(formdata.invoice_from) !== 41"
              v-model="formdata.company_name"
              v-trim
              disabled
              placeholder="请输入客户主体"
              clearable
              filterable
            />
            <el-select
              v-else
              v-model="formdata.head_code"
              remote
              :remote-method="getClientDatasets"
              placeholder="请选择客户主体"
              clearable
              filterable
              style="width: 100%"
              @change="changeClientCode"
            >
              <el-option
                v-for="item in clientDatasets"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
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
              :disabled="Number(formdata.invoice_from) !== 0"
              placeholder="请输入账户属性"
              filterable
              style="width: 100%"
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
              style="width: 100%"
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
          <el-form-item label="销方主体" prop="provider_company_code">
            <el-select
              v-model="formdata.provider_company_code"
              placeholder="请选择销方主体"
              clearable
              filterable
              style="width: 100%"
              @change="changeProviderCompanyCode"
            >
              <el-option
                v-for="item in sellerDatasets"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="发票类型" prop="invoice_type">
            <el-select
              v-model="formdata.invoice_type"
              clearable
              placeholder="请输入发票类型"
              filterable
              style="width: 100%"
            >
              <el-option
                v-for="item in baseInfo.erpa_customer_invoice_type"
                :key="item.code"
                :label="item.name"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-col>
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
              formdata.head_type > 0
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
        <el-col :span="6">
          <el-form-item v-if="Number(formdata.invoice_from) === 41" label="业务类型" prop="business_type">
            <el-cascader
              ref="bussinessCascader"
              v-model="formdata.business_types"
              :props="lazyProps"
              separator="-"
              clearable
              collapse-tags
              style="width: 100%"
              popper-class="el-cascader-class"
              @change="changeBusinessType"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <!-- 当业务类型=销货相关，则必填，否则非必填 -->
          <el-form-item
            v-if="Number(formdata.invoice_from) === 41"
            label="品牌"
            prop="brand_code"
            :rules="isSales ? rules.brand_code : []"
          >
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
              @change="changeBrand"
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
          <el-form-item
            v-if="Number(formdata.invoice_from) === 41"
            label="店铺"
            prop="shop_no"
            :rules="isSales ? rules.shop_no : []"
          >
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
              @change="changeShop"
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
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="备注" prop="remark">
            <el-input
              v-model="formdata.remark"
              v-trim
              :rows="3"
              placeholder="请输入备注"
              clearable
              filterable
              type="textarea"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="一般纳税人证明&其他附件" prop="prove_image_url">
            <UploadFile
              id="prove_image_url"
              :files="formdata.prove_image_url"
              :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
              :max-files="5"
              :disabled="isDetail"
              @changeFile="changeImageUrl"
            />
          </el-form-item>
        </el-col>
        <!-- 红票的时候才显示红色通知单 -->
        <el-col v-if="formdata.red_rush == 1" :span="6">
          <el-form-item label="红字通知单" prop="red_application_form_url">
            <UploadFile
              id="red_application_form_url"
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
    <el-row class="import-opr-container row-bg list fz-m">
      <el-col :span="2">开票明细</el-col>
      <el-col v-if="!isDetail" :span="20">
        <el-button
          v-waves
          class="filter-item"
          round
          type="default"
          icon="el-icon-plus"
          @click="handleAdd"
        >新增
        </el-button>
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
          >({{ multipleSelection.length }})</span>
        </el-button>
        <el-button
          class="filter-item hasIcon-btn"
          type="default"
          round
          size="mini"
          icon="el-icon-upload2"
          @click="handleImportDetail()"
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
          :data="safeDetailList"
          :summary-method="summaryMethod"
          :edit-config="{ trigger: 'click', mode: 'cell' }"
          :rules="tableRules"
          :highlight-current-row="false"
          :show-overflow="true"
          style="width: 100%;"
          class="uxgrid"
          fit
          stripe
          keep-source
          show-summary
          border
          @selection-change="handleSelectionChange"
        >
          <ux-table-column v-if="!isDetail" type="checkbox" width="30" />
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
            :edit-render="canEdit ? { autofocus: '.el-input__inner' } : null"
            min-width="100"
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
            <template slot="edit" slot-scope="scope">
              <!--autofocus绑定的类名就是这个组件的class类名。帮助获取输入框焦点-->
              <span v-if="isDetail">{{ scope.row[item.field_code] }}</span>
              <el-input-number
                v-else-if="stringInput(item.field_value_type, item.field_type)"
                v-model="scope.row[item.field_code]"
                v-trim
                :precision="precision(item.field_type, item.field_code)"
                :min="minValue(item.field_code)"
                :controls="false"
                class="text-right w100"
                size="mini"
                @focus="focus($event)"
                @input="$refs.plxTable.updateStatus(scope)"
                @change="changeHandle(item.field_code, scope.row)"
              />
              <!-- 无源单根据业务类型处理下拉，每一行的下拉是固定的 -->
              <el-select
                v-else-if="item.field_code === 'alias' && Number(formdata.invoice_from) === 41"
                v-model="scope.row[item.field_code]"
                class="w100"
                clearable
                placeholder="请选择"
                filterable
                @change="selectChange(scope.row)"
              >
                <el-option
                  v-for="item in invoiceAliasList"
                  :key="item.value"
                  :label="item.value"
                  :value="item.value"
                />
              </el-select>
              <!-- 除无源单外的其他类型，要根据商品名称带出来，并且支持业务类型为FPOO1下的内容，所有每一行是动态的 -->
              <el-select
                v-else-if="item.field_code === 'alias' && Number(formdata.invoice_from) !== 41"
                v-model="scope.row[item.field_code]"
                class="w100"
                clearable
                placeholder="状态"
                filterable
                @change="selectChange(scope.row)"
              >
                <el-option
                  v-for="item in scope.row.invoiceAliasList"
                  :key="item.value"
                  :label="item.value"
                  :value="item.value"
                />
              </el-select>
              <el-input
                v-else
                v-model.trim="scope.row[item.field_code]"
                class="text-right"
                @input="$refs.plxTable.updateStatus(scope)"
                @focus="focus($event)"
              />
            </template>
            <!--写非编辑状态下的样式, 看最底部的style样式部分吧 有写my-input-sc样式哦-->
            <template slot-scope="scope">
              <span v-if="isDetail">{{ scope.row[item.field_code] }}</span>
              <span
                v-else
                :class="{
                  'my-input-sc': !isDetail && canEdit
                }"
              >{{
                notEditShow(scope.row[item.field_code], item.field_code)
              }}</span>
            </template>
          </ux-table-column>
        </ux-grid>
      </el-col>
    </el-row>
    <UploadTemplate
      ref="importDetail"
      :template-code="templateCode"
      @submitFile="submitDetailList"
    />
  </div>
</template>
<script>
/*eslint-disable*/
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import {
  OnlineExportDetail,
  DetailImport,
  GetInvoiceTypeByCompany,
  GetProviders,
  GetErpaBaseList,
  Detail
} from '@/api/distributionStatement/distributionStatementTableList'
import { GetCreateDataFromCache } from '@/api/invoice/onlineInvoiceApply'
import { GetBaseDataInt } from '@/api/common'
import {
  addClac,
  number_format,
  convertStringToObj,
  exportBlob,
  deepClone
} from '@/utils/index'
import ApiForm from '@/api/commonPage/commonForm.js'
import { GetUserListField } from '@/api/erpCommon'
import UploadTemplate from '@/components/UploadTemplate'
import commonListApi from '@/api/commonPage/commonList.js'
import _ from 'lodash'
import { EexcuteDataSource } from '@/api/system'
import commonMixin from '@/utils/mixins/commonMixin.js'

export default {
  name: 'OnlineInvoiceApplicationComponent',
  components: {
    UploadFile,
    UploadTemplate
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    FlowForm: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    const self = this
    return {
      routeKey: this.$route.query.key,
      BASE_CDN_API: process.env.BASE_CDN_API,
      formdata: {
        detail_list: [],
        business_types: [],
        business_type: ''
      },
      // 开票渠道入口mapple
      baseConfig: {
        '001': { invoiceFromName: '分销', invoiceFromValue: 'FX' },
        '002': { invoiceFromName: '广告', invoiceFromValue: 'ADV' },
        '003': { invoiceFromName: '京东FCS', invoiceFromValue: 'FCS' },
        '004': { invoiceFromName: 'PB', invoiceFromValue: 'PB' }
      },
      baseInfo: {},
      templateCode: '',
      isSales: false,
      rules: {
        head_code: [
          {
            required: true,
            message: '请选择客户主体',
            trigger: 'change'
          }
        ],
        duty_paragraph: [
          {
            required: true,
            message: '社会统一信用代码不能为空',
            trigger: 'blur'
          }
        ],
        head_name: [
          {
            required: true,
            message: '请输入发票抬头',
            trigger: 'blur'
          }
        ],
        business_type: [
          {
            required: true,
            message: '请选择业务类型',
            trigger: 'change'
          }
        ],
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: 'change'
          }
        ],
        brand_code: [
          {
            required: true,
            message: '请选择品牌',
            trigger: 'change'
          }
        ],
        prove_image_url: [
          {
            required: true,
            message: '请上传一般纳税人证明&其他附件',
            trigger: 'change'
          }
        ],
        mailbox: [
          {
            required: true,
            message: '请输入邮箱地址',
            trigger: 'blur'
          }
        ],
        invoice_type: [
          {
            required: true,
            message: '请选择发票类型',
            trigger: 'change'
          }
        ],
        provider_company_code: [
          {
            required: true,
            message: '请选择销方主体',
            trigger: 'change'
          }
        ]
      },
      multipleSelection: [],
      fieldConfMethod: 'InvoicingDetails',
      exportFlag: false,
      headerData: [],
      invoiceAliasList: [],
      otherList: [],
      total: 0,
      tableRules: {
        alias: [
          { required: true, message: '请填写开票内容' }
        ],
        tax_classification_code: [
          { required: true, message: '请填写商品税收分类编码' }
        ],
        tax_rate: [{ required: true, message: '请填写税率' }],
        tax: [{ required: true, message: '请填写税额' }],
        notax_amount: [{ required: true, message: '请填写不含税金额' }],
        paid: [{ required: true, message: '请填写价税合计' }]
      },
      clientDatasets: [], // 客户主体的数据集
      sellerDatasets: [], // 销方数据源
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
    // 是否是详情页
    isDetail() {
      return this.$route.query.type === '3'
    },

    // 是否是复制模式
    isCopy() {
      return this.$route.query.type === '4'
    },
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
     *   统一社会信用代码抬头 必填
     */
    ordinaryInvoiceRules() {
      return [
        {
          required: !!(
            +this.formdata.invoice_type === 0 ||
            +this.formdata.invoice_type === 2 ||
            +this.formdata.invoice_type === 6 ||
            this.formdata.head_name
          ),
          message: '请输入发票抬头',
          trigger: 'blur'
        }
      ]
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
     *   判断编辑框类型
     */
    stringInput() {
      return function(type1, type2) {
        return type1 === 'number' || type2 === 'number'
      }
    },

    /**
     *   处理数字输入框小数点
     */
    precision() {
      return function(field_type, field_code) {
        const obj = {
          number: 2,
          int4: 4,
          int6: 6
        }
        return field_code === 'num' ? 0 : obj[field_type]
      }
    },

    minValue() {
      return function(field_code) {
        return field_code === 'num' ? 1 : 0
      }
    },

    // 表格中的下拉失去焦点处理
    notEditShow() {
      return function(val, field_code) {
        if (field_code === 'alias') {
          const item = this.invoiceAliasList && this.invoiceAliasList.filter(v => v.value === val)[0]
          return item ? item.value : ''
        }
        return val
      }
    },

    /**
     *   只有下面三种专票需要必传，其他无需必传。 全电专票 增值税专用发票（纸质） 增值税专用发票（电子）
     */
    invoiceTypeCom() {
      return (
        true ||
        +this.formdata.invoice_type === 1 ||
        +this.formdata.invoice_type === 4 ||
        +this.formdata.invoice_type === 7
      )
    },

    canEdit() {
      return true || this.$route.query.canEdit
    },

    safeDetailList() {
      return Array.isArray(this.formdata && this.formdata.detail_list)
        ? this.formdata.detail_list
        : []
    }
  },
  created() {
    this.getInfo()

    // 右键详情进入或复制模式
    if (this.isDetail || this.isCopy) {
      this.getDetail()
    } else {
      this.getCreateDataFromCacheDetail()
      // 除无源单外，其他类型默认
      this.getInvoiceAliasList('NoSrcOrderBusinessType_销货相关_FP001')
    }

    // 判断调用哪个销方主体接口
    if (this.$route.query.order_no) {
      this.getShopCompanyByTradeNo(this.$route.query.order_no)
    } else {
      this.getProviders()
    }
  },
  mounted() {},
  methods: {
    addClac,
    number_format,
    exportBlob,
    convertStringToObj,
    deepClone,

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
     * @description: 品牌下拉
     * @param {*}
     * @return {*}
     */
    changeBrand(val) {
      this.changeField(this.brandList, val, 'brand_name', 'strValue')
    },

    /**
     * @description: 店铺下拉
     * @param {*}
     * @return {*}
     */
    changeShop(val) {
      this.changeField(this.shopList, val, 'shop_name', 'strValue')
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
     * @description: 获取表头信息
     * @return {*}
     */
    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod }).then(
        response => {
          if (response.data.res_status_code === '0') {
            // 当是无源单的时候，不显示商品名称 field_code = goods_name
            if (this.formdata.invoice_from === '41') {
              const WIDTH_INCREMENT = 30 // 字段宽度调整量
              const INVOICE_FROM_NO_SOURCE = '41' // 无源单标识
              const EXCLUDED_FIELD_CODE = 'goods_name' // 需要排除的字段
              const shouldFilterGoodsName = this.formdata.invoice_from === INVOICE_FROM_NO_SOURCE
              const originalList = response.data.res_content.field_list

              // 创建字段处理管道
              const processedList = originalList
                .map(item => ({
                  ...item,
                  field_width: shouldFilterGoodsName ? item.field_width + WIDTH_INCREMENT : item.field_width
                }))
                .filter(item => !shouldFilterGoodsName || item.field_code !== EXCLUDED_FIELD_CODE)

              // 统一设置响应式数据
              this.$set(this, 'headerData', processedList)
            } else {
              this.$set(this, 'headerData', response.data.res_content.field_list)
            }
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
     * @description: 导入明细
     * @return {void}
     */
    handleImportDetail() {
      this.$confirm('导入后将覆盖现有开票内容，请谨慎操作！', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.templateCode = 'erpa_customer_invoice_detail_import'
          this.$refs.importDetail.handleOpen()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 开票明细导入
     * @param {string} file_path - 文件路径
     * @return {void}
     */
    submitDetailList(file_path) {
      const params = {
        file_path,
        invoice_id: this.$route.query.id
      }
      DetailImport(params).then(response => {
        const { res_content, res_message } = response.data
        this.$refs.importDetail.handleClose()
        if (response.data.res_status_code === '0') {
          // 拿到数据了，进行数据处理
          /*
            1.开票店铺为  FX|缙嘉线下渠道、FX|其然线下渠道、FX|其然供应链销售
            2.导入后：根据价税合计和税率，自动计算税额和不含税金额
              税额=价税合计/(1+税率)*税率
              不含税金额=价税合计-税额
            3.页面手工修改税额后，自动更新不含税金额；手工修改不含税金额后，自动更新税额。
          */
          const list = deepClone(res_content)
          list.forEach(item => {
            const { notax_amount, tax, tax_rate, paid } = item
            if (!notax_amount || !tax) {
              item.tax = ((paid / (1 + Number(tax_rate))) * tax_rate).toFixed(
                2
              )
              item.notax_amount = (paid - item.tax).toFixed(2)
            }
          })
          this.formdata.detail_list = list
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
     * @description: 广告--开票内容选择后---同步更新商品编码
     * @param {Object} row - 当前行数据
     * @return {void}
     */
    selectChange(row) {
      const obj = this.invoiceAliasList && this.invoiceAliasList.find(v => v.value === row.alias)
      row.tax_classification_code = obj.name
      row.tax_rate = obj.memo * 100
    },

    /**
     * 计算价税合计
     * @param {number} num - 数量
     * @param {number} price - 单价
     * @returns {string} - 保留2位小数的价税合计
     */
    calculatePaid(num, price) {
      if (!num || !price) return '0.00'
      return (Number(num) * Number(price)).toFixed(2)
    },

    /**
     * 计算税额
     * @param {number} paid - 价税合计
     * @param {number} taxRate - 税率
     * @returns {string} - 保留2位小数的税额
     */
    calculateTax(paid, taxRate) {
      if (!paid || !taxRate) return '0.00'
      const rate = Number(taxRate) / 100 // 百分比转小数
      return ((Number(paid) / (1 + rate)) * rate).toFixed(2)
    },

    /**
     * 计算不含税金额
     * @param {number} paid - 价税合计
     * @param {number} tax - 税额
     * @returns {string} - 保留2位小数的不含税金额
     */
    calculateNotaxAmount(paid, tax) {
      if (!paid || !tax) return '0.00'
      return (Number(paid) - Number(tax)).toFixed(2)
    },

    /**
     * 处理表格数据变化
     * @param {string} field_code - 变化的字段名
     * @param {Object} row - 当前行数据
     */
    changeHandle(field_code, row) {
      try {
        // 如果输入值无效，直接返回
        if (!this.isValidInput(row, field_code)) {
          return
        }

        // 根据不同字段执行相应的更新策略
        const updateStrategies = {
          num: () => this.updatePriceRelatedFields(row),
          price: () => this.updatePriceRelatedFields(row),
          tax_rate: () => this.updateTaxRelatedFields(row),
          paid: () => this.updateTaxRelatedFields(row),
          tax: () => this.updateNotaxAmount(row)
        }

        const updateFn = updateStrategies[field_code]
        if (updateFn) {
          updateFn()
        }
      } catch (error) {
        this.$message.error('计算过程出错，请检查输入数据')
      }
    },

    // 辅助方法
    isValidInput(row, field_code) {
      const requiredFields = {
        num: ['num', 'price'],
        price: ['num', 'price'],
        tax_rate: ['paid', 'tax_rate'],
        paid: ['paid', 'tax_rate'],
        tax: ['paid', 'tax']
      }

      const fields = requiredFields[field_code]
      return (
        (fields &&
          fields.every(
            field =>
              !isNaN(Number(row[field])) &&
              row[field] !== null &&
              row[field] !== ''
          )) ||
        false
      )
    },

    updatePriceRelatedFields(row) {
      row.paid = this.calculatePaid(row.num, row.price)
      if (this.isValidNumber(row.tax_rate)) {
        this.updateTaxRelatedFields(row)
      }
    },

    updateTaxRelatedFields(row) {
      row.tax = this.calculateTax(row.paid, row.tax_rate)
      this.updateNotaxAmount(row)
    },

    updateNotaxAmount(row) {
      row.notax_amount = this.calculateNotaxAmount(row.paid, row.tax)
    },

    isValidNumber(val) {
      return !isNaN(Number(val)) && val !== null && val !== ''
    },

    /**
     * @description: 导出
     */
    handleExport() {
      const data = { ...this.formdata }
      OnlineExportDetail(data).then(res => {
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

    /**
     * @description: 上传图片
     * @param {string} i - 图片路径
     * @return {void}
     */
    changeImageUrl(i) {
      this.formdata.prove_image_url = i
    },

    /**
     * @description: 选中输入框内容
     * @param {Event} event - 事件对象
     * @return {void}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: form必填校验
     * @param {*} i - 表单数据
     * @return {Promise} - 返回一个Promise对象
     */
    formValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['ruleForm'].validate(valid => {
          if (valid) {
            resolve()
          } else {
            reject(new Error('表单验证失败'))
          }
        })
      })
    },

    /**
     * @description: 明细列表必填校验
     * @param {*} i - 表单数据
     * @return {Promise} - 返回一个Promise对象
     */
    tableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs.plxTable.validate(true).then(tableValid => {
          if (tableValid) {
            reject(new Error('明细验证失败'))
          } else {
            resolve()
          }
        })
      })
    },

    /**
     * @description: 红字通知单
     * @param {string} i - 图片路径
     * @return {void}
     */
    changeImageRedUrl(i) {
      this.formdata.red_application_form_url = i
    },

    /**
     * @description: 明细列表多选
     * @param {Array} val - 多选数据
     * @param {Object} row - 当前行数据
     * @return {void}
     */
    handleSelectionChange(selection) {
      this.multipleSelection = selection
    },

    /**
     * @description: 页面假删除
     * @param {Array} indexArr - 索引数组
     * @return {void}
     */
    handleRemove() {
      this.formdata.detail_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map(item => item.index)
      this.listRowDel(indexArr)
    },

    /**
     * @description: 删除事件
     * @param {Array} indexArr - 索引数组
     * @return {void}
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
          list.forEach(element => {
            if (indexArr.indexOf(element.index) < 0) {
              newList.push(element)
            }
          })
          this.multipleSelection = newList
          this.$set(this.formdata, 'detail_list', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 新增
     * @return {void}
     */
    handleAdd() {
      // 如果业务类型不存在，不允许新增
      if (this.formdata.invoice_from === '41' && !this.formdata.business_type) {
        this.$message({
          type: 'warning',
          message: '请先选择业务类型'
        })
        return
      }
      const obj = {
        goods_name: '',
        tax_classification_code: '',
        num: '',
        spec_name: '',
        unit: '',
        price: '',
        tax_rate: '',
        notax_amount: '',
        paid: ''
      }
      if (this.formdata.invoice_from !== '41') {
        obj.invoiceAliasList = this.otherList
      }
      this.formdata.detail_list.push(obj)
    },

    /**
     * @description: 获取详情,查询申请开票/线下开票
     * @return {void}
     */
    getCreateDataFromCacheDetail() {
      const { key } = this.$route.query
      const params = {
        key
      }
      GetCreateDataFromCache(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const { res_content } = response.data
          const { head_name } = res_content
          this.getClientDatasets(head_name)
          this.formdata = { ...res_content }
          this.changeProviderCompanyCode()
          this.getFieldList()
          this.detailListHandle(this.formdata.detail_list)

          // 格式化 价税合计 不含税金额 税额 为两位小数
          this.formdata.trade_amount = number_format(
            this.formdata.trade_amount
          )
          this.formdata.notax_amount = number_format(
            this.formdata.notax_amount
          )
          this.formdata.tax = number_format(this.formdata.tax)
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

    // 除无源单外的其他类型，要根据商品名称带出来，并且支持业务类型为FPOO1下的内容，所有每一行是动态的，要将后端返回的alis放进下拉
    detailListHandle(list) {
      list.forEach(item => {
        const aliasItem = {
          value: item.alias,
          name: item.tax_classification_code,
          memo: item.tax_rate / 100
        }

        // 直接推入到 invoiceAliasList
        this.invoiceAliasList.push(aliasItem)

        // 使用浅拷贝创建新的列表并推入新项
        const updatedList = [...this.otherList, aliasItem]

        // 将更新后的列表赋值给 item.invoiceAliasList
        item.invoiceAliasList = updatedList
      })
    },

    // 详情进入
    getDetail() {
      const params = {
        id: this.$route.query.id
      }
      Detail(params).then(response => {
        if (+response.data.res_status_code === 0) {
          const { res_content } = response.data
          // 如果是复制模式，需要清除一些字段
          if (this.isCopy) {
            res_content.detail_list.forEach(item => {
              item.id = 0
            })
            this.formdata.detail_list = res_content.detail_list
          }
          this.formdata = { ...res_content }
          this.changeProviderCompanyCode()
          if (this.formdata.business_types) {
            this.lazyProps.lazyLoad(this.firstNode, this.firstResolve)
          }
          // 业务类型改变时，获取开票明细下拉数据源
          this.getInvoiceAliasList(this.formdata.business_type)
          this.getFieldList()
          // 处理品牌，店铺，客户主体
          this.remoteEchoMethod()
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

    /**
     * @description: 获取下拉数据源
     * @return {Promise} - 返回一个Promise对象
     */
    getInfo() {
      GetBaseDataInt({
        codetypes: 'agency_cust_type,erpa_customer_invoice_red_rush,GetShopCompanyByTradeNo'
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


    // 获取客户主体数据源
    getProviders(){
       // 获取客户主体数据源
       GetProviders().then(response => {
        if (+response.data.res_status_code === 0) {
          this.sellerDatasets = response.data.res_content
        }
      })
    },

    // 获取客户主体数据源
    getShopCompanyByTradeNo(keyword_value){
      // 获取销方主体数据集
      EexcuteDataSource({ data_source_code: 'GetShopCompanyByTradeNo' ,keyword_value}).then(response => {
        if (+response.data.res_status_code === 0) {
          response.data.res_content.forEach(item => {
            item.name = item.strKey
            item.code = item.strValue
          })
          this.sellerDatasets = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    /**
     * @description: 合计
     * @param {*} param
     * @return {Array} - 返回一个数组
     */
    summaryMethod(param) {
      if (!Array.isArray(param.data) || param.data.length === 0) {
        return [] // 或返回适当的默认汇总数据
      }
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

    /**
     * @description: 合计方法
     * @param {Array} data - 数据
     * @return {Object} - 返回一个对象
     */
    getValues(data) {
      const keys = ['num', 'paid', 'tax', 'notax_amount'] // 确保这里包含了所有需要合计的列
      const values = {}
      keys.forEach(key => {
        values[key] = data.map(item => Number(item[key]))
      })
      return values
    },

    /**
     * @description: 合计方法
     * @param {Array} val - 数据
     * @return {number} - 返回一个数字
     */
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        return !isNaN(value) ? this.addClac(prev, curr) : prev
      }, 0)
    },

    // `业务类型`选择
    changeBusinessType(val) {
      if (!val) return
      this.formdata.business_type = val[1]
      // 业务类型改变时，清空明细列表
      this.formdata.detail_list = []
      this.isSales = this.formdata.business_type.includes('销货相关')
      // 业务类型改变时，获取开票明细下拉数据源
      this.getInvoiceAliasList(this.formdata.business_type)
    },

    // 获取开票明细下拉数据源
    getInvoiceAliasList(code_type) {
      const params = {
        code_type
      }
      GetErpaBaseList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.invoiceAliasList = response.data.res_content
          // 其他类型默认
          this.otherList = [...response.data.res_content]
        }
      })
    },
    /**
     * @description：保存
     * @param {number} type - 类型
     * @return {void}
     */
    submitForm(type) {
      Promise.all([this.formValidate(), this.tableValidate()]).then(() => {
        // 避免统一身份认证存在空格导致流程出错
        if (this.formdata.duty_paragraph) {
          this.formdata.duty_paragraph = this.formdata.duty_paragraph.replace(
            /\s+/g,
            ''
          )
        }

        const data = { ...this.formdata }
        if (this.isCopy) {
          // 复制模式下，清除id
          data.id = 0
        }
        const params = {
          docModel: 'OnlineInvoiceApplication',
          formData: JSON.stringify({ ...data }),
          flowForm: {}
        }
        Object.keys(this.FlowForm).length > 0 &&
          this.$set(params, 'FlowForm', this.FlowForm)
        const paramsObj = {
          module: 'invoice',
          params: { ...params }
        }
        this.$emit('openSubmitSaveLoading', true)
        ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](
          paramsObj
        )
          .then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.$emit('successCallback')
            } else if (+response.data.res_status_code === 99099) {
              // 找不到上级审批人，调用选择部门组件
              this.$emit('DepIdFunc')
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
          .finally(() => {
            this.$emit('closeSubmitSaveLoading', false)
          })
      })
    },

    /**
     * @description: 格式化
     * @param {Object} row - 当前行数据
     * @param {Object} column - 当前列数据
     * @return {string} - 返回一个字符串
     */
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
     * @description: 获取销方主体数据集
     * @param {string} query - 查询条件
     * @return {void}
     */
    getClientDatasets(query) {
      if (!query) return
      const params = {
        module: 'invoice',
        params: {
          docModel: 'OnlineInvoiceOrder',
          queryName: 'InvoiceCustomerCompany',
          Query: {
            name: query
          }
        }
      }
      commonListApi.GetDocumentPageList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.clientDatasets = response.data.res_content.data_list
        }
      })
    },

    /**
     * @description: 切换销方主体时，重新获取发票类型
     * @return {void}
     */
    changeProviderCompanyCode() {
      if (!this.formdata.provider_company_code) return
      GetInvoiceTypeByCompany({
        company_code: this.formdata.provider_company_code
      }).then(response => {
        const { res_status_code, res_content } = response.data
        if (Number(res_status_code) === 0) {
          this.$set(this.baseInfo, 'erpa_customer_invoice_type', res_content)
        }
      })
    },

    /**
     * @description: 切换客户主体时，重新获取发票类型
     * @return {void}
     */
    changeClientCode() {
      const foundItem = this.clientDatasets.find(
        item => item.head_code === this.formdata.head_code
      )
      if (foundItem) {
        this.$set(this.formdata, 'head_type', foundItem.head_type)
        this.$set(this.formdata, 'buyer_nick', foundItem.name)
        this.$set(this.formdata, 'head_name', foundItem.head_name)
        this.$set(this.formdata, 'company_name', foundItem.name)
        this.$set(this.formdata, 'duty_paragraph', foundItem.duty_paragraph)
        // 一般纳税人证明
        if (foundItem.prove_image_url) {
          this.$set(this.formdata, 'prove_image_url', foundItem.prove_image_url)
        }
      }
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

.my-input-sc {
  display: inline-block;
  height: 26px;
  line-height: 26px;
  background-color: #ffffff;
  background-image: none;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  box-sizing: border-box;
  color: #606266;
  font-size: inherit;
  outline: none;
  padding: 0 8px;
  transition: border-color 0.2s cubic-bezier(0.645, 0.045, 0.355, 1);
  width: 100%;
  overflow: hidden;
  margin-bottom: -3px;
}

.uxgrid /deep/.elx-table.elx-editable .elx-body--column,
.elx-table.elx-editable .elx-body--column.col--actived {
  /deep/.el-input__inner {
    border: 1px solid #f56c6c !important;
  }
}

.list {
  display: flex;
  align-items: center;
  margin: -10px 0 10px 0;
}
::v-deep .el-cascader{ .el-input {
  height: 28px;
}
 }

</style>
