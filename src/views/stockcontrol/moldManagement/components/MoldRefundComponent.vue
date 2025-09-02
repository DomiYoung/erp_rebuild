<!-- 创建模具返款信息-->
<template>
  <div class="fx-orderlist-wrapper" >
    <!-- 详情状态下和编辑的已达标状态，头表禁用 -->
    <el-form ref="ruleForm" :model="formdata" :disabled="orderFlag===3 || formdata.status === 20 " :rules="rules" class="pd10" label-width="120px">
      <el-row >
        <el-col :span="6">
          <el-form-item label="模具名称" prop="mould_code">
            <ChooseMold ref="ChooseMold" :mould-code-prop.sync="formdata.mould_code" :mould-name-prop.sync="formdata.mould_name" @updateDetailList="updateDetailList" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="模具编码" prop="mould_code">
            <el-input v-trim v-model="formdata.mould_code" disabled placeholder="请输入模具名称" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="供应商" prop="provider_name">
            <el-input v-trim v-model="formdata.provider_name" disabled placeholder="请输入供应商" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="所属公司" prop="org_short_name">
            <el-input v-trim v-model="formdata.org_short_name" disabled placeholder="请输入所属公司" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="6">
          <el-form-item label="合同号" prop="contract_no">
            <el-input
              v-trim
              v-model="formdata.contract_no"
              placeholder="请输入合同号"
              clearable
              filterable
              @change="clearContract"
              @blur="handleSearchContractNo(formdata.contract_no)"
              @keyup.enter.native="handleSearchContractNo(formdata.contract_no)" />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合同起始日期" prop="contract_start_time">
            <el-date-picker
              v-model="formdata.contract_start_time"
              :picker-options="pickerOptionsStart"
              type="date"
              placeholder="请选择付款日期"
              value-format="yyyy-MM-dd"
              @change="handelContractStrtTime"/>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="付款金额" prop="contract_pay_amount">
            <el-input
              v-trim
              v-model="formdata.contract_pay_amount"
              placeholder="请输入付款金额"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
              clearable
              filterable
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="币种" prop="currency_code">
            <el-select
              v-model="formdata.currency_code"
              style="width:100%"
              filterable
              disabled
              clearable
              placeholder="请选择币种"
            >
              <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>

        </el-col>
      </el-row>
      <el-row >
        <el-col :span="6">
          <el-form-item label="是否已开票" prop="invoice_type">
            <el-select
              v-model="formdata.invoice_type"
              style="width:100%"
              filterable
              clearable
              placeholder="请选择是否已开票"
            >
              <el-option v-for="item in baseInfo.mould_order_invoice" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="类型" prop="mould_type">
            <el-select
              v-model="formdata.mould_type"
              style="width:100%"
              filterable
              clearable
              placeholder="请选择类型"
            >
              <el-option v-for="item in baseInfo.mould_order_type" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否需要返还" prop="rebates_state">
            <el-select
              v-model="formdata.rebates_state"
              style="width:100%"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option v-for="item in baseInfo.mould_order_state" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :rules="formdata.rebates_state == 'Y' ? rules.rebates_type : [{ required: false }]" label="返还类型" prop="rebates_type">
            <el-select
              v-model="formdata.rebates_type"
              style="width:100%"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option v-for="item in baseInfo.mould_order_state_type" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="6">
          <el-form-item :rules="formdata.rebates_state == 'Y' ? rules.rebates_reach_total : [{ required: false }]" prop="rebates_reach_total">
            <span slot="label">
              返还标准
              <el-tooltip placement="right-end">
                <div slot="content">
                  达到返款标准的总计数，如：总数达到10,000.00个返还
                </div>
                <i class="el-icon-info" style="font-size:12px;"></i>
              </el-tooltip>
            </span>
            <el-input
              v-trim
              v-model="formdata.rebates_reach_total"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
              placeholder="请输入返还标准"
              clearable
              filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :rules="formdata.rebates_state == 'Y' ? rules.rebates_amount : [{ required: false }]" label="返还金额" prop="rebates_amount">
            <el-input
              v-trim
              v-model="formdata.rebates_amount"
              placeholder="请输入返还金额"
              clearable
              oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
              filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item :rules="formdata.rebates_state == 'Y' ? rules.rebates_expire_time : [{ required: false }]" label="返还截止日期" prop="rebates_expire_time">
            <el-date-picker
              ref="rebates_expire_time"
              v-model="formdata.rebates_expire_time"
              :picker-options="pickerOptionsEnd"
              :disabled="formdata.return_date_state === '0'"
              type="date"
              placeholder="请选择返还日期"
              value-format="yyyy-MM-dd"
              @change="handelRebatesExpireTime"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label-width="50px">
            <el-checkbox v-model="formdata.return_date_state" true-label="0" false-label="1" @change="handleCheck()" >是否无返还限期</el-checkbox>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row >
        <el-col :span="formdata.rebates_state == 'Y'? 6:12">
          <el-form-item :rules="formdata.rebates_state == 'Y' ? rules.rebates_request : [{ required: false }]" label="返还要求" prop="rebates_request">
            <el-input v-trim v-model="formdata.rebates_request" :rows="1" type="textarea" placeholder="请输入返还要求" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.rebates_state == 'Y'" :span="6">
          <el-form-item
            label="入库来源"
            prop="stockin_type">
            <el-select
              v-model="formdata.stockin_type"
              style="width:100%"
              filterable
              clearable
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.mould_stockin_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-if="formdata.rebates_state == 'Y'" :span="6">
          <el-form-item label="入库起始时间" prop="stockin_start_time">
            <el-date-picker
              ref="stockin_start_time"
              v-model="formdata.stockin_start_time"
              :picker-options="pickerOptionsStockinStartTime"
              type="date"
              placeholder="请选择入库起始时间"
              value-format="yyyy-MM-dd"/>
          </el-form-item>
        </el-col>
        <el-col :span="formdata.rebates_state == 'Y'? 6:12">
          <el-form-item label="备注" prop="remark">
            <el-input v-trim v-model="formdata.remark" :rows="1" type="textarea" placeholder="请输入备注" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <!-- 详情页面非草稿状态下，显示 物料明细,物料入库明细,物料退货出库明细,合同 -->
    <el-row v-if="orderFlag === 3 && formdata.status !== 0">
      <el-col :span="24">
        <MoldRefundInfoTab ref="MoldRefundInfoTab" :formdata="formdata" />
      </el-col>
    </el-row>
    <!-- 新增状态下无需返还，不需要填写物料明细 -->
    <el-row v-else-if="formdata.rebates_state == 'Y'" class="mg_bom_10">
      <el-row v-if="orderFlag !==3">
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
          <el-button v-waves :disabled="!formdata.provider_no" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(1)">添加物料</el-button>
          <el-button v-waves :disabled="!formdata.provider_no" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(2)">导入物料</el-button>
        </el-col>
      </el-row>
      <!-- 详情草稿状态需返还明细导出 -->
      <el-row v-if="orderFlag == 3 && formdata.rebates_state == 'Y' && formdata.status == 0">
        <el-col :span="10" class="text-right">
          <el-button v-waves :loading="exportFlag" class="filter-item hasIcon-btn" round size="mini" icon="el-icon-download" @click="handleExport()" >导出</el-button>
        </el-col>
      </el-row>
      <AddMaterial ref="AddMaterial" :filter_query="filter_query" :filter_lists="filter_lists" @getMaterialData="getMaterialData" />
      <!-- 导入物料 -->
      <UploadTemplate ref="importMaterial" template-code="MouldRebatesGoods" @submitFile="submitFileMaterial"/>
      <el-table
        id="goodDetail"
        ref="table"
        :key="999"
        :data="formdata.detail_list"
        class="tableStyle3 goodDetail"
        border
        max-height="500"
        fit
        stripe
        highlight-current-row
        @selection-change="handleSelectionChange"
      >
        <el-table-column v-if="orderFlag !== 3" type="selection" align="center" width="40"/>
        <el-table-column v-else type="index" width="50"/>
        <el-table-column label="物料编码" prop="wdt_spec_no" align="left" width="120"/>
        <el-table-column label="物料名称" prop="goods_name" align="left" />
      </el-table>
    </el-row>
    <!-- 导入报错弹框 -->
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>
    </el-dialog>

    <!-- 保存校验弹框 -->
    <el-dialog :visible.sync="dialogCheckSaveVisible" :append-to-body="true" title="提示" width="40%" >
      <span class="header">存在物料正在模具编码返款中，是否需要作废正在返款的模具！</span>
      <el-table
        id="goodDetail2"
        ref="table"
        :key="233"
        :data="checkList"
        class="tableStyle3 goodDetail"
        border
        max-height="500"
        fit
        stripe
        highlight-current-row
      >
        <el-table-column type="index" width="50"/>
        <el-table-column label="ID" prop="id" align="left" width="120"/>
        <el-table-column label="物料编码" prop="mould_code" align="left" width="120">
          <template slot-scope="scope">
            <el-popover :width="filterBoolObj(scope.row.goodlist).length>4?'270':'135'" placement="left" trigger="hover">
              <el-row :gutter="8">
                <el-col
                  v-for="(temp,index) in filterBoolObj(scope.row.goodlist)"
                  :key="index"
                  :span="scope.row.goodlist&&filterBoolObj(scope.row.goodlist).length>4?12:24"
                >
                  {{ temp }}
                </el-col>
              </el-row>
              <span
                v-show="filterBoolObj(scope.row.goodlist)&&filterBoolObj(scope.row.goodlist).length>1"
                slot="reference"
                :class="['primarycolor', 'cp']">
                ({{ filterBoolObj(scope.row.goodlist).length }}){{ filterBoolObj(scope.row.goodlist)[0] }}</span>
            </el-popover>
            <span
              v-show="scope.row.goodlist&&filterBoolObj(scope.row.goodlist).length==1"
              class="primarycolor cp">{{ filterBoolObj(scope.row.goodlist)[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column label="模具编码" prop="mould_code" align="left" width="120"/>
        <el-table-column label="状态" prop="status_name" align="left"/>
        <el-table-column label="达成率" prop="achieving_rate" align="left" >
          <template slot-scope="scope">
            {{ scope.row.achieving_rate }}%
          </template>
        </el-table-column>
        <el-table-column label="作废" prop="achieving_rate" align="center" >
          <template slot-scope="scope">
            <el-button :disabled="scope.row.handle_status !== 1" type="text" style="color: #f56c6c" icon="el-icon-delete" @click="handleNullify(scope.$index,scope.row)"/>
            <el-tooltip content="请先让审批人驳回，在作废此单据" class="item" effect="dark" placement="top-start">
              <i v-if="scope.row.handle_status === 0" class="el-icon-warning" ></i>
            </el-tooltip>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="submitForm(submitType)">继续保存</el-button>
      </div>
    </el-dialog>

  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import { GetBaseData, GetContractListByNo } from '@/api/common'
import ChooseMold from './ChooseMold'
import UploadTemplate from '@/components/UploadTemplate'
import {
  GetMouldOrderDetails,
  ImportGoodsListForMouldRebates,
  GetMouldExportList,
  GetSaveAfter
} from '@/api/moldInformation'
import ApiForm from '@/api/commonPage/commonForm.js'
import AddMaterial from './AddMaterial'
import MoldRefundInfoTab from './MoldRefundInfoTab'
import { parseTime, exportBlob } from '@/utils/index'
export default {
  name: 'MoldRefundComponent',
  components: {
    ChooseMold,
    AddMaterial,
    MoldRefundInfoTab,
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
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      formdata: {
        currency_code: 'CNY', // 币种下拉禁用默认人民币
        detail_list: []
      },
      dialogDetailVisible: false,
      failList: [],
      filter_lists: [],
      filter_query: {},
      baseInfo: {},
      contractStartTime: '',
      multipleSelection: [],
      exportFlag: false,
      dialogCheckSaveVisible: false,
      checkList: [],
      submitType: null,
      rules: {
        mould_code: [
          {
            required: true,
            message: '模具编码不能为空',
            trigger: 'change'
          }
        ],
        provider_name: [
          {
            required: true,
            message: '供应商不能为空',
            trigger: 'change'
          }
        ],
        org_short_name: [
          {
            required: true,
            message: '所属公司不能为空',
            trigger: 'change'
          }
        ],
        contract_no: [
          {
            required: true,
            message: '合同号不能为空',
            trigger: 'change'
          }
        ],
        contract_start_time: [
          {
            required: true,
            message: '合同起始时间不能为空',
            trigger: 'change'
          }
        ],

        contract_pay_amount: [
          {
            required: true,
            message: '付款金额不能为空',
            trigger: 'change'
          }
        ],

        currency_code: [
          {
            required: true,
            message: '币种不能为空',
            trigger: 'change'
          }
        ],

        invoice_type: [
          {
            required: true,
            message: '是否已开票不能为空',
            trigger: 'change'
          }
        ],

        mould_type: [
          {
            required: true,
            message: '类型不能为空',
            trigger: 'change'
          }
        ],

        rebates_state: [
          {
            required: true,
            message: '是否需要返还不能为空',
            trigger: 'change'
          }
        ],

        rebates_type: [
          {
            required: true,
            message: '返还类型不能为空',
            trigger: 'change'
          }
        ],

        rebates_reach_total: [
          {
            required: true,
            message: '返还标准不能为空',
            trigger: 'change'
          }
        ],
        rebates_amount: [
          {
            required: true,
            message: '返还金额不能为空',
            trigger: 'change'
          }
        ],
        rebates_expire_time: [
          {
            required: true,
            message: '返还截止日期不能为空',
            trigger: 'change'
          }
        ],
        rebates_request: [
          {
            required: true,
            message: '返还要求不能为空',
            trigger: 'change'
          }
        ],
        stockin_type: [
          {
            required: true,
            message: '入库类型不能为空',
            trigger: 'change'
          }
        ],
        stockin_start_time: [
          {
            required: true,
            message: '入库起始时间',
            trigger: 'change'
          }
        ]

      }

    }
  },
  computed: {
    // 可选日期不能小于合同自动带出的起始日期
    pickerOptionsStart() {
      const that = this
      return {
        disabledDate: time => {
          return time.getTime() < new Date(that.contractStartTime).getTime()
        }
      }
    },
    // 日期必须大于or等于合同起始日期
    pickerOptionsEnd() {
      const that = this
      return {
        disabledDate(time) {
          let dataLine = that.formdata.contract_start_time
          if (dataLine && dataLine.match(/^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2})$/)) { // 判断日期是否是年月日格式
            dataLine = dataLine + 'T00:00:00'
          }
          return time.getTime() < new Date(dataLine).getTime()
        }
      }
    },

    // 入库起始时间不能小于合同起始时间，不能大于返还截止时间
    pickerOptionsStockinStartTime() {
      const that = this
      return {
        disabledDate: time => {
          let contractTtartTime = that.formdata.contract_start_time
          let rebatesExpireTime = that.formdata.rebates_expire_time ? that.formdata.rebates_expire_time : ''
          if (contractTtartTime && contractTtartTime.match(/^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2})$/)) { // 判断日期是否是年月日格式
            contractTtartTime = contractTtartTime + 'T00:00:00'
          }
          if (rebatesExpireTime && rebatesExpireTime.match(/^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2})$/)) { // 判断日期是否是年月日格式
            rebatesExpireTime = rebatesExpireTime + 'T00:00:00'
          }
          return (time.getTime() < new Date(contractTtartTime).getTime()) || (time.getTime() > new Date(rebatesExpireTime).getTime())
        }
      }
    }

  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = Object.assign({}, list)
            this.formdata.rebates_expire_time = parseTime(this.formdata.rebates_expire_time, '{y}-{m}-{d}')
          }
        }
      },
      deep: true,
      immediate: true
    }

  },
  created() {
    const {
      id,
      type
    } = this.$route.query
    /**  只有去编辑修改的时候才会进到这里 */
    if (id && +type === 2) this.getDetail({ id })
    this.getInfo()
  },
  mounted() {},
  methods: {
    parseTime,
    exportBlob,

    filterBoolObj(obj) {
      // 字符串用逗号分隔
      return obj ? obj.indexOf(',') > 0 ? obj.split(',') : [obj] : []
    },

    /**
     * @description: 输入模具名称
     * @param {*} valObject
     * @return {*}
     */
    updateDetailList(valObject) {
      const { mould_name, mould_code, provider_name, org_short_name, company_nc_org_no, provider_no } = valObject
      this.$set(this.formdata, 'mould_code', mould_code)
      this.$set(this.formdata, 'mould_name', mould_name)
      this.$set(this.formdata, 'provider_name', provider_name)
      this.$set(this.formdata, 'provider_no', provider_no)
      this.$set(this.formdata, 'org_short_name', org_short_name)
      this.$set(this.formdata, 'company_nc_org_no', company_nc_org_no)
    },

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    getDetail(el) {
      const params = {
        id: el.id
      }
      GetMouldOrderDetails(params).then(async response => {
        if (+response.data.res_status_code === 0) {
          const list = response.data.res_content
          this.formdata = Object.assign({}, list)
          this.$set(this, 'contractStartTime', this.formdata.contract_start_time) // 用于去编辑合同起始日期的禁用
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
    getInfo() {
      GetBaseData({ codetypes: 'currency,mould_order_invoice,mould_order_type,mould_order_state,mould_order_state_type,mould_stockin_type' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
          this.$nextTick(() => {
            this.$set(this.formdata, 'stockin_type', '0')
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 清除合同事件
     * @return {*}
     */
    clearContract(val) {
      if (!val) {
        this.$set(this.formdata, 'contract_start_time', '')
        this.$set(this.formdata, 'contract_pay_amount', '')
      }
    },

    /**
     * @description: 查询合同信息
     * @param {*} contract_no
     * @return {*}
     */
    handleSearchContractNo(contract_no) {
      if (!contract_no) {
        // return this.$message.error('请填写合同号')
        return false
      }
      const params = {
        page_size: 50,
        page_no: 1,
        contract_no
      }
      GetContractListByNo(params).then(response => {
        if (+response.data.res_status_code === 0) {
          if (response.data.res_content.data_list.length > 0) {
            const { start_time, amount } = response.data.res_content.data_list[0]
            this.contractStartTime = start_time // 用于禁用合同起始时间不能往前选
            this.$set(this.formdata, 'contract_start_time', start_time)
            this.$set(this.formdata, 'stockin_start_time', start_time)
            this.$set(this.formdata, 'contract_pay_amount', amount)
            /**
             *  如果重新触发选择合同，清掉返还截止日期
             */
            this.$set(this.formdata, 'rebates_expire_time', '')
            // this.$set(this.formdata, 'stockin_start_time', '')
          } else {
            this.$message.error('没有查到该合同')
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
     * @description: 选择返还截止日期清掉入库起始时间
     * @return {*}
     */

    handelRebatesExpireTime() {
      /**
       *    change 返还截止日期
       *    1.返还条件为  是
       *    2. 入库起始时间不在 合同起始时间和返还截止时间之前
       *    3. 清除 入库起始时间
       *  */
      const formdata = this.formdata
      if (formdata.rebates_state === 'N') return false
      if (!((new Date(formdata.stockin_start_time).getTime() <= new Date(formdata.rebates_expire_time).getTime()) && (new Date(formdata.stockin_start_time).getTime() >= new Date(formdata.contract_start_time).getTime()))) {
        this.$set(this.formdata, 'stockin_start_time', '')
      }
    },

    handelContractStrtTime(val) {
      if (this.formdata.rebates_state === 'Y') {
        this.$set(this.formdata, 'stockin_start_time', '')
        this.$set(this.formdata, 'rebates_expire_time', '')
      } else {
        this.$set(this.formdata, 'stockin_start_time', val)
      }
    },

    /**
       * @description: 勾选
       * @param {*} val
       * @return {*}
       */
    handleSelectionChange(val) {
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
      * @description: 勾选是否无返还期限
      * @return {*}
      */
    handleCheck() {
      if (this.formdata.return_date_state === '0') {
        this.$set(this.formdata, 'rebates_expire_time', '9999-12-31')
      } else {
        this.$set(this.formdata, 'rebates_expire_time', '')
      }
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate('rebates_expire_time')
      })
    },

    /**
       * @description: 添加物料 导入物料
       * @param {type}
       * @return {type}
       */
    handleAddSpecNo(type) {
      this.filter_query = {
        provider_no: this.formdata.provider_no
      }
      const detailList = deepClone(this.formdata.detail_list)
      this.filter_lists = detailList && detailList.map(item => item.wdt_spec_no)
      if (type === 1) {
        this.$refs.AddMaterial && this.$refs.AddMaterial.handleOpen()
      } else if (type === 2) {
        this.$refs.importMaterial.handleOpen()
      }
    },

    /**
       * @description：导入物料
       * @param {type}
       * @return {type}
       */

    submitFileMaterial(path) {
      const params = {
        file_path: path,
        page_no: 1,
        page_size: 50,
        provider_no: this.formdata.provider_no,
        filter_list: this.filter_lists
      }
      ImportGoodsListForMouldRebates(params).then(response => {
        this.$refs.importMaterial.handleChangeSubmitLoading()
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getMaterialData(res_content)
          this.$refs.importMaterial.handleClose()
        } else if (response.data.res_status_code === '99999') {
          if (res_content) {
            if (Object.prototype.toString.call(res_content) === '[object Array]') {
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
      }).catch(res => {
      })
    },

    /**
     * @description: 点击确定
     * @return {*}
     */
    submitApply() {
      console.log('导入成功')
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const params = {
        type: 0,
        id: this.formdata.id
      }
      GetMouldExportList(params).then((res) => {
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
       * @description:删除明细行数据
       * @param {type}
       * @return {type}
       */
    handleBatchDel(index) {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          list.splice(index, 1)
          this.$set(this.formdata, 'detail_list', list)
        })
    },

    /**
       * @description：获取数据合集
       * @param {type}
       * @return {type}
       */
    getMaterialData(citeList) {
      console.log(citeList)
      if (citeList && citeList.length > 0) {
        this.formdata.detail_list = [...this.formdata.detail_list, ...citeList]
      }
    },

    /**
     * @description: 保存前检验
     * @return {*}
     */
    checkSubmitForm(type) {
      console.log('保存前校验')
      this.submitType = type
      const params = {
        provider_no: this.formdata.provider_no,
        id: this.formdata.id ? this.formdata.id : 0,
        goodslist: this.formdata.detail_list.map(item => item.wdt_spec_no)
      }
      GetSaveAfter(params).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          if (res.data.res_content.length === 0) {
            this.submitForm(type)
          } else {
            this.dialogCheckSaveVisible = true
            this.checkList = res.data.res_content
          }
        }
      })
    },

    /**
     * @description: 作废
     * @return {*}
     */
    handleNullify(index, row) {
      this.$confirm('确认作废?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          var data = {}
          data = Object.assign({}, row)
          delete data.handle_status // 删掉 handle_status
          data.IsNeedCancellation = true
          data.detail_list = []
          const params = {
            docModel: 'MouldOrder',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'erp',
            params: { ...params }
          }
          ApiForm['SaveDocument'](paramsObj).then(res => {
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '作废成功！'
              })
              // this.$set(row, 'status_name', '已作废')
              this.checkSubmitForm(this.submitType)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message,
                duration: 5000
              })
            }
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
       * @description：保存
       * @param {type}
       * @return {type}
       */

    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          var data = {}
          data = Object.assign({}, this.formdata)
          console.log('data', data)
          /** 需要返还的时候且商品为空的时候不能提交 */
          if (this.formdata.rebates_state === 'Y' && !data.detail_list.length) {
            return this.$message.error('请先添加物料')
          } else if (this.formdata.rebates_state === 'N') {
            // 如果不需要返款就清空明细数据
            this.$set(data, 'detail_list', [])
          }
          const params = {
            docModel: 'MouldOrder',
            formData: JSON.stringify({ ...data })
          }
          const paramsObj = {
            module: 'erp',
            params: { ...params }
          }
          console.log('paramsObj', paramsObj)
          this.$confirm('确认提交?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              type === 1 && this.$emit('openSubmitSaveLoading', true)
              type === 2 && this.$emit('openSubmitReviewLoading', true)
              ApiForm[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](paramsObj).then(response => {
                type === 1 && this.$emit('closeSubmitSaveLoading', false)
                type === 2 && this.$emit('closeSubmitReviewLoading', false)
                this.dialogCheckSaveVisible = false
                if (+response.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '保存成功'
                  })
                  this.$emit('successCallback')
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消'
              })
            })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    }

  }
}

</script>

<style lang="scss" scoped>
.goodDetail{
  margin-top: 10px;
}
.text-right{
  float:right;
}
.header{
  font-size:16px;
  font-weight: 800;

}
</style>
