<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formData.detail_list"
      custom-back-path="/sales/commonList/priceSystem/SalesPromoteActivity"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formData" :disabled="flagType === 3" label-width="120px">
          <el-row :gutter="10">
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="促销编码" prop="apply_no">
                <el-input v-model="formData.apply_no" disabled placeholder="待生成" />
              </el-form-item>
            </el-col>

            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="促销状态" prop="status">
                <el-select v-model="formData.status" disabled placeholder="草稿" style="width: 100%">
                  <el-option
                    v-for="item in baseInfo.SuggestRetailStatusEnum"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="所在部门" prop="apply_department_id">
                <el-select
                  v-model="formData.apply_department_id"
                  filterable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option v-for="item in departmentList" :key="+item.id" :label="item.name" :value="+item.id" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="业务模式" prop="business_mode">
                <el-select v-model="formData.business_mode" disabled placeholder="请选择" style="width: 100%">
                  <el-option
                    v-for="item in baseInfo.purchase_mode"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :xs="24" :md="12" :lg="12">
              <el-form-item label="促销主题" prop="title">
                <el-input v-model="formData.title" placeholder="请输入促销主题" />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="12" :lg="12">
              <el-form-item label="销售店铺" prop="shop_rules">
                <SpecialMultipleChoice
                  :id-field="'shop_no'"
                  :name-field="'shop_name'"
                  :filter-id="'shop_no'"
                  :filter-field="'not_shop_no'"
                  :dialog-title="'选择店铺'"
                  :search-fields="searchFields"
                  :api-config="apiConfig"
                  :base-data-types="baseDataTypes"
                  :initial-query="initialQuery"
                  :value="formData.shop_code"
                  :id-list="formData.shop_code"
                  :name-list="formData.shop_name"
                  @update:selectedIds="handleSelectedIdsChange"
                  @update:selectedNames="handleSelectedNamesChange"
                />
              </el-form-item>
            </el-col>
            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="促销叠加" prop="promote_overlay">
                <el-select v-model="formData.promote_overlay" placeholder="请选择" style="width: 100%">
                  <el-option
                    v-for="item in baseInfo.promote_overlay"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :xs="24" :md="6" :lg="6">
              <el-form-item label="活动类型" prop="business_type">
                <el-select v-model="formData.business_type" placeholder="请选择" style="width: 100%">
                  <el-option
                    v-for="item in baseInfo.supply_business_type"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="生效时间" prop="effect_time">
                <el-date-picker
                  v-model="formData.effect_time"
                  type="date"
                  placeholder="开始日期"
                  value-format="yyyy-MM-dd"
                  :picker-options="effectTimePickerOptions"
                  style="width: 100%;"
                />
              </el-form-item>
            </el-col>

            <el-col :span="6">
              <el-form-item label="失效时间" prop="lose_effect_time">
                <el-date-picker
                  v-model="formData.lose_effect_time"
                  type="date"
                  placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                  :picker-options="effectTimePickerOptions"
                  style="width: 100%;"
                />
              </el-form-item>
            </el-col>

            <el-col :span="12">
              <el-form-item label="促销对象">
                <!-- 多选客户类型 -->
                <el-checkbox v-model="formData.promote_target_type" disabled :true-label="1" :false-label="2">
                  客户
                </el-checkbox>
                <el-radio-group v-model="formData.promote_target_category" @change="handleChangePromoteTargetCategory">
                  <el-radio
                    v-for="item in baseInfo.promote_target_category"
                    :key="+item.value"
                    :label="+item.value"
                    style="padding: 5px 0;"
                  >
                    {{ item.name }}</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model="formData.remark"
                  type="textarea"
                  :rows="1"
                  placeholder="请输入备注信息，不超过200个字符"
                  maxlength="200"
                  show-word-limit
                />
              </el-form-item>
            </el-col>

            <el-col v-if="formData.promote_target_category === 2" :span="6">
              <el-form-item label="客户分类" prop="customer_category_no">
                <el-select
                  v-model="formData.customer_category_no"
                  placeholder="客户分类"
                  clearable
                  class="filter-item"
                  style="width: 100%"
                  @change="handleCustomerCategoryChange"
                >
                  <el-option
                    v-for="item in categoryList"
                    :key="item.customer_category_no"
                    :label="item.customer_category_name"
                    :value="item.customer_category_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col v-if="formData.promote_target_category === 2" :span="6">
              <el-form-item label="客户等级" prop="customer_level_no">
                <el-select
                  v-model="formData.customer_level_no"
                  placeholder="客户分类"
                  clearable
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in customerLevelList"
                    :key="item.customer_level_no"
                    :label="item.customer_level_name"
                    :value="item.customer_level_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col v-if="formData.promote_target_category === 3" :span="12">
              <el-form-item label="指定客户" prop="customer_rules">
                <SpecialMultipleChoice
                  :id-field="'customer_code'"
                  :name-field="'seller_nickname'"
                  :filter-id="'customer_code'"
                  :filter-field="'filter_ids'"
                  :dialog-title="'选择客户'"
                  :value="formData.customer_code"
                  :id-list="formData.customer_code"
                  :name-list="formData.seller_nickname"
                  :search-fields="searchFields_customer"
                  :api-config="apiConfig_customer"
                  :base-data-types="baseDataTypes_customer"
                  :initial-query="initialQuery_customer"
                  @update:selectedIds="handleSelectedIdsCustomerChange"
                  @update:selectedNames="handleSelectedNamesCustomerChange"
                />
              </el-form-item>
            </el-col>
            <el-col v-else :span="12">
              <el-form-item label="排除客户" prop="exclude_customer_code">
                <SpecialMultipleChoice
                  :id-field="'customer_code'"
                  :name-field="'seller_nickname'"
                  :filter-id="'customer_code'"
                  :filter-field="'filter_ids'"
                  :dialog-title="'选择客户'"
                  :value="formData.exclude_customer_code"
                  :id-list="formData.exclude_customer_code"
                  :name-list="formData.exclude_seller_nickname"
                  :search-fields="searchFields_customer"
                  :api-config="apiConfig_customer"
                  :base-data-types="baseDataTypes_customer"
                  :initial-query="initialQuery_customer"
                  @update:selectedIds="handleExcludeSelectedIdsChange"
                  @update:selectedNames="handleExcludeSelectedNamesChange"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <!-- 货品范围 -->
          <el-row :gutter="10">
            <el-col :span="24">
              <el-form-item label="货品范围" prop="detail_list">
                <ProductRange
                  ref="ProductRange"
                  :form-data="formData"
                  @update:detailList="handleProductRangeDataChange"
                />
              </el-form-item></el-col>
          </el-row>
          <!-- 促销规则 -->
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="促销规则" prop="promote_rule_type">
                <el-select v-model="formData.promote_rule_type" placeholder="请选择" style="width: 100%">
                  <el-option
                    v-for="item in baseInfo.promote_rule_type"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-form-item label="促销方式">
              <div class="border">
                <PromotionMethods
                  ref="PromotionMethods"
                  :list="formData.rule_list"
                  :product-range-data="productRangeData"
                  :promote-rule-type="formData.promote_rule_type"
                />
              </div>
            </el-form-item>

          </el-row>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import commonMixin from '@/utils/mixins/commonMixin.js'
import Api from '@/api/platformRecharge/index'
import SpecialMultipleChoice from '@/components/SpecialMultipleChoice'
import ProductRange from './components/ProductRange.vue'
import PromotionMethods from './components/PromotionMethods.vue'
import { deepClone } from '@/utils/index'

export default {
  name: 'SalesPromoteActivityDetail',
  components: {
    CommonPage,
    SpecialMultipleChoice,
    ProductRange,
    PromotionMethods
  },
  mixins: [commonMixin],
  data() {
    return {
      module: 'sales',
      docModel: 'SalesPromoteActivity',
      flagType: +this.$route.query.type,
      baseInfo: {},
      formData: {
        code: '',
        status: '0',
        department: '',
        business_mode: 1,
        title: '',
        business_type: '',
        effect_time: '',
        lose_effect_time: '',
        apply_no: '',
        apply_department_id: '',
        exclude_customer_code: [],
        exclude_seller_nickname: [],
        customer_code: [],
        seller_nickname: [],
        customer_category_no: '',
        promote_overlay: 1,
        promote_target_type: 1,
        promote_target_category: 3, // 1 全部客户 2 客户分类 3 指定客户
        customer_level_no: '',
        remark: '',
        shop_rules: [],
        customer_rules: []

      },
      departmentList: [],
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      rules: {
        department: [{ required: true, message: '请选择所在部门', trigger: 'change' }],
        business_mode: [{ required: true, message: '请选择业务模式', trigger: 'change' }],
        title: [{ required: true, message: '请输入促销主题', trigger: 'blur' }],
        business_type: [{ required: true, message: '请选择活动类型', trigger: 'change' }],
        effect_time: [{ required: true, message: '请选择开始日期', trigger: 'change' }],
        lose_effect_time: [{ required: true, message: '请选择结束日期', trigger: 'change' }],
        promote_target_category: [{ required: true, message: '请选择促销对象', trigger: 'change' }],
        promote_overlay: [{ required: true, message: '请选择促销叠加', trigger: 'change' }],
        shop_rules: [{ required: true, message: '请选择销售店铺', trigger: 'change' }],
        customer_category_no: [{ required: true, message: '请选择客户分类', trigger: 'change' }],
        promote_rule_type: [{ required: true, message: '请选择促销规则', trigger: 'change' }],
        customer_rules: [{ required: true, message: '请选择指定客户', trigger: 'change' }]
      },
      searchFields: [
        { prop: 'shop_type', label: '店铺类型', type: 'select', remote: false, disabled: false, codeType: 'fx_shop_type' },
        { prop: 'shop_name', label: '店铺名称', type: 'input', remote: false, disabled: false },
        { prop: 'shop_code', label: '店铺编码', type: 'input', remote: false, disabled: false },
        { prop: 'update_user_name', label: '更新人', type: 'input', remote: false, disabled: false }
      ],
      apiConfig: {
        module: 'erp',
        docModel: 'Shop',
        queryName: 'GetShop'
      },
      baseDataTypes: 'fx_shop_type',
      specialTreatment: true, // 特殊处理
      initialQuery: {
        shop_status: 40
      },
      // 客户弹框数据
      searchFields_customer: [
        { prop: 'customer_code', label: '客户编码', type: 'input', remote: false, disabled: false },
        { prop: 'seller_nickname', label: '客户名称', type: 'input', remote: false, disabled: false },
        { prop: 'nc_customer_no', label: '主体NC编码', type: 'input', remote: false, disabled: false },
        { prop: 'customer_category_no', label: '客户分类', type: 'select', remote: true, remoteMethod: 'GetSalesCustomerCategory', remoteList: 'cateGoryList' },
        { prop: 'create_user_name', label: '创建人', type: 'input', remote: false, disabled: false },
        { prop: 'status', label: '客户状态', type: 'select', remote: false, disabled: false, codeType: 'BasicDataStatus' }
      ],
      apiConfig_customer: {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodChooseCustomer'
      },
      baseDataTypes_customer: 'BasicDataStatus',
      initialQuery_customer: {
      },
      target_list: [{
        promote_target_type: null,
        promote_target_category: null,
        customer_code: '',
        seller_nickname: '',
        exclude_customer_code: '',
        exclude_seller_nickname: '',
        customer_category_no: '',
        customer_level_no: ''
      }],
      shop_code: '',
      shop_name: '',
      categoryList: [],
      customerLevelList: [],
      productRangeData: [],
      effectTimePickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 禁用今天之前的时间
        }
      } // ProductRange组件的数据
    }
  },
  // 监听customer_category_no，
  // 1. 当formData.promote_target_category === 2，initialQuery_customer.customer_category_no = formData.customer_category_no
  // 2. 当formData.promote_target_category !== 2，initialQuery_customer.customer_category_no = ''
  watch: {
    'formData.customer_category_no': function(newVal) {
      this.handleSelectChange()
    }
  },
  created() {
    this.getInfo()
    this.getCurrentUserDeptList()
    // 生效日期默认当天
    this.$set(this.formData, 'effect_time', new Date().toISOString().split('T')[0])
  },
  mounted() {
    document.querySelectorAll('.safe-radio .el-radio__original').forEach(input => {
      input.inert = true
      input.removeAttribute('aria-hidden') // 确保移除冲突属性
    })
  },
  methods: {
    /**
     * @description: 获取基础数据
     */
    async getInfo() {
      // 获取下拉数据
      this.baseInfo = await this.fetchBaseInfo('SuggestRetailStatusEnum,purchase_mode,supply_business_type,promote_target_category,promote_rule_type,promote_overlay')
      // 获取客户分类下拉
      this.categoryList = await this.getCustomerHandle('SalesCustomerCategory', 'SalesCustomerCategoryList') || []
      this.handleSelectChange()
      // 详情处客户等级下拉数据
      if (this.flagType !== 1) {
        const obj = this.categoryList.find(item => item.customer_category_no === this.formData.customer_category_no)
        if (obj) {
        // 获取客户等级列表
          this.customerLevelList = await this.getCustomerHandle('SalesCustomerLevel', 'SalesCustomerLevelList', obj.customer_category_name) || []
        } else {
          this.customerLevelList = []
        }
      }
    },

    // 指定客户分类处理
    handleSelectChange() {
      this.$set(this.initialQuery_customer, 'purchase_mode', this.formData.business_mode)
      if (this.formData.promote_target_category === 2 && this.formData.customer_category_no && this.categoryList.length) {
        const obj = this.categoryList.find(item => item.customer_category_no === this.formData.customer_category_no)
        this.$set(this.initialQuery_customer, 'customer_category_no', this.formData.customer_category_no)
        this.$set(this.initialQuery_customer, 'customer_category_name', obj.customer_category_name)
        this.searchFields_customer[3] = { prop: 'customer_category_name', label: '客户分类', type: 'input', remote: false, disabled: false }
      } else {
        this.$set(this.initialQuery_customer, 'customer_category_no', '')
        this.$set(this.initialQuery_customer, 'customer_category_name', '')
        this.searchFields_customer[3] = { prop: 'customer_category_no', label: '客户分类', type: 'select', remote: true, remoteMethod: 'GetSalesCustomerCategory', remoteList: 'cateGoryList' }
      }
    },

    // 客户分类变更，获取客户等级
    async handleCustomerCategoryChange(value) {
      this.formData.customer_level_no = '' // 清空客户等级
      this.customerLevelList = [] // 清空客户等级列表
      const obj = this.categoryList.find(item => item.customer_category_no === value)
      if (obj) {
        // 获取客户等级列表
        this.customerLevelList = await this.getCustomerHandle('SalesCustomerLevel', 'SalesCustomerLevelList', obj.customer_category_name) || []
      } else {
        this.customerLevelList = []
      }
    },

    // 客户分类，客户等级下拉数据
    async getCustomerHandle(docModel, queryName, customer_category_name = '') {
      const PageInfo = {
        page_size: 999,
        page_no: 1
      }
      const params = {
        module: 'sales',
        docModel,
        queryName,
        Query: {
          status: 1,
          customer_category_name

        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res.data_list && res.data_list.length) {
        return res.data_list || []
      } else {
        this.$message({
          type: 'error',
          message: res.data.res_message
        })
      }
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    getCurrentUserDeptList() {
      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formData,
              'apply_department_id',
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
    },
    /**
     * @description: 详情页面初始化
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formData, 'status', 0)
        data.formValue = this.formData
      }
    },
    /**
     * @description: 详情接口数据
     */
    async getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formData', Object.assign({}, data.formValue))
        // 设置销售店铺
        this.shop_code = data.formValue.shop_code || ''
        this.shop_name = data.formValue.shop_name || ''
        this.formData.shop_code = this.shop_code ? this.shop_code.split(',') : []
        this.formData.shop_name = this.shop_name ? this.shop_name.split(',') : []
        // 促销对象处理，从target_list中获取
        this.target_list = data.formValue.target_list || []

        // 安全获取第一个目标对象
        const firstTarget = this.target_list[0] || {}

        this.$set(this.formData, 'promote_target_category', firstTarget.promote_target_category || 3)
        this.$set(this.formData, 'promote_target_type', firstTarget.promote_target_type || 1)
        // customer_category_no 和 customer_level_no 可能不存在
        this.$set(this.formData, 'customer_category_no', firstTarget.customer_category_no || '')
        this.$set(this.formData, 'customer_level_no', firstTarget.customer_level_no || '')

        this.handleSelectChange()

        // 批量处理数据回显
        const fieldMappings = [
          { source: 'customer_code', target: 'customer_code' },
          { source: 'seller_nickname', target: 'seller_nickname' },
          { source: 'exclude_customer_code', target: 'exclude_customer_code' },
          { source: 'exclude_seller_nickname', target: 'exclude_seller_nickname' }
        ]

        fieldMappings.forEach(({ source, target }) => {
          const value = firstTarget[source]
          if (value) {
            // 如果是需要分割的字段，进行分割处理
            if (['customer_code', 'seller_nickname', 'exclude_customer_code', 'exclude_seller_nickname'].includes(source)) {
              this.formData[target] = value.split(',').filter(item => item.trim())
            } else {
              this.formData[target] = value
            }
          } else {
            // 设置默认值
            if (['customer_code', 'seller_nickname', 'exclude_customer_code', 'exclude_seller_nickname'].includes(source)) {
              this.formData[target] = []
            } else {
              this.formData[target] = null
            }
          }
        })
      }
    },
    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        // 同时执行表单校验和赠送规则校验
        Promise.all([
          new Promise((formResolve, formReject) => {
            this.$refs.formSlots.validate((valid) => {
              if (valid) {
                formResolve(true)
              } else {
                formReject('表单校验不通过')
              }
            })
          }),
          this.$refs.PromotionMethods.handleSubmit()
        ]).then(([formValid, giftList]) => {
          // 两个校验都通过，处理数据
          const obj = deepClone(this.formData)
          // 获取货品
          const list = this.$refs.ProductRange.getProductList()
          const gift_list = this.$refs.PromotionMethods.handleSubmitData()

          // 处理目标数据
          this.target_list[0].promote_target_type = obj.promote_target_type
          this.target_list[0].promote_target_category = obj.promote_target_category
          this.target_list[0].customer_category_no = obj.customer_category_no
          this.target_list[0].customer_level_no = obj.customer_level_no

          // 合并数据
          obj.target_list = this.target_list
          obj.goods_list = list
          obj.rule_list = gift_list
          obj.shop_code = this.shop_code
          obj.shop_name = this.shop_name

          resolve({
            type: 'form',
            valid: true,
            formData: Object.assign({}, obj)
          })
        }).catch(error => {
          reject({
            valid: false,
            message: error || '校验不通过'
          })
        })
      })
    },
    // 通用数组连接方法
    joinArray(arr) {
      if (arr && arr.length) {
        return arr.join(',')
      }
    },

    handleSelectedIdsChange(ids) {
      this.shop_code = this.joinArray(ids)
      this.formData.shop_rules = ids
    },

    handleSelectedNamesChange(names) {
      this.shop_name = this.joinArray(names)
    },

    handleSelectedIdsCustomerChange(ids) {
      this.target_list[0].customer_code = this.joinArray(ids)
      this.formData.customer_rules = ids
    },

    handleSelectedNamesCustomerChange(names) {
      this.target_list[0].seller_nickname = this.joinArray(names)
    },

    handleExcludeSelectedIdsChange(ids) {
      this.target_list[0].exclude_customer_code = this.joinArray(ids)
    },

    handleExcludeSelectedNamesChange(names) {
      this.target_list[0].exclude_seller_nickname = this.joinArray(names)
    },
    handleChangePromoteTargetCategory(val) {
      // 切换促销对象时，清空相关字段
      this.formData.customer_code = []
      this.formData.seller_nickname = []
      this.formData.exclude_customer_code = []
      this.formData.exclude_seller_nickname = []
      this.$set(this.formData, 'customer_category_no', '')
      this.$set(this.formData, 'customer_level_no', '')

      // 同时清空 target_list 中的相关字段
      if (this.target_list[0]) {
        this.target_list[0].customer_code = ''
        this.target_list[0].seller_nickname = ''
        this.target_list[0].exclude_customer_code = ''
        this.target_list[0].exclude_seller_nickname = ''
        this.target_list[0].customer_category_no = ''
        this.target_list[0].customer_level_no = ''
      }

      // 清空客户等级列表
      this.customerLevelList = []
    },

    // 处理ProductRange数据变化
    handleProductRangeDataChange(data) {
      this.productRangeData = data || []
    }

  }
}
</script>
<style lang="scss" scoped>
::v-deep .el-radio__original {
  display: none !important;
}

::v-deep .el-radio:focus:not(.is-focus):not(:active):not(.is-disabled)
  .el-radio__inner {
  box-shadow: none !important;
}</style>
