<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/SalesBrandDiscount"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom
          ref="formItemCom"
          action-type="SalesBrandDiscount"
          :form-data="transferObject"
          :detail-list-length="formdata.detail_list&&formdata.detail_list.length "
          @changeTime="changeTimeHandle"
          @changeBusinessType="changeBusinessType"
          @changeBusinessMode="changeBusinessMode"
        />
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
              <span
                v-if="multipleSelection.length"
              >( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-if="formdata.business_type === 2"
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments('customer')"
            >添加客户</el-button>
            <el-button
              v-if="formdata.business_type === 1"
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments('customer_category')"
            >添加客户分类</el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="importData()"
            >导入</el-button>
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
            :height="400"
            :list="formdata.detail_list"
            :total="0"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            :field-conf="fieldConf"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <template slot="brand_name" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.brand_name
              }}</span>
              <!-- 品牌对应下拉 -->
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.brand_code'"
                :rules="rules.brand_code"
              >
                <el-select
                  v-model="scope.row.brand_code"
                  placeholder="请选择"
                  clearable
                  filterable
                  @change="brandCodeHandle(scope.row)"
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.brand_code"
                    :label="item.brand_name"
                    :value="item.brand_code"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 折扣 -->
            <template slot="discount_rate" slot-scope="scope">
              <div v-if="flagType === 3">
                <span class="blue">{{
                  number_format(scope.row.discount_rate)
                }}%</span><br />
                <span v-if="scope.row.prev_discount_rate" class="decoration">{{ amountFormat(scope.row.prev_discount_rate) }}
                  <span v-show="scope.row.prev_discount_rate">%</span>
                </span>
              </div>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.discount_rate'"
                :rules="rules.discount_rate"
              >
                <el-input
                  v-model="scope.row.discount_rate"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  placeholder="请输入"
                >
                  <template slot="append">%</template>
                </el-input>
              </el-form-item>
            </template>
            <!-- 生效时间 -->
            <template slot="effect_time" slot-scope="scope">
              <span v-if="flagType === 3">{{
                parseTime(scope.row.effect_time,'{y}-{m}-{d}')
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.effect_time'"
                :rules="rules.effect_time"
              >
                <el-date-picker
                  v-model="scope.row.effect_time"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  :picker-options="pickerOptionsStart"
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 失效时间 -->
            <template slot="lose_effect_time" slot-scope="scope">
              <span v-if="flagType === 3">{{
                parseTime(scope.row.lose_effect_time,'{y}-{m}-{d}')
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.lose_effect_time'"
                :rules="rules.lose_effect_time"
              >
                <el-date-picker
                  v-model="scope.row.lose_effect_time"
                  :picker-options="pickerOptionsStart"
                  type="date"
                  placeholder="请选择"
                  format="yyyy-MM-dd"
                  value-format="yyyy-MM-dd"
                  size="mini"
                />
              </el-form-item>
            </template>
            <!-- 备注 -->
            <template slot="remark" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.remark
              }}</span>
              <el-form-item
                v-else
                :prop="'detail_list.' + scope.index + '.remark'"
                :rules="rules.remark"
              >
                <el-input
                  v-model="scope.row.remark"
                  v-trim
                  class="text-right w100"
                  placeholder="请输入"
                  size="mini"
                  type="textarea"
                  maxlength="200"
                  :rows="2"
                  clearable
                  autosize
                />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <MultipleSelectPop
      ref="MultipleSelectPop"
      :dialog-title="dialogTitle[selectType]"
      :search-fields="searchFields[selectType]"
      :api-config="apiConfig[selectType]"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery[selectType]"
      @select="selectHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate
      ref="uploadTemplate"
      :template-code="templateCode[selectType]"
      @submitFile="submitFile"
    />
  </div>
</template>
<script>
import { amountFormat, deepClone, parseTime, number_format } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetEffectedBrandDiscountData, ImportCustomerCategory, ImportCustomer } from '@/api/priceSystem'
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
import {
  GetCategoryListByCondition
} from '@/api/product'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
// 表头
import { GetUserListField } from '@/api/erpCommon'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    MultipleSelectPop,
    UploadTemplate,
    FormItemCom
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        'detail_list': [],
        'status': '',
        'delete_ids': ''
      },
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'SalesBrandDiscount',
      flagType: +this.$route.query.type,
      baseInfo: {},
      fieldConf: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        discount_rate: [{ required: true, message: '', trigger: 'blur' }],
        effect_time: [{ required: true, message: '', trigger: 'change' }],
        lose_effect_time: [{ required: true, message: '', trigger: 'change' }],
        brand_code: [{ required: true, message: '', trigger: 'change' }]
      },
      selectType: 'customer',
      searchFields: {
        'customer': [
          { prop: 'customer_code', label: '客户编码', type: 'input', remote: false, disabled: false },
          { prop: 'seller_nickname', label: '客户名称', type: 'input', remote: false, disabled: false },
          { prop: 'nc_customer_no', label: '主体NC编码', type: 'input', remote: false, disabled: false },
          { prop: 'customer_category_no', label: '客户分类', type: 'select', remote: true, remoteMethod: 'GetSalesCustomerCategory', remoteList: 'cateGoryList' },
          { prop: 'create_user_name', label: '创建人', type: 'input', remote: false, disabled: false }
        ],
        'customer_category': [
          { prop: 'customer_category_no', label: '客户分类', type: 'select', filterable: true, remote: true, remoteMethod: 'GetSalesCustomerCategory', remoteList: 'cateGoryList' }
        ]
      },
      apiConfig: {
        'customer': {
          module: 'sales',
          docModel: 'SalesCanSellerGood',
          queryName: 'GetSalesCanSellerGoodChooseCustomer'
        },
        'customer_category': {
          module: 'sales',
          docModel: 'SalesCustomerCategory',
          queryName: 'SalesCustomerCategoryList'
        }
      },
      templateCode: {
        'customer': 'BrandImportCustomer',
        'customer_category': 'BrandImportCategory'
      },
      dialogTitle: {
        'customer': '选择客户',
        'customer_category': '选择客户分类'
      },
      baseDataTypes: 'BasicDataStatus',
      initialQuery: {
        'customer': {
          purchase_mode: 1
        },
        'customer_category': {
          status: 1
        }
      },
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      transferObject: {},
      brandList: [],
      goodsTypeOptions: []
    }
  },
  created() {
    this.getInfo()
    if (this.flagType === 1) {
      this.getFieldList(2)
    }
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,

    getFieldList(business_type) {
      this.listLoading = true
      GetUserListField({
        function_method: 'GetSalesBrandDiscountAddEdit'
      }).then(response => {
        if (Number(response.data.res_status_code) === 0) {
          // 处理返回的字段配置
          this.fieldConf = response.data.res_content
          const list = response.data.res_content.field_list.filter(item => {
            // business_type为1时显示客户分类，隐藏客户名称
            // business_type为2时显示客户名称，隐藏客户分类
            if (business_type === 1) {
              return item.field_code !== 'seller_nickname'
            } else {
              return item.field_code !== 'customer_category_name'
            }
          })
          this.fieldConf.field_list = list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.listLoading = false
      })
    },

    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    async getList() {
      // 获取品牌数据
      const params = {
        module: 'sales',
        docModel: 'SalesBrandDiscount',
        queryName: 'GetSalesBrandDiscountAddEdit',
        query: {
          id: this.$route.query.id
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        // 明细 利率 * 100
        res.forEach((item) => {
          item.discount_rate = item.discount_rate ? item.discount_rate * 100 : ''
          item.prev_discount_rate = item.prev_discount_rate ? item.prev_discount_rate * 100 : ''
        })
        // 复制的时候，初始化行状态
        if (this.flagType === 4) {
          res.forEach((item) => {
            item.status_name = ''
          })
        }
        this.$set(this.formdata, 'detail_list', res)
      }
    },

    /**
     * @description: 提醒框切换导致的明细表删除，需要记录ids
     * @param {type}
     * @return {type}
     */
    deleteldHandle() {
      const status = this.formdata.detail_list.every((v) => v.id === 0)
      if (!status && this.flagType === 2) {
        this.deleteIds = []
        this.formdata.detail_list.forEach((element) => {
          if (element.id !== 0) {
            this.deleteIds.push(element.id)
          }
        })
        this.slotDelIds = this.deleteIds.join(',')
      }
    },

    /**
     * @description: 上传文件处理
     * @param {type}
     * @return {type}
     */
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },

    /**
     * @description: 基础数据源下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取品牌数据
      const params = {
        module: 'erp',
        docModel: 'Brand',
        queryName: 'GetBrand',
        Query: {
          brand_type: 'D',
          status: '40'
        }
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        this.brandList = res_content.data_list
      }

      // 获取商品类别
      GetCategoryListByCondition(this.listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          this.goodsTypeOptions = this.processTree(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 处理树形数据，去掉没有children的节点
     * @param {type}
     * @return {type}
     */
    processTree(tree) {
      tree.forEach((node) => {
        if (node.children && node.children.length === 0) {
          node.children = null
        } else if (node.children) {
          this.processTree(node.children)
        }
      })
      return tree
    },

    /**
     * @description: 选中输入框内容
     * @param {*} i
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      const params = {
        file_path: file_path
      }
      const api = this.formdata.business_type === 2 ? ImportCustomer : ImportCustomerCategory
      api(params).then(res => {
        if (res.data.res_status_code === '0') {
          // 清空当前数据
          this.$set(this.formdata, 'detail_list', [])

          // 处理导入的数据
          const importedData = res.data.res_content || []
          this.selectHandle(importedData, 'upload')
          this.$message.success('导入成功')
          this.$refs.uploadTemplate.handleClose()
        } else {
          const { res_content } = res.data
          if (!res_content) return this.$message.error(res.data.res_message)
          const errorMessage = '<span>' + res_content.map(item => {
            const rows = item.row_list.map(row => `第${row}行`).join('、')
            return `${rows}，${item.type_name}`
          }).join('<br/>') + '</span>'
          this.$message.error({
            dangerouslyUseHTMLString: true,
            message: errorMessage
          })
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        }
      }).catch(() => {
        this.$message.error('导入失败')
      })
    },

    /**
     * @description: 引用货品选择确认弹框
     * @param {*} query
     * @return {*}
     */
    selectHandle(data, type) {
      const effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.effect_time
      const lose_effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.lose_effect_time
      data.forEach((item, index) => {
        // 将生效时间和失效时间与formdata的生效时间和失效时间进行赋值
        item.id = 0
        item.status_name = type === 'upload' ? item.status_name : ''
        item.line_no = this.formdata.detail_list.length + index + 1
        item.effect_time = type === 'upload' ? item.effect_time : effect_time
        item.lose_effect_time = type === 'upload' ? item.lose_effect_time : lose_effect_time
        item.discount_type = item.discount_type || 2 // 默认折扣类型为建议零售价
        item.discount_type_name = item.discount_type_name || '建议零售价'
        item.discount_rate = type === 'upload' ? number_format(item.discount_rate * 100, 2) : null
        item.remark = type === 'upload' ? item.remark : ''
      })
      const list = type === 'upload' ? data : [
        ...this.formdata.detail_list,
        ...data
      ]
      this.$set(this.formdata, 'detail_list', list)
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
        this.selectType = this.formdata.business_type === 2 ? 'customer' : 'customer_category'
        this.getFieldList(this.formdata.business_type)
        this.initialQuery.customer.purchase_mode = this.formdata.business_mode
        // 表单组件赋值， 去掉detail_list
        this.transferObject = Object.assign({}, data.formValue)
        delete this.transferObject.detail_list
        // 明细获取
        this.getList()
      }
    },

    /**
     * @description:  打开引用系统账户弹框
     * @param {type}
     * @return {type}
     */
    referenceDocuments(val) {
      // 先判断是否选择了生效日期和失效日期
      const obj = this.$refs.formItemCom && this.$refs.formItemCom.formdata
      if (!obj.effect_time) {
        this.$message.error('请选择生效日期')
        return
      }
      this.selectType = val
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    // 清除操作
    initialClearSelectPop() {
      const hasDetails = this.formdata.detail_list && this.formdata.detail_list.length > 0
      const isBusinessTypeCustomer = this.formdata.business_type === 2

      // 配置对象，用于映射不同业务类型的处理逻辑
      const configMap = {
        customer: {
          idField: 'customer_code',
          queryKey: 'customer'
        },
        category: {
          idField: 'customer_category_no',
          queryKey: 'customer_category',
          defaultStatus: 1
        }
      }

      // 获取当前业务类型的配置
      const config = isBusinessTypeCustomer ? configMap.customer : configMap.category

      // 设置初始查询条件
      if (!isBusinessTypeCustomer) {
        this.initialQuery[config.queryKey].status = config.defaultStatus
      }

      // 处理过滤ID
      const filterIds = hasDetails
        ? this.formdata.detail_list
          .map(item => item[config.idField])
          .join(',')
        : ''

      // 设置过滤条件
      this.initialQuery[config.queryKey].filter_ids = filterIds
    },

    /**
     * @description: 页面假删除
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
          this.initialClearSelectPop()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 导入模态框打开
     * @param {type}
     * @return {type}
     */
    importData() {
      // 提示会清空数据
      const length = this.formdata.detail_list.length
      length > 0 ? (this.$confirm('导入数据会清空当前数据，是否继续？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.$refs.uploadTemplate.handleOpen()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })) : this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        // 调用子组件的校验方法
        this.$refs.formItemCom.checkRequired()
          .then((childResult) => {
            if (childResult.valid) {
              // 合并父组件和子组件的表单数据
              const testFormDataCp = {
                ...this.formdata, // 父组件的表单数据
                ...childResult.formData // 子组件的表单数据
              }

              resolve({
                type: 'form',
                valid: true,
                formData: testFormDataCp // 返回合并后的表单数据
              })
            } else {
              reject(childResult.message) // 校验不通过，返回错误
            }
          })
          .catch((error) => {
            reject(error) // 校验不通过，返回错误
          })
      })
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            // 如果没有数据，需要提示
            const obj = deepClone(this.formdata)
            const str = obj.business_type === 2 ? '客户' : '客户分类'
            if (obj.detail_list.length === 0) {
              return this.$message.error(`请选择${str}`)
            }
            // 如果数据大于200条，需要提示
            if (obj.detail_list.length > 200) {
              return this.$message.error(`${str}数量不能超过200条`)
            }
            // 处理品牌
            obj.detail_list.forEach((item) => {
              if (item.brand_code) {
                const brand = this.brandList.find((brand) => brand.brand_code === item.brand_code)
                item.brand_name = brand ? brand.brand_name : ''
              }
            })

            // 处理折扣
            obj.detail_list.forEach((item) => {
              if (item.discount_rate) {
                item.discount_rate = number_format(item.discount_rate / 100, 4)
              }
            })

            // 客户 客户分类 品牌 相同的时候，提示不能重复，提示第几行数据重复
            const uniqueKeys = ['customer_code', 'brand_code', 'customer_category_no']
            const uniqueMap = new Map()
            const duplicateLines = []

            obj.detail_list.forEach((item, index) => {
              const uniqueKey = uniqueKeys.map((key) => item[key]).join('|')
              if (uniqueMap.has(uniqueKey)) {
                // 记录当前重复项的行号和之前重复项的行号
                const previousLine = uniqueMap.get(uniqueKey).line
                duplicateLines.push({
                  currentLine: index + 1,
                  previousLine: previousLine
                })
              } else {
                uniqueMap.set(uniqueKey, {
                  item: item,
                  line: index + 1
                })
              }
            })

            if (duplicateLines.length > 0) {
              const duplicateMessages = duplicateLines.map(duplicate =>
                `第${duplicate.currentLine}行与第${duplicate.previousLine}行`
              )
              return this.$message.error(`发现重复数据：${duplicateMessages.join('、')}，请检查客户/客户分类/品牌组合`)
            }

            // 复制的时候，处理id=0
            if (obj.detail_list.length > 0 && this.flagType === 4) {
              obj.detail_list.forEach((item) => {
                item.id = 0
              })
            }

            const testTableDataCp = Object.assign(
              [],
              obj['detail_list']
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
     * @description: 递归查找树形结构中的名称
     * @param {Array} tree - 树形结构数据
     * @param {string} targetId - 目标ID
     * @return {string|null} - 找到的名称或null
     */
    findNameById(tree, targetId) {
      for (const node of tree) {
        if (node.id === targetId) return node.property_value
        if (node.children && node.children.length > 0) {
          const found = this.findNameById(node.children, targetId)
          if (found) return found
        }
      }
      return null // 未找到返回 null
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

    // 日期格式处理
    changeTimeHandle(data) {
      const { type, val } = data
      this.formdata.detail_list.forEach((item) => {
        item.effect_time = type === 'effect_time' ? val : item.effect_time
        item.lose_effect_time = type === 'lose_effect_time' ? val : item.lose_effect_time
      })
    },
    // 业务分类
    changeBusinessType(data) {
      // 清空明细数据
      this.$set(this.formdata, 'detail_list', [])
      this.formdata.business_type = data
      const purchase_mode = this.$refs.formItemCom && this.$refs.formItemCom.formdata.business_mode
      this.initialQuery = {
        'customer': {
          purchase_mode
        },
        'customer_category': {
          status: 1
        }
      }
      // 切换业务类型时重新获取表头配置
      this.getFieldList(data)
    },
    // 品牌选择：如果折扣锚定=建议零售价 自行输入  = 直营日常价  调用接口获取之前的折扣价 GetEffectedBrandDiscountData
    brandCodeHandle(row) {
      if (row.discount_type === 1) {
        const params = {
          business_type: this.formdata.business_type,
          detail_list: [
            {
              customer_category_no: row.customer_category_no,
              customer_code: row.customer_code,
              brand_code: row.brand_code,
              discount_type: row.discount_type
            }
          ]
        }
        GetEffectedBrandDiscountData(params).then((res) => {
          if (res.data.res_status_code === '0') {
            row.discount_rate = res.data.res_content.discount_rate || ''
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    changeBusinessMode(val) {
      this.initialQuery.customer.purchase_mode = val
      this.$set(this.formdata, 'detail_list', [])
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>
