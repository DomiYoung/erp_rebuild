<!-- eslint-disable vue/no-mutating-props -->
<template>
  <div>
    <!-- 头部信息 -->
    <RedPersonInformationCom
      :header-detail-obj="headerDetailObj"
      :status="formdata.status"
      :tabs-item="tabsItem"
      :drawer-type="drawerType"
      @changePlatform="changePlatform"
    />
    <div class="container">
      <!-- 表单处理 -->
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
                <el-form-item label="是否走平台" prop="platform_type_value">
                  <el-select
                    v-model="formdata.platform_type_value"
                    :disabled="isFieldEdit('platform_type_value','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_work_platform_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  label="推荐供应商"
                  prop="testimonials_provider_name"
                >
                  <el-input
                    v-model.trim="formdata.testimonials_provider_name"
                    disabled
                    clearable
                    class="filter-item w100"
                    placeholder="请填写"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="16">
                <el-form-item label="合作目的" prop="purpose_type_values">
                  <el-select
                    v-model="formdata.purpose_type_values"
                    :disabled="isFieldEdit('purpose_type_values','1')"
                    filterable
                    clearable
                    multiple
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100 kol_select"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_work_purpose_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="内容形式" prop="cooperation_type_value">
                  <el-cascader
                    v-model="formdata.cooperation_type_value"
                    :options="cooperationTypeTree"
                    :disabled="isFieldEdit('cooperation_type_value','1')"
                    :props="defaultTypeProps"
                    style="width: 100%"
                    class="filter-item w100"
                    placeholder="请选择"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="合作形式" prop="promote_type">
                  <el-cascader
                    v-model="formdata.promote_type"
                    :options="promoteTypeTree"
                    :disabled="isFieldEdit('promote_type','1')"
                    :props="defaultProps"
                    style="width: 100%"
                    class="filter-item w100"
                    placeholder="请选择"
                    clearable
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="视频授权" prop="video_auth_type_value">
                  <el-select
                    v-model="formdata.video_auth_type_value"
                    :disabled="isFieldEdit('video_auth_type_value','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_promote_authorize_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="挂链形式" prop="has_link">
                  <el-select
                    v-model="formdata.has_link"
                    :disabled="isFieldEdit('has_link','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_work_has_link_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <!-- 处理内容标签 -->
            <el-row :gutter="10">
              <el-col v-for="group in contentAngleOptions" :key="group.label" :span="8">
                <el-form-item :label="group.label" :prop="'content_label_' + group.label">
                  <el-select
                    v-model="formdata['content_label_' + group.label]"
                    :disabled="isFieldEdit('content_label_list','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in group.options"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="渠道配合" prop="channel_cooperation">
                  <el-select
                    v-model="formdata.channel_cooperation"
                    :disabled="isFieldEdit('channel_cooperation','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in baseInfo.celeb_channel_cooperation_type"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="10">
              <el-col :span="8">
                <el-form-item
                  :rules="
                    isHasLink ? rules.promote_product_id : [{ required: false }]
                  "
                  label="带货商品"
                  prop="promote_product_id"
                >
                  <el-select
                    v-model="formdata.promote_product_id"
                    :disabled="isFieldEdit('promote_product_id','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in isCheckList"
                      :key="item.product_id"
                      :label="item.goods_name"
                      :value="+item.product_id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :disabled="isFieldEdit('commission_rate','1')"
                  :rules="
                    formdata.commission_is_invoice
                      ? rules.commission_rate
                      : [{ required: false }]
                  "
                  label="佣金"
                  prop="commission_rate"
                >
                  <div class="flex_between_center">
                    <div class="flex_start_center mgR5">
                      <el-input-number
                        v-model.trim="formdata.commission_rate"
                        :min="0"
                        :max="100"
                        :precision="2"
                        :controls="false"
                        clearable
                        style="width:80%"
                        class="filter-item w100 inputNum inputRate"
                        placeholder="请填写"
                      />
                      <div class="percentagesign">%</div>
                    </div>
                    <el-checkbox
                      v-model="formdata.commission_is_invoice"
                      :true-label="1"
                      class="checkboxItem"
                      :false-label="0"
                    >佣金开票</el-checkbox>
                  </div>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="推广金额(含税)" prop="cost">
                  <el-input
                    v-model.trim="formdata.cost"
                    disabled
                    clearable
                    class="filter-item w100"
                    placeholder="请填写"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :rules="
                    projectType === 0
                      ? [{ required: false }]
                      : rules.publish_definition_value
                  "
                  label="发布阶段"
                  prop="publish_definition_value"
                >
                  <el-select
                    v-model="formdata.publish_definition_value"
                    :disabled="projectType === 0 || isFieldEdit('publish_definition_value','1')"
                    filterable
                    clearable
                    placeholder="请选择"
                    style="width: 100%"
                    class="filter-item w100"
                  >
                    <el-option
                      v-for="item in publishDefinition"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :rules="
                    projectType === 0 ? rules.publish_time : [{ required: false }]
                  "
                  label="预计发布日期"
                  prop="publish_time"
                >
                  <el-date-picker
                    v-model="formdata.publish_time"
                    :disabled="isFieldEdit('publish_time','1')"
                    value-format="yyyy-MM-dd"
                    style="width: 100%"
                    type="date"
                    class="filter-item"
                    placeholder="预计发布日期"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item label="返利(金额)" prop="rebate">
                  <el-input
                    v-model.trim="formdata.rebate"
                    :disabled="isFieldEdit('rebate','1')"
                    class="filter-item w100"
                    clearable
                    placeholder="请填写"
                    @input="(value) =>(formdata.rebate = handleInput(value, 2))"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
        <div class="mgL15 wth20">
          <div class="fS13 flex_between_center">
            <div class="col6 fontW">推广商品</div>
            <div v-if="isEdit" class="bluepro pointer" @click="amountProportionHandle">
              修改金额占比
            </div>
          </div>
          <div
            class="div_pd border checkbox mgT5 hgt105 scroll_x_h"
          >
            <div v-for="item in goods_list" :key="item.id">
              <el-checkbox
                v-model="item.is_check"
                :disabled="!isEdit ||isFieldEdit(item.id,'2')"
                class="checkboxItem"
                @change="handleCheckChange(item.is_check, item)"
              >{{ item.goods_name }}</el-checkbox>
            </div>
          </div>
          <div class="mgT10">
            <div class="fS13 fontW col6">推荐理由</div>
            <el-input
              v-model="formdata.remark"
              :disabled="!isEdit || (Boolean(index) || isFieldEdit('remark','1'))"
              :rows="5"
              maxlength="600"
              type="textarea"
              show-word-limit
              class="mgT5"
              placeholder="请输入推荐理由"
              @blur="remarkBlur"
            />
          </div>
        </div>
      </div>
      <!-- 表格 -->
      <div v-loading="tableLoading">
        <SettlementDetails
          ref="SettlementDetails"
          :field-conf="fieldConf"
          :settlement-list="settlementList"
          :project-type="projectType"
          :tabs-item="tabsItem"
          :active-name="activeName"
          :tax-rate-list="taxRateList"
          :base-info="baseInfo"
          :status="formdata.status"
          :is-edit="isEdit"
          :drawer-type="addOrChange || drawerType"
          :service-content-list="serviceContentList"
          :celeb-kol-pickpool-id="celebKolPickpoolId"
          :standard-currency="standardCurrency"
          :change-obj="changeObj&&changeObj['work_settlement_field']"
          @sum="sumHandle"
          @sendForm="sendFormHandle"
        />
      </div>
    </div>

    <!-- 金额占比 -->
    <el-dialog
      :visible.sync="dialogAmountProportionVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择推广商品"
      top="5vh"
      class="kol_home"
      width="35%"
    >
      <div>
        <el-table :data="isCheckList" border style="width: 100%">
          <el-table-column prop="goods_name" label="推广商品名称" />
          <el-table-column prop="avg_cost_rate" label="金额占比" width="150">
            <template slot-scope="scope">
              <div class="flex_start_center">
                <el-input-number
                  v-model.trim="scope.row.avg_cost_rate"
                  :min="0"
                  :max="100"
                  :precision="0"
                  :controls="false"
                  clearable
                  style="width:83%"
                  class="filter-item w100 inputNum inputRate"
                  placeholder="请填写"
                />
                <div class="percentagesign">%</div>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div slot="footer" class="dialog-footer">
        <span>
          <el-button
            @click="dialogAmountProportionVisible = false"
          >取 消</el-button>
          <el-button
            type="primary"
            @click="amountProportionDigHandle"
          >确定</el-button>
        </span>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { deepClone, handleInput } from '@/utils'
import SettlementDetails from './SettlementDetails'
import Apis from '@/api/commonPage/commonList.js'
import RedPersonInformationCom from './RedPersonInformationCom'
import { number_format } from '@/utils/index'
import {
  GetContentLabelList,
  GetCooperationTypeTree
} from '@/api/kolPurchase/Promotionplan'
export default {
  components: {
    SettlementDetails,
    RedPersonInformationCom
  },
  props: {
    // 方案类型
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
    // 标签信息
    tabsItem: {
      type: Object,
      default: () => {}
    },
    // 表单数据
    formData: {
      type: Object,
      default: () => {}
    },
    // 商品数据
    goodsList: {
      type: Array,
      default: () => []
    },
    // 对比商品数据
    oldGoodsListList: {
      type: Array,
      default: () => []
    },
    // 计算明细行数据
    settlementList: {
      type: Array,
      default: () => []
    },
    // 计算明细--税率
    taxRateList: {
      type: Array,
      default: () => []
    },
    // 头部信息
    headerDetailObj: {
      type: Object,
      default: () => {}
    },
    changeObj: {
      type: Object,
      default: () => {}
    },
    // 当前选中标签
    activeName: {
      type: String,
      default: ''
    },
    // 推荐理由
    localRemark: {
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

    // 标签下标 --用于处理推荐理由
    index: {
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
      default: true
    },
    // 当前选中标签
    addOrChange: {
      type: String,
      default: ''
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
      isCheckList: [],
      dialogAmountProportionVisible: false,
      rules: {
        purchase_type_value: [
          {
            required: true,
            message: '请选择采购方式',
            trigger: ['blur', 'change']
          }
        ],
        platform_type_value: [
          {
            required: true,
            message: '请选择是否走平台',
            trigger: ['blur', 'change']
          }
        ],
        purpose_type_values: [
          {
            required: true,
            message: '请选择合作目的',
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
        cooperation_type_value: [
          {
            required: true,
            message: '请选择内容形式',
            trigger: ['blur', 'change']
          }
        ],
        has_link: [
          {
            required: true,
            message: '请选择挂链形式',
            trigger: ['blur', 'change']
          }
        ],
        publish_definition_value: [
          {
            required: true,
            message: '请选择发布阶段',
            trigger: ['blur', 'change']
          }
        ],
        video_auth_type_value: [
          {
            required: true,
            message: '请选择视频授权',
            trigger: ['blur', 'change']
          }
        ],
        commission_rate: [
          {
            required: true,
            message: '请输入佣金比例',
            trigger: ['blur', 'change']
          }
        ],
        promote_product_id: [
          {
            required: true,
            message: '请选择带货商品',
            trigger: ['blur', 'change']
          }
        ],
        publish_time: [
          {
            required: true,
            message: '请选择预计发布时间',
            trigger: ['blur', 'change']
          }
        ]
      },
      checkList: [],
      formdata: {
        purpose_type_values: [],
        promote_type: [],
        cooperation_type_value: [],
        // 删除数组
        delete_goods_ids: [],
        promote_content_angle_list: [],
        status: 1
      },
      cooperationTypeTree: [],
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children'
      },
      defaultTypeProps: {
        value: 'value',
        label: 'name',
        children: 'children',
        checkStrictly: true
      },
      publishDefinition: [],
      goods_list: [],
      tableValidate: false,
      contentAngleOptions: []
    }
  },
  computed: {
    // 清除表单验证
    isHasLink() {
      const arr = [1, 3, 4]
      return arr.includes(this.formdata.has_link)
    },

    // 是否可编辑
    isFieldEdit() {
      return function(value, type) {
        if (!this.changeObj || Object.keys(this.changeObj).length === 0) {
          return false
        }

        const fieldMap = {
          '1': 'work_field',
          '2': 'work_product_field'
        }

        const fieldName = fieldMap[type]

        if (fieldName) {
          const list = this.changeObj[fieldName]
          return !list.includes(value)
        }

        return true
      }
    }
  },
  watch: {
    // form表单数据处理
    formData: {
      handler(newValue, oldValue) {
        // 避免重复覆盖
        if (newValue && this.activeName === this.tabsItem.indexes && !this.formdata.isDealWith) {
          this.processFormData(newValue)
          // 详情获取下拉数据
          newValue.project_id && this.GetContentAngleListFn(0, newValue.project_id)
        }
      },
      deep: true,
      immediate: true
    },

    // 商品展示处理
    goodsList: {
      handler(newValue) {
        // 新增的时候的备注处理
        this.localRemark && this.$set(this.formdata, 'remark', this.localRemark)
        if (
          newValue &&
          this.activeName === this.tabsItem.indexes &&
          this.goods_list.length === 0
        ) {
          this.processListData(newValue)
        }
      },
      deep: true,
      immediate: true
    },

    // 合作形式处理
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
    // 获取内容形式树形结构
    this.GetTree()
    // 新增获取下拉数据
    if (this.$route.query.id) {
      this.GetContentAngleListFn(0, this.$route.query.id)
    }
  },
  methods: {
    deepClone,
    handleInput,
    number_format,

    GetTree() {
      GetCooperationTypeTree().then((response) => {
        if (+response.data.res_status_code === 0) {
          this.cooperationTypeTree = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 处理表单数据
    processFormData(newValue) {
      // 检查 newValue 是否为空对象
      if (Object.keys(newValue).length === 0) {
        return
      }
      // 深拷贝 this.formData，避免直接修改原始数据
      const obj = deepClone(this.formData)

      // 处理 purpose_type_values 字段
      const numberArray = obj.purpose_type_values ? obj.purpose_type_values.split(',').map(Number) : []
      obj.purpose_type_values = numberArray

      // 处理 daihuo_goods 字段
      obj.promote_product_id = obj.daihuo_goods && obj.daihuo_goods.product_id
      // 处理佣金比例
      obj.commission_rate = obj.commission_rate ? obj.commission_rate * 100 : obj.commission_rate

      // 处理合作形式
      if (typeof obj.promote_type === 'string' && this.promoteTypeTree.length > 0) {
        // 调用 findParentById 方法找到对应的父节点
        obj.promote_type = this.findParentById(
          this.promoteTypeTree,
          obj.promote_type
        )
      }

      // 处理内容形式
      if ((obj.cooperation_type_value !== null && obj.cooperation_type_value !== '') && this.cooperationTypeTree.length > 0) {
        // 使用新的findNodePath方法查找节点路径
        const path = this.findNodePath(
          this.cooperationTypeTree,
          String(obj.cooperation_type_value)
        )
        obj.cooperation_type_value = path || [String(obj.cooperation_type_value)]
      }

      this.localRemark && this.$set(obj, 'remark', this.localRemark)

      // 详情处理千位符，推广金额含税 ，返利
      obj.cost = obj.cost ? number_format(obj.cost) : obj.cost
      obj.rebate = obj.rebate ? number_format(obj.rebate) : obj.rebate

      // 更新 formdata
      this.$set(this, 'formdata', obj)
      // 清除表单验证
      this.$nextTick(() => {
        this.$refs['formSlots'] && this.$refs['formSlots'].clearValidate()
      })
    },

    // 处理商品数据
    processListData(newValue) {
      if (newValue.length > 0) {
        //  详情会显出了
        const list = deepClone(newValue)
        this.$set(this, 'goods_list', list)
        // 查看一下商品列表数据
        if (this.goods_list) {
          // // 推广方案商品仅有一个时，自动勾选
          if (this.goods_list.length === 1) {
            this.goods_list[0].is_check = true
            this.goods_list[0].avg_cost_rate = 100
            this.isCheckList = this.goods_list
          } else {
            this.isCheckList = this.goods_list.filter((v) => v.is_check)
            this.isCheckList.forEach((v) => {
              v.avg_cost_rate = v.avg_cost_rate * 100
            })
          }
        }
      }
    },

    // 级联数据处理，根据最后一级数据 获取选中数组['qt_qt'] -----> ['qt','qt_qt']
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

    // 查找节点路径，支持选中任意层级节点
    findNodePath(nodes, targetValue) {
      const search = (currentNodes, target, path = []) => {
        for (const node of currentNodes) {
          // 检查当前节点是否匹配
          if (node.value === target) {
            return [...path, node.value]
          }
          // 如果有子节点，继续搜索
          if (node.children) {
            const result = search(node.children, target, [...path, node.value])
            if (result) {
              return result
            }
          }
        }
        return null
      }
      return search(nodes, targetValue)
    },

    /**
     * @description: 获取发货阶段
     */
    publishDefinitionFn(promote_project_id) {
      const queryData = {
        module: 'celeb',
        params: {
          DocModel: 'PromotionPlanModule',
          Query: {
            promote_project_id,
            platform_code: this.tabsItem.celeb_plateform_code
          },
          queryName: 'KolPromotePlanDropDownList'
        }
      }
      Apis.GetList(queryData).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.publishDefinition = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 商品勾选方法
    handleCheckChange(val, item) {
      if (val) {
        this.updateCheckList()
        return
      }

      if (this.shouldConfirmUncheck(item)) {
        this.confirmUncheck(item)
      } else {
        this.updateCheckList()
      }
    },

    // 带货商品存在 && 带货商品值 === 将要取消勾选的值
    shouldConfirmUncheck(item) {
      return (
        this.formdata.promote_product_id &&
        this.formdata.promote_product_id === item.product_id
      )
    },

    // 提示用户取消勾选会清空数据
    confirmUncheck(item) {
      this.$confirm('取消该勾选后会清空带货商品选择，确认取消吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.formdata.promote_product_id = ''
          item.is_check = false
          this.updateCheckList()
        })
        .catch(() => {
          item.is_check = true
        })
    },

    // 勾选变动后，重新计算金额占比
    updateCheckList() {
      this.isCheckList = this.allocateRates()
    },

    // 金额占比处理方法
    allocateRates() {
      const list = this.goods_list.filter((v) => v.is_check)
      const length = list.length
      if (length === 0) return list // 防止除以零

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

    // 必填校验
    validateAll() {
      return Promise.all([
        this.$refs.SettlementDetails.slotsFormValidate(),
        this.validateForm()

      ])
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    validateForm() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
          if (!valid) {
            reject(new Error('表单校验失败'))
            return
          }

          // 检查佣金开票是否有效
          if (!this.validateCommission()) {
            return
          }

          // 检查是否选择推广商品
          if (!this.validatePromotionSelection()) {
            return
          }

          // 校验表格
          if (this.tableValidate && !this.validatePlatformType()) {
            return
          }

          // 如果所有校验通过，处理表单数据
          const obj = this.processFormDataHandle()
          this.$emit('sendForm', { ...obj })
          resolve(true)
        })
      })
    },

    // 校验佣金比例
    validateCommission() {
      if (this.formdata.commission_is_invoice && !this.formdata.commission_rate) {
        this.$message.warning('已勾选佣金开票，佣金比例不能为0')
        return false
      }
      return true
    },

    // 校验是否选择推广商品
    validatePromotionSelection() {
      if (this.isCheckList.length === 0) {
        this.$message.warning('请选择推广商品')
        return false
      }
      return true
    },

    // 校验平台类型
    validatePlatformType() {
      const platformType = this.formdata.settlement_list.some(
        (v) => v.goods_no === 'JCWL24002709'
      )

      if (this.formdata.platform_type_value === 0 && platformType) {
        this.$message.warning('走平台时不可以选择代理型(素人)')
        return false
      }
      return true
    },

    // 处理表单数据
    processFormDataHandle() {
      const obj = deepClone(this.formdata)

      obj.celebrity_id = this.headerDetailObj.id
      obj.celebrity_platform_id = this.tabsItem.celebrity_platform_id

      // 处理表单数据
      this.processFormDataEmfn(obj)

      // 处理内容标签
      this.contentFormDataEmfn(obj)

      // 处理商品数组
      const list = deepClone(this.isCheckList)
      list.forEach((v) => (v.avg_cost_rate = v.avg_cost_rate / 100))
      obj.goods_list = list

      const ids = obj.goods_list.map((v) => v.product_id)

      if (this.oldGoodsListList) {
        const oalIds = this.oldGoodsListList.map((v) => v.product_id)
        const filterList = oalIds.filter((v) => !ids.includes(v))
        obj.delete_goods_ids = filterList
      } else {
        obj.delete_goods_ids = []
      }
      return obj
    },

    // 处理内容标签数据
    contentFormDataEmfn(obj) {
      // 处理内容标签，循环obj中字段名包含content_label_的值，如果值为数字，则将值赋给content_label_ids
      const content_label_ids = []
      Object.keys(obj).forEach(key => {
        if (key.includes('content_label_')) {
          if (typeof obj[key] === 'number') {
            content_label_ids.push(obj[key])
          }
        }
      })
      obj.promote_content_angle_list = content_label_ids
    },

    // 结算明细保存数据获取
    sendFormHandle(data) {
      this.$set(this.formdata, 'settlement_list', data.detail_list)
      // 确保两个数组都存在，如果不存在则使用空数组作为默认值
      const existingIds = this.formdata.delete_settlement_ids || []
      const newIds = data.delete_settlement_ids || []

      // 使用扩展运算符合并数组
      const mergedIds = [...existingIds, ...newIds]
      this.$set(this.formdata, 'delete_settlement_ids', mergedIds)

      this.tableValidate = true
    },

    // 结算明细表的处理
    sumHandle(data) {
      this.$set(this.formdata, 'cost', data)
      this.formdata.cost = data
    },

    // 占比弹框
    amountProportionHandle() {
      if (this.isCheckList.length === 0) {
        return this.$message.warning('请先选择推广商品')
      }
      this.dialogAmountProportionVisible = true
    },

    // 金额占比确认弹框，合计需要等于100
    amountProportionDigHandle() {
      const totalRate = this.isCheckList.reduce((acc, item) => acc + parseInt(item.avg_cost_rate, 10), 0)

      if (totalRate === 100) {
        this.dialogAmountProportionVisible = false
      } else {
        this.$message.warning('金额占比总计需要等于100，请核对')
      }
    },

    // 变更平台
    changePlatform() {
      this.$emit('changePlatform')
    },

    // 获取结算数据--用于变更平台操作
    getSettlementList() {
      const data = this.$refs.SettlementDetails && this.$refs.SettlementDetails.formdata
      const obj = deepClone(this.formdata)

      // 处理表单数据
      this.processFormDataEmfn(obj)

      // 结算明细赋值
      this.assignSettlementDetails(data, obj)

      // 商品赋值
      this.assignGoodsList(obj)

      // 清除不需要的字段值
      this.clearFields(obj)

      return obj
    },

    processFormDataEmfn(obj) {
      if (Array.isArray(obj.purpose_type_values)) {
        obj.purpose_type_values = obj.purpose_type_values.join(',')
      }

      // 合作形式
      if (Array.isArray(obj.promote_type)) {
        obj.promote_type = obj.promote_type[obj.promote_type.length - 1]
      }

      // 内容形式
      if (Array.isArray(obj.cooperation_type_value)) {
        obj.cooperation_type_value = obj.cooperation_type_value[obj.cooperation_type_value.length - 1]
      }

      obj.commission_rate = obj.commission_rate ? obj.commission_rate / 100 : undefined
    },

    assignSettlementDetails(data, obj) {
      if (data && data.detail_list.length > 0) {
        const ids = data.detail_list.map(element => element.id).filter(id => id)
        obj.delete_settlement_ids = [...(obj.delete_settlement_ids || []), ...ids]
        this.$set(obj, 'delete_settlement_ids', obj.delete_settlement_ids)
      }
    },

    assignGoodsList(obj) {
      obj.goods_list = this.goods_list.map(v => ({
        ...v,
        avg_cost_rate: v.avg_cost_rate ? v.avg_cost_rate / 100 : v.avg_cost_rate
      }))
      this.$set(obj, 'goods_list', obj.goods_list)
    },

    clearFields(obj) {
      if (obj.publish_definition_value) {
        obj.publish_definition_value = ''
      }
      if (obj.cost) {
        obj.cost = ''
      }
    },

    // 推荐理由
    remarkBlur() {
      if (this.formdata.remark) {
        this.$emit('update-remark', this.formdata.remark)
      }
    },

    // 输入框处理
    firstFormData() {
      const obj = deepClone(this.formdata)
      // 处理表单数据
      this.processFormDataEmfn(obj)

      // 商品赋值
      this.assignGoodsList(obj)

      // 清除不需要的字段值
      this.clearFields(obj)
      obj.id = 0
      obj.status = 1
      obj.status_name = '草稿'
      this.$emit('update-first-form', obj)
    },

    // 内容标签处理
    GetContentAngleListFn(mapping_type, id) {
      const params = {
        id,
        mapping_type
      }
      GetContentLabelList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          mapping_type ? this.detailContentHandle(res.data.res_content) : this.contentSelectHandle(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 详情数据处理
    detailContentHandle(data) {
      if (!data || !Array.isArray(data)) return
      const arr = this.baseInfo.celeb_promote_content_angle_type.map(v => v.name)
      // 定义角度映射关系
      const angleMap = {}
      if (arr && arr.length > 0) {
        arr.forEach((item, index) => {
          angleMap[index] = item
        })
      } else {
        angleMap[0] = '人群'
        angleMap[1] = '场景'
        angleMap[2] = '心智'
        angleMap[3] = '痛点'
      }

      // 遍历详情数据
      data.forEach(item => {
        const groupLabel = angleMap[item.content_angle]
        if (groupLabel) {
          // 在contentAngleOptions中找到对应的组
          const group = this.contentAngleOptions.find(g => g.label === groupLabel)
          if (group) {
            // 在组内找到对应的选项
            const option = group.options.find(opt => opt.label === item.label_name)
            if (option) {
              // 设置对应字段的值
              this.$set(this.formdata, 'content_label_' + groupLabel, option.value)
            }
          }
        }
      })
    },

    // 下拉数据处理
    contentSelectHandle(data) {
      const lists = data || []
      const arr = this.baseInfo.celeb_promote_content_angle_type.map(v => v.name)
      // 定义角度映射关系
      let angleMap = {}
      if (arr && arr.length > 0) {
        angleMap = arr.map(item => ({
          label: item,
          options: []
        }))
      } else {
        angleMap = {
          0: { label: '人群', options: [] },
          1: { label: '场景', options: [] },
          2: { label: '心智', options: [] },
          3: { label: '痛点', options: [] }
        }
      }

      // 按content_angle分组
      lists.forEach(item => {
        const angle = angleMap[item.content_angle]
        if (angle) {
          angle.options.push({
            value: item.id,
            label: item.label_name,
            mapping_id: item.mapping_id,
            mapping_type: item.mapping_type
          })
        }
      })

      // 转换为下拉选项格式
      const dropdownOptions = Object.values(angleMap).map(item => ({
        label: item.label,
        options: item.options
      }))

      // 使用处理后的数据
      this.contentAngleOptions = dropdownOptions
      this.formdata.id && this.GetContentAngleListFn(1, this.formdata.id)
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

/deep/.el-input-group__append, .el-input-group__prepend{
  padding: 0 10px;
}

.container{
  overflow-y: auto;
  max-height: calc(100vh - 300px);
}
.checkboxItem {
  /deep/.el-checkbox__input.is-disabled + span.el-checkbox__label{
    color: #606266;
  }
}
.kol_select{
  /deep/.el-tag.el-tag--info{
    color: #606266;
  }
}
</style>
