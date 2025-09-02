<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/platformRecharge/SystemAccountModule"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="135px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="系统账户编号" prop="system_account_no">
                <el-input
                  v-model.trim="formdata.system_account_no"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="系统账户名" prop="system_account_name">
                <el-input
                  v-model.trim="formdata.system_account_name"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  clearable
                  disabled
                  placeholder="待生成"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_recharge_status"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="投放工具" prop="tool_no">
                <el-select
                  v-model="formdata.tool_no"
                  filterable
                  clearable
                  :disabled="isDisabled"
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                  @change="toolNoHandle"
                >
                  <el-option
                    v-for="item in toolList"
                    :key="item.tool_no"
                    :label="item.tool_name"
                    :value="item.tool_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="账户类型" prop="account_type">
                <el-select
                  v-model="formdata.account_type"
                  filterable
                  disabled
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_recharge_account_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="供应商" prop="provider_no">
                <ChooseMain
                  :nc-id.sync="formdata.provider_no"
                  :is-need-filter="true"
                  :is-can-edit="!isDisabled"
                  :is-check-link="false"
                  :nc-name.sync="formdata.provider_name"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_code">
                <el-select
                  v-model="formdata.brand_code"
                  v-trim
                  :remote-method="
                    (query) => {
                      remoteMethod(query, 'GetBrandListForRemote', 'brandList');
                    }
                  "
                  clearable
                  placeholder="请选择"
                  remote
                  :disabled="isDisabled"
                  filterable
                  class="filter-item"
                  style="width: 100%"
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
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="店铺" prop="shop_no">
                <el-select
                  v-model="formdata.shop_no"
                  :remote-method="
                    (query) => {
                      remoteMethod(query, 'GetShopListForRemote', 'shopList');
                    }
                  "
                  :disabled="+flagType === 3 || isDisabled"
                  filterable
                  remote
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                  @change="changeShop"
                  @focus="focus('shopList', '9999999')"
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
              <el-form-item label="公司主体" prop="company_no">
                <el-select
                  v-model="formdata.company_no"
                  :remote-method="remoteCompany"
                  remote
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  :disabled="isDisabled"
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
            <el-col :span="6">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-model="formdata.currency"
                  placeholder="请选择"
                  filterable
                  :disabled="isDisabled"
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
            <el-col :span="6">
              <el-form-item label="平台余额" prop="balance">
                <el-input
                  v-model.trim="formdata.balance"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="税率" prop="tax_group">
                <el-select
                  v-model="formdata.tax_group"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  :disabled="isDisabled"
                  clearable
                  @change="taxRateChange"
                >
                  <el-option
                    v-for="item in taxRateList"
                    :key="item.tax_group"
                    :label="item.taxrate_name"
                    :value="item.tax_group"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="结算方式" prop="invoice_type">
                <el-select
                  v-model="formdata.invoice_type"
                  placeholder="请选择"
                  filterable
                  :disabled="isDisabled"
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.celeb_plateform_invoice_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="是否创建账户" prop="is_create_plateform">
                <el-select
                  v-model="formdata.is_create_plateform"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.common_bool"
                    :key="+item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="系统账户余额" prop="system_balance">
                <el-input
                  v-model.trim="formdata.system_balance"
                  disabled
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="是否支持自动付款" prop="is_auto_pay">
                <el-select
                  v-model="formdata.is_auto_pay"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  @change="changeHandle"
                >
                  <el-option
                    v-for="item in baseInfo.common_bool"
                    :key="+item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_auto_pay" :span="12">
              <el-form-item label="付款账户" prop="company_fund_account_id">
                <el-select
                  v-model="formdata.company_fund_account_id"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in accountList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_auto_pay" :span="6">
              <el-form-item label="付款方式" prop="paid_type">
                <el-select
                  v-model="formdata.paid_type"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option v-for="item in paid_type" :key="+item.value" :label="item.name" :value="+item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.is_auto_pay" :span="6">
              <el-form-item label="是否必填汇款码" prop="is_swift_code">
                <el-select
                  v-model="formdata.is_swift_code"
                  placeholder="请选择"
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.common_bool"
                    :key="+item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="负责人" prop="leader_user_id">
                <el-select
                  v-model="formdata.leader_user_id"
                  clearable
                  placeholder="请选择"
                  remote
                  filterable
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in userList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  clearable
                  placeholder="备注"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template v-if="flagType === 3" slot="tableItemsSlots">
        <div class="fz-l bluepre">平台账户</div>
        <div class="brder_title"></div>
        <CommonTable
          ref="commonTable"
          :list="detailObj.list"
          :total="detailObj.total"
          :field-conf="detailObj.field_conf"
          :list-loading="listLoading"
          height="300"
        >
          <!-- 品牌 -->
          <template slot="line_no" slot-scope="scope">
            {{ scope.index + 1 }}
          </template>
        </CommonTable>
      </template></CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import { GetBaseData, GetBaseDataByCodetype } from '@/api/common'
import ChooseMain from '@/components/ChooseMain' // 客商
import { EexcuteDataSource, getPageList } from '@/api/system'
import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    ChooseMain,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        tax_group: 'V06',
        currency: 'CNY',
        tax_rate: 0.06,
        tax_rate_name: '6%进项税，中国',
        is_swift_code: 0,
        is_auto_pay: 0,
        company_fund_account_id: '',
        paid_type: ''
      },
      rules: {
        account_type: [
          {
            required: true,
            message: '请选择账户类型',
            trigger: ['blur', 'change']
          }
        ],
        tool_no: [
          {
            required: true,
            message: '请选择投放工具',
            trigger: ['blur', 'change']
          }
        ],
        provider_no: [
          {
            required: true,
            message: '请选择供应商',
            trigger: ['blur', 'change']
          }
        ],
        brand_code: [
          {
            required: true,
            message: '请选择品牌',
            trigger: ['blur', 'change']
          }
        ],
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: ['blur', 'change']
          }
        ],
        company_no: [
          {
            required: true,
            message: '请选择公司主体',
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
        tax_group: [
          {
            required: true,
            message: '请选择税率',
            trigger: ['blur', 'change']
          }
        ],
        invoice_type: [
          {
            required: true,
            message: '请选择结算方式',
            trigger: ['blur', 'change']
          }
        ],
        is_create_plateform: [
          {
            required: true,
            message: '请选择是否创建账户',
            trigger: ['blur', 'change']
          }
        ],
        paid_type: [
          {
            required: true,
            message: '请选择付款方式',
            trigger: ['blur', 'change']
          }
        ],
        is_auto_pay: [
          {
            required: true,
            message: '请选择是否自动充值',
            trigger: ['blur', 'change']
          }
        ],
        is_swift_code: [
          {
            required: true,
            message: '请选择是否汇款码必填',
            trigger: ['blur', 'change']
          }
        ],
        company_fund_account_id: [
          {
            required: true,
            message: '请选择付款账户',
            trigger: ['blur', 'change']
          }
        ],
        leader_user_id: [
          {
            required: true,
            message: '请选择负责人',
            trigger: ['blur', 'change']
          }
        ]
      },
      docModel: 'SystemAccountModule',
      flagType: +this.$route.query.type,
      baseInfo: {},
      brandList: [],
      shopList: [],
      subjectOrCustomersList: [],
      list: [],
      toolList: [],
      taxRateList: [],
      userList: [],
      listLoading: false,
      paid_type: [],
      accountList: [],
      detailObj: {
        list: [],
        total: 0,
        field_conf: {}
      },
      isDisabled: false
    }
  },
  watch: {
    // 监听formdata.provider_no变化，当供应商存在并且变化时，调用this.getAccountList()
    'formdata.provider_no': {
      handler: function(val) {
        if (val) {
          this.getAccountList()
        } else {
          this.accountList = []
          this.formdata.company_fund_account_id = ''
        }
      },
      immediate: true
    }
  },
  created() {
    this.getInfo()
    if (this.flagType > 1) {
      this.GetIsCanEdit()
      this.isDisabled = true
    } else {
      this.isDisabled = false
    }
  },
  methods: {
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'common_bool,currency,celeb_plateform_recharge_status,celeb_plateform_recharge_account_type,celeb_plateform_recharge_tax_rate,celeb_plateform_invoice_type'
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
      Api.GetAllTool().then((response) => {
        if (response.data.res_status_code === '0') {
          this.toolList = response.data.res_content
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

      GetBaseDataByCodetype({ codetype: 'paid_type' }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.paid_type = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      // 获取负责人
      this.GetGoodsList('', 'GetUserList', 'userList')
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    getList(data = {}) {
      this.listLoading = true
      const query = {
        system_account_no: this.formdata.system_account_no,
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
        docModel: 'SystemAccountPlatformAccountModule',
        queryName: 'GetSystemAccountPlatformAccountList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detailObj.list = data_list
          this.detailObj.field_conf = field_conf
          this.detailObj.total = total_count > 10 ? total_count : 0
        } else {
          this.$message.error(res.data.res_message)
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
        company_name,
        company_no
      } = this.formdata
      this.brandList = [
        this.createListItem(brand_name, brand_code, 'strKey', 'strValue')
      ]
      this.shopList = [
        this.createListItem(shop_name, shop_no, 'strKey', 'strValue')
      ]
      this.subjectOrCustomersList = [
        this.createListItem(company_name, company_no, 'name', 'id')
      ]
    },
    createListItem(key, value, keyField = 'strKey', valueField = 'strValue') {
      const item = {}
      item[keyField] = key
      item[valueField] = value
      return item
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    GetGoodsList: debounce(async function(query, codeName, list) {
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

    toolNoHandle(val) {
      const list = this.toolList.filter((v) => v.tool_no === val)
      this.formdata.account_type = list && list[0].account_type
    },

    GetIsCanEdit() {
      const params = {
        id: this.$route.query.id
      }
      Api.IsCanEdit(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.isDisabled = !res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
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
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        this.formdata.provider_no = Number(this.formdata.provider_no)
        this.getList()
        this.remoteEchoMethod()
      }
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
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
     * @description: 公司主体
     * @param {*}
     * @return {*}
     */
    changeCompany(val) {
      this.changeField(this.subjectOrCustomersList, val, 'company_name', 'id')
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
     * @description: 品牌 店铺 获取焦点后先默认显示 无
     * @param {*}
     * @return {*}
     */
    focus(key, code) {
      this[key] = [{ strValue: code, strKey: '无' }]
    },

    taxRateChange(val) {
      const obj = this.taxRateList.find((v) => v.tax_group === val)
      this.formdata.tax_rate = obj.taxrate
      this.formdata.tax_rate_name = obj.taxrate_name
    },

    // 是否自动充值
    changeHandle() {
      this.formdata.company_fund_account_id = ''
      this.formdata.paid_type = ''
      this.formdata.is_swift_code = ''
    },

    async getAccountList() {
      // 获取服务内容
      const params = {
        module: 'celeb',
        docModel: 'SystemAccountModule',
        queryName: 'GetCompanyFundAccountList',
        Query: {
          biz_customer_id: this.formdata.provider_no
        }
      }
      this.accountList = await this.GetPageList(params)
      if (!this.accountList.length) {
        this.formdata.company_fund_account_id = ''
      }
    }
  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  margin: 5px 0 15px 0;
}
</style>
