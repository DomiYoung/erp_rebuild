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
      class="pd10"
      label-width="135px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="客户主体" prop="company_name">
            <el-input
              v-trim
              v-model="formdata.company_name"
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
              v-trim
              v-model="formdata.buyer_nick"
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
          <el-form-item label="业务类型" prop="red_rush">
            <el-select
              v-model="formdata.red_rush"
              clearable
              disabled
              placeholder="请输入业务类型"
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
        <el-col :span="6" />
        <el-col :span="6">
          <el-form-item label="销方主体" prop="provider_company_name">
            <el-input
              v-trim
              v-model="formdata.provider_company_name"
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
              v-trim
              v-model="formdata.head_name"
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
              v-trim
              v-model="formdata.duty_paragraph"
              placeholder="请输入社会统一信用代码"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :rules="specialInvoiceRules"
            label="注册地址"
            prop="company_address"
          >
            <el-input
              v-trim
              v-model="formdata.company_address"
              placeholder="请输入注册地址"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :rules="specialInvoiceRules"
            label="联系方式"
            prop="company_phone"
          >
            <el-input
              v-trim
              v-model="formdata.company_phone"
              placeholder="请输入联系方式"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="账户名称" prop="account_name">
            <el-input
              v-trim
              v-model="formdata.account_name"
              placeholder="请输入账户名称"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :rules="specialInvoiceRules"
            label="开户行"
            prop="deposit_bank"
          >
            <el-input
              v-trim
              v-model="formdata.deposit_bank"
              placeholder="请输入开户行"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item
            :rules="specialInvoiceRules"
            label="账号"
            prop="bank_account"
          >
            <el-input
              v-trim
              v-model="formdata.bank_account"
              placeholder="请输入账号"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="邮箱地址" prop="mailbox">
            <el-input
              v-trim
              v-model="formdata.mailbox"
              placeholder="请输入邮箱地址"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="6">
          <el-form-item label="价税合计" prop="trade_amount">
            <el-input
              v-trim
              v-model="formdata.trade_amount"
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
              v-trim
              v-model="formdata.notax_amount"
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
              v-trim
              v-model="formdata.tax"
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
              v-trim
              v-model="formdata.remark"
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
    <el-row class="import-opr-container row-bg list">
      <el-col :span="2">开票明细</el-col>
      <el-col :span="20">
        <el-button
          v-waves
          v-if="canEdit"
          class="filter-item"
          round
          type="default"
          icon="el-icon-plus"
          @click="handleAdd"
        >新增
        </el-button>
        <el-button
          v-waves
          v-if="canEdit"
          :disabled="!multipleSelection.length"
          class="filter-item"
          round
          type="default"
          icon="el-icon-close"
          @click="handleRemove"
        >删除
          <span
            v-if="multipleSelection.length"
          >({{ multipleSelection.length }})</span
          >
        </el-button>
        <el-button
          v-if="canEdit"
          class="filter-item hasIcon-btn"
          type="default"
          round
          size="mini"
          icon="el-icon-upload2"
          @click="handleImportDetail()"
        >导入</el-button
        >
        <el-button
          v-if="canEdit"
          :loading="exportFlag"
          class="filter-item hasIcon-btn"
          type="default"
          round
          size="mini"
          icon="el-icon-download"
          @click="handleExport()"
        >导出</el-button
        >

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
          :edit-config="{ trigger: 'click', mode: 'cell' }"
          :rules="tableRules"
          :highlight-current-row="false"
          :show-overflow="true"
          class="uxgrid"
          fit
          stripe
          keep-source
          show-summary
          border
          @selection-change="handleSelectionChange"
        >
          <ux-table-column type="checkbox" width="30" />
          <ux-table-column
            type="index"
            title=" "
            field="index"
            width="50"
            align="center"
          />
          <ux-table-column
            v-for="(item, index) in headerData"
            :title="item.field_name"
            :width="item.field_width"
            :key="index"
            :field="item.field_code"
            :align="item.text_align"
            :edit-render="
              canEdit || (isAdvertising && item.field_code === 'alias')
                ? { autofocus: '.el-input__inner' }
                : null
            "
            min-width="100"
          >
            <template slot-scope="{ column }" slot="header">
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
            <template slot-scope="scope" slot="edit">
              <!--autofocus绑定的类名就是这个组件的class类名。帮助获取输入框焦点-->
              <el-input-number
                v-trim
                v-if="stringInput(item.field_value_type, item.field_type)"
                :precision="precision(item.field_type)"
                v-model="scope.row[item.field_code]"
                :controls="false"
                class="text-right w100"
                size="mini"
                @focus="focus($event)"
                @input="$refs.plxTable.updateStatus(scope)"
                @change="changeHandle(item.field_code, scope.row)"
              />
              <el-select
                v-else-if="item.field_code === 'alias' && isAdvertising"
                v-model="scope.row[item.field_code]"
                class="w100"
                clearable
                placeholder="状态"
                filterable
                @change="selectChange(scope.row)"
              >
                <el-option
                  v-for="item in invoiceAliasList"
                  :key="item.name"
                  :label="item.name"
                  :value="item.name"
                />
              </el-select>
              <el-input
                v-else
                v-model="scope.row[item.field_code]"
                class="text-right"
                @input="$refs.plxTable.updateStatus(scope)"
                @focus="focus($event)"
              />
            </template>
            <!--写非编辑状态下的样式, 看最底部的style样式部分吧 有写my-input-sc样式哦-->
            <template slot-scope="scope">
              <span :class="{ 'my-input-sc': canEdit || (isAdvertising && item.field_code === 'alias') }">{{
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
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import {
  Create,
  ExportDetail,
  DetailImport,
  GetInvoiceTypeByCompany,
  GetAdInvoiceAlias
} from '@/api/distributionStatement/distributionStatementTableList'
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
    FlowForm: {
      type: Object,
      default: () => {}
    },
  },
  data() {
    return {
      formdata: {
        detail_list: []
      },
      // 开票渠道入口mapple
      baseConfig: {
        '001': { invoiceFromName: '分销', invoiceFromValue: 'FX' },
        '002': { invoiceFromName: '广告', invoiceFromValue: 'ADV' },
        '003': { invoiceFromName: '京东FCS', invoiceFromValue: 'FCS' }
      },
      baseInfo: {},
      templateCode: '',
      isAdvertising: false,
      rules: {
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
        prove_image_url: [
          {
            required: true,
            message: '请上传一般纳税人证明',
            trigger: 'blur'
          }
        ]
      },
      multipleSelection: [],
      fieldConfMethod: 'InvoicingDetails',
      exportFlag: false,
      headerData: [],
      invoiceAliasList: [],
      total: 0,
      tableRules: {
        goods_name: [{ required: true, message: '请填写开票内容' }],
        tax_classification_code: [
          { required: true, message: '请填写商品税收分类编码' }
        ],
        tax_rate: [{ required: true, message: '请填写税率' }],
        tax: [{ required: true, message: '请填写税额' }],
        notax_amount: [{ required: true, message: '请填写不含税金额' }],
        paid: [{ required: true, message: '请填写价税合计' }]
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
      return function(field_type) {
        const obj = {
          number: 2,
          int4: 4,
          int6: 6
        }
        return obj[field_type]
      }
    },

    // 表格中的下拉失去焦点处理
    notEditShow() {
      return function(val, field_code) {
        if (field_code === 'alias') {
          if (this.isAdvertising) {
            const item = this.invoiceAliasList && this.invoiceAliasList.filter(
              (item) => item['name'] === val
            )[0]
            return item ? item.name : ''
          } else {
            return val
          }
        }
        return val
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
    },

    canEdit() {
      return this.$route.query.canEdit
    }
  },
  created() {
    this.getInfo()
    this.getFieldList()
    this.getDetail()
  },
  mounted() {},
  methods: {
    addClac,
    number_format,
    exportBlob,
    convertStringToObj,
    deepClone,

    /**
     * @description: 获取表头信息
     * @return {*}
     */
    getFieldList() {
      GetUserListField({ function_method: this.fieldConfMethod }).then(
        (response) => {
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
     * @description: 导入明细
     * @return {*}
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
     * @param {*} path
     * @return {*}
     */
    submitDetailList(file_path) {
      const params = {
        file_path,
        invoice_id: this.$route.query.id
      }
      DetailImport(params).then((response) => {
        const { res_content, res_message } = response.data
        this.$refs.importDetail.handleClose()
        if (response.data.res_status_code === '0') {
          // 拿到数据了，进行数据处理
          /*
            1.开票店铺为  FX|缙嘉线下渠道、FX|其然线下（自有品牌）、FX|其然供应链销售
            2.导入后：根据价税合计和税率，自动计算税额和不含税金额
              税额=价税合计/(1+税率)*税率
              不含税金额=价税合计-税额
            3.页面手工修改税额后，自动更新不含税金额；手工修改不含税金额后，自动更新税额。
          */
          const list = deepClone(res_content)
          list.forEach((item) => {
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

    // 广告--开票内容选择后---同步更新商品编码
    selectChange(row) {
      const obj = this.invoiceAliasList && this.invoiceAliasList.find(v => v.name === row.alias)
      row.tax_classification_code = obj.code
    },

    // 税额，不含税金额相互触发
    changeHandle(field_code, row) {
      if (field_code === 'tax') {
        row.notax_amount = (row.paid - row.tax).toFixed(2)
      }
      if (field_code === 'notax_amount') {
        row.tax = (row.paid - row.notax_amount).toFixed(2)
      }
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const { ids, isOffline, invoice_type } = this.$route.query
      const params = {
        ids: ids.toString().split(','),
        isOffline: +isOffline,
        invoiceFrom: this.baseConfig[invoice_type].invoiceFromValue
      }
      ExportDetail(params).then((res) => {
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
     * @param {*} i
     * @return {*}
     */
    changeImageUrl(i) {
      this.formdata.prove_image_url = i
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
     * @description: form必填校验
     * @param {*} i
     * @return {*}
     */
    formValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            resolve()
          } else {
            reject()
          }
        })
      })
    },

    /**
     * @description: 明细列表必填校验
     * @param {*} i
     * @return {*}
     */
    tableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs.plxTable.validate(true).then((tableValid) => {
          if (tableValid) {
            reject()
          } else {
            resolve()
          }
        })
      })
    },

    /**
     * @description: 红字通知单
     * @param {*} i
     * @return {*}
     */
    changeImageRedUrl(i) {
      this.formdata.red_application_form_url = i
    },

    /**
     * @description: 明细列表多选
     * @param {*} i
     * @return {*}
     */
    handleSelectionChange(val, row) {
      this.multipleSelection = val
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
     * @param {*} i
     * @return {*}
     */
    handleAdd() {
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
      this.formdata.detail_list.push(obj)
    },

    /**
     * @description: 获取详情,查询申请开票/线下开票
     * @param {type}
     * @return {type}
     */
    getDetail() {
      const { ids, isOffline, invoice_type } = this.$route.query
      const params = {
        ids: ids.toString().split(','),
        isOffline: +isOffline,
        invoiceFrom: this.baseConfig[invoice_type].invoiceFromValue
      }
      Create(params).then(async(response) => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          await this.invoiceType(
            response.data.res_content.provider_company_code
          )
          this.formdata = Object.assign({}, list)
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

    /**
     * @description: 获取下拉数据源
     * @return {*}
     */
    invoiceType(company_code) {
      return new Promise((resolve, reject) => {
        const params = { company_code }
        GetInvoiceTypeByCompany(params).then((response) => {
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
        codetypes: 'agency_cust_type,erpa_customer_invoice_red_rush'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetAdInvoiceAlias().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.invoiceAliasList = response.data.res_content
        }
      })
      this.isAdvertising =
        this.$route.query.backPath.indexOf('AdvertisingDetailList') != -1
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

    /**
     * @description: 合计方法
     * @param {*} param
     * @return {*}
     */
    getValues(data) {
      const keys = ['num', 'paid', 'tax', 'notax_amount'] // 确保这里包含了所有需要合计的列
      const values = {}
      keys.forEach((key) => {
        values[key] = data.map((item) => Number(item[key]))
      })
      return values
    },

    /**
     * @description: 合计方法
     * @param {*} param
     * @return {*}
     */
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
      Promise.all([this.formValidate(), this.tableValidate()]).then((res) => {
        // 避免统一身份认证存在空格导致流程出错
        this.formdata.duty_paragraph = this.formdata.duty_paragraph.replace(
          /\s+/g,
          ''
        )
        var data = {}
        const { invoice_type } = this.$route.query
        data = Object.assign({}, this.formdata)
        const params = {
          docModel: 'ErpaInvoiceApplication',
          formData: JSON.stringify({ ...data }),
          flowForm: {
            invoiceFrom: this.baseConfig[invoice_type].invoiceFromValue
          }
        }
        Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
        const paramsObj = {
          module: 'invoice',
          params: { ...params }
        }
        this.$emit('openSubmitSaveLoading', true)
        ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](
          paramsObj
        )
          .then((response) => {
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
</style>
