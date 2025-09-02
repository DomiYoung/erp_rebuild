<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-11-16 11:36:37
 * @LastEditors: WangQi
 * @LastEditTime: 2023-08-11 09:56:09
-->
<template>
  <div v-loading="loading">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :detail_lists="detail_list"
      :slot-del-ids="slotDelIds"
      :custom-back-path="backPath"
      module-prop="erp"
      doc-model-prop="CgSupplyPriceApprove"
      @getDocumentPageListData="getDocumentPageListData"
      @getDocumentByIdData="getDocumentByIdData"
      @initDownstreamCb="initDownstreamCb"
      @handleInitCb="handleInitCb"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          class="topSelectArea"
          label-width="80px"
        >
          <el-row :gutter="10">
            <el-col :span="16">
              <el-form-item label="审批标题" prop="title">
                <el-input
                  v-trim
                  v-model="formdata.title"
                  :disabled="+flagType == 3"
                  placeholder="请输入审批标题"
                />
              </el-form-item>
            </el-col>
          </el-row>

          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="价格类型" prop="price_type">
                <el-select
                  v-trim
                  v-model="formdata.price_type "
                  :disabled="+flagType == 3"
                  class="filter-item w100"
                  clearable
                  placeholder="选择类型"
                >
                  <el-option
                    v-for="item in baseInfo.supply_price_type"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="供应商" prop="provider_id">
                <SupplierTemplate
                  :logistics-id-prop.sync="formdata.provider_id"
                  :logistics-no-prop.sync="formdata.provider_no"
                  :distinguish="2"
                  :disabled="+flagType == 3"
                  :ten-data-flag="false"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="生效时间" prop="activity_time_from">
                <el-date-picker
                  v-trim
                  :disabled="+flagType == 3"
                  :picker-options="pickerOptionsStart"
                  v-model="formdata.activity_time_from"
                  type="datetime"
                  placeholder="请输入"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  class="filter-item w100"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item :rules="[{required: formdata.temporary_price===1, message:'请输入失效时间'}]" label="失效时间" prop="activity_time_to">
                <el-date-picker
                  v-trim
                  :disabled="+flagType == 3"
                  :picker-options="pickerOptionsEnd"
                  v-model="formdata.activity_time_to"
                  type="datetime"
                  placeholder="请输入"
                  default-time="23:59:59"
                  value-format="yyyy-MM-dd HH:mm:ss"
                  class="filter-item w100"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="公司" prop="org_code">
                <el-select
                  v-trim
                  v-model="formdata.org_code"
                  :disabled="+flagType == 3"
                  class="filter-item w100"
                  clearable
                  placeholder="选择公司"
                  @change="getcurrentSupplyPrice"
                >
                  <el-option
                    v-for="item in baseInfo.paid_account"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="币种" prop="currency">
                <el-select
                  v-trim
                  v-model="formdata.currency"
                  disabled
                  class="filter-item w100"
                  clearable
                  placeholder="请选择"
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
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="临时价格" prop="temporary_price">
                <el-select
                  v-trim
                  v-model="formdata.temporary_price"
                  :disabled="+flagType == 3"
                  class="filter-item w100"
                  clearable
                  placeholder="选择临时价格"

                >
                  <el-option
                    v-for="item in baseInfo.common_bool"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="是否预估" prop="is_estimate">
                <el-select
                  v-trim
                  v-model="formdata.is_estimate"
                  :disabled="+flagType == 3"
                  class="filter-item w100"
                  clearable
                  placeholder="选择是否预估"

                >
                  <el-option
                    v-for="item in baseInfo.is_estimate"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="10">
            <el-col :span="8">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-trim
                  v-model="formdata.remark"
                  :disabled="+flagType == 3"
                  :row="3"
                  type="textarea"
                  clearable
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="附件" label-width="80px">
                <UploadFile
                  id="file_url"
                  :version="2"
                  :files="formdata.file_list"
                  :accepted-files="'.jpg,.gif,.png,.pdf,.xls,.doc,.docx,.xlsx'"
                  :max-files="99"
                  :is-allow="!(flagType == 3)"
                  @changeFileList="uploadFile"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-row v-if="+flagType != 3" class="import-opr-container">
          <el-row>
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
                >( {{ multipleSelection.length }} )</span
                >
              </el-button>
            </el-col>
            <el-col :span="10" class="text-right">
              <el-button
                v-waves
                :disabled="
                  formdata.provider_id && formdata.org_code ? false : true
                "
                class="filter-item hasIcon-btn"
                round
                type="default"
                icon="el-icon-plus"
                @click="handleAddSpecNo(1)"
              >添加商品</el-button
              >
              <el-button
                v-waves
                :disabled="
                  formdata.provider_id && formdata.org_code ? false : true
                "
                class="filter-item hasIcon-btn"
                round
                type="default"
                icon="el-icon-plus"
                @click="handleAddSpecNo(2)"
              >导入商品</el-button
              >
            </el-col>
          </el-row>
        </el-row>
      </template>
      <template slot="tableItemsSlots">
        <el-form
          ref="tableSlots"
          :model="addJsonForm"
          :show-message="false"
          label-width="0px"
        >
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :total="total"
            :field-conf-method="flagType == 3 ?detailsFieldConf.function_method2:detailsFieldConf.function_method1"

            :list-loading="detailsListLoading"
            :selection="+flagType != 3"
            :cell-class-name="cellClassName"
            :table-class-name="+flagType == 3 ? 'tableStyle2' : 'tableStyle3'"
            @rowClick="rowClick"
            @getSelectionData="getSelectionData"
          >
            <template slot-scope="scope" slot="price_terms_name">
              <el-select
                v-trim
                :disabled="+flagType == 3"
                v-model="scope.row.price_terms"
                class="filter-item w100"
                placeholder="选择报价方式"
                @change="
                  changePriceTerms(addJsonForm.params, scope.$index, scope.row)
                "
              >
                <el-option
                  v-for="item in baseInfo.supply_price_terms"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"
                />
              </el-select>
            </template>
            <template slot-scope="scope" slot="setting" >
              <div
                v-if="scope.row.price_terms === '1'"
                style="width: 600px"
              >
                <el-button
                  type="text"
                  @click="setLadder(scope.row)"
                >
                  {{ scope.row.detail_list &&scope.row.detail_list.length>0? "已设置" : "设置" }}
                </el-button>
              </div>
            </template>

            <template slot-scope="scope" slot="current_supply_price">
              <div class="current-price">

                {{
                  scope.row.current_supply_price
                    ? number_format(scope.row.current_supply_price, 4)
                    : scope.row.current_supply_price
                }}
                <div @click="openPrePriceDialog(scope.row)">
                  <svg-icon
                    v-if="flagType != 3&&scope.row.last_price_terms==='1'"
                    icon-class="look"
                    class-name="detailed"
                    class="eye-svg"
                /></div>

              </div>
            </template>
            <template slot-scope="scope" slot="supply_price">
              <span v-if="+flagType == 3" :class="{'red':Number(scope.row.supply_price)>Number(scope.row.current_supply_price),'green':Number(scope.row.supply_price)<Number(scope.row.current_supply_price)}" >
                {{
                  number_format(scope.row.supply_price, 4)
                }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.supply_price'"
                :rules="addJsonForm.addJsonRules.supply_price"
              >
                <el-input-number
                  v-trim
                  :precision="4"
                  :min="0"
                  v-model="scope.row.supply_price"
                  :controls="false"
                  :disabled="scope.row.price_terms === '1'"
                  class="inputNum w100"
                  size="mini"
                  @focus="focus($event)"
                />
              </el-form-item>
            </template>
            <template slot-scope="scope" slot="config_ratio">
              <span v-if="+flagType === 3" class="primarycolor">
                {{ configRatioTxt(scope) }}
              </span>
              <el-button
                v-else-if="scope.row.is_currency"
                type="text"
                @click="configRatio(scope.row)"
              >
                {{ configRatioTxt(scope) }}
              </el-button>
            </template>
          </CommonTable>
        </el-form>
      </template>
    </CommonPage>
    <AddGoods
      ref="addGoods"
      :filter_lists="filter_lists"
      :filter_query="filter_query"
      @getGoodsData="getGoodsData"
    />
    <UploadTemplate
      ref="uploadTemplate"
      template-code="purchase_goods_import"
      @submitFile="submitFile"
    />
    <el-dialog
      :visible.sync="dialogDetailVisible"
      :append-to-body="true"
      title="导入失败"
      width="40%"
      class="errorMessageList"
    >
      <div v-for="(item, index) in failList" :key="index">
        <p>
          <span>{{ item["type_name"] }}</span>
        </p>
        <p>
          <span
            v-for="(temp, tempIndex) in item.row_list"
            :key="tempIndex"
            class="detail"
          >【第{{ temp }}行】</span
          >
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          @click="dialogDetailVisible = false"
        >我知道了</el-button
        >
      </div>
    </el-dialog>

    <el-dialog
      v-if="isShowAddDialog"
      :visible.sync="isShowAddDialog"
      :before-close="clearData"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="添加"
      show-close
    >
      <el-button type="primary" @click="openLadderModelDialog">
        选择阶梯
      </el-button>
      <el-form
        ref="ladderTable"
        :model="currentProduct"
        :show-message="false"
        label-width="0px"
      >
        <el-table :data="currentProduct.detail_list" style="width: 100%">
          <el-table-column prop="tiered_name" label="阶梯名称" width="180" />

          <el-table-column label="数量范围">
            <template slot-scope="scope">
              <span v-if="scope.$index === currentProduct.detail_list.length - 1">
                {{ `${scope.row.tiered_num} ≤ x` }}
              </span>
              <span v-else>
                {{ `${scope.row.tiered_num}≤ x <${scope.row.next_tiered_num} ` }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="供货价">
            <template slot-scope="scope">
              <el-form-item
                :rules="[
                  { required: true, message: '请输入供货价', trigger: 'blur' },

                ]"
                :prop="'detail_list.' + scope.$index + '.supply_price'"
                label=""
              >

                <el-input-number
                  v-trim
                  :precision="4"
                  :min="0"
                  v-model="scope.row.supply_price"
                  :controls="false"
                  class="inputNum w100"
                  size="mini"
                  @focus="focus($event)"
                />
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column fixed="right" label="操作" width="100">
            <template slot-scope="scope">
              <el-button
                v-if="scope.$index === currentProduct.detail_list.length - 1"
                type="text"
                size="small"
                @click="delLadder(scope.row)"
              >移除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </el-form>

      <div slot="footer" class="dialog-footer ladder-dialog">
        <el-button @click="isShowAddDialog = false">取消</el-button>
        <el-button
          :loading="addLoading"
          type="primary"
          @click="addLadder('ladderTable')"
        >确认</el-button
        >
      </div>
    </el-dialog>

    <el-dialog
      :visible.sync="isShowPrePriceDialog"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="原供货价"
      show-close
    >
      <el-table
        v-loading="ladderDetailsListLoading"
        ref="table"
        :data="preSupplyPriceList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        header-cell-class-name="headerstyle"
      >
        <el-table-column prop="ladder_name" label="阶梯名称" />
        <el-table-column prop="ladder_scope_name" label="数量范围" />
        <el-table-column prop="ladder_price" label="供货价" >
          <template slot-scope="scope">
            {{
              scope.row.ladder_price
                ? number_format(scope.row.ladder_price, 4)
                : scope.row.ladder_price
            }}
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>

    <el-dialog
      :visible.sync="dialogConfigRatioVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="配赠设置"
    >
      <el-form
        ref="configRatioForm"
        :model="configRatioFormdata"
        :rules="configRatioRules"
        label-width="100px"
        class="rateData2"
      >
        <el-form-item label="购买数量满" prop="qualifying_quantity">
          <el-input-number :precision="0" :min="1" v-model="configRatioFormdata.qualifying_quantity" :controls="false" size="mini" class="text-left w100" placeholder="请输入正整数" @focus="focus($event)"/>
        </el-form-item>
        <el-form-item label="赠送数量为" prop="reward_quantity">
          <el-input-number :precision="0" :min="1" v-model="configRatioFormdata.reward_quantity" :controls="false" size="mini" class="text-left w100" placeholder="请输入正整数" @focus="focus($event)"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogConfigRatioVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitConfigRatio()">确认</el-button>
      </div>
    </el-dialog>

    <BottomPopover
      ref="BottomPopover"
      :visible.sync="rowDetailVisible"
      :height.sync="bottomPopoverHeight"
      :client-height.sync="clientHeight"
    >
      <div slot="header">
        <el-tabs
          v-trim

          class="topTab"
          type="border-card"
        >
          <el-tab-pane label="供货价详情" name="details" />
        </el-tabs>
      </div>
      <div slot="body" class="table-wrapper ladder-table">
        <el-table
          v-loading="ladderDetailsListLoading"
          ref="table"
          :data="supplyPriceList"
          :row-class-name="'cp'"
          :offset-y="clientHeight - 80"
          :height="bottomPopoverHeight - 30"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%"
          header-cell-class-name="headerstyle"
        >
          <el-table-column prop="ladder_name" label="阶梯名称" />
          <el-table-column prop="ladder_scope_name" label="数量范围" />
          <el-table-column prop="last_ladder_price" label="原供货价" >
            <template slot-scope="scope">
              {{
                scope.row.last_ladder_price
                  ? number_format(scope.row.last_ladder_price, 4)
                  : scope.row.last_ladder_price
              }}
            </template>
          </el-table-column>

          <el-table-column prop="ladder_price" label="供货价" >

            <template slot-scope="scope" >
              <div :class="{'red':Number(scope.row.ladder_price)>Number(scope.row.last_ladder_price),'green':Number(scope.row.ladder_price)<Number(scope.row.last_ladder_price)}" >

                {{
                  scope.row.ladder_price
                    ? number_format(scope.row.ladder_price, 4)
                    : scope.row.ladder_price
                }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </BottomPopover>
    <AddLadderModel ref="AddLadderModel" @handleSelectedLadder="addLadderModel" />
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { GetProviderDetail } from '@/api/stockcontrol'
import Api from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import AddGoods from '../AddGoods'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import UploadTemplate from '@/components/UploadTemplate'
import { parseTime, number_format, deepClone } from '@/utils/index'
import BottomPopover from '@/components/BottomPopover'
import AddLadderModel from '../AddLadderModel'
export default {
  name: 'CgSupplyPriceApproveDetail',
  components: {
    CommonPage,
    SupplierTemplate,
    UploadTemplate,
    AddGoods,
    CommonTable,
    UploadFile,
    BottomPopover,
    AddLadderModel
  },
  directives: {
    waves
  },
  props: {},
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.provider_id) {
          return callback(new Error('请选择供应商'))
        } else {
          this.$refs.formSlots.clearValidate('provider_id')
          callback()
        }
      })
    }
    return {
      rowDetailVisible: false,
      isShowPrePriceDialog: false, // 原供货价详情
      supplyPriceList: [], // 当前供货价阶梯
      preSupplyPriceList: [],
      addLoading: false,
      isShowAddDialog: false,
      isShowEditDialog: false,
      bottomPopoverHeight: 200,
      clientHeight: 680,
      ladderDetailsList: [],
      ladderDetailsListLoading: false,
      flagType: this.$route.query.type,
      formdata: {
        provider_no: '',
        file_list: []
      },
      baseInfo: {},
      loading: false,
      shopList: [],
      warehouseList: [],
      cpformdata: {},
      detail_list: [],
      multipleSelection: [],
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      filter_lists: [],
      filter_query: {},
      failList: [],
      detailsFieldConf: {
        function_method1: 'CgSupplyPriceApproveDetailGetList',
        function_method2: 'CgSupplyPriceApproveDetailEditGetList'
      },
      detailsListLoading: false,
      dialogDetailVisible: false,
      total: 0,
      tableData: [],
      tableData1: [],
      selectLadderArr: [],
      selectLadderObj: {
        kilobit: [],
        myriabit: [],
        myriabit_ten: []
      },
      isSelectKilobit: true,
      isSelectMyriabit: true,
      isSelectMyriabitTen: true,
      // ladderTableData: [],
      initLadderModelList: [],
      currentProduct: {}, // 设置时当前行数据
      dialogConfigRatioVisible: false,
      configRatioFormdata: {},
      // 项目起始日期限制
      pickerOptionsStart: {
        disabledDate: time => {
          const { activity_time_to } = this.formdata
          if (activity_time_to) {
            return time.getTime() > new Date(activity_time_to).getTime() - 8.64e7
          }
        }
      },
      // 项目终止日期限制
      pickerOptionsEnd: {
        disabledDate: time => {
          const { activity_time_from, temporary_price } = this.formdata
          if (activity_time_from) {
            if (temporary_price === 1) {
              return time.getTime() < Date.now() // 是临时价格时只能选未来天
            } else {
              return time.getTime() < new Date(activity_time_from).getTime()
            }
          }
        }
      },
      rules: {
        title: [
          {
            required: true,
            message: '请输入审批标题',
            trigger: ['blur', 'change']
          }
        ],
        provider_id: [
          {
            required: true,
            validator: check_provider_id,
            trigger: 'change'
          }
        ],
        price_type: [
          {
            required: true,
            message: '请选择价格类型',
            trigger: ['blur', 'change']
          }
        ],

        org_code: [
          {
            required: true,
            message: '请选择公司',
            trigger: ['blur', 'change']
          }
        ],
        activity_time_from: [
          {
            required: true,
            message: '请选择生效时间',
            trigger: ['blur', 'change']
          }
        ],
        currency: [
          {
            required: true,
            message: '请去供应商一览维护币种',
            trigger: ['change']
          }
        ],
        temporary_price: [
          {
            required: true,
            message: '请选择临时价格',
            trigger: ['blur', 'change']
          }
        ]
      },
      addJsonForm: {
        addJsonRules: {
          supply_price: [
            { required: true, message: '', trigger: ['blur', 'change'] }
          ]
        },
        params: []
      },
      configRatioRules: {
        qualifying_quantity: [
          {
            required: true,
            message: '请输入购买数量',
            trigger: ['blur', 'change']
          }
        ],
        reward_quantity: [
          {
            required: true,
            message: '请输入赠送数量',
            trigger: ['blur', 'change']
          }
        ]
      }
    }
  },

  computed: {
    backPath() {
      const path = this.$route.query.productList
        ? '/erp/commonList/purchaseSettlement/CgSupplyPrice33'
        : '/erp/commonList/purchaseSettlement/cgSupplyPriceApproveList'
      return path
    }
  },
  watch: {
    'formdata.provider_no': {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.getCurrenyByProviderNo(newVal)
          this.getcurrentSupplyPrice()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
  },

  methods: {
    parseTime,
    number_format,
    getInfo() {
      GetBaseData({
        codetypes: 'paid_account,currency,supply_price_terms,supply_price_type,common_bool,is_estimate'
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
    },

    getDocumentPageListData(data) {
      if (data && this.flagType > 1) {
        this.detailsListLoading = true
        this.$set(this.addJsonForm, 'params', data.list)
        this.closeLoading()
      }
    },

    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        const newdata = deepClone(data.formValue)
        this.$set(
          newdata,
          'activity_time_from',
          parseTime(newdata.activity_time_from, '{y}-{m}-{d} {h}:{i}:{s}')
        )
        this.$set(
          newdata,
          'activity_time_to',
          parseTime(newdata.activity_time_to, '{y}-{m}-{d} {h}:{i}:{s}')
        )
        this.$set(this, 'formdata', Object.assign({}, newdata))
        this.closeLoading()
      }
    },

    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(
          this.formdata,
          'activity_time_from',
          this.parseTime(
            new Date(new Date().getTime()),
            '{y}-{m}-{d} {h}:{i}:{s}'
          )
        ) // 生效时间默认当天
        this.$set(this.formdata, 'status', 0)
        this.$set(this.formdata, 'price_type', '0')
        this.$set(this.formdata, 'temporary_price', 0)
        this.$set(this.formdata, 'is_estimate', 0)
        data.formValue = this.formdata
      }
    },

    initDownstreamCb(data) {
      this.getDocumentByIdData(data)
      this.getDocumentPageListData(data)
    },

    closeLoading() {
      this.$nextTick(() => {
        this.loading = !this.formdata.id && !this.addJsonForm.params
        this.detailsListLoading = !this.addJsonForm.params
        this.$refs.formSlots.clearValidate()
      })
    },

    delLadder(row) {
      const newArr = this.currentProduct.detail_list.filter(item => item.tiered_num !== row.tiered_num) || []
      this.currentProduct.detail_list = []
      this.$set(this.currentProduct, 'detail_list', JSON.parse(JSON.stringify(newArr)))
      this.$forceUpdate()
    },

    compare(obj1, obj2) {
      return function(obj1, obj2) {
        var value1 = obj1['tiered_num']
        var value2 = obj2['tiered_num']
        return value1 - value2 // 升序
      }
    },

    // 查看原供货价详情
    openPrePriceDialog(row) {
      this.currentProduct = row
      this.isShowPrePriceDialog = true
      this.getPreLadder()
    },

    openLadderModelDialog() {
      if (!this.currentProduct.unit) {
        this.$message({
          type: 'error',
          message: '该商品缺少单位信息，请前往「商品列表」补充完善！'
        })
        return
      }
      this.$refs.AddLadderModel.openDialog(this.currentProduct.unit)
    },

    // 添加供货价阶梯
    addLadder(formName) {
      // this.$refs[formName].resetFields()
      // this.currentProduct = {}
      if (this.currentProduct.detail_list.length === 0) {
        this.$message({
          type: 'error',
          message: '请至少创建一个阶梯'
        })
        return
      }
      const findItem = this.addJsonForm.params.filter(item => item.wdt_spec_no === this.currentProduct.wdt_spec_no)
      this.$refs[formName].validate((valid) => {
        if (valid) {
          findItem[0].detail_list = this.currentProduct.detail_list.map(function(item) {
            return {
              id: item.id || 0,
              ladder_value: item.tiered_num,
              ladder_name: item.tiered_name,
              ladder_price: item.supply_price
            }
          })
          findItem[0].supply_price = findItem[0].detail_list[0].ladder_price
          const newArr = JSON.parse(JSON.stringify(this.addJsonForm.params))
          this.addJsonForm.params = []
          this.$set(this.addJsonForm, 'params', newArr)
          this.currentProduct = {}
          this.isShowAddDialog = false
        } else {
          return false
        }
      })
    },

    unique(arr1) {
      const res = new Map()
      return arr1.filter((item) => !res.has(item.tiered_num) && res.set(item.tiered_num, 1))
    },

    // 选择阶梯之后
    addLadderModel(selectLadderArr) {
      this.currentProduct.detail_list = this.currentProduct.detail_list || []
      let sumArr = this.unique([...this.currentProduct.detail_list, ...selectLadderArr])
      sumArr = sumArr.sort(this.compare())
      sumArr.forEach((item, index, array) => {
        if (index !== array.length - 1) {
          item.next_tiered_num = array[index + 1].tiered_num
        }
      })
      const preDetailList = this.currentProduct.detail_list || []
      this.currentProduct.detail_list = sumArr
      this.currentProduct.detail_list.forEach(item => {
        const findItem = preDetailList.filter(preItem => preItem.tiered_num === item.tiered_num)
        if (findItem.length > 0) {
          item.supply_price = findItem[0].supply_price
        }
      })
    },

    clearData() {
      this.currentProduct = {}
      this.isShowAddDialog = false
    },

    // 设置阶梯,初始化
    setLadder(row) {
      this.isShowAddDialog = true
      this.$nextTick(() => {
        this.currentProduct = JSON.parse(JSON.stringify(row))
        if (this.currentProduct.detail_list) {
          this.currentProduct.detail_list = this.currentProduct.detail_list.map(function(item) {
            return {
              id: item.id || 0,
              tiered_num: item.ladder_value,
              tiered_name: item.ladder_name,
              supply_price: item.ladder_price
            }
          })
          this.currentProduct.detail_list.forEach((item, index, array) => {
            if (index !== array.length - 1) {
              item.next_tiered_num = array[index + 1].tiered_num
            }
          })
        }
      })
      this.$forceUpdate()
    },

    configRatio(row) {
      const { qualifying_quantity, reward_quantity, wdt_spec_no } = row
      if (qualifying_quantity && reward_quantity || +this.flagType !== 3) {
        this.dialogConfigRatioVisible = true
        this.$set(this.configRatioFormdata, 'qualifying_quantity', qualifying_quantity || undefined)
        this.$set(this.configRatioFormdata, 'reward_quantity', reward_quantity || undefined)
        this.$set(this.configRatioFormdata, 'wdt_spec_no', wdt_spec_no)
        this.$nextTick(() => {
          this.$refs.configRatioForm.clearValidate()
        })
      }
    },

    configRatioTxt({ row }) {
      const { qualifying_quantity, reward_quantity } = row
      return qualifying_quantity && reward_quantity ? `买${qualifying_quantity}赠${reward_quantity}` : (+this.flagType === 3 ? '' : '设置')
    },

    changePriceTerms(data, index, row) {
      row.supply_price = null
      row.detail_list = null
      const newArr = JSON.parse(JSON.stringify(this.addJsonForm.params))
      this.addJsonForm.params = []
      this.$set(this.addJsonForm, 'params', newArr)
    },
    // 上传附件
    uploadFile(val) {
      this.formdata.file_list = val
    },

    rowClick(childProps) {
      const { row } = childProps
      this.currentProduct = row
      if (this.flagType == '3') {
        if (row.price_terms === '1') {
          this.rowDetailVisible = true
          this.supplyPriceList = row.detail_list
        } else {
          this.rowDetailVisible = false
        }
      }
    },
    getPreLadder() {
      const params = {
        'docModel': 'CgSupplyPriceLadder',
        'queryName': 'CgSupplyPriceLadderByGoodsGetList',
        query: {
          'provider_id': this.formdata.provider_id.toString(),
          'org_code': this.formdata.org_code,
          'wdt_spec_no': this.currentProduct.wdt_spec_no
        }
      }
      Api.GetList({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.preSupplyPriceList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 通过供应商获取币种
    getCurrenyByProviderNo(provider_no) {
      GetProviderDetail({
        provider_no
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          const { res_content } = response.data
          this.$set(this.formdata, 'currency', res_content.provider.currency)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 公司、供应商变化时，获取明细列表最新的当前供货价
    getcurrentSupplyPrice() {
      const detailList = this.addJsonForm.params && [
        ...this.addJsonForm.params
      ]

      if (
        +this.flagType != 3 &&
        this.formdata.provider_id &&
        this.formdata.org_code &&
        detailList.length > 0
      ) {
        const goods_no_list = detailList.map((item) => item.goods_no)
        Api.GetGoodsRealTimeSupplyPrice({
          provider_id: this.formdata.provider_id,
          org_code: this.formdata.org_code,
          goods_no_list: goods_no_list
        }).then((res) => {
          if (res.data.res_status_code === '0') {
            const goodsList = res.data.res_content && [...res.data.res_content]
            if (goodsList.length > 0) {
              goodsList.forEach((element) => {
                detailList.forEach((item) => {
                  if (element.goods_no === item.goods_no) {
                    this.$set(
                      item,
                      'current_supply_price',
                      element.supply_price
                    )
                  }
                })
              })
            }

            this.$set(this.addJsonForm, 'params', detailList)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },

    handleAddSpecNo(type) {
      if (!this.formdata.provider_id || !this.formdata.org_code) {
        return this.$message({
          type: 'error',
          message: '请填写公司、供应商'
        })
      }
      const detailList = deepClone(this.addJsonForm.params)
      this.filter_lists = detailList.map((item) => item.wdt_spec_no) // 明细表商品编码list
      if (type === 1) {
        this.addSpecNo()
      } else {
        this.importSpecNo()
      }
    },

    // 打开商品引入弹框
    addSpecNo() {
      const { provider_id, org_code, currency } = this.formdata
      this.filter_query = {
        provider_id,
        org_code,
        currency
      }
      this.$refs.addGoods && this.$refs.addGoods.handleOpen()
    },

    // 打开导入弹框
    importSpecNo() {
      this.$refs.uploadTemplate.handleOpen()
    },

    getGoodsData(citeList) {
      if (citeList && citeList.length > 0) {
        citeList.forEach((element) => {
          element.price_terms = '0'
          if (element.supply_price === null || element.supply_price === '') {
            element.supply_price = undefined
          }
          if (
            element.current_supply_price === null ||
            element.current_supply_price === ''
          ) {
            element.current_supply_price = undefined
          }
        })
        this.addJsonForm.params = [...this.addJsonForm.params, ...citeList]
      }
    },

    // 导入商品回调事件
    submitFile(path) {
      const { formdata: { provider_id, org_code, currency }, filter_lists } = this
      Api.ImportGoodsSupplyPriceList({
        file_path: path,
        filter_list: filter_lists,
        provider_id,
        org_code,
        currency
      })
        .then((response) => {
          const { res_content } = response.data
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '导入成功'
            })
            this.$refs.uploadTemplate.handleClose()
            this.getGoodsData(res_content)
          } else if (response.data.res_status_code === '99999') {
            if (res_content) {
              if (
                Object.prototype.toString.call(res_content) === '[object Array]'
              ) {
                this.failList = res_content
                if (this.failList.length > 0) {
                  this.dialogDetailVisible = true
                }
              } else {
                this.$message({
                  type: 'error',
                  message: res_content,
                  duration: 0,
                  showClose: true
                })
              }
            }
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch((res) => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },

    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    listRowDel(indexList) {
      const _list = deepClone(this.addJsonForm.params)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.deleteIds.push(item.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$refs.commonTable.tableclearSelection()
          this.$refs.formSlots.clearValidate()
        })
        .catch(() => {})
    },

    handleSubmitConfigRatio() {
      this.$refs.configRatioForm.validate((valid) => {
        if (valid) {
          this.dialogConfigRatioVisible = false
          const { qualifying_quantity, reward_quantity, wdt_spec_no } = this.configRatioFormdata
          this.addJsonForm.params = this.addJsonForm.params.map(el => {
            if (el.wdt_spec_no === wdt_spec_no) {
              return {
                ...el,
                qualifying_quantity,
                reward_quantity
              }
            }
            return el
          })
        }
      })
    },

    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },

    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flagType < 3 && column.property === 'supply_price') {
        return 'inputCell'
      }
    },

    // 表单校验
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
    // 表格校验
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate((valid) => {
          if (valid) {
            const tableList = [...this.addJsonForm['params']]
            if (tableList && tableList.length > 0) {
              tableList.forEach((element) => {
                delete element.current_supply_price
              })
            }
            const testTableDataCp = Object.assign([], tableList)
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
          }
        })
      })
    }
  }
}
</script>
<style lang='scss' scoped>
.ladder-table {
  /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
    background-color: rgba(0, 0, 0, 0) !important;
  }
  /deep/ .cell {
    padding: 0;
    line-height: 45px !important;
  }
  /deep/ .el-table--border .el-table__cell:first-child .cell {
    padding: 0;
  }
  /deep/ .el-table__cell {
    padding: 0 !important;
    .select-ladder {
      background: #acd0ce !important;
    }
    .cell {
      text-align: center;
    }

    .normal-cell {
      height: 45px;
      height: 45px;
      line-height: 45px;
    }
  }
}

.topSelectArea {
  padding-bottom: 10px;
  box-sizing: border-box;
  .el-form-item--mini.el-form-item {
    margin-bottom: 20px;
  }
  /deep/.el-form-item--mini .el-form-item__label {
    line-height: 28px;
  }
}
/deep/.tableStyle3 {
  th:first-child .cell span {
    padding: 0;
  }
  .el-table__cell:first-child .cell {
    padding-left: 5px !important;
  }
}
.current-price {
    display: flex;
    justify-content: center;
}

.errorMessageList {
  /deep/.el-dialog__body {
    height: 350px;
    overflow: auto;
  }
}
.red{
  color: red;
}
.green{
  color: green;
}

.detailed {
     width: 15px;
    height: 15px;
    margin-left: 10px;
}
.ladder-dialog{
      padding-top: 10px;
    text-align: right;
}

</style>
