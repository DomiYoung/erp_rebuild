<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      :detail_lists="formdata.detail_list"
      custom-back-path="/sales/commonList/priceSystem/SalesGoodsSupplyPrice"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom
          ref="formItemCom"
          action-type="SalesGoodsSupplyPrice"
          :form-data="transferObject"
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
              <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
            </el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="referenceDocuments()"
            >添加货品</el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="importData()"
            >导入</el-button>
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              @click="addDiscreteness()"
            >添加组合装</el-button>

            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              :disabled="!multipleSelection.length"
              @click="batchSetPrice()"
            >批量设置</el-button>
          </el-col>
        </el-row>
        <el-form ref="tableSlots" :model="formdata" :show-message="false" :rules="rules" label-width="0px">
          <CommonTable
            ref="table"
            :height="400"
            :list="formdata.detail_list"
            :total="0"
            :list-loading="listLoading"
            :selection="flagType !== 3"
            field-conf-method="GetSalesGoodsSupplyPriceAddEdit"
            @getSelectionData="getSelectionData"
            @refresh="getList"
          >
            <!-- 客户编码 -->
            <template slot="seller_nickname" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.seller_nickname
              }}</span>
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.customer_code'" :rules="rules.customer_code">
                <el-select
                  v-model="scope.row.customer_code"
                  placeholder="请搜索"
                  clearable
                  remote
                  :remote-method="(query) => GetCustomerListForRemote(query, scope.index)"
                  filterable
                  @change="customerHandle(scope.row, scope.index)"
                  @focus="handleCustomerFocus(scope.row, scope.index)"
                >
                  <el-option
                    v-for="item in customerListMap[scope.index] || []"
                    :key="item.customer_code"
                    :label="item.name"
                    :value="item.customer_code"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 组合货品编码，可以点击，蓝色下划线 suite_no-->
            <template slot="suite_no" slot-scope="scope">
              <span class="blue" style="text-decoration: underline; cursor: pointer;" @click="openDetail(scope.row.suite_no)">{{ scope.row.suite_no }}</span>
            </template>

            <!-- 锚定价格 -->
            <template slot="anchor_price" slot-scope="scope">
              {{ scope.row.anchor_price }} {{ scope.row.currency_code }}
            </template>

            <!-- 币种 -->
            <template slot="currency_code" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.currency_name
              }}</span>
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.currency_code'" :rules="rules.currency_code">
                <el-select
                  v-model="scope.row.currency_code"
                  placeholder="请选择币种"
                  style="width: 100%"
                  class="filter-item"
                  @change="() => handleCurrencyChange(scope.row, scope.index)"
                >
                  <el-option
                    v-for="item in baseInfo.currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
            <!-- 供货价 -->
            <template slot="supply_price" slot-scope="scope">
              <span v-if="flagType === 3">{{
                scope.row.supply_price
              }}</span>
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.supply_price'" :rules="rules.supply_price">
                <!--    -->
                <el-input
                  v-model="scope.row.supply_price"
                  v-trim
                  class="text-right w100"
                  placeholder="请输入"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  size="mini"
                  type="text"
                  clearable
                  @change="handlePriceChange(scope.row)"
                />
              </el-form-item>
            </template>
            <!-- 折扣 -->
            <template slot="supply_rate" slot-scope="scope">
              <div v-if="flagType === 3">
                <span class="blue">{{
                  number_format(scope.row.supply_rate)
                }}%</span><br />
                <span v-if="scope.row.prev_supply_rate" class="decoration">{{ amountFormat(scope.row.prev_supply_rate)
                                                                           }}
                  <span v-show="scope.row.prev_supply_rate">%</span>
                </span>
              </div>
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.supply_rate'" :rules="rules.supply_rate">
                <el-input
                  v-model="scope.row.supply_rate"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  placeholder="请输入"
                  @change="handleRateChange(scope.row)"
                >
                  <template slot="append">%</template>
                </el-input>
              </el-form-item>
            </template>
            <!-- 生效时间 -->
            <template slot="effect_time" slot-scope="scope">
              <span v-if="flagType === 3">{{
                parseTime(scope.row.effect_time, '{y}-{m}-{d}')
              }}</span>
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.effect_time'" :rules="rules.effect_time">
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
                parseTime(scope.row.lose_effect_time, '{y}-{m}-{d}')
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
              <el-form-item v-else :prop="'detail_list.' + scope.index + '.remark'" :rules="rules.remark">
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
      :dialog-title="'选择货品'"
      :search-fields="searchFields"
      :api-config="apiConfig"
      :base-data-types="baseDataTypes"
      :initial-query="initialQuery"
      :detail-list="formdata.detail_list"
      @select="selectHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :template-code="templateCode" @submitFile="submitFile" />
    <!-- 批量设置弹框 -->
    <BatchSetDialog ref="batchSetDialog" @confirm="handleBatchSetConfirm" />
    <AddDiscretenessDialog ref="addDiscretenessDialog" @confirm="handleAddDiscretenessConfirm" />
    <!-- 组合但查看详情弹框 -->
    <el-dialog
      width="60%"
      :append-to-body="true"
      :close-on-click-modal="false"
      :visible.sync="tableDetailDialog"
      title="组合装查看详情"
    >
      <CommonTable
        ref="table"
        :height="300"
        :list="tableDetailList"
        :total="0"
        field-conf-method="GetDetailsCombinationPack"
      >
        <template slot="supply_rate" slot-scope="scope">
          <span>{{
            number_format(scope.row.supply_rate)
          }}%</span>
        </template>
      </CommonTable>
    </el-dialog>
  </div>
</template>
<script>
import { amountFormat, deepClone, parseTime, number_format } from '@/utils/index'
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetEffectedGoodsSupplyData, GetGoodsRetailPriceData, ImportGoodsSupplyPrice } from '@/api/priceSystem'
import {
  GetCoreBrands
} from '@/api/kolPurchase/WorkDashboard'
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
import {
  GetCategoryListByCondition
} from '@/api/product'
// 选择弹框
import MultipleSelectPop from '@/components/MultipleSelectPop/index.vue'
// 上传模板
import UploadTemplate from '@/components/UploadTemplate'
// 批量设置弹框
import BatchSetDialog from './components/BatchSetDialog.vue'
import AddDiscretenessDialog from './components/AddDiscretenessDialog.vue'

export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    MultipleSelectPop,
    UploadTemplate,
    FormItemCom,
    BatchSetDialog,
    AddDiscretenessDialog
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
      customerListMap: {}, // 存储每行的客户列表数据
      multipleSelection: [],
      subjectOrCustomersList: [],
      pickerOptions: '',
      module: 'sales',
      docModel: 'SalesGoodsSupplyPrice',
      flagType: +this.$route.query.type,
      baseInfo: {},
      listLoading: false,
      total: 0,
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      type: '',
      rules: {
        customer_code: [{ required: true, message: '请选择客户', trigger: 'change' }],
        supply_rate: [{
          required: true,
          validator: (rule, value, callback) => {
            // 获取当前验证的行索引
            const index = rule.field.match(/detail_list\.(\d+)\.supply_rate/)[1]
            // 获取当前行数据
            const row = this.formdata.detail_list[index]
            // 判断品牌是否在codeBrandList中
            if (this.isCoreBrand(row.brand_code)) {
              if (!value) {
                callback(new Error('请输入折扣率'))
              } else {
                callback()
              }
            } else {
              callback()
            }
          },
          trigger: 'blur'
        }],
        effect_time: [{ required: true, message: '', trigger: 'change' }],
        lose_effect_time: [{ required: true, message: '', trigger: 'change' }],
        supply_price: [{
          required: true,
          validator: (rule, value, callback) => {
            // 获取当前验证的行索引
            const index = rule.field.match(/detail_list\.(\d+)\.supply_price/)[1]
            // 获取当前行数据
            const row = this.formdata.detail_list[index]
            // 判断品牌是否在codeBrandList中
            if (this.isCoreBrand(row.brand_code)) {
              if (!value) {
                callback(new Error('请输入供货价'))
              } else {
                callback()
              }
            } else {
              callback()
            }
          },
          trigger: 'blur'
        }]
      },
      searchFields: [
        { prop: 'brand_code', label: '品牌', type: 'select', remote: true, remoteMethod: 'GetBrandListForRemote', remoteList: 'brandList' },
        { prop: 'wdt_goods_no', label: '货品编码', type: 'input', remote: false, disabled: false },
        { prop: 'goods_name', label: '货品名称', type: 'input', remote: false, disabled: false },
        { prop: 'spu_no', label: 'SPU编码', type: 'input', remote: false, disabled: false },
        { prop: 'spu_name', label: 'SPU名称', type: 'input', remote: false, disabled: false },
        { prop: 'goods_stage', label: '货品阶段', type: 'select', remote: false, disabled: false, codeType: 'goods_stage' }
      ],
      apiConfig: {
        module: 'sales',
        docModel: 'SalesSuggestRetailPrice',
        queryName: 'GetSuggestRetailPriceChooseGoods'
      },
      baseDataTypes: 'goods_stage',
      initialQuery: {},
      pickerOptionsStart: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7 // 当天及未来不可选
        }
      },
      tableDetailDialog: false, // 详情弹框
      tableDetailList: [], // 详情列表
      templateCode: 'GoodsSupplyPrice',
      transferObject: {},
      customerCodeList: [],
      goodsTypeOptions: [],
      previousCode: null, // 上一个客户编码
      previousList: [], // 上一个客户编码对应的下拉数据
      codeBrandList: [] // 品牌列表
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    amountFormat,
    deepClone,
    parseTime,
    number_format,

    /**
     * @description: 检查品牌是否在codeBrandList中
     * @param {string} brandNo - 品牌编码
     * @return {boolean}
     */
    isCoreBrand(brandNo) {
      return this.codeBrandList.some(brand => brand.value === brandNo)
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
        docModel: 'SalesGoodsSupplyPrice',
        queryName: 'GetSalesGoodsSupplyPriceAddEdit',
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
          item.supply_rate = item.supply_rate ? item.supply_rate * 100 : ''
        })
        // 复制的时候，初始化行状态
        if (this.flagType === 4) {
          res.forEach((item) => {
            item.status_name = ''
          })
        }
        // 出库客户边
        res.forEach((item, index) => {
          item.line_no = index + 1
          this.$set(this.customerListMap, index, [{
            customer_code: item.customer_code,
            name: item.customer_code + ' ' + item.seller_nickname,
            discount_type: item.discount_type || 2,
            discount_type_name: item.discount_type_name || '建议零售价'
          }])
          item.currency_name = this.baseInfo.currency && this.baseInfo.currency.find(currency => currency.value === item.currency_code).name || '人民币'
        })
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
      this.baseInfo = await this.fetchBaseInfo('currency')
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

      GetCoreBrands().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.codeBrandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleCustomerFocus(row, index) {
      this.previousCode = row.customer_code
      // 对应的下拉数据缓存
      this.previousList = this.customerListMap[index] || []
    },

    // 客户远程搜索
    async GetCustomerListForRemote(query, rowIndex) {
      // 获取品牌数据
      const purchase_mode = this.$refs.formItemCom && this.$refs.formItemCom.formdata.business_mode
      const params = {
        module: 'sales',
        docModel: 'SalesCanSellerGood',
        queryName: 'GetSalesCanSellerGoodChooseCustomer',
        Query: {
          seller_nickname: query,
          purchase_mode
        }
      }
      const res_content = await this.GetPageTurnList(params)
      if (res_content) {
        // 处理数据 name =  customer_code  + seller_nickname
        res_content.data_list.forEach((item) => {
          item.name = item.customer_code + ' ' + item.seller_nickname
        })
        this.$set(this.customerListMap, rowIndex, res_content.data_list)
      }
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
      ImportGoodsSupplyPrice(params).then(res => {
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
      const startIndex = this.formdata.detail_list.length
      data.forEach((item, index) => {
        // 将生效时间和失效时间与formdata的生效时间和失效时间进行赋值
        item.id = 0
        item.supply_price = type === 'upload' ? item.supply_price : null
        item.supply_rate = type === 'upload' ? number_format(item.supply_rate * 100, 2) : null
        item.line_no = startIndex + index + 1
        item.effect_time = effect_time
        item.lose_effect_time = lose_effect_time
        item.status_name = null
        item.anchor_price = type === 'upload' ? item.anchor_price : null
        item.currency_code = item.currency_code || 'CNY'
        // 为新行初始化空的客户列表
        type === 'upload'
          ? this.$set(this.customerListMap, index, [{
            customer_code: item.customer_code,
            name: item.customer_code + ' ' + item.seller_nickname,
            discount_type: item.discount_type || 2,
            discount_type_name: item.discount_type_name || '建议零售价'
          }]) : this.$set(this.customerListMap, startIndex + index, [])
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
        this.initialQuery.purchase_mode = this.formdata.business_mode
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
    referenceDocuments() {
      this.initialClearSelectPop()
      this.$refs.MultipleSelectPop.handleOpen()
    },

    initialClearSelectPop() {
      // 清空选择弹框的查询条件
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.suggest_price_detail_id)
        })
        // 去重
        const uniqueList = [...new Set(list)]
        const suggest_price_detail_ids = uniqueList.join(',')
        this.initialQuery.filter_ids = suggest_price_detail_ids
      } else {
        this.initialQuery.filter_ids = ''
      }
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
          // 收集所有需要删除的suite_no
          const suiteNosToDelete = new Set()
          indexArr.forEach(index => {
            const item = list[index]
            if (item.suite_no) {
              suiteNosToDelete.add(item.suite_no)
            }
          })

          // 找出所有相关的suite_no的行索引
          const allIndexesToDelete = new Set(indexArr)
          if (suiteNosToDelete.size > 0) {
            list.forEach((element, index) => {
              if (element.suite_no && suiteNosToDelete.has(element.suite_no)) {
                allIndexesToDelete.add(index)
              }
            })
          }

          const newList = []
          list.forEach((element, index) => {
            if (!allIndexesToDelete.has(index)) {
              newList.push(element)
            } else {
              if (element.id !== 0 && this.flagType === 2) {
                this.deleteIds.push(element.id)
              }
              // 删除对应行的客户列表数据
              this.$delete(this.customerListMap, index)
            }
          })
          // 重新整理索引
          newList.forEach((_, index) => {
            if (this.customerListMap[index + newList.length]) {
              this.$set(this.customerListMap, index, this.customerListMap[index + newList.length])
              this.$delete(this.customerListMap, index + newList.length)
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
            if (this.formdata.detail_list.length === 0) {
              return this.$message.error('请选择客户|客户分类')
            }
            // 如果数据大于200条，需要提示
            if (this.formdata.detail_list.length > 200) {
              return this.$message.error('客户|客户分类数量不能超过200条')
            }

            // 如果suite_no存在，且有值，则需要suite_no相等的数据，需要customer_code+currency_code 相等
            const suiteNoMap = {}
            this.formdata.detail_list.forEach((item) => {
              if (item.suite_no) {
                if (!suiteNoMap[item.suite_no]) {
                  suiteNoMap[item.suite_no] = []
                }
                suiteNoMap[item.suite_no].push(item)
              }
            })
            for (const suiteNo in suiteNoMap) {
              const items = suiteNoMap[suiteNo]
              if (items.length > 1) {
                const firstItem = items[0]
                for (let i = 1; i < items.length; i++) {
                  const item = items[i]
                  if (item.customer_code !== firstItem.customer_code || item.currency_code !== firstItem.currency_code) {
                    return this.$message.error(`组合装 ${suiteNo} 的客户编码和币种必须一致`)
                  }
                }
              }
            }
            // 复制的时候，处理id=0
            if (this.formdata.detail_list.length > 0 && this.flagType === 4) {
              this.formdata.detail_list.forEach((item) => {
                item.id = 0
              })
            }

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
      this.formdata.business_type = data
    },
    // 品牌选择：如果折扣锚定=建议零售价 自行输入  = 直营日常价  调用接口获取之前的折扣价 GetEffectedGoodsSupplyData
    customerHandle(row, index) {
      // 在customerListMap中根据index重点对应下拉数据，根据row.customer_code 过滤出对应行数据
      if (!this.customerListMap[index]) {
        this.$set(this.customerListMap, index, [])
      }
      const customerData = this.customerListMap[index].find(item => item.customer_code === row.customer_code)
      row.discount_type = customerData.discount_type || 2
      row.discount_type_name = customerData.discount_type_name || '建议零售价'

      // 只有当品牌在codeBrandList中时才获取锚定价
      if (this.isCoreBrand(row.brand_code)) {
        this.getAnchorPrice(row, index)
      }
    },

    /**
     * @description: 处理币种变化
     * @param {Object} row - 当前行数据
     * @param {Number} index - 行索引
     */
    handleCurrencyChange(row, index) {
      // 只有当品牌在codeBrandList中时才获取锚定价
      if (this.isCoreBrand(row.brand_code)) {
        this.getAnchorPrice(row, index)
      }
    },

    /**
     * @description: 获取锚定价
     * @param {Object|Array} rows - 单个对象或对象数组
     * @param {Number} index - 行索引，批量时可选
     */
    getAnchorPrice(rows, index, oldData = null) {
      // 统一转换为数组处理
      const rowList = Array.isArray(rows) ? rows : [rows]

      // 过滤出只在codeBrandList中的品牌
      const filteredList = rowList.filter(row => this.isCoreBrand(row.brand_code))

      if (filteredList.length === 0) {
        return
      }

      // 添加业务类型
      const list = filteredList.map(row => ({
        ...row,
        business_type: this.formdata.business_type
      }))

      GetGoodsRetailPriceData(list).then((res) => {
        if (res.data.res_status_code === '0') {
          const resList = res.data.res_content || []
          // 批量处理
          if (Array.isArray(rows)) {
            // 收集所有需要提示的商品编码
            const errorGoodsNos = []
            const suiteNosToCheck = new Set()

            resList.forEach((resItem, idx) => {
              const targetRow = this.multipleSelection.find(row => row.wdt_goods_no === resItem.wdt_goods_no)
              if (targetRow) {
                if (resItem.anchor_price === null) {
                  errorGoodsNos.push(targetRow.wdt_goods_no)
                  // 如果存在suite_no，记录下来
                  if (targetRow.suite_no) {
                    suiteNosToCheck.add(targetRow.suite_no)
                  }
                }
              }
            })

            // 如果存在suite_no，找出所有相关的商品编码
            if (suiteNosToCheck.size > 0) {
              this.multipleSelection.forEach(row => {
                if (row.suite_no && suiteNosToCheck.has(row.suite_no) && !errorGoodsNos.includes(row.wdt_goods_no)) {
                  errorGoodsNos.push(row.wdt_goods_no)
                }
              })
            }

            // 如果有错误，显示提示并恢复数据
            if (errorGoodsNos.length > 0) {
              this.$message({
                type: 'warning',
                message: `商品 ${errorGoodsNos.join(', ')} 未设定品牌直营价，请重新选择`
              })
              this.$set(rows, 'anchor_price', null)
              this.$set(rows, 'supply_price', '')
              this.$set(rows, 'supply_rate', '')
              // 恢复原始数据
              if (oldData) {
                this.multipleSelection.forEach((targetRow, idx) => {
                  if (errorGoodsNos.includes(targetRow.wdt_goods_no)) {
                    const rowIndex = this.formdata.detail_list.findIndex(item => item === targetRow)
                    if (rowIndex > -1) {
                      // 恢复客户列表
                      this.customerListMap[rowIndex] = oldData[idx].customerList
                      // 恢复行数据
                      Object.keys(oldData[idx]).forEach(key => {
                        if (key !== 'customerList') {
                          this.$set(targetRow, key, oldData[idx][key])
                        }
                      })
                    }
                  }
                })
              }
              return
            }

            // 更新有效数据
            resList.forEach((resItem) => {
              const targetRow = this.multipleSelection.find(row => row.wdt_goods_no === resItem.wdt_goods_no)
              if (targetRow) {
                this.$set(targetRow, 'anchor_price', resItem.anchor_price)
                this.$set(targetRow, 'supply_price', '')
                this.$set(targetRow, 'supply_rate', '')
              }
            })
            // 批量获取供货价
            this.getSupplyPrice(this.multipleSelection)
          } else {
            // 单条处理
            const anchorPrice = resList[0] ? resList[0].anchor_price : null
            if (anchorPrice === null) {
              // 如果是切换币种导致的，需要清除anchor_price
              if (oldData && oldData[0] && oldData[0].currency_code !== rows.currency_code) {
                rows.anchor_price = null
              }

              // 收集所有相关的suite_no的商品编码
              let errorMessage = `商品 ${rows.wdt_goods_no}`
              if (rows.suite_no) {
                const relatedGoods = this.formdata.detail_list.filter(item =>
                  item.suite_no === rows.suite_no && item.wdt_goods_no !== rows.wdt_goods_no
                )
                if (relatedGoods.length > 0) {
                  errorMessage += `, ${relatedGoods.map(item => item.wdt_goods_no).join(', ')}`
                }
              }
              errorMessage += ' 未设定品牌直营价，请重新选择'

              this.$message({
                type: 'warning',
                message: errorMessage
              })

              this.$set(rows, 'anchor_price', null)
              this.$set(rows, 'supply_price', '')
              this.$set(rows, 'supply_rate', '')

              // 恢复之前的选择
              rows.customer_code = this.previousCode
              // 如果之前的previousCode等于null,那么将对应的下拉数据源也处理为空
              this.customerListMap[index] = this.previousList || []
              // 找到之前的客户数据
              const prevCustomerData = this.customerListMap[index].find(item => item.customer_code === this.previousCode)
              if (prevCustomerData) {
                rows.discount_type = prevCustomerData.discount_type || 2
                rows.discount_type_name = prevCustomerData.discount_type_name || '建议零售价'
              }
              return
            }
            // 清除掉供货价和折扣率
            rows.supply_price = ''
            rows.supply_rate = ''
            rows.anchor_price = anchorPrice
            // 获取供货价
            this.getSupplyPrice(rows)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.multipleSelection = []
        this.$refs.table && this.$refs.table.tableclearSelection()
      })
    },

    /**
     * @description: 获取供货价
     * @param {Object|Array} rows - 单个对象或对象数组
     */
    getSupplyPrice(rows) {
      // 统一转换为数组处理
      const rowList = Array.isArray(rows) ? rows : [rows]
      const params = {
        business_type: this.formdata.business_type,
        detail_list: rowList.map(row => ({
          customer_code: row.customer_code,
          wdt_goods_no: row.wdt_goods_no,
          discount_type: row.discount_type
        }))
      }

      GetEffectedGoodsSupplyData(params).then((res) => {
        if (res.data.res_status_code === '0') {
          const resList = res.data.res_content || []
          // 批量处理
          if (Array.isArray(rows)) {
            resList.forEach(resItem => {
              const targetRow = this.multipleSelection.find(row => row.wdt_goods_no === resItem.wdt_goods_no)
              if (targetRow) {
                this.$set(targetRow, 'supply_price', resItem.supply_price || '')
              }
            })
          } else {
            // 单条处理
            rows.supply_price = resList[0] ? resList[0].supply_price : ''
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 处理供货价变化
     * @param {Object} row - 当前行数据
     * @param {Event} event - 输入事件
     */
    handlePriceChange(row) {
      if (!row.supply_price || !row.anchor_price) return
      // 根据供货价和锚定价计算折扣率
      const rate = ((row.supply_price / row.anchor_price) * 100).toFixed(2)
      // 保留两位小数
      this.$set(row, 'supply_rate', rate)
    },

    /**
     * @description: 处理折扣率变化
     * @param {Object} row - 当前行数据
     */
    handleRateChange(row) {
      if (!row.supply_rate || !row.anchor_price) return
      // 根据折扣率和锚定价计算供货价
      const price = (row.anchor_price * (row.supply_rate / 100)).toFixed(2)
      // 保留两位小数
      this.$set(row, 'supply_price', price)
    },

    /**
     * @description: 批量设置
     */
    batchSetPrice() {
      this.$refs.batchSetDialog.open()
    },

    /**
     * @description: 批量设置确认
     */
    handleBatchSetConfirm(form, customerList) {
      const { customer_code, effect_time, lose_effect_time, remark } = form

      // 如果更新了客户信息，需要先获取锚定价
      if (customer_code) {
        // 先保存旧数据，用于恢复
        const oldData = this.multipleSelection.map(row => ({
          ...row,
          customerList: this.customerListMap[this.formdata.detail_list.findIndex(item => item === row)]
        }))

        // 先更新客户信息
        this.multipleSelection.forEach(row => {
          const index = this.formdata.detail_list.findIndex(item => item === row)
          if (index > -1) {
            // 更新客户信息
            this.$set(row, 'customer_code', customer_code)
            // 更新客户列表
            this.customerListMap[index] = customerList
            const customerData = this.customerListMap[index].find(item => item.customer_code === customer_code)
            if (customerData) {
              row.discount_type = customerData.discount_type || 2
              row.discount_type_name = customerData.discount_type_name || '建议零售价'
              row.business_type = this.formdata.business_type
            }
          }
        })

        // 获取锚定价，传入旧数据用于恢复
        this.getAnchorPrice(this.multipleSelection, null, oldData)
      }

      // 更新其他字段
      this.multipleSelection.forEach(row => {
        const index = this.formdata.detail_list.findIndex(item => item === row)
        if (index > -1) {
          // 更新生效时间
          if (effect_time) {
            this.$set(row, 'effect_time', effect_time)
          }
          // 更新失效时间
          if (lose_effect_time) {
            this.$set(row, 'lose_effect_time', lose_effect_time)
          }
          // 更新备注
          if (remark !== undefined) {
            this.$set(row, 'remark', remark)
          }
        }
      })

      this.$message.success('批量设置成功')
    },

    addDiscreteness() {
      const list = []
      // 过滤已经选择的数据
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) {
        this.formdata.detail_list.forEach((item) => {
          list.push(item.suite_no)
        })
      }
      // 打开组合装货品选择弹框
      this.$refs.addDiscretenessDialog.open(list.join(','))
    },
    handleAddDiscretenessConfirm(data) {
      // 处理选中的组合装货品
      const effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.effect_time
      const lose_effect_time = this.$refs.formItemCom && this.$refs.formItemCom.formdata.lose_effect_time
      const startIndex = this.formdata.detail_list.length
      // TODO: 根据业务需求处理选中的货品
      const list = data.map((item, index) => ({
        ...item,
        line_no: startIndex + index + 1,
        effect_time,
        lose_effect_time,
        currency_code: 'CNY',
        currency_name: '人民币',
        remark: '',
        suite_goods_num: item.num,
        supply_price: null,
        supply_rate: null,
        status_name: null,
        anchor_price: null
      }))
      this.formdata.detail_list = [...this.formdata.detail_list, ...list]
    },
    // 打开查看详情的弹框，查找 this.formdata.detail_list 中suite_no相同发数据，合并成一个新数组
    openDetail(suiteNo) {
      const detailList = this.formdata.detail_list.filter(item => item.suite_no === suiteNo)
      // TODO: 打开弹框并传入 detailList
      this.tableDetailList = detailList
      this.tableDetailDialog = true
    },
    changeBusinessMode(val) {
      this.initialQuery.purchase_mode = val
      this.$set(this.formdata, 'detail_list', [])
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.el-input-group__append,
.el-input-group__prepend {
  padding: 0 2px !important;
}
</style>
