<template>
  <div>
    <!-- 头部信息 -->
    <RedPersonInformationCom :drawer-type="drawerType" :header-detail-obj="headerDetailObj" :status="formdata.status" :tabs-item="tabsItem" @changePlatform="changePlatform"/>
    <!-- 表单处理 -->
    <div class="container">
      <div v-loading="formLoading" class="flex">
        <div class="wth80">
          <el-form
            ref="formSlots"
            :rules="rules"
            :model="formdata"
            :disabled="!isEdit"
            label-width="120px"
            class="form"
          >
            <el-row :gutter="10">
              <el-col :span="8">
                <el-form-item label="申请单号" prop="work_no">
                  <el-input
                    v-model.trim="formdata.work_no"
                    disabled
                    class="filter-item w100"
                    clearable
                    placeholder="待生成"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="单据状态" prop="status_name">
                  <el-input
                    v-model.trim="formdata.status_name"
                    disabled
                    clearable
                    class="filter-item w100"
                    placeholder="草稿"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="单据类型" prop="projectType">
                  <el-select
                    v-model="projectType"
                    filterable
                    disabled
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo[
                        'celeb_promote_project_tbl.project_type'
                      ]"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="采购方式" prop="purchase_type_value">
                  <el-select
                    v-model="formdata.purchase_type_value"
                    :disabled="isFieldEdit('purchase_type_value','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_work_purchase_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="合作形式" prop="promote_type">
                  <el-cascader
                    v-model="formdata.promote_type"
                    :disabled="isFieldEdit('promote_type','1')"
                    :options="promoteTypeTree"
                    :props="defaultProps"
                    style="width: 100%"
                    class="filter-item w100"
                    placeholder="请选择"
                    clearable
                    @change="promotrTypeHandle"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="预计直播日期" prop="publish_time">
                  <el-date-picker
                    v-model="formdata.publish_time"
                    :disabled="isFieldEdit('publish_time','1')"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    type="date"
                    class="filter-item"
                    placeholder="预计直播日期"
                  />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="10">
              <el-col :span="8">
                <el-form-item label="保证ROI" prop="ensure_roi">
                  <el-input-number
                    v-model.trim="formdata.ensure_roi"
                    :max="100"
                    :min="0"
                    :precision="1"
                    :controls="false"
                    :disabled="isFieldEdit('ensure_roi','1')"
                    clearable
                    class="filter-item w100 inputNum"
                    placeholder="请填写"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="佣金是否开票" prop="commission_is_invoice">
                  <el-select
                    v-model="formdata.commission_is_invoice"
                    :disabled="isFieldEdit('commission_is_invoice','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.common_bool"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="10">
              <el-col :span="16">
                <el-form-item :rules="isCalculateUrl? rules.calculate_url: [{ required: false }]" label="直播测算表" prop="calculate_url">
                  <el-input
                    ref="calculateUrlInput"
                    v-model.trim="formdata.calculate_url"
                    :disabled="isFieldEdit('calculate_url','1')"
                    class="filter-item w100"
                    clearable
                    placeholder="请填写"
                  />
                </el-form-item>
                <div :class="{'mg_10':!isCalculateUrl}" class="calculate_url">
                  <span>坑位费≥2w或佣金≥35%,请录入测算表文档链接</span>
                </div>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <div class="wth20 mgL15">
          <div>
            <div class="fS13 fontW col6">推荐理由</div>
            <el-input
              :rows="7"
              v-model="formdata.remark"
              :disabled="!isEdit || isFieldEdit('remark','1')"
              maxlength="600"
              type="textarea"
              show-word-limit
              class="mgT5"
              placeholder="请输入推荐理由"
            />
          </div>
        </div>
      </div>

      <!-- 表格处理 -->
      <div v-loading="tableLoading" class="mgT20 mgB20">
        <SettlementDetails
          ref="SettlementDetails"
          :field-conf="fieldConf"
          :settlement-list="settlementList"
          :project-type="projectType"
          :tabs-item="tabsItem"
          :active-name="activeName"
          :tax-rate-list="taxRateList"
          :base-info="baseInfo"
          :is-edit="isEdit"
          :drawer-type="drawerType"
          :change-obj="changeObj&&changeObj['work_settlement_field']"
          :service-content-list="serviceContentList"
          @sendForm="sendFormHandle"
        />
      </div>
      <!-- 红人表格 -->
      <div v-loading="goodsLoading">
        <el-row v-if="isEdit" class="mg_bom_10">
          <el-col :span="14">
            <el-button
              v-waves
              class="filter-item hasIcon-btn"
              round
              type="default"
              icon="el-icon-plus"
              @click="addDocuments()"
            >添加</el-button
            >
            <el-button
              v-waves
              :disabled="!multipleSelection.length"
              class="filter-item"
              round
              type="default"
              icon="el-icon-close"
              @click="handleRemove()"
            >删除
              <span
                v-if="multipleSelection.length"
              >( {{ multipleSelection.length }} )</span
              >
            </el-button>
          </el-col>
        </el-row>
        <el-form
          ref="tableSlots"
          :model="formdata"
          :show-message="false"
          :disabled="!isEdit"
          :rules="rules"
          label-width="0px"
        >
          <CommonTable
            ref="table"
            :list="formdata.goods_list"
            :total="0"
            :is-show-index="true"
            :selection="isEdit"
            :list-loading="listLoading"
            field-conf-method="Jinjia.CELEB.API.CelebPromoteRecord.ProductList"
            @getSelectionData="getSelectionData"
            @handleSelectionChangeAll="getSelectionData"
          >
            <!-- 推广商品 -->
            <template slot-scope="scope" slot="goods_name">
              <span v-if="isDetail">{{ scope.row.goods_name }}</span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.product_id'"
                :rules="rules.product_id"
              >
                <SelectProduct
                  :nc-id.sync="scope.row.product_id"
                  :is-show="true"
                  :nc-name.sync="scope.row.goods_name"
                  :brand-code="brandCode"
                  :brand-name="brandName"
                  :disabled="isGoodsEdit('product_id',scope.row.id)"
                />
              </el-form-item>
            </template>
            <!-- 价格机智 -->
            <template slot-scope="scope" slot="price_system">
              <span v-if="isDetail">{{ scope.row.price_system }}</span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.price_system'"
                :rules="rules.price_system"
              >
                <el-input
                  v-model.trim="scope.row.price_system"
                  :disabled="isGoodsEdit('price_system',scope.row.id)"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                />
              </el-form-item>
            </template>
            <!-- 红人佣金 -->
            <template slot-scope="scope" slot="celeb_charges">
              <span v-if="isDetail">{{ scope.row.celeb_charges }}
                <span v-if="scope.row.celeb_charges">%</span>
              </span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.celeb_charges'"
                :rules="rules.celeb_charges"
              >
                <div class="flex_start_center">
                  <el-input-number
                    v-model.trim="scope.row.celeb_charges"
                    :min="0"
                    :max="100"
                    :precision="2"
                    :controls="false"
                    :disabled="isGoodsEdit('celeb_charges',scope.row.id)"
                    clearable
                    style="width:83%"
                    class="filter-item w100 inputNum inputRate"
                    placeholder="请填写"
                  />
                  <div class="percentagesign">%</div>
                </div>

              </el-form-item>
            </template>
            <!-- 目标GMV -->
            <template slot-scope="scope" slot="gmv_amount">
              <span v-if="isDetail">{{ number_format(scope.row.gmv_amount) }}</span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.gmv_amount'"
                :rules="rules.gmv_amount"
              >
                <el-input
                  v-model.trim="scope.row.gmv_amount"
                  :disabled="isGoodsEdit('gmv_amount',scope.row.id)"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                  @input="(value) =>(scope.row.gmv_amount = handleInput(value, 2))"
                />
              </el-form-item>
            </template>
            <!-- 保本销售数量 -->
            <template slot-scope="scope" slot="ensure_sale_number">
              <span v-if="isDetail">{{ number_format(scope.row.ensure_sale_number,0) }}</span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.ensure_sale_number'"
                :rules="rules.ensure_sale_number"
              >
                <el-input
                  v-model.trim="scope.row.ensure_sale_number"
                  :disabled="isGoodsEdit('ensure_sale_number',scope.row.id)"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                  @input="(value) =>(scope.row.ensure_sale_number = handleInput(value, 0))"
                />
              </el-form-item>
            </template>
            <!-- 纯佣是否亏本 -->
            <template slot-scope="scope" slot="is_lose_money_name">
              <span v-if="isDetail">{{ scope.row.is_lose_money ? '是' : '否' }}</span>
              <el-form-item
                v-else
                :prop="'goods_list.' + scope.index + '.is_lose_money'"
                :rules="rules.is_lose_money"
              >
                <el-select
                  v-model="scope.row.is_lose_money"
                  :disabled="isGoodsEdit('is_lose_money',scope.row.id)"
                  filterable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option
                    v-for="item in baseInfo.common_bool"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </div>
    </div>

  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import SettlementDetails from './SettlementDetails'
import SelectProduct from '@/views/kolPurchase/components/SelectProduct'
import RedPersonInformationCom from './RedPersonInformationCom'
import { deepClone, handleInput, createUuid,number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
export default {
  components: {
    CommonTable,
    SettlementDetails,
    RedPersonInformationCom,
    SelectProduct
  },
  directives: { waves },
  props: {
    projectType: {
      type: Number,
      default: null
    },
    formLoading: {
      type: Boolean,
      default: false
    },
    tableLoading: {
      type: Boolean,
      default: false
    },
    goodsLoading: {
      type: Boolean,
      default: false
    },
    tabsItem: {
      type: Object,
      default: () => {}
    },
    formData: {
      type: Object,
      default: () => {}
    },
    goodsList: {
      type: Array,
      default: () => []
    },
    settlementList: {
      type: Array,
      default: () => []
    },
    headerDetailObj: {
      type: Object,
      default: () => {}
    },
    activeName: {
      type: String,
      default: ''
    },
    // 合作形式下拉数据源
    promoteTypeTree: {
      type: Array,
      default: () => []
    },
    // 公共下拉数据源
    baseInfo: {
      type: Object,
      default: () => {}
    },

    // 服务内容下拉数据源
    serviceContentList: {
      type: Array,
      default: () => []
    },
    // 计算明细表头信息
    fieldConf: {
      type: Object,
      default: () => {}
    },
    // 计算明细--税率
    taxRateList: {
      type: Array,
      default: () => []
    },
    // 该标签是否全局禁用
    isEdit: {
      type: Boolean,
      default: true
    },
    // 直播---判断是否是新增
    drawerType: {
      type: String,
      default: ''
    },
    // 品牌
    brandName: {
      type: String,
      default: ''
    },
    // 品牌
    brandCode: {
      type: String,
      default: ''
    },
    changeObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      pickStatusList: [],
      formdata: {
        goods_list: [],
        delete_goods_ids: [],
        calculate_url: ''
      },
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children'
      },
      multipleSelection: [],
      tableHeight: 400,

      listLoading: false,
      rules: {
        purchase_type_value: [
          {
            required: true,
            message: '请选择采购方式',
            trigger: ['blur', 'change']
          }
        ],
        publish_time: [
          {
            required: true,
            message: '请选择视频授权',
            trigger: ['blur', 'change']
          }
        ],
        promote_type: [
          {
            required: true,
            message: '请选择合作形式',
            trigger: ['blur', 'change']
          }
        ],
        commission_is_invoice: [
          {
            required: true,
            message: '请选择佣金是否开票',
            trigger: ['blur', 'change']
          }
        ],
        calculate_url: [
          {
            required: true,
            message: '请填写直播测算表',
            trigger: ['blur', 'change']
          }
        ],
        product_id: [
          {
            required: true,
            message: '请选择推广商品',
            trigger: ['blur', 'change']
          }
        ],
        price_system: [
          {
            required: true,
            message: '请输入价格机制',
            trigger: ['blur', 'change']
          }
        ],
        celeb_charges: [
          {
            required: true,
            message: '请输入红人佣金',
            trigger: ['blur', 'change']
          }
        ],
        gmv_amount: [
          {
            required: true,
            message: '请输入目标GMV',
            trigger: ['blur', 'change']
          }
        ],
        ensure_sale_number: [
          {
            required: true,
            message: '请输入保本销售数量',
            trigger: ['blur', 'change']
          }
        ],
        is_lose_money: [
          {
            required: true,
            message: '请选择纯佣是否亏本',
            trigger: ['blur', 'change']
          }
        ]
      },
      checkList: [],
      goods_List: [],
      tableValidate: false,
      isCalculateUrl: false,
      isDetail: false
    }
  },
  computed: {

    // 是否可编辑
    isFieldEdit() {
      return function(value, type) {
        if (!this.changeObj || Object.keys(this.changeObj).length === 0) {
          return false
        }

        const fieldMap = {
          '1': 'work_field'
        }

        const fieldName = fieldMap[type]

        if (fieldName) {
          const list = this.changeObj[fieldName]
          return !list.includes(value)
        }

        return true
      }
    },

    //  是否编辑
    isGoodsEdit() {
      return function(value, id) {
        if (!this.changeObj || Object.keys(this.changeObj).length === 0) {
          return false
        }
        const obj = this.changeObj['work_product_field']
        if (obj[id]) {
          const list = obj[id]
          return !list.includes(value)
        }

        return false
      }
    }
  },
  watch: {
    // 监听数据变化
    formData: {
      handler(newValue) {
        if (Object.keys(newValue).length > 0) {
          const obj = deepClone(newValue)
          delete obj.goods_list

          if (this.formdata.goods_list.length > 0) {
            obj.goods_list = this.formdata.goods_list
          }

          if (typeof obj.promote_type === 'string' && this.promoteTypeTree.length > 0) {
            obj.promote_type = this.findParentById(
              this.promoteTypeTree,
              obj.promote_type
            )
            if (this.drawerType !== 'edit') {
               this.promotrTypeHandle(obj.promote_type)
            }
          }
          this.$set(this, 'formdata', obj)
        }
      }
    },

    // 监听商品列表变化
    goodsList: {
      handler(newValue) {
        if (newValue.length > 0 && this.drawerType !== 'add') {
          //  详情会显出了
          const list = deepClone(newValue)
          this.$set(this.formdata, 'goods_list', list)
        }
      }
    },

    // 监听合作形式下拉数据源变化
    promoteTypeTree: {
      handler(newValue) {
        if (
          newValue && this.promoteTypeTree.length === 0 && typeof this.formdata.promote_type === 'string'
        ) {
          this.formdata.promote_type = this.findParentById(
            this.promoteTypeTree,
            this.formdata.promote_type
          )
        }
      }
    }
  },
  created() {
    if (['add', 'addMore'].includes(this.drawerType)) {
      this.addDocuments()
    }
    // 详情时直接展示数据
    if (this.drawerType === 'detail') {
      this.isDetail = true
    }
  },
  methods: {
    deepClone,
    handleInput,
    number_format,
    // 获取选中数据
    getSelectionData(data) {
      this.multipleSelection = data
    },

    // 查找父节点
    findParentById(nodes, childId, parentId = null) {
      for (const node of nodes) {
        if (node.value === childId) {
          // 当找到子节点时，返回一个包含父节点ID和子节点ID的数组
          return [parentId, node.value]
        }
        if (node.children) {
          // 如果当前节点有子节点，递归搜索这些子节点
          const result = this.findParentById(
            node.children,
            childId,
            node.value
          )
          if (result) {
            // 如果在子节点中找到了匹配的节点，返回结果
            return result
          }
        }
      }
      // 如果在当前分支中没有找到匹配的节点，返回null
      return null
    },

    // 变更平台
    changePlatform() {
      this.$emit('changePlatform')
    },

    // 删除事件
    handleRemove() {
      this.formdata.goods_list.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    // 删除行
    listRowDel(indexArr) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const list = this.formdata.goods_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(element.index) >= 0) {
              if (!this.formdata.delete_goods_ids) {
                this.formdata.delete_goods_ids = []
              }
              element.id && this.formdata.delete_goods_ids.push(element.product_id)
            } else {
              newList.push(element)
            }
          })

          this.multipleSelection = newList
          this.$set(this.formdata, 'goods_list', newList)
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 添加商品
    addDocuments() {
      const obj = {
        uuid: createUuid(8, 16),
        is_check: true,
        product_id: null,
        goods_name: '',
        price_system: '',
        celeb_charges: undefined,
        ensure_roi: '',
        ensure_sale_number: '',
        is_lose_money: 0
      }
      const list = deepClone(this.formdata.goods_list)
      list.push(obj)
      this.$set(this.formdata, 'goods_list', list)
    },

    // 必填校验
    validateAll() {
      return Promise.all([
        this.$refs.SettlementDetails.slotsFormValidate(),
        this.validateForm(),
        this.validateTable()
      ])
    },

    // 直播测算表必填校验
    calculateUrlHandle() {
      const { goods_list, settlement_list, calculate_url } = this.formdata
      if (calculate_url) {
        this.isCalculateUrl = false
      }
      if (!this.isCalculateUrl) {
        this.isCalculateUrl = goods_list.some(item => Number(item.celeb_charges) >= 35) || (settlement_list && settlement_list.length > 0 && settlement_list[0].work_amount >= 20000)
      }
      if (this.isCalculateUrl && !calculate_url) {
        this.$refs['formSlots'].validateField('calculate_url', valid => {
          if (!valid) {
            this.$nextTick(() => {
              this.$refs.calculateUrlInput.focus() // 访问 input 并使其获得焦点
              this.$refs.calculateUrlInput.blur()
            })
            return reject(new Error('直播测算表必填失败')) // 阻止操作，返回错误
          }
        })
      }
    },

    /**
     * @description: 表单验证
     * @param {*}
     * @return {*}
     */
    validateForm() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (valid) {
            if (this.tableValidate) {
              // 判断直播测算表是否必填
              this.calculateUrlHandle()

              const obj = deepClone(this.formdata)
              obj.project_id = this.$route.query.id
              obj.celebrity_id = this.headerDetailObj.celebrity_id
              obj.celebrity_platform_id = this.tabsItem.celebrity_platform_id
              if (Array.isArray(obj.promote_type)) {
                obj.promote_type = obj.promote_type[obj.promote_type.length - 1]
              }
              // 推广金额含税
              obj.cost = obj.settlement_list[0].work_amount
              // 商品需要自动加上金额占比
              obj.goods_list = this.allocateRates(obj.goods_list)
              // 目标GMV 需要*10000
              obj.goods_list.forEach((item) => {
                item.gmv_amount = item.gmv_amount * 10000
              })
              this.$emit('sendForm', { ...obj })

              resolve(true)
            }
          } else {
            reject(new Error('表单校验失败'))
          }
        })
      })
    },

    // 金额占比处理方法
    allocateRates(list) {
      const length = list.length
      if (length === 1) {
        list[0].avg_cost_rate = 100
        return list
      }

      const baseRate = 100 / length
      const baseRateFixed = Math.floor(baseRate) // 使用 Math.floor() 来确保结果为整数
      const totalBase = baseRateFixed * length
      const tailDifference = 100 - totalBase // 计算尾差
      // 分配基本率
      list.forEach((item) => {
        item.avg_cost_rate = baseRateFixed.toString()
      })

      // 将尾差加到最后一个元素
      list[list.length - 1].avg_cost_rate = baseRateFixed + tailDifference

      return list
    },

    // 表格校验
    validateTable() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            if (this.formdata.goods_list.length === 0) {
              return this.$message.warning('必须选择一个或者以上推广商品')
            }
            resolve(true)
          } else {
            reject(new Error('表格校验失败'))
          }
        })
      })
    },

    // 结算明细数据
    sendFormHandle(data) {
      this.$set(this.formdata, 'settlement_list', data.detail_list)
      this.$set(this.formdata, 'delete_settlement_ids', data.delete_settlement_ids)
      this.tableValidate = true
    },

    // 合作形式
    promotrTypeHandle(val) {
      if (val && val.length > 1) {
        this.$refs.SettlementDetails.zbSendData(val[1])
      }
    },

    // 获取结算数据
    getSettlementList() {
      const data = this.$refs.SettlementDetails && this.$refs.SettlementDetails.formdata
      const obj = deepClone(this.formdata)

      // 处理表单数据
      if (Array.isArray(obj.promote_type)) {
        obj.promote_type =
          obj.promote_type[obj.promote_type.length - 1]
      }
      // 结算明细赋值
      this.$set(obj, 'settlement_list', data.detail_list)
      // 商品赋值
      this.$set(obj, 'goods_list', this.goods_list)

      return obj
    }
  }
}
</script>

<style lang="scss" scoped>
.wth80 {
  width: 75%;
}
.wth20 {
  width: 25%;
}
.checkbox {
  /deep/ .el-checkbox__label {
    vertical-align: text-top;
    white-space: normal;
    word-break: break-all;
    width: 300px;
    font-size: 12px;
  }
}
.mg_10{
  margin-top: -15px;
}
.container{
  overflow-y: auto;
  max-height: calc(100vh - 220px);
}
</style>
