<template>
  <!-- 表格处理 -->
  <div>
    <el-row v-if="projectType !== 1 && isEdit" class="mg_bom_10">
      <el-col :span="14">
        <el-button
          v-waves
          class="filter-item hasIcon-btn"
          round
          type="default"
          icon="el-icon-plus"
          @click="addDocuments()"
        >添加</el-button>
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
          >( {{ multipleSelection.length }} )</span>
        </el-button>
        <el-button
          v-if="status === 31"
          v-waves
          :disabled="!multipleSelection.length"
          class="filter-item"
          round
          type="default"
          icon="el-icon-close"
          @click="handleCancel()"
        >取消
          <span
            v-if="multipleSelection.length"
          >( {{ multipleSelection.length }} )</span>
        </el-button>
      </el-col>
    </el-row>
    <el-form
      ref="tableSlots"
      :model="formdata"
      :show-message="false"
      :rules="rules"
      :disabled="!isEdit"
      label-width="0px"
    >
      <CommonTable
        ref="table"
        :list="formdata.detail_list"
        :total="0"
        :selection="projectType !== 1 && isEdit"
        :list-loading="listLoading"
        :field-conf="fieldConf"
        @getSelectionData="getSelectionData"
        @handleSelectionChangeAll="getSelectionData"
      >
        <!-- 服务内容 -->
        <template slot="promote_service_content_name" slot-scope="scope">
          <span v-if="isDetail">{{
            scope.row.promote_service_content_name
          }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.service_content_id'"
            :rules="rules.service_content_id"
          >
            <el-select
              v-model="scope.row.service_content_id"
              :disabled="
                projectType === 1 || isFieldEdit('service_content_id', scope.row.id)
              "
              filterable
              clearable
              placeholder="请选择"
              style="width: 100%"
              class="filter-item w100"
              @change="getProviderListHandle(scope.row)"
            >
              <el-option
                v-for="item in serviceContentList"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 供应商 -->
        <template slot="provider_name" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.provider_name }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.provider_id'"
            :rules="
              scope.row.order_type === 3
                ? [{ required: false }]
                : rules.provider_id
            "
          >
            <!-- 不约束的远程搜索 -->
            <template v-if="scope.row.order_type === 3">
              <el-select
                v-model="scope.row.provider_id"
                :remote-method="
                  (query) => {
                    remoteMethod(query, scope.row);
                  }
                "
                :disabled="
                  !scope.row.service_content_id ||
                    isFieldEdit('provider_id', scope.row.id)
                "
                filterable
                remote
                clearable
                placeholder="请选择"
                style="width: 100%"
                class="filter-item w100"
                @change="
                  provideHandle(scope.row, 'id', 'name', 'nc_customer_no')
                "
              >
                <el-option
                  v-for="item in supplierSelectObj[scope.row.uuid]"
                  :key="item.id"
                  :label="item.name"
                  :value="item.id"
                />
              </el-select>
            </template>
            <!-- 约束的直接下拉 -->
            <template v-else>
              <el-select
                v-model="scope.row.provider_id"
                :disabled="
                  !scope.row.service_content_id ||
                    isFieldEdit('provider_id', scope.row.id)
                "
                filterable
                clearable
                placeholder="请选择"
                style="width: 100%"
                class="filter-item w100"
                @change="
                  provideHandle(
                    scope.row,
                    'provider_id',
                    'provider_name',
                    'provider_code'
                  )
                "
              >
                <el-option
                  v-for="item in supplierSelectObj[scope.row.uuid]"
                  :key="item.provider_id"
                  :label="item.provider_name"
                  :value="item.provider_id"
                />
              </el-select>
            </template>
          </el-form-item>
        </template>
        <!-- 红人到手价 -->
        <template slot="celebrity_amount" slot-scope="scope">
          <span v-if="isDetail">{{ number_format(scope.row.celebrity_amount) }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.celebrity_amount'"
            :rules="
              scope.row.order_type === 3
                ? [{ required: false }]
                : rules.celebrity_amount
            "
          >
            <el-input
              v-model.trim="scope.row.celebrity_amount"
              :disabled="
                !scope.row.provider_id ||
                  scope.row.order_type === 3 ||
                  isFieldEdit('celebrity_amount', scope.row.id)
              "
              clearable
              class="filter-item w100"
              placeholder="请输入"
              @input="
                (value) => (scope.row.celebrity_amount = handleInput(value, 2))
              "
              @blur="blurHnadle(scope.row)"
            />
          </el-form-item>
        </template>
        <!-- 供应商执行 -->
        <template slot="provider_amount" slot-scope="scope">
          <span v-if="isDetail">{{ number_format(scope.row.provider_amount) }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.provider_amount'"
            :rules="
              scope.row.isPaRules
                ? [{ required: false }]
                : rules.celebrity_amount
            "
          >
            <el-input-number
              v-model.trim="scope.row.provider_amount"
              :disabled="
                !scope.row.provider_id ||
                  scope.row.isPaRules ||
                  isFieldEdit('provider_amount', scope.row.id)
              "
              :min="0"
              :max="Number(scope.row.celebrity_amount)"
              :precision="2"
              :controls="false"
              clearable
              style="width: 100%"
              class="filter-item w100 inputNum inputRate"
              placeholder="请输入"
              @blur="blurHnadle(scope.row)"
            />
          </el-form-item>
        </template>
        <!-- 红人初选信息 -->
        <template slot="pay_business_info" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.pay_business_info }}</span>
          <RedPersonPaymentInformation
            v-else
            ref="RedPersonPaymentInformation"
            :celebrity-id="tabsItem.celebrity_id"
            :disabled="
              !scope.row.service_content_id ||
                (scope.row.goods_no !== 'JCWL24002709' && scope.row.goods_no !== 'JCWL25000051') ||
                isFieldEdit('celebrity_receivables_id', scope.row.id)
            "
            :nc-id.sync="scope.row.celebrity_receivables_id"
            :nc-name.sync="scope.row.pay_business_info"
            :row="scope.row"
          />
        </template>
        <!-- 推广金额含税 -->
        <template slot="work_amount" slot-scope="scope">
          <span v-if="isDetail">{{ number_format(scope.row.work_amount) }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.work_amount'"
            :rules="
              scope.row.order_type === 3
                ? rules.work_amount
                : [{ required: false }]
            "
          >
            <el-input
              v-model.trim="scope.row.work_amount"
              :disabled="
                scope.row.order_type !== 3 ||
                  isFieldEdit('work_amount', scope.row.id)
              "
              clearable
              class="filter-item w100"
              placeholder="请输入"
              @input="
                (value) => (scope.row.work_amount = handleInput(value, 2))
              "
              @blur="blurHnadle(scope.row)"
            />
          </el-form-item>
        </template>
        <!-- 税率 -->
        <template slot="duty_rate" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.taxrate_name }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.duty_rate'"
            :rules="
              scope.row.order_type === 3
                ? rules.duty_rate
                : [{ required: false }]
            "
          >
            <el-select
              v-model="scope.row.duty_rate"
              :disabled="
                scope.row.order_type !== 3 || isFieldEdit('duty_rate', scope.row.id)
              "
              filterable
              clearable
              placeholder="请选择"
              style="width: 100%"
              class="filter-item w100"
              @change="rateHandle(scope.row)"
            >
              <el-option
                v-for="item in taxRateList"
                :key="item.taxrate"
                :label="item.taxrate_name"
                :value="item.taxrate"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 店铺 -->
        <template slot="shop_name" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.shop_name }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.shop_no'"
            :rules="rules.shop_no"
          >
            <el-select
              v-model="scope.row.shop_no"
              :remote-method="
                (query) => {
                  remoteShopMethod(query, scope.row, 'GetShopListForRemote');
                }
              "
              :disabled="
                !scope.row.provider_id || isFieldEdit('shop_no', scope.row.id)
              "
              filterable
              remote
              clearable
              placeholder="请选择"
              class="filter-item w100"
              @change="shopNameHandle(scope.row)"
            >
              <el-option
                v-for="item in shopSelectObj[scope.row.uuid]"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 结算方式 -->
        <template slot="settlement_type_name" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.settlement_type_name }}</span>
          <el-form-item
            v-else
            :prop="'detail_list.' + scope.index + '.settlement_type'"
            :rules="rules.settlement_type"
          >
            <el-select
              v-model="scope.row.settlement_type"
              :disabled="
                !scope.row.provider_id ||
                  isFieldEdit('settlement_type', scope.row.id)
              "
              filterable
              clearable
              placeholder="请选择"
              style="width: 100%"
              class="filter-item w100"
            >
              <el-option
                v-for="item in baseInfo.celeb_promote_settlement_type"
                :key="+item.value"
                :label="item.name"
                :value="+item.value"
              />
            </el-select>
          </el-form-item>
        </template>
        <!-- 备注 -->
        <template slot="standard_currency" slot-scope="scope">
          <span>{{ currencyName(scope.row.standard_currency) }}</span>
        </template>
        <!-- 行备注 -->
        <template slot="remark" slot-scope="scope">
          <span v-if="isDetail">{{ scope.row.remark }}</span>
          <el-form-item v-else :prop="'detail_list.' + scope.index + '.remark'">
            <el-input
              v-model.trim="scope.row.remark"
              :disabled="isFieldEdit('remark', scope.row.id)"
              clearable
              class="filter-item w100"
              placeholder="请输入"
            />
          </el-form-item>
        </template>
      </CommonTable>
    </el-form>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import { handleInput, deepClone } from '@/utils'
import { EexcuteDataSource } from '@/api/system'
import { GetProviderList } from '@/api/kolPurchase/PromotionplanDetail'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { debounce } from 'lodash'
import { GetMerchantList } from '@/api/stockcontrol'
import RedPersonPaymentInformation from '@/views/kolPurchase/components/RedPersonPaymentInformation'
import { createUuid, getNameByValue, number_format } from '@/utils/index'

export default {
  name: 'SettlementDetails',
  components: {
    CommonTable,
    RedPersonPaymentInformation
  },
  directives: { waves },
  mixins: [commonMixin],
  props: {
    projectType: {
      type: Number,
      default: null
    },
    // 计算明细表头信息
    fieldConf: {
      type: Object,
      default: () => {}
    },
    tabsItem: {
      type: Object,
      default: () => {}
    },
    settlementList: {
      type: Array,
      default: () => []
    },
    activeName: {
      type: String,
      default: ''
    },
    changeObj: {
      type: Object,
      default: () => {}
    },
    // 计算明细--税率
    taxRateList: {
      type: Array,
      default: () => []
    },
    // 服务内容下拉数据源
    serviceContentList: {
      type: Array,
      default: () => []
    },
    // 公共下拉数据源
    baseInfo: {
      type: Object,
      default: () => {}
    },
    // 单据状态
    status: {
      type: Number,
      default: null
    },
    // 红人初选池id
    celebKolPickpoolId: {
      type: Number,
      default: null
    },
    // 该标签是否全局禁用
    isEdit: {
      type: Boolean,
      default: false
    },
    // 直播---判断是否是新增
    drawerType: {
      type: String,
      default: ''
    },
    // 币种
    standardCurrency: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      formdata: {
        detail_list: [],
        delete_settlement_ids: []
      },
      rules: {
        service_content_id: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        provider_id: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        celebrity_amount: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        duty_rate: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        work_amount: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        settlement_type: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        shop_no: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ]
      },
      checkList: [],
      multipleSelection: [],
      tableHeight: 400,
      listLoading: false,
      flagType: +this.$route.query.type,
      supplierSelectObj: {},
      shopSelectObj: {},
      isDetail: false
    }
  },
  computed: {
    //  是否编辑
    isFieldEdit() {
      return function(value, id) {
        if (!this.changeObj || Object.keys(this.changeObj).length === 0) {
          return false
        }
        if (this.changeObj && this.changeObj[id]) {
          const list = this.changeObj[id]
          return !list.includes(value)
        }
        return false
      }
    },
    // 币种转化中文
    currencyName() {
      return function(value) {
        return getNameByValue(
          this.baseInfo.currency,
          value,
          'value',
          'name'
        )
      }
    }
  },
  watch: {
    // 监听明细数据
    settlementList: {
      handler(newValue, oldValue) {
        if (
          newValue &&
          this.activeName === this.tabsItem.indexes &&
          this.formdata.detail_list.length === 0
        ) {
          this.processTableData(newValue)
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    if (
      ['add', 'addMore'].includes(this.drawerType) &&
      this.tabsItem.work_id === '0'
    ) {
      this.addDocuments()
    }
    // 详情时直接展示数据
    if (this.drawerType === 'detail') {
      this.isDetail = true
    }
  },
  methods: {
    handleInput,
    deepClone,
    createUuid,
    getNameByValue,
    number_format,

    // 处理表格数据
    processTableData(newValue) {
      //  详情会显出了
      const list = deepClone(newValue)
      this.$set(this.formdata, 'detail_list', list)
      // 详情直接展示数据
      // 当type === detail并且不是红人初选池进入时，直接展示文本数据
      if (this.drawerType === 'detail' && !this.celebKolPickpoolId) {
        this.detailDataHandle()
      }
      // 编辑回显供应商
      if (this.drawerType === 'edit') {
        if (!this.celebKolPickpoolId) {
          this.editDataHandle()
        } else {
          newValue.length > 0 ? this.editDataHandle() : this.addDocuments()
        }
      }
    },

    // 详情直接展示数据
    detailDataHandle() {
      // 对税率进行处理
      this.formdata.detail_list.forEach((item) => {
        const name = getNameByValue(
          this.taxRateList,
          item.duty_rate,
          'taxrate',
          'taxrate_name'
        )
        item.taxrate_name = name
      })
    },

    // 编辑回显供应商
    editDataHandle() {
      this.formdata.detail_list.forEach((v) => {
        v.uuid = createUuid(8, 16)
        // 不约束对应供应商远程搜索
        if (v.order_type === 3) {
          const obj = {
            id: v.provider_id,
            name: v.provider_name
          }
          this.$set(this.supplierSelectObj, v.uuid, [obj])
        }

        // 选择服务内容后，进行处理
        this.assignmentHandle(v, 'detail')

        // 店铺
        if (v.shop_name && v.shop_no) {
          const shopObj = {
            strKey: v.shop_name,
            strValue: v.shop_no
          }
          this.$set(this.shopSelectObj, v.uuid, [shopObj])
        }
      })
    },

    // 页面取消
    handleCancel() {
      const removeStatus = this.multipleSelection.some(
        (v) => v.send_status !== 10 || v.status !== 31
      )
      if (removeStatus) {
        return this.$message.warning('明细行状态异常，请重新核对')
      }
      this.$confirm('确认取消?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const ids = this.multipleSelection.map((v) => v.id)
          this.formdata.detail_list.forEach((item) => {
            if (ids.includes(item.id)) {
              item.status = 67
              item.status_name = '取消中'
            }
          })
          // 清除掉选中的数据
          this.sumTotalHandle()
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      // 判断是否符合要求
      const removeStatus = this.multipleSelection.some(
        (v) => ![0, 20].includes(v.send_status)
      )
      if (removeStatus) {
        return this.$message.warning('明细行状态异常，请重新核对')
      }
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
            if (indexArr.indexOf(element.index) >= 0) {
              element.id &&
                this.formdata.delete_settlement_ids.push(element.id)
            } else {
              newList.push(element)
            }
          })
          this.multipleSelection = newList
          this.$set(this.formdata, 'detail_list', newList)
          this.sumTotalHandle()
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },

    // 添加明细
    addDocuments() {
      const obj = {
        uuid: createUuid(8, 16),
        service_content_id: '',
        promote_service_content_name: '',
        provider_name: '',
        provider_id: '',
        celebrity_amount: null,
        platform_rate: null,
        service_rate: null,
        work_amount: '',
        duty_rate: '',
        pay_business_info: '',
        remark: '',
        status_name: '',
        send_status_name: '',
        provider_amount: '',
        send_status: 0,
        standard_currency: this.standardCurrency
      }
      const list = deepClone(this.formdata.detail_list)
      list.push(obj)
      this.$set(this.formdata, 'detail_list', list)
    },

    // 获取选中数据
    getSelectionData(data) {
      this.multipleSelection = data
    },

    // 获取供应商方法
    getProviderListHandle(item) {
      // 跟换服务内容，需要将服务内容相关的属性做初始化，比如order_type，goods_no等信息，避免上一个服务内容数据影响
      if (this.serviceContentList.length === 0) return
      const obj =
        this.serviceContentList.find(
          (v) => v.value === item.service_content_id
        ) || obj
      // 更新服务名称和订单类型
      item.promote_service_content_name = obj.name
      // 更新服务标识
      item.order_type = obj.order_type
      // 更新服务编码
      item.goods_no = obj.goods_no
      // 清空供应商相关信息
      this.clearProviderInfo(item)
      // 清空供应商数据源
      this.clearSupplierSelectObj(item)
      if (!item.service_content_id) return
      // 选择服务内容后，进行处理
      this.assignmentHandle(item)
    },

    // 清空供应商相关信息
    clearProviderInfo(item) {
      item.provider_id = null
      item.provider_name = ''
      item.provider_code = ''
      item.provider_amount = ''
      item.celebrity_amount = ''
      item.work_amount = ''
      item.platform_rate = ''
      item.service_rate = ''
      item.tax_group = ''
      item.duty_rate = ''
      // 清空红人收款信息
      item.celebrity_receivables_id = ''
      item.pay_business_info = ''
      item.celebrity_id = ''
    },

    // 清空供应商数据源
    clearSupplierSelectObj(item) {
      this.$set(this.supplierSelectObj, item.uuid, [])
    },

    // 服务内容处理
    assignmentHandle(item, type) {
      // 设置默认obj，避免代码重复
      let obj = {
        order_type: item.order_type,
        value: item.service_content_id,
        goods_no: item.goods_no
      }
      // 仅当列表非空时查找配置
      if (this.serviceContentList.length > 0) {
        obj =
          this.serviceContentList.find(
            (v) => v.value === item.service_content_id
          ) || obj
        // 更新服务名称和订单类型
        item.promote_service_content_name = obj.name
        item.order_type = obj.order_type
        // 更新服务编码
        item.goods_no = obj.goods_no

        // 判断 供应商执行平台 是否可以编辑
        this.updateIsPaRules(item, obj)
      }
      // 约束的供应商调用，避免在两个地方写相同的逻辑
      if (obj.order_type !== 3) {
        this.unrestrictedCalling(obj.order_type, obj.value, item, type)
      }
    },

    // 判断供应商执行平台是否可以编辑
    updateIsPaRules(item, obj) {
      if (this.baseInfo.celeb_promote_service_exec_sku) {
        const list = deepClone(this.baseInfo.celeb_promote_service_exec_sku)
        const ids = list.map((v) => v.value)
        item.isPaRules = !ids.includes(obj.goods_no)
      }
    },

    // 不约束函数调用
    unrestrictedCalling(order_type, service_content_id, item, type) {
      const project_id = this.$route.query.id || this.tabsItem.project_id
      const params = {
        order_type,
        service_content_id,
        project_id,
        platform_code: this.tabsItem.celeb_plateform_code
      }
      GetProviderList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$set(this.supplierSelectObj, item.uuid, res.data.res_content)
          if (type === 'detail' && this.celebKolPickpoolId) {
            this.autoMatchProvider(item)
          } else if (res.data.res_content.length === 1) {
            this.setProviderInfo(item, res.data.res_content[0])
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    // 自动匹配供应商
    autoMatchProvider(item) {
      const matchedProvider = this.supplierSelectObj[item.uuid].find(
        (v) => v.provider_id === item.provider_id
      )
      if (matchedProvider) {
        this.setProviderInfo(item, matchedProvider)
      }
    },

    // 设置供应商信息
    setProviderInfo(item, provider) {
      const { provider_id, provider_name, provider_code } = provider
      item.provider_id = provider_id
      item.provider_name = provider_name
      item.provider_code = provider_code
      this.provideHandle(item, 'provider_id', 'provider_name', 'provider_code')
    },

    blurHnadle(item) {
      if (item.order_type !== 3) {
        const status = this.baseInfo.celeb_service_provider_calculate_type.find(
          (v) => v.value === `${item.goods_no}_${item.provider_code}`
        )
        if (status) {
          this.formulaTwo(item)
        } else {
          this.formulaOne(item)
        }
      }

      this.sumTotalHandle()
    },

    // 公式一：// 推广金额(含税) = 红人到手价(1+服务费率)+供应商平台下单金额*平台费率*(1+服务费率)
    formulaOne(item) {
      const num =
          (item.celebrity_amount || 0) * (1 + item.service_rate) +
          (item.provider_amount || 0) *
            item.platform_rate *
            (1 + item.service_rate)
      item.work_amount = num.toFixed(2)
    },

    // 公式二：推广金额(含税) = 红人到手价*折扣 discount_rate + 红人到手价 * 平台费率 + [供应商平台下单金额 * 折扣 + 红人到手价* 平台费率] * 服务费率
    formulaTwo(item) {
      const num = (item.celebrity_amount || 0) * item.discount_rate +
            (item.celebrity_amount || 0) * item.platform_rate +
            ((item.provider_amount || 0) * item.discount_rate +
              (item.celebrity_amount || 0) * item.platform_rate) *
              item.service_rate
      item.work_amount = num.toFixed(2)
    },

    // sumtotal
    sumTotalHandle() {
      // 过滤掉取消中和已取消的行数据  status 67 / 70
      const list = this.formdata.detail_list.filter(
        (v) => ![67, 70].includes(v.status)
      )
      const sum = list.reduce((acc, cur) => acc + Number(cur.work_amount), 0)
      if (sum || sum === 0) {
        this.$emit('sum', sum.toFixed(2))
      }
    },

    // 供应商处理
    provideHandle(item, key, nameKey, codeKey) {
      const obj = this.supplierSelectObj[item.uuid].find(
        (v) => v[key] === item.provider_id
      )
      if (obj) {
        item.discount_rate = obj.discount_rate
        item.platform_rate = obj.platform_rate
        item.service_rate = obj.service_rate
        item.tax_group = obj.tax_group
        // 税率
        item.duty_rate = obj.duty_rate
        // 供应商名称
        item.provider_name = obj[nameKey]
        // 供应商编码
        item.provider_code = obj[codeKey]
        this.blurHnadle(item)
      } else {
        item.provider_name = ''
        item.provider_code = ''
      }
    },

    // 获取到直播的数据
    zbSendData(name) {
      if (this.formdata.detail_list.length === 0) {
        this.addDocuments()
      }
      this.baseInfo.celeb_promote_service_zb_sku.forEach((item) => {
        if (item.name === name) {
          const obj = this.serviceContentList.find(
            (v) => v.goods_no === item.value
          )
          if (obj) {
            this.formdata.detail_list[0].service_content_id = obj.value
            this.formdata.detail_list[0].promote_service_content_name =
              obj.name
            this.formdata.detail_list[0].order_type = obj.order_type
          }
        }
      })
    },

    // 供应商远程搜索
    remoteMethod(query, row) {
      if (query) {
        const PAGE_SIZE = 20
        const PAGE_NO = 1
        const baseParams = {
          name: query,
          category_list: 'YXSC',
          page_size: PAGE_SIZE,
          page_no: PAGE_NO
        }
        const filterParams = {}
        const params = { ...baseParams, ...filterParams }

        GetMerchantList(params).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.$set(
              this.supplierSelectObj,
              row.uuid,
              response.data.res_content.data_list
            )
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.$set(this.supplierSelectObj, row.uuid, [])
      }
    },

    // 店铺名称处理
    shopNameHandle(row) {
      if (this.shopSelectObj[row.uuid]) {
        row.shop_name = getNameByValue(
          this.shopSelectObj[row.uuid],
          row.shop_no,
          'strValue',
          'strKey'
        )
      }
    },

    /**
     * @description: 店铺远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteShopMethod(query, row, codeName) {
      if (query) {
        this.GetGoodsList(query, row, codeName)
      } else {
        this.$set(this.shopSelectObj, row.uuid, [])
      }
    },

    GetGoodsList: debounce(async function(query, row, codeName) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this.$set(this.shopSelectObj, row.uuid, res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        this.$message({
          type: 'error',
          message: '店铺获取数据异常'
        })
      }
    }, 500),

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            if (this.formdata.detail_list.length === 0) {
              return this.$message.warning('请选择服务内容')
            }
            this.$emit('sendForm', this.formdata)
            resolve(true)
          } else {
            reject(new Error('表格校验失败'))
          }
        })
      })
    },

    // 税率处理
    rateHandle(item) {
      if (item.duty_rate || item.duty_rate === 0) {
        item.tax_group = getNameByValue(
          this.taxRateList,
          item.duty_rate,
          'taxrate',
          'tax_group'
        )
      }
    }
  }
}
</script>
