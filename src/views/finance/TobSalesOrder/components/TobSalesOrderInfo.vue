<!-- tob 销售结算单 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" :disabled="+orderFlag===3" label-width="120px">
      <el-row>
        <el-col :span="6">
          <el-form-item label="京东采购单号" prop="src_tid">
            <el-input v-model="formdata.src_tid" disabled placeholder="京东采购单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="退货单号" prop="order_no">
            <el-input v-model="formdata.order_no" disabled placeholder="退货单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="销售公司" prop="org_name">
            <el-input v-model="formdata.org_name" disabled placeholder="销售公司" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="结算金额" prop="settlement_amount">
            <el-input v-model="formdata.settlement_amount" disabled placeholder="结算金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="京东采购数量" prop="order_num">
            <el-input v-model="formdata.order_num" disabled placeholder="京东采购数量" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="京东采购金额" prop="order_amount">
            <el-input v-model="formdata.order_amount" disabled placeholder="京东采购金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="京东收货数量" prop="jd_received_num">
            <el-input v-model="formdata.jd_received_num" disabled placeholder="京东收货数量" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="京东收货金额" prop="jd_received_amount">
            <el-input v-model="formdata.jd_received_amount" disabled placeholder="京东收货金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="结算状态" prop="settlement_status_name">
            <el-input v-model="formdata.settlement_status_name" disabled placeholder="结算状态" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="店铺" prop="shop_name">
            <el-input v-model="formdata.shop_name" placeholder="店铺" disabled clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label-width="0">
            <CommonTable
              ref="table"
              :height="tableHeight"
              :total="0"
              :list="formdata.detail_list"
              :field-conf="fieldConf"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              cell-class-name="inputCell"
              :is-show-index="true"
              @rightMenuOperation="rightMenuOperation"
            >
              <!-- 结算金额 -->
              <template slot="settlement_amount" slot-scope="slotProps">
                <span v-if="+orderFlag !== 3">
                  <el-form-item
                    :prop="`detail_list.`+ slotProps.index +`.settlement_amount`"
                    :rules="[{ required: true, trigger: ['blur','change'] },]"
                    :show-message="false"
                    :label-width="'0'"
                  >
                    <el-input
                      v-model="slotProps.row.settlement_amount"
                      placeholder="结算金额"
                      :disabled="slotProps.row.process_result !==3"
                      class="text-right"
                      @input="value => slotProps.row.settlement_amount = handleInput(value, 2)"
                    />
                  </el-form-item>
                </span>
                <span v-else>
                  <div>{{ number_format(slotProps.row.settlement_amount,2) }}</div>
                </span>
              </template>
            </CommonTable>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 右键菜单 -->
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="+activeTableRow.process_result !== 1 && +formdata.status === 0 && +orderFlag !== 3"
          size="mini"
          icon="el-icon-s-tools"
          @click.native="handleDifferenceProcess(activeTableRow)"
        >
          <span>差异处理</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>

    <!-- 差异处理弹窗组件 -->
    <DifferenceProcessDialog ref="DifferenceProcessDialog" @submit="submitDifferenceProcess" />

  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone, number_format } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu' // 引入右键菜单组件
import DifferenceProcessDialog from './DifferenceProcessDialog' // 引入差异处理弹框组件
import commonMixin from '@/utils/mixins/commonMixin.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import { ProcessData } from '@/api/finance/tobSalesOrder'
export default {
  name: 'TobSalesOrderInfo',
  components: {
    CommonTable,
    Contextmenu, // 注册右键菜单组件
    DifferenceProcessDialog // 注册差异处理弹框组件
  },
  directives: {
    waves
  },
  mixins: [commonMixin, resizableTableMixin],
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
        detail_list: [],
        status_name: '草稿'
      },
      detail_function_method: 'GetJdSalesRefundDetailList',
      initFieldList: [],
      fieldConf: {},
      activeTableRow: {}, // 当前选中的行
      rules: {}
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formdata = deepClone(list)
            // 格式化数据源
            this.initData()
          }
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {},
  methods: {
    number_format,

    /**
     * @description: 格式化数据源
     * @return {*}
     */
    async initData() {
      // 告诉表格重新计算布局
      this.$nextTick(() => {
        this.resizeTable()
      })
    },

    /**
     * @description: 获取初始化信息
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      // 获取初始化表头
      this.$set(this, 'initFieldList', await this.getUserFieldList(this.detail_function_method))
      // 格式化表头list
      this.formatFieldList()
    },

    /**
     * @description: 格式化表头list
     * @param {*} field_list - 初始化表头list
     * @return {*}
     */
    formatFieldList() {
      const field_lists = [...this.initFieldList]

      this.$set(this.fieldConf, 'field_list', field_lists)
      // 告诉表格重新计算布局
      this.$nextTick(() => {
        this.$refs.table.doLayout()
      })
    },

    /**
     * @description：保存校验表单
     * @param {type}
     * @return {type}
     */
    validateForm() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.$emit('validateForm', this.formdata)
        } else {
          this.$message.error('请检查表单填写是否正确')
        }
      })
    },

    /**
     * @description: 打开右键菜单
     * @param {*} row - 行数据
     * @param {*} column - 列数据
     * @param {*} event - 事件对象
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 处理差异处理
     * @param {*} row - 行数据
     */
    handleDifferenceProcess(row) {
      this.$refs.DifferenceProcessDialog.openDialog(row)
    },

    /**
     * @description: 提交差异处理
     * @param {*} formData - 表单数据
     */
    submitDifferenceProcess(formData) {
      // 这里可以调用API提交差异处理数据
      const params = {
        id: formData.id,
        process_result: formData.process_result,
        remarks: formData.remarks
      }
      ProcessData(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message.success('处理成功')
          // 刷新数据
          this.$emit('refreshData')
        } else {
          this.$message.error(res.data.res_message || '处理失败')
        }
      })
    }
  }
}

</script>
