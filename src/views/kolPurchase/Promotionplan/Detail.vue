<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/PromotionPlanModule"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 10"
          icon="el-icon-delete"
          @click.native="handleCancel('shutDown')"
        >作废</el-dropdown-item>
        <el-dropdown-item
          v-if="formdata.status === 10"
          icon="el-icon-circle-close"
          @click.native="handleCancel('close')"
        >关闭</el-dropdown-item>
      </template>
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="120px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="申请单号" prop="project_no">
                <el-input
                  v-model.trim="formdata.project_no"
                  disabled
                  class="filter-item w100"
                  clearable
                  placeholder="待生成"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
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
            <el-col :span="6">
              <el-form-item label="单据类型" prop="project_type">
                <el-select
                  v-model="formdata.project_type"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                >
                  <el-option v-for="item in pickStatusList" :key="item.value" :label="item.name" :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="负责人" prop="leader_user_name">
                <el-input
                  v-model.trim="formdata.leader_user_name"
                  disabled
                  class="filter-item w100"
                  clearable
                  placeholder="请输入"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="推广方案名称" prop="project_name">
                <el-input v-model.trim="formdata.project_name" clearable class="filter-item w100" placeholder="请输入" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_code">
                <el-select
                  v-model="formdata.brand_code"
                  :disabled="deleteIdList.length > 0"
                  filterable
                  clearable
                  placeholder="请选择"
                  style="width: 100%"
                  class="filter-item w100"
                  @change="handleChangeBrandCode($event)"
                >
                  <el-option
                    v-for="item in brandCodeList"
                    :key="item.brand_code"
                    :label="item.brand_name"
                    :value="item.brand_code"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="公司主体" prop="company_archive_name">
                <el-select
                  v-model="formdata.company_archive_name"
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  :disabled="flagType !== 1"
                  placeholder="请选择"
                  filterable
                  @change="changeCompany"
                >
                  <el-option
                    v-for="item in subjectOrCustomersList"
                    :key="item.pay_company_name"
                    :label="item.pay_company_name"
                    :value="item.pay_company_name"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-row :gutter="10">
                <el-col :span="12">
                  <el-form-item label="推广开始时间" prop="promote_time">
                    <el-date-picker
                      v-model="formdata.promote_time"
                      :picker-options="pickerOptionsStart"
                      value-format="yyyy-MM-dd"
                      type="date"
                      class="filter-item"
                      style="width: 100%"
                      placeholder="推广开始时间"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="推广结束时间" prop="promote_time_end">
                    <el-date-picker
                      v-model="formdata.promote_time_end"
                      :picker-options="pickerOptionsEnd"
                      value-format="yyyy-MM-dd"
                      type="date"
                      style="width: 100%"
                      class="filter-item"
                      placeholder="推广结束时间"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="10">
                <el-col :span="12">
                  <el-form-item
                    :rules="formdata.project_type !== '2'
                      ? [{ required: false }]
                      : rules.cost
                    "
                    label="方案目标花费"
                    prop="cost"
                  >
                    <el-input
                      v-model.trim="formdata.cost"
                      clearable
                      class="filter-item w100"
                      placeholder="请输入"
                      @input="
                        (value) => (formdata.cost = handleInput(value, 2))
                      "
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item
                    :rules="formdata.project_type !== '2'
                      ? [{ required: false }]
                      : rules.target_cooperation_num
                    "
                    label="目标合作数"
                    prop="target_cooperation_num"
                  >
                    <el-input
                      v-model.trim="formdata.target_cooperation_num"
                      clearable
                      class="filter-item w100"
                      placeholder="请输入"
                      @input="
                        (value) =>
                          (formdata.target_cooperation_num = handleInput(
                            value,
                            0
                          ))
                      "
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-form-item label="方案描述" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  type="textarea"
                  clearable
                  class="filter-item w100"
                  maxlength="250"
                  show-word-limit
                  placeholder="请填写"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                :rules="formdata.project_type === '1'
                  ? [{ required: false }]
                  : rules.goodsNameList
                "
                prop="goodsNameList"
                class="error_left"
                label-width="10"
              >
                <span slot="label">
                  <span>推广商品</span>
                </span>
                <div>
                  <span>(已选择{{ formdata.goodsNameList.length }}件商品)</span>
                  <span
                    v-if="+flagType < 3"
                    style="color: #6292d8; cursor: pointer; text-align: center"
                    @click="selectProductHandle"
                  >选择商品</span>
                </div>
                <div class="promotionBox clearfix">
                  <div v-for="(item, index) in formdata.goodsNameList" :key="item.product_id" class="boxitem">
                    <span>{{ item.alias }}</span>
                    <span v-if="+flagType < 3" class="xdelete" @click="handleDeleteX(index, item.product_id)">X</span>
                  </div>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="币种" prop="standard_currency ">
                <el-select
                  v-model="formdata.standard_currency"
                  placeholder="请选择"
                  filterable
                  disabled
                  class="filter-item"
                  style="width: 100%"
                  clearable
                >
                  <el-option
                    v-for="item in baseInfo.standard_currency"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
              <el-form-item
                :rules="formdata.project_type !== '2'
                  ? [{ required: false }]
                  : rules.sales_target
                "
                label="销售目标(金额)"
                prop="sales_target"
              >
                <el-input
                  v-model.trim="formdata.sales_target"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                  @input="
                    (value) => (formdata.sales_target = handleInput(value, 2))
                  "
                />
              </el-form-item>
              <el-form-item
                :rules="formdata.project_type !== '2'
                  ? [{ required: false }]
                  : rules.dou_search_target
                "
                label="抖搜目标(次)"
                prop="dou_search_target"
              >
                <el-input
                  v-model.trim="formdata.dou_search_target"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                  @input="
                    (value) =>
                      (formdata.dou_search_target = handleInput(value, 0))
                  "
                />
              </el-form-item>
              <el-form-item
                :rules="formdata.project_type !== '2'
                  ? [{ required: false }]
                  : rules.tao_search_target
                "
                label="其他目标(次)"
                prop="tao_search_target"
              >
                <el-input
                  v-model.trim="formdata.tao_search_target"
                  clearable
                  class="filter-item w100"
                  placeholder="请输入"
                  @input="
                    (value) =>
                      (formdata.tao_search_target = handleInput(value, 0))
                  "
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template v-if="formdata.project_type === '2'" slot="tableItemsSlots">
        <el-tabs v-model.trim="activeName" @tab-click="handleTabClick">
          <el-tab-pane label="推广计划" name="promotionPlan">
            <el-button
              v-if="+flagType < 3"
              class="filter-item hasIcon-btn"
              round
              size="mini"
              type="default"
              icon="el-icon-plus"
              @click="handleUpload('KolPromotePlanImport')"
            >导入</el-button>
            <div v-for="(item, index) in importList" :key="index" class="mg_bom_10">
              <el-row class="mg_bom_10">
                <el-row>
                  <el-col :span="14">
                    <span class="table_name">{{ item.platform }}</span>
                  </el-col>
                  <el-col v-if="+flagType < 3" :span="10" class="text-right">
                    <el-button
                      v-waves
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="deleteHandle(index)"
                    >删除</el-button>
                  </el-col>
                </el-row>
              </el-row>
              <keep-alive>
                <!-- 表格 -->
                <CommonTable
                  v-if="flagType === 3"
                  :list="item.data.rows"
                  :total="0"
                  :field-conf="item.data.field_conf"
                  height="30vh"
                />

                <CommonTable v-else :list="item.data.rows" :total="0" :field-conf="item.data.field_conf" height="30vh">
                  <!-- 插槽：处理，动态字段，没有固定的字段 -->
                  <template
                    v-for="(val, idx) in item.data.field_conf.field_list"
                    :slot="val.field_code"
                    slot-scope="scope"
                  >
                    <div :key="idx">
                      <span v-if="scope.row[val.field_code] === '-'">-</span>
                      <span v-else-if="scope.row.date_stage === '预算'">{{ scope.row[val.field_code] }}</span>
                      <el-input
                        v-else-if="['投放目的', '内容方向'].includes(scope.row.date_stage)"
                        v-model="scope.row[val.field_code]"
                        type="textarea"
                        maxlength="500"
                        show-word-limit
                      />
                      <el-input-number
                        v-else-if="val.field_code === 'price'"
                        v-model="scope.row[val.field_code]"
                        :precision="2"
                        :controls="false"
                        :min="0"
                        @input="handleTableInput(scope.row, index, scope.index)"
                      />
                      <el-input-number
                        v-else
                        v-model="scope.row[val.field_code]"
                        :precision="0"
                        :min="0"
                        :controls="false"
                        @input="handleTableInput(scope.row, index, scope.index)"
                      />
                    </div>
                  </template>
                </CommonTable>
              </keep-alive>
            </div>
          </el-tab-pane>
          <el-tab-pane label="人员指标" name="personnelIndicators">
            <el-row v-if="+flagType < 3" class="mg_bom_10">
              <el-row>
                <el-col :span="14">
                  <el-button
                    class="filter-item hasIcon-btn"
                    round
                    size="mini"
                    type="default"
                    icon="el-icon-plus"
                    @click="handleUpload('KolPersonnelIndexImport')"
                  >导入</el-button>
                </el-col>
                <el-col :span="10" class="text-right">
                  <el-button
                    v-waves
                    class="filter-item hasIcon-btn"
                    round
                    type="default"
                    icon="el-icon-plus"
                    @click="deleteHandle()"
                  >删除</el-button>
                </el-col>
              </el-row>
            </el-row>
            <div v-if="personList.length > 0">
              <CommonTable
                :list="personList"
                :total="0"
                :span-method="objectSpanMethod"
                class="tableSpan"
                field-conf-method="GetPersonnelndicators"
                height="42vh"
              />
            </div>
          </el-tab-pane>
          <!-- 内容标签 -->
          <el-tab-pane label="内容标签" name="contentTags">
            <el-row v-if="+flagType < 3" class="mg_bom_10">
              <el-col :span="10">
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
                >添加</el-button>
              </el-col>
            </el-row>
            <div>
              <el-form ref="tableSlots" :model="contentFormdata" :show-message="false" :rules="rules" label-width="0px">
                <CommonTable
                  :list="contentFormdata.ContentLabelList"
                  :total="0"
                  :selection="flagType !== 3"
                  :select-init="selectInit"
                  class="tableSpan"
                  field-conf-method="GetContentTags"
                  height="42vh"
                  @getSelectionData="getSelectionData"
                >
                  <template slot="content_angle" slot-scope="scope">
                    <span v-if="flagType === 3">{{
                      scope.row.content_angle_name
                    }}</span>
                    <el-form-item v-else :prop="'ContentLabelList.' + scope.index + '.content_angle'" :rules="rules.content_angle">
                      <el-select
                        v-model="scope.row.content_angle"
                        filterable
                        clearable
                        placeholder="请选择"
                        :disabled="Boolean(scope.row.id)"
                        style="width: 100%"
                        class="filter-item w100"
                      >
                        <el-option
                          v-for="item in baseInfo.celeb_promote_content_angle_type"
                          :key="+item.value"
                          :label="item.name"
                          :value="+item.value"
                        />
                      </el-select>
                    </el-form-item>
                  </template>
                  <template slot="label_name" slot-scope="scope">
                    <span v-if="flagType === 3">{{
                      scope.row.label_name
                    }}</span>
                    <el-form-item v-else :prop="'ContentLabelList.' + scope.index + '.label_name'" :rules="rules.label_name">
                      <el-input
                        v-model="scope.row.label_name"
                        v-trim
                        class="text-right w100"
                        size="mini"
                        type="textarea"
                        maxlength="200"
                        placeholder="请输入"
                        clearable
                        autosize
                      />
                    </el-form-item>
                  </template>
                  <template slot="remark" slot-scope="scope">
                    <span v-if="flagType === 3">{{
                      scope.row.remark
                    }}</span>
                    <el-form-item v-else :prop="'ContentLabelList.' + scope.index + '.remark'" :rules="rules.remark">
                      <el-input
                        v-model="scope.row.remark"
                        v-trim
                        class="text-right w100"
                        size="mini"
                        type="textarea"
                        maxlength="200"
                        placeholder="请输入"
                        clearable
                        autosize
                      />
                    </el-form-item>
                  </template>
                </CommonTable>
              </el-form>
            </div>
          </el-tab-pane>
        </el-tabs>
      </template>
    </CommonPage>
    <!-- 选择商品 -->
    <SelectProduct
      ref="SelectProduct"
      :brand-code="formdata.brand_code"
      :brand-name="brandName"
      @select="selectProuductHandle"
    />
    <!-- 导入模态框 -->
    <UploadTemplate ref="uploadTemplate" :template-code="templateCode" @submitFile="submitFile" />
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import Api from '@/api/platformRecharge/index'
import { handleInput, deepClone } from '@/utils'
import { GetBaseData } from '@/api/common'
import commonMixin from '@/utils/mixins/commonMixin.js'
import {
  ImportPersonnelIndex,
  ImportPromotePlan,
  GetPersonnelIndexList,
  GetPromotePlanList,
  StatusChanges,
  GetContentLabelList
} from '@/api/kolPurchase/Promotionplan'
import {
  GetPromoteUseProductList
} from '@/api/kolPurchase/PromotionplanDetail'
import SelectProduct from '@/views/kolPurchase/components/SelectProduct' // 客商
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    SelectProduct,
    UploadTemplate,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        project_type: '2',
        goodsNameList: [],
        product_id_list: '',
        wdt_spec_no_list: '',
        goods_name_list: '',
        cost: '',
        target_cooperation_num: '',
        company_archive_name: '',
        sales_target: '',
        dou_search_target: '',
        tao_search_target: '',
        ContentLabelList: []
      },
      subjectOrCustomersList: [],
      templateCode: '',
      departmentList: [],
      brandCodeList: [], // 品牌列表
      baseInfo: {},
      activeName: 'promotionPlan',
      rules: {
        project_type: [
          {
            required: true,
            message: '请选择单据类型',
            trigger: ['blur', 'change']
          }
        ],
        leader_user_name: [
          {
            required: true,
            message: '请输入负责人',
            trigger: ['blur', 'change']
          }
        ],
        project_name: [
          {
            required: true,
            message: '请输入推广方案名称',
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
        promote_time: [
          {
            required: true,
            message: '请选择推广开始时间',
            trigger: ['blur', 'change']
          }
        ],
        promote_time_end: [
          {
            required: true,
            message: '请选择推广结束时间',
            trigger: ['blur', 'change']
          }
        ],
        goodsNameList: [
          {
            required: true,
            message: '请选择推广商品',
            trigger: ['blur', 'change']
          }
        ],
        sales_target: [
          {
            required: true,
            message: '请输入销售目标',
            trigger: ['blur', 'change']
          }
        ],
        cost: [
          {
            required: true,
            message: '请输入方案目标花费',
            trigger: ['blur', 'change']
          }
        ],
        target_cooperation_num: [
          {
            required: true,
            message: '请输入目标合作数',
            trigger: ['blur', 'change']
          }
        ],
        dou_search_target: [
          {
            required: true,
            message: '请输入抖搜目标',
            trigger: ['blur', 'change']
          }
        ],
        content_angle: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ],
        label_name: [
          {
            required: true,
            message: '',
            trigger: ['blur', 'change']
          }
        ]
      },
      pickStatusList: [],
      docModel: 'PromotionPlanModule',
      flagType: +this.$route.query.type,
      brandName: '',
      importList: [],
      pickerOptionsStart: {
        disabledDate: (time) => {
          const endDateVal = this.formdata.promote_time_end
          if (endDateVal) {
            return (
              time.getTime() > new Date(endDateVal).getTime()
            )
          }
        }
      },
      pickerOptionsEnd: {
        disabledDate: (time) => {
          const today = new Date(new Date().setHours(0, 0, 0, 0)) // 今天，时间清零
          let beginDateVal = this.formdata.promote_time

          if (beginDateVal) {
            beginDateVal = new Date(beginDateVal)
            // 禁用所有早于开始日期或今天之前的日期，但允许选择与开始日期相同的日期
            return time.getTime() < Math.max(beginDateVal.setHours(0, 0, 0, 0), today.getTime())
          } else {
            // 如果没有开始日期，只禁用今天之前的日期
            return time.getTime() < today.getTime()
          }
        }
      },
      list: [],
      personList: [],
      contentFormdata: {
        ContentLabelList: []
      },
      field_conf: {},
      total: 0,
      mergeArr: ['platform', 'exec_user_name', 'budget'],
      mergeObj: [],
      deleteIdList: [],
      isShowOperate: false,
      multipleSelection: [] // 用于内容标签的多选
    }
  },
  created() {
    this.getInfo()
    // 执行人处理
    const { userinfo, roles } = this.$store.getters
    if (this.$store.getters.userinfo) {
      this.formdata.leader_user_name = userinfo.login_id
      this.formdata.leader_user_id = userinfo.user_id
    }
    if (userinfo && roles && roles.includes('Media_Manager')) {
      this.isShowOperate = true
    }
    if (this.flagType === 2) {
      this.GetPromoteUseProductListHandle()
    }
  },
  /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - GetPageTurnList() 获取title数据
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
  methods: {
    deepClone,
    handleInput,

    // 输入框
    handleTableInput(row, index, idx) {
      // 输入框变动，重新更新预算列  +  合计行 数据
      // 更新该行合计
      if (idx < 3) return
      // 第一步：生成列对应的totalCount
      const column = this.importList[index].data.field_conf.field_list
      column.forEach((item) => {
        if (item.field_code !== 'total' && item.field_code !== 'date_stage' && item.field_code !== 'price') {
          row[`total_${item.field_code}`] = row.price * row[item.field_code]
        }
      })
      this.calculateTotal(index)
    },

    calculateTotal(index) {
      const { rows: list, field_conf: { field_list: columns }} = this.importList[index].data

      // 列合计
      columns.forEach((column) => {
        const { field_code } = column

        // 跳过不需要计算的字段
        if (['price', 'total', 'date_stage'].includes(field_code)) return

        let total = 0

        // 计算列合计
        list.forEach((row, rowIndex) => {
          if (rowIndex < 3) return // 跳过前3行
          const value = row[`total_${field_code}`]
          if (typeof value === 'number') {
            total += value
          }
        })

        // 将合计值转换为“万”单位，并更新到第3行
        if (total > 0) {
          list[2][field_code] = `${(total / 10000).toFixed(2)}万`
        }
      })

      // 行合计
      list.forEach((row, rowIndex) => {
        if (rowIndex < 2) return // 跳过前2行

        let rowTotal = 0

        // 计算行合计
        Object.keys(row).forEach((key) => {
          if (key !== 'total' && key !== 'date_stage' && key !== 'price') {
            if (rowIndex === 2) {
              // 第3行的字段值需要去掉“万”并转换为数字
              const value = parseFloat(row[key].replace('万', ''))
              if (!isNaN(value)) {
                rowTotal += value * 10000
              }
            } else {
              // 其他行的字段值直接累加
              const value = row[`total_${key}`]
              if (typeof value === 'number') {
                rowTotal += value
              }
            }
          }
        })

        // 将行合计值转换为“万”单位
        row.total = `${(rowTotal / 10000).toFixed(2)}万`
      })
    },

    // 主体公司带出币种
    changeCompany(val) {
      this.subjectOrCustomersList.forEach((item) => {
        if (item.pay_company_name === val) {
          this.formdata.standard_currency = item.standard_currency
          this.formdata.biz_customer_id = item.biz_customer_id
        }
      })
    },

    // 编辑时判断删除
    GetPromoteUseProductListHandle() {
      const params = {
        projectId: this.$route.query.id
      }
      GetPromoteUseProductList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.deleteIdList = res.data.res_content.map(v => v.product_id)
        }
      })
    },
    integrateData(nameList, specNoList, productIdlist) {
      if (nameList.length > 0 && specNoList.length > 0 && productIdlist.length > 0) {
        const goodsNames = nameList.split(',')
        const wdtSpecNos = specNoList.split(',')
        const productIds = productIdlist.split(',')

        const result = goodsNames.map((goodsName, index) => {
          return {
            product_id: parseInt(productIds[index]), // 将id转换为整数
            wdt_spec_no: wdtSpecNos[index],
            alias: goodsName
          }
        })
        return result
      }
      return []
    },
    getSpanArr(data) {
      this.mergeArr.forEach((key) => {
        let count = 0 // 用来记录需要合并行的起始位置
        this.mergeObj[key] = [] // 记录每一列的合并信息

        data.forEach((item, index) => {
          if (index === 0) {
            // 第一行直接 push 一个 1
            this.mergeObj[key].push(1)
          } else {
            // 根据不同列使用不同的合并条件
            const isMergeConditionMet = (key === 'budget' || key === 'exec_user_name')
              ? (item['exec_user_id'] === data[index - 1]['exec_user_id'] && item['platform'] === data[index - 1]['platform'] && item[key] === data[index - 1][key])
              : (item['platform'] === data[index - 1]['platform'] && item[key] === data[index - 1][key])
            if (isMergeConditionMet) {
              this.mergeObj[key][count] += 1
              this.mergeObj[key].push(0)
            } else {
              // 如果当前行和上一行其值不相等
              count = index // 记录当前位置
              this.mergeObj[key].push(1) // 重新push 一个 1
            }
          }
        })
      })
    },
    // 默认接受四个值 { 当前行的值, 当前列的值, 行的下标, 列的下标 }
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 判断列的属性
      if (this.mergeArr.indexOf(column.property) !== -1) {
        // 判断其值是不是为0
        if (!this.mergeObj[column.property]) return
        if (this.mergeObj[column.property][rowIndex]) {
          return [this.mergeObj[column.property][rowIndex], 1]
        } else {
          // 如果为0则为需要合并的行
          return [0, 0]
        }
      }
    },
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 基础数据源
      GetBaseData({
        codetypes:
          'celeb_promote_project_tbl.project_type,currency,celeb_promote_content_angle_type'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const list = response.data.res_content['celeb_promote_project_tbl.project_type']
          // 过滤掉一般推广  value === '0' 的数据
          // 新增this.flagType === 1时过滤掉一般推广value === '0' 的数据
          if (this.flagType === 1) {
            this.pickStatusList = list.filter((item) => item.value !== '0')
          } else {
            this.pickStatusList = list
          }
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 申请部门
      Api.GetCurrentUserDeptList().then((response) => {
        if (response.data.res_status_code === '0') {
          this.departmentList = response.data.res_content
          if (this.departmentList.length === 1) {
            this.$set(
              this.formdata,
              'department_code',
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

      // 获取品牌
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteBrandModule',
        queryName: 'GetCelebPromoteBrandPageList',
        Query: {
          status: 0
        }
      }

      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list } = res
        this.brandCodeList = data_list
      }
    },

    // 品牌切换，获取相应公司主体
    handleChangeBrandCode(brand_code) {
      if (brand_code) {
        this.getCompnayArchiveList(brand_code)
        this.brandCodeList.forEach((element) => {
          if (element.brand_code === brand_code) {
            // 获取公司主体
            this.$set(this.formdata, 'biz_customer_id', element.biz_customer_id)
            this.$set(this.formdata, 'goodsNameList', [])
            this.brandName = element.brand_name
          }
        })
      } else {
        this.$set(this.formdata, 'company_archive_name', '')
        this.$set(this.formdata, 'biz_customer_id', '')
        this.$set(this.formdata, 'standard_currency', [])
      }
    },

    // 获取公司主体
    async getCompnayArchiveList(brand_code) {
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteBrandModule',
        queryName: 'GetCelebPaycompanyListByBrandCode',
        Query: {
          brand_code
        }
      }

      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list } = res
        this.subjectOrCustomersList = data_list
        // 如果只有一个公司主体，自动赋值，自动带出币种
        if (data_list.length >= 1 && this.flagType === 1) {
          this.formdata.company_archive_name = data_list[0].pay_company_name
          this.formdata.standard_currency = data_list[0].standard_currency
          this.formdata.biz_customer_id = data_list[0].biz_customer_id
        }
      }
    },

    selectProductHandle() {
      if (!this.formdata.brand_code) {
        this.$message.error('请先选择推广品牌')
      } else {
        this.$refs.SelectProduct.handleOpen(this.formdata.goodsNameList)
      }
    },

    /**
     * @description: 导入切换
     */
    handleTabClick() {
    },
    /**
     * @description: 导入
     */
    handleUpload(val) {
      this.templateCode = val
      if (val === 'KolPersonnelIndexImport' && this.personList.length > 0) {
        return this.$message.error('人员指标已存在，无法重复导入')
      }
      this.$refs.uploadTemplate.handleOpen()
    },

    /* @description: 导入确定按钮
     * @param {*} file_path
     * @return {*}
     */
    submitFile(file_path) {
      this.templateCode === 'KolPersonnelIndexImport' ? this.ImportPersonnelIndexHandle(file_path) : this.ImportPromotePlanHandle(file_path)
    },

    // 推广方案导入处理
    ImportPromotePlanHandle(file_path) {
      ImportPromotePlan({ file_path }).then((res) => {
        const content = this.handleImportResponse(res)
        if (content && content.length === 0) return
        const list = deepClone(content)
        if (list) {
          if (this.importList.length > 0) {
            const title = this.checkForDuplicateLabels(list)
            if (title) {
              this.$refs.uploadTemplate.handleChangeSubmitLoading()
              return this.$message.error(`${title}平台推广计划已存在，无法重复导入`)
            } else {
              this.importList = [...this.importList, ...this.processList(list)]
            }
          } else {
            this.importList = this.processList(list)
          }
          this.$refs.uploadTemplate.handleClose()
        }
      })
    },

    // 人员计划导入
    ImportPersonnelIndexHandle(file_path) {
      ImportPersonnelIndex({
        file_path
      }).then((res) => {
        const content = this.handleImportResponse(res)
        if (content && content.length === 0) return
        this.personList = deepClone(content)
        this.$refs.uploadTemplate.handleClose()
        this.getSpanArr(this.personList)
      }).then()
    },

    checkForDuplicateLabels(list) {
      const labels1 = list.map(item => item.platform)
      const labels2 = this.importList.map(item => item.platform)
      const duplicateLabels = labels1.filter(label => labels2.includes(label))
      return duplicateLabels.join(',')
    },

    handleImportResponse(res) {
      const { res_content, res_message, res_status_code } = res.data
      if (res_status_code === '0') {
        return res_content
      } else if (res_status_code === '99999') {
        this.$refs.uploadTemplate.submitErrorCb(res_content)
        return []
      } else {
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
        this.$message.error(res_message)
        return []
      }
    },

    processList(list) {
      list.forEach((item) => {
        // 处理price字段，将字符串0.70万|| 50.00万 等转化为 数字
        if (this.flagType !== 3) {
          item.data.rows.forEach((row) => {
            if (row.price && row.price !== '-') {
              row.price = this.transformPrice(row.price)
            }
          })
        }

        if (item.data.dynamicHeaders) {
          item.data.dynamicHeaders.forEach((val, index) => {
            val.field_code = val.key.includes('file') ? `file${index - 1}` : val.key
            val.field_name = val.title
            val.is_show = 1
            val.is_slot = (['total', 'date_stage'].includes(val.key) || this.flagType === 3) ? 0 : 1
            val.field_width = (val.key === 'price' || val.key === 'total' || val.key === 'date_stage') ? 120 : null
            val.is_fixed_colwidth = (val.key === 'price' || val.key === 'total' || val.key === 'date_stage') ? 1 : 0
            val.text_align = val.key === 'date_stage' ? 'left' : ((val.key === 'price' || val.key === 'total') ? 'right' : 'center')

            // 每一个单元格加上一个总和字段 totalCount[field_code] = row.price * row[field_code]
            item.data.rows.forEach((row, idx) => {
              if (idx > 2 && row.price && ['price', 'total', 'date_stage'].indexOf(val.field_code) === -1) {
                row[`total_${val.field_code}`] = row.price * row[val.field_code]
              }
            })
          })
        }

        // 将row的key值重新排序
        if (item.data.rows) {
          item.data.rows.forEach((row) => {
            const newRow = {}
            item.data.dynamicHeaders.forEach((header) => {
              newRow[header.field_code] = row[header.key]
            })
            Object.assign(row, newRow)
          })
        }
        item.data.field_conf = {
          field_list: item.data.dynamicHeaders
        }
      })
      return list
    },

    // 转化金额模式
    transformPrice(price) {
      if (price.includes('万')) {
        // 去掉万字
        price = price.replace('万', '')
        return parseFloat(price) * 10000
      }
      return parseFloat(price)
    },
    /**
     * @description: 删除
     */
    deleteHandle(index) {
      this.$confirm('确定要删除此导入模板吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 删除逻辑处理
          if (this.activeName === 'promotionPlan') {
            this.importList = this.importList.filter((v, idx) => idx !== index)
          } else {
            this.personList = []
          }
        })
        .catch(() => { })
    },

    // 关闭，删除
    handleCancel(type) {
      const title = type === 'close' ? '关闭' : '作废'
      this.$confirm(`确定要${title}此推广方案吗？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 删除逻辑处理
          const params = {
            project_id: this.$route.query.id,
            status: type === 'close' ? 30 : 20
          }
          StatusChanges(params).then((res) => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              const formInstance = this.$refs['commonPage']
              formInstance.handleOpenDetail({ id: this.formdata.id })
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => { })
    },

    // 开启
    handleOpenPromotionPlan() {
      this.$confirm('确定要开启此推广方案吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 开启逻辑处理
        })
        .catch(() => { })
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        const obj = deepClone(data.formValue)
        if (obj.goods_name_list && obj.wdt_spec_no_list && obj.product_id_list) {
          obj.goodsNameList = this.integrateData(obj.goods_name_list, obj.wdt_spec_no_list, obj.product_id_list)
        }

        obj.project_type = String(obj.project_type)
        this.$set(this, 'formdata', { ...obj })
        this.GetPromotePlanListFn()
        this.GetPersonnelIndexListFn()
        // 内容标签详情
        this.GetContentAngleListFn()
        if (+this.flagType > 1 && this.brandCodeList.length > 0) {
          // 处理商品名称
          this.brandName = this.formdata.brand_name
        }
        // 处理公司主体下拉数据
        if (this.formdata.brand_code) {
          this.getCompnayArchiveList(this.formdata.brand_code)
        }
      }
    },

    /**
     * @description: 推广计划详情
     * @param {type}
     * @return {type}
     */
    GetPromotePlanListFn() {
      const params = {
        id: this.$route.query.id
      }
      GetPromotePlanList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.importList = this.processList(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 人员指标详情
     * @param {type}
     * @return {type}
     */
    GetPersonnelIndexListFn() {
      const params = {
        id: this.$route.query.id
      }
      GetPersonnelIndexList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.personList = res.data.res_content
          this.getSpanArr(this.personList)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 内容标签详情
    GetContentAngleListFn() {
      const params = {
        id: this.$route.query.id,
        mapping_type: 0
      }
      GetContentLabelList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          // 获取对应content_angle_name
          res.data.res_content.forEach(item => {
            item.content_angle_name = this.baseInfo.celeb_promote_content_angle_type.find(v => +v.value === item.content_angle).name || ''
          })
          this.contentFormdata.ContentLabelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 推广方案弹框选中数据
     * @param {type}
     * @return {type}
     */
    selectHandle(row) {
      this.$set(this.formdata, 'system_account_no', row.system_account_no)
      this.$set(this.formdata, 'system_account_name', row.system_account_name)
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
            const obj = deepClone(this.formdata)
            this.processGoodsNameList(obj)
            this.processImportList(obj)
            this.processPersonList(obj)
            obj.ContentLabelList = this.contentFormdata.ContentLabelList
            const testFormDataCp = { ...obj }
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject(new Error('表单校验不通过'))
          }
        })
      })
    },

    // 提取商品列表的处理逻辑
    processGoodsNameList(obj) {
      if (obj.goodsNameList) {
        obj.goods_name_list = obj.goodsNameList.map(v => v.goods_name).join(',')
        obj.wdt_spec_no_list = obj.goodsNameList.map(v => v.wdt_spec_no).join(',')
        obj.product_id_list = obj.goodsNameList.map(v => v.product_id).join(',')
      }
    },

    // 提取推广计划列表的处理逻辑
    processImportList(obj) {
      if (this.importList && this.importList.length > 0) {
        // 匹配成后端可以使用的数据格式
        // target:'投放目的'
        // content:'内容方向'，
        // super_head_num：’超头部‘
        // super_head_price：’超头部均价‘
        // head_num：’头部‘
        // head_price：’头部均价‘
        // shoulder_num：’肩部‘
        // shoulder_price：’肩部均价‘
        // lumbar_num：’腰部‘
        // lumbar_price：’腰部均价‘
        // tail_num：’尾部‘
        // tail_price：’尾部均价‘
        this.importList.forEach((item, idx) => {
          const list = item.data.rows
          const originData = item.originData

          // 定义映射规则
          const mappingRules = {
            '投放目的': { field: 'target', key: 'file' },
            '内容方向': { field: 'content', key: 'file' },
            '超头部': [
              { field: 'super_head_num', key: 'file' },
              { field: 'super_head_price', key: 'price' }
            ],
            '头部': [
              { field: 'head_num', key: 'file' },
              { field: 'head_price', key: 'price' }
            ],
            '肩部': [
              { field: 'shoulder_num', key: 'file' },
              { field: 'shoulder_price', key: 'price' }
            ],
            '腰部': [
              { field: 'lumbar_num', key: 'file' },
              { field: 'lumbar_price', key: 'price' }
            ],
            '尾部': [
              { field: 'tail_num', key: 'file' },
              { field: 'tail_price', key: 'price' }
            ]
          }

          list.forEach((value) => {
            const stage = value.date_stage
            if (mappingRules[stage]) {
              originData.forEach((item, index) => {
                const order = index + 1
                // 处理映射规则
                const rules = Array.isArray(mappingRules[stage]) ? mappingRules[stage] : [mappingRules[stage]]
                rules.forEach(rule => {
                  const { field, key } = rule
                  item[field] = key === 'file' ? value[`file${order}`] : value[key]
                })
              })
            }
          })
        })
        obj.importPromotePlan = this.importList.reduce((list, item) =>
          item.originData ? [...list, ...item.originData] : list, [])
      }
    },

    // 提取人员列表的处理逻辑
    processPersonList(obj) {
      if (this.personList && this.personList.length > 0) {
        obj.importPersonnelIndex = this.personList
      }
    },
    // 选择商品 保存
    selectProuductHandle(data) {
      this.$set(this.formdata, 'goodsNameList', data)
    },

    handleDeleteX(idx, product_id) {
      if (this.flagType === 2 && this.deleteIdList.length > 0) {
        if (this.deleteIdList.includes(product_id)) {
          return this.$message.error('该推广商品已存在有效推广单据,无法删除')
        } else {
          const list = this.formdata.goodsNameList.filter((v, index) => index !== idx)
          this.$set(this.formdata, 'goodsNameList', list)
        }
      } else {
        const list = this.formdata.goodsNameList.filter((v, index) => index !== idx)
        this.$set(this.formdata, 'goodsNameList', list)
      }
    },

    // 前端删除
    handleRemove() {
      if (this.multipleSelection.length === 0) {
        this.$message.error('请先选择要删除的内容标签')
        return
      }
      // 只有id!==0 的内容标签可以删除
      this.$confirm('确定要删除选中的内容标签吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          // 删除逻辑处理
          this.contentFormdata.ContentLabelList = this.contentFormdata.ContentLabelList.filter(item => !this.multipleSelection.includes(item))
        })
        .catch(() => { })
    },

    // 内容标签新增
    referenceDocuments() {
      const obj = {
        id: 0,
        label_name: '',
        content_angle: '',
        remark: ''
      }
      this.$set(this.contentFormdata, 'ContentLabelList', [...this.contentFormdata.ContentLabelList, obj])
    },
    /**
     * @description: 表格多选
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 复选初始化
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    selectInit(row, index) {
      return !row.id
    }
  }
}
</script>
<style lang='scss' scoped>
.brder_title {
  border-top: 1px solid rgba(170, 170, 170, 1);
  margin: 5px 0 15px 0;
}

.textRight {
  /deep/ .el-input__inner {
    text-align: right;
  }
}

.wth_105 {
  width: 104%;
}

.promotionBox {
  height: 108px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  margin-top: 9px;
  overflow: auto;

  .boxitem {
    float: left;
    padding: 5px 8px;
    background: #f2f2f2;
    font-size: 12px;
    margin: 5px 5px 0px 5px;

    .xdelete {
      margin-left: 10px;
      cursor: pointer;
    }

    &:last-child {
      margin-bottom: 5px;
    }
  }
}

.selectShop {
  color: #6292d8;
  cursor: pointer;
  text-align: center;
}

.error_left {
  width: 90%;
  margin-left: 10%;

  /deep/.el-form-item--mini .el-form-item__content {
    line-height: 18px;
  }
}

.table_name {
  font-weight: bold;
  font-size: 15px;
  margin-top: 11px;
  display: block;
}

.tableSpan {
  /deep/.el-table--border .el-table__cell:first-child .cell {
    padding-left: 5px !important;
  }
}
</style>
