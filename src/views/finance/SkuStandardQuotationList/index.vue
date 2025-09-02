<!--
 * @Descripttion: 物料标准成本
 * @Author: etong
 * @Date: 2022-03-17 17:26:57
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-26 14:42:11
-->
<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      :doc-model-prop="docModel"
      @handleGetListCb="handleGetListCb"
    >
      <template slot="listTopRightOprSlots">
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-menu"
          @click="handleCreateMultiple(1)">标准成本计算</el-button>
        <el-button
          v-waves
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-menu"
          @click="handleCreateMultiple(2)">预估成本查询</el-button>
      </template>
      <template slot="total_cost" slot-scope="slotProps">
        <el-link
          v-if="showLink(slotProps.row)"
          :key="'total_cost_'+slotProps.$index"
          type="primary"
          style="link-style"
          @click.native.prevent="lookCostDetails({row:slotProps.row, type:2})">
          {{ slotProps.row['total_cost'] }}
        </el-link>
        <span v-else>
          {{ slotProps.row['total_cost'] }}
        </span>
      </template>
    </CommonList>
    <!-- 标准成本计算 -->
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="createMultipleVisible"
      :append-to-body="true"
      :title="dialogTitle"
      width="450px">
      <el-form ref="ruleForm" :rules="ruleForm" :model="formdata" label-position="right" label-width="120px">
        <el-form-item label="成本类型" prop="product_cost_type">
          <el-select v-trim v-if="costType === 1" v-model="formdata.product_cost_type" :disabled="costType === 2" clearable placeholder="成本类型" style="width: 100%;" @change="handleCostTypeChange">
            <el-option v-for="item in baseInfo['product_cost_type']" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-else disabled placeholder="预估成本"/>
        </el-form-item>
        <el-form-item v-if="costType === 2" label="成本时间" prop="product_date">
          <el-date-picker
            v-model="formdata.product_date"
            type="date"
            style="width: 100%;"
            placeholder="成本时间"/>
        </el-form-item>
        <el-form-item v-if="costType === 1" label="年份" prop="year">
          <el-date-picker
            v-model="formdata.year"
            style="width: 100%;"
            value-format="yyyy"
            type="year"
            placeholder="年份"/>
        </el-form-item>
        <el-form-item v-if="costType === 1" label="月份" prop="month">
          <el-select v-trim v-model="formdata.month" clearable placeholder="月份" class="w100">
            <el-option v-for="item in baseInfo['product_cost_month']" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="物料编码" prop="wdt_spec_no">
          <el-input v-trim v-model="formdata.wdt_spec_no" placeholder="请输入物料编码" clearable filterable class="filter-item" />
        </el-form-item>
        <div v-if="costType === 2">
          <el-form-item label="委外单号" prop="outsource_no">
            <el-input v-trim v-model="formdata.outsource_no" placeholder="请输入委外单号" clearable filterable class="filter-item" />
          </el-form-item>
          <el-form-item label="是否含税" prop="is_tax">
            <el-select v-trim v-model="formdata.is_tax" clearable placeholder="请选择" class="filter-item w100">
              <el-option v-for="item in baseInfo['is_tax_cost']" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </el-form-item>
        </div>
        <el-form-item v-if="costType === 1" label="" prop="is_recalculate">
          <el-checkbox v-model="formdata.is_recalculate">仅对异常成本重新计算</el-checkbox>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeMultipleModal">取消</el-button>
        <el-button :loading="createMultipleLoading" class="filter-item hasIcon-btn primary-btn" type="primary" @click="submitMultipleForm">确认</el-button>
      </div>
    </el-dialog>
    <!-- 成本详情 -->
    <Recombination
      ref="Recombination"
      :title="'成本详情'"
      :icon-flag="false"
      top="2vh"
      width="1400"
      @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight">
          <CostDetail
            v-if="dialogVisible"
            :obj-data="costSourceData"
            :no-get-source-data="noGetSourceData"
            :list-query="listQuery"
          />
        </transition>
      </div>
    </Recombination>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CostDetail from './components/CostDetail'
import { BatchCreateProductPrice, GetEstimateCostPrice } from '@/api/finance/skuStandardQuotation.js'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves'
import Recombination from '@/components/Recombination'
import { exportBlob } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'SkuStandardQuotation',
  components: {
    CommonList,
    CostDetail,
    Recombination
  },
  directives: {
    waves
  },
  data() {
    return {
      costType: 1, // 成本类型，1 表示年度成本，2 表示预估成本
      createVisible: false,
      dialogVisible: false,
      module: 'erp',
      docModel: 'SkuStandardQuotation',
      createMultipleVisible: false,
      formdata: {
        product_date: '',
        product_cost_type: '1',
        year: '',
        month: '',
        wdt_spec_no: '',
        is_recalculate: false,
        is_over: false,
        outsource_no: ''
      },
      baseInfo: {},
      exportBtnLoading: false,
      costSourceData: {},
      createLoading: false,
      createMultipleLoading: false,
      listQuery: {},
      noGetSourceData: false
    }
  },
  computed: {
    dialogTitle() {
      return this.costType === 2 ? '预估成本查询' : '标准成本计算'
    },
    wdtSpecNoValidation() {
      return [{ required: this.costType === 2, message: '请选择', trigger: 'change' }]
    },
    ruleForm() {
      return {
        product_cost_type: [{ required: true, message: '请选择', trigger: 'change' }],
        year: [{ required: true, message: '请选择', trigger: 'change' }],
        month: [{ required: this.formdata.product_cost_type === '2', message: '请选择', trigger: 'change' }],
        product_date: [{ required: true, message: '请选择', trigger: 'change' }],
        is_tax: [{ required: true, message: '请选择', trigger: 'change' }],
        wdt_spec_no: this.wdtSpecNoValidation
      }
    },
    createRuleForm() {
      return {
        product_cost_type: [{ required: true, message: '请选择', trigger: 'change' }],
        product_year: [{ required: true, message: '请选择', trigger: 'change' }],
        total_cost: [{ required: true, message: '请输入', trigger: 'blur' }],
        goods_no: [{ required: true, message: '请选择', trigger: 'change' }]
      }
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    exportBlob,
    /**
     * @description: 从服务器获取基本数据
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'product_cost_month,product_cost_type,is_tax_cost'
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

    /**
     * @description: 列表查询回调事件
     * @param {Number} type - 成本类型
     */
    handleGetListCb(data) {
      this.listQuery = data.listQuery
    },

    /**
     * @description: 打开批量创建表单的对话框
     * @param {Number} type - 成本类型
     */
    handleCreateMultiple(type) {
      this.$set(this, 'costType', type)
      this.createMultipleVisible = true
      this.createMultipleLoading = false
      // 重置表单数据到初始状态
      this.resetFormData()

      // 确保弹窗内的表单验证状态被清除
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
      })
    },

    /**
     * @description: 成本类型变更
     */
    handleCostTypeChange() {
      // 通过引用 ruleForm 并调用 clearValidate 方法来清除验证信息
      this.$nextTick(() => {
        this.$refs['ruleForm'] && this.$refs['ruleForm'].clearValidate()
      })
    },

    /**
     * 重置表单数据
     */
    resetFormData() {
      const formdata = {
        product_cost_type: this.costType === 2 ? '0' : '',
        year: '',
        month: '',
        product_date: '',
        wdt_spec_no: '',
        outsource_no: '',
        is_recalculate: false,
        is_tax: this.costType === 2 ? '0' : ''
      }
      this.$set(this, 'formdata', formdata)
    },

    /**
     * @description: 提交批量创建表单
     */
    submitMultipleForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.createMultipleLoading = true
          const params = this.prepareParamsForBatchCreation()
          const methodFn = this.costType < 2 ? BatchCreateProductPrice : GetEstimateCostPrice
          methodFn(params).then(res => {
            if (res.data.res_status_code === '0') {
              this.createMultipleVisible = false
              this.$message.success('操作成功！')
              if (this.costType === 2) {
                this.costSourceData = res.data.res_content
                this.noGetSourceData = true
                this.handleOpenDialog()
              } else {
                this.$refs.commonList.getList()
              }
            } else {
              this.$message.error(res.data.res_message)
            }
          }).finally(() => {
            this.createMultipleLoading = false
          })
        }
      })
    },

    /**
     * @description: 准备批量创建表单的参数
     * @return {Object} params - 准备好的请求参数
     */
    prepareParamsForBatchCreation() {
      const { is_recalculate, product_cost_type, year, month, wdt_spec_no, product_date, outsource_no, is_tax } = this.formdata
      // 默认参数，适用于成本类型 1 和 2
      let params = {
        product_cost_type,
        wdt_spec_no,
        year, // 仅当 costType < 2 时使用，否则被覆盖
        month // 仅当 costType < 2 时使用，否则被覆盖
      }
      // 当成本类型大于等于2时，使用其他参数集
      if (this.costType >= 2) {
        params = {
          product_cost_type,
          product_date,
          outsource_no,
          wdt_spec_no,
          is_tax
        }
      } else {
        // 为 costType < 2 的情况增加 is_recalculate 或 is_over 标志
        params[is_recalculate ? 'is_recalculate' : 'is_over'] = true
      }
      return params
    },

    /**
     * 确定是否为特定表格行显示点击明细的链接。
     * 该方法通过检查数据状态和是否存在物料清单（BOM）ID来决定链接的显示。
     * @param {Object} row - 当前表格行的数据对象，包含如`goods_data_status`和`bom_id`等属性。
     * @returns {boolean} - 如果应显示详细链接（即当商品数据状态为0且BOM ID大于0时），返回true，否则返回false。
     */
    showLink(row) {
      return row['goods_data_status'] === 0 && row['bom_id'] > 0 && checkPermissionByMeta('showLinkPower',this.$route.meta.page_functions)==='9'
    },

    /**
     * 查看当前行的标准成本详情。此方法将打开一个对话框，并在对话框中显示选中行的成本详情。
     * 将选中的行数据用于填充详情数据,获取行id，用来调用getDetail()。
     *
     * @param {Object} data - 包含当前行数据和类型的对象。
     *   data.row: 当前行的数据对象。
     *   data.type: 表明调用此方法的上下文类型，决定如何处理数据。
     */
    lookCostDetails(data) {
      const { row } = data
      this.noGetSourceData = false
      this.costSourceData = { ...row }
      this.handleOpenDialog()
    },

    handleOpenDialog() {
      this.$refs['Recombination'] && this.$refs['Recombination'].handleOpenDialog()
      this.dialogVisible = true
    },

    /**
     * @description: 关闭弹窗
     */
    handleBeforeClose() {
      this.dialogVisible = false
    },

    /**
     * @description: 关闭批量创建弹框
     * @return {*}
     */
    closeMultipleModal() {
      this.createMultipleVisible = false
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        this.$refs['ruleForm'].clearValidate()
      })
    }
  }
}
</script>
<style lang="scss" scoped>
  .link-style {
    line-height: 16px;
    vertical-align: baseline;
  }
</style>