<template>
  <div class="">
    <CommonList ref="commonList" module-prop="erp" doc-model-prop="OemGoodsList">
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-check" @click.native="handleChart(slotProps)" >
          <span>查看图表</span>
        </el-dropdown-item>
      </template>
    </CommonList>

    <el-dialog
      :visible.sync="leadTimeVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="20%"
      height="100px"
    >
      <el-form ref="leadTimeForm" :model="leadTimeForm" label-position="right" label-width="80px">
        <el-form-item label="委外商" prop="lead_day">
          <el-select
            v-trim
            v-model="leadTimeForm.provider_id"
            clearable
            filterable
            placeholder="委外商"
            @change="changeProvider"
          >
            <el-option v-for="item in providerLeadDayVM" :key="item.provider_id" :label="item.provider_name" :value="item.provider_id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="提前期" prop="lead_day">
          <el-input
            v-model="leadTimeForm.lead_day"
            oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
            style="width:180px"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="handleClose()">取消</el-button>
        <el-button :loading="loading" type="primary" @click="handleSubmit()">确定</el-button>
      </div>
    </el-dialog>

    <!-- 修改本月需求计划 -->
    <el-dialog
      :visible.sync="demandPlanVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="20%"
      height="100px"
    >
      <el-form ref="demandPlanForm" :model="demandPlanForm" label-position="right" label-width="80px">
        <el-form-item label="调整计划" prop="demand_plan_num">
          <el-input
            v-model="demandPlanForm.demand_plan_num"
            oninput="value=value.replace(/^0+(\d)|[^\d]+/g,'')"
            style="width:50%"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="demandPlanVisible = false">取消</el-button>
        <el-button :loading="demandPlanloading" type="primary" @click="handleDemandPlanSubmit()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 图表组件 -->
    <InventoryChart ref="InventoryChart" :wdt-spec-no="wdtSpecNo" :header-title="headerTitle"/>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Contextmenu from '@/components/Contextmenu'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import { cloneDeep } from 'lodash'
import InventoryChart from '@/views/warehouseManagement/components/InventoryChart'
import {
  GetStockPlanList,
  UpdateDemandPlan,
  UpdateLeadDay
} from '@/api/oemGoodsListTableList'
import echarts from 'echarts'
export default {
  name: 'OemGoodsListTableList',
  components: {
    CommonList,
    Contextmenu,
    InventoryChart

  },
  directives: {
    waves
  },
  props: {

  },
  data() {
    return {
      dialogVisible: false,
      showleadTime: false, // 展示提前期右键
      showDemandPlan: false, // 展示调整计划
      leadTimeVisible: false,
      rightTableRow: {}, // 右键获取数据
      activeTableRow: {},
      leadTimeForm: {
        lead_day: ''
      },
      loading: false,
      markLineHtml: '', // 鼠标放到标线上的悬浮展示
      demandPlanVisible: false,
      demandPlanForm: {},
      demandPlanloading: false,
      providerLeadDayVM: [],
      headerTitle: '',
      wdtSpecNo: ''

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {

    /**
     * @description: 打开提前期弹框
     * @param {*} activeTableRow
     * @return {*}
     */
    handleOpenLeadTime(activeTableRow) {
      this.$set(this, 'leadTimeForm', {})
      this.$set(this, 'providerLeadDayVM', [])
      this.$set(this, 'providerLeadDayVM', activeTableRow.providerLeadDayVM)
      this.providerLeadDayVM && this.$set(this.leadTimeForm, 'lead_day', this.providerLeadDayVM[0].lead_day)
      this.providerLeadDayVM && this.$set(this.leadTimeForm, 'provider_id', this.providerLeadDayVM[0].provider_id)
      this.leadTimeVisible = true
    },

    /**
     * @description: 改变委外商
     * @return {*}
     */
    changeProvider(val) {
      this.providerLeadDayVM.forEach(el => {
        if (el.provider_id === val) {
          this.$set(this.leadTimeForm, 'lead_day', el.lead_day)
        }
      })
    },

    /**
     * @description: 修改提前期
     * @return {*}
     */
    handleSubmit() {
      var data = new FormData()
      data.append('wdt_spec_no', this.rightTableRow.wdt_spec_no)
      data.append('lead_day', this.leadTimeForm.lead_day)
      data.append('provider_id', this.leadTimeForm.provider_id)
      this.loading = true
      UpdateLeadDay(data).then(response => {
        this.loading = false
        this.leadTimeVisible = false
        const { res_status_code } = response.data
        if (+res_status_code === 0) {
          this.getLine() // 重新获取图表
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 调整计划
     * @param {*} activeTableRow
     * @return {*}
     */
    handleAdjustDemandPlan(activeTableRow) {
      this.$set(this.demandPlanForm, 'demand_plan_num', activeTableRow.demand_plan_num)
      this.demandPlanVisible = true
    },

    /**
     * @description: 调整计划点击确定
     * @return {*}
     */
    handleDemandPlanSubmit() {
      var data = new FormData()
      data.append('wdt_spec_no', this.rightTableRow.wdt_spec_no)
      data.append('month_num', this.demandPlanForm.demand_plan_num)
      this.demandPlanloading = true
      UpdateDemandPlan(data).then(response => {
        this.demandPlanloading = false
        this.demandPlanVisible = false
        const { res_status_code } = response.data
        if (+res_status_code === 0) {
          this.getLine() // 重新获取图表
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description:提前期点击确定
     * @return {*}
     */

    handleClose() {
      this.loading = false
      this.leadTimeVisible = false
    },

    handleChart(slotProps) {
      this.rightTableRow = cloneDeep(slotProps.scopeRow)
      const { goods_name, wdt_spec_no } = this.rightTableRow
      this.headerTitle = `${goods_name}【${wdt_spec_no}】`
      this.wdtSpecNo = wdt_spec_no
      this.$refs.InventoryChart.openHandle()
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.head_title{
 text-align: center;
 font-size: 16px;
 font-weight:800
}
</style>
