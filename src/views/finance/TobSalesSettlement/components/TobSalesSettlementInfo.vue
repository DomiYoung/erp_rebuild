<!-- tob 销售结算单 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" :disabled="+orderFlag===3" label-width="120px">
      <el-row>
        <el-col :span="6">
          <el-form-item label="结算单号" prop="settlement_no">
            <el-input v-model="formdata.settlement_no" disabled placeholder="结算单号" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="结算店铺" prop="shop_no">
            <el-select
              v-model="formdata.shop_no"
              class="w100"
              placeholder="请选择"
              filterable
              clearable
              @change="handleShopChange"
            >
              <el-option v-for="item in shopTblBillList" :key="item.value" :label="item.name" :value="item.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="对方主体公司" prop="cust_name">
            <el-input v-model="formdata.cust_name" disabled placeholder="对方主体公司" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="我方主体公司" prop="org_name">
            <el-input v-model="formdata.org_name" disabled placeholder="我方主体公司" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="结算时间范围" prop="settlement_date_range">
            <el-date-picker
              v-model="formdata.settlement_date_range"
              type="daterange"
              unlink-panels
              range-separator="-"
              value-format="yyyy-MM-dd"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              @change="handleDateRangeChange"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合计发货金额" prop="delivered_amount">
            <el-input v-model="formdata.delivered_amount" v-trim disabled placeholder="合计发货金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合计收货金额" prop="jd_received_amount">
            <el-input v-model="formdata.jd_received_amount" v-trim disabled placeholder="合计收货金额" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="合计结算金额" prop="settlement_amount">
            <el-input v-model="formdata.settlement_amount" v-trim disabled placeholder="申请总额" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="审批状态" prop="status_name">
            <el-input v-model="formdata.status_name" v-trim disabled placeholder="审批状态" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="记账推送状态" prop="nc_status_name">
            <el-input v-model="formdata.nc_status_name" v-trim disabled placeholder="记账推送状态" clearable filterable />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="结算账期" prop="created">
            <el-input v-model="formdata.created" v-trim disabled placeholder="结算账期" clearable filterable />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row class="mg_bom_05">
        <el-col v-if="+orderFlag !== 3" :span="24">
          <el-button
            :loading="generateLoading"
            type="primary"
            class="saveBtn hasIcon-btn primary-btn"
            @click="generateSettlementDetails"
          >生成结算明细</el-button>
          <el-button
            type="text"
            class="fz-l btnColor"
            :disabled="multipleSelection.length < 1"
            @click="handleRemove"
          >批量删除 <span v-if="multipleSelection.length" class="fz-13 btnColor">( {{ multipleSelection.length }} )</span>
          </el-button>
          <el-button type="text" class="fz-l btnColor fr" @click="handleAddRow">添加</el-button>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label-width="0">
            <CommonTable
              ref="table"
              :height="visible ? tableHeight - 300 : tableHeight"
              :total="0"
              :list="formdata.detail_list"
              :field-conf="fieldConf"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              cell-class-name="inputCell"
              :selection="+orderFlag!==3"
              @handleSelectionChangeAll="getSelectionData"
              @getSelectionData="getSelectionData"
              @rowClick="handleRowClick"
            />

            <el-card v-if="visible" class="box-card">
              <div slot="header" class="clearfix">
                <span>单据明细</span>
                <el-button class="fr" type="text" :disabled="false" @click="visible = false">关闭</el-button>
              </div>
              <el-form-item label-width="0">
                <CommonTable
                  ref="commonTable"
                  :height="200"
                  :total="0"
                  :list="detailTableList"
                  :field-conf="detailFieldConf"
                  header-cell-class-name="headerstyle2"
                  class="tableStyle3"
                  cell-class-name="inputCell"
                  :list-loading="detailsListLoading"
                />
              </el-form-item>
            </el-card>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <!-- 添加选择销售订单 -->
    <SalesOrderDialog ref="SalesOrderDialog" @getSalesOrderData="getSalesOrderData" />

  </div>
</template>
<script>
import waves from '@/directive/waves' // Waves directive
import { deepClone } from '@/utils/index'
import {
  GetShopBusinessByShopNo,
  CreateSettlement
} from '@/api/finance/tobSalesSettlement'
import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
import resizableTableMixin from '@/utils/resizableTableMixin'
import commonListApis from '@/api/commonPage/commonList.js'
import SalesOrderDialog from './SalesOrderDialog'

export default {
  name: 'TobSalesSettlementInfo',
  components: {
    CommonTable,
    SalesOrderDialog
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
        status_name: '草稿',
        settlement_date_range: []
      },
      originalDetailList: [], // 添加变量保存原始数据
      detail_function_method: 'GetJdSettleSalesOrderDetailList',
      initFieldList: [],
      fieldConf: {},
      activeTableRow: {},
      multipleSelection: [], // 多选
      shopTblBillList: [], // 店铺的下拉数据源
      generateLoading: false, // 生成结算明细 loading
      rules: {
        shop_no: [{ required: true, message: '不能为空', trigger: 'change' }],
        settlement_date_range: [{ required: true, message: '不能为空', trigger: 'change' }]
      },
      visible: false,
      detailsListLoading: false,
      detailFieldConf: {},
      detailTableList: [],
      detailListQuery: {
        page_size: 999,
        page_no: 1
      }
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

    /**
     * @description: 处理结算时间范围变化
     * @param {Array} val - 日期范围数组 [开始日期, 结束日期]
     * @return {void}
     */
    handleDateRangeChange(val) {
      this.$set(this.formdata, 'detail_list', [])
      if (val) {
        this.formdata.start_date = val[0]
        this.formdata.end_date = val[1]
      } else {
        this.formdata.start_date = ''
        this.formdata.end_date = ''
      }
    },

    /**
   * @description: 处理店铺选择变化
   * @param {String} shopNo - 选择的店铺编号
   * @return {void}
   */
    async handleShopChange(shop_no) {
      // 如果没有选择店铺编号，清空 cust_name 和 org_name
      if (!shop_no) {
        this.$set(this.formdata, 'cust_name', '')
        this.$set(this.formdata, 'org_name', '')
        this.$set(this.formdata, 'detail_list', [])
        return
      }
      try {
        const response = await GetShopBusinessByShopNo({ shop_no })
        if (response.data.res_status_code === '0') {
          this.$set(this.formdata, 'cust_name', response.data.res_content.cust_name)
          this.$set(this.formdata, 'org_name', response.data.res_content.org_name)
        } else {
          this.$message.error('未能获取店铺信息')
        }
      } catch (error) {
        this.$message.error('获取店铺信息时发生错误')
      }
    },

    /**
   * @description: 生成结算明细
   * @param {String}
   * @return {void}
   */
    async generateSettlementDetails() {
      try {
        this.generateLoading = true
        const { shop_no, start_date, end_date, id } = this.formdata
        const response = await CreateSettlement({ shop_no, start_date, end_date, id })
        if (response.data.res_status_code === '0') {
          this.$message.success('生成结算明细成功')
          this.$set(this.formdata, 'detail_list', response.data.res_content.refund_list || [])
        } else {
          this.$message.error(response.data.res_message)
        }
      } catch (error) {
        this.$message.error('生成结算明细失败')
      } finally {
        this.generateLoading = false
      }
    },

    /**
     * @description: 格式化数据源
     * @return {*}
     */
    async initData() {
      // 格式化结算时间范围
      this.formdata.settlement_date_range = [this.formdata.start_date, this.formdata.end_date]

      // 保存原始detail_list数据
      this.originalDetailList = deepClone(this.formdata.detail_list || [])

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
      // 获取店铺下拉数据源
      this.GetShopTblBillList()

      // 获取初始化表头
      this.$set(this, 'initFieldList', await this.getUserFieldList(this.detail_function_method))
      // 格式化表头list
      this.formatFieldList()
    },

    /**
     * @description: 获取店铺下拉数据源
     * @param {*} query
     * @return {*}
     */

    async GetShopTblBillList() {
      try {
        const PageInfo = {
          page_size: 999,
          page_no: 1
        }
        const params = {
          DocModel: 'DropDownList',
          queryName: 'jd_shop_bill',
          Query: {},
          ...PageInfo
        }
        const paramsObj = {
          module: 'nc',
          params: { ...params }
        }

        const res = await commonListApis.GetDocumentPageList(paramsObj)

        if (res.data.res_status_code === '0') {
          this.shopTblBillList = res.data.res_content.data_list
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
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
     * @description: 勾选事件
     * @param {*} val - 勾选的明细列表数据
     * @return {*}
     */
    getSelectionData(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 对选中的明细列表进行删除
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.sales_refund_id === item.sales_refund_id) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
          // 关闭单据明细
          this.visible = false
        })
    },

    /**
     * @description: 添加信息
     * @param {*} formdata
     * @param {*} row
     * @param {*} index
     * @return {*}
     */
    handleAddRow() {
      // 检查结算时间和结算店铺是否为空
      if (!this.formdata.settlement_date_range || this.formdata.settlement_date_range.length === 0) {
        this.$message.warning('结算时间不能为空')
        return
      }
      if (!this.formdata.shop_no) {
        this.$message.warning('结算店铺不能为空')
        return
      }
      const { settlement_date_range, shop_no } = this.formdata

      const filter_ids = (this.formdata.detail_list.length > 0 && this.formdata.detail_list.map(item => item.sales_refund_id).join(',')) || '' // 去重过滤字符串逗号拼接

      // 处理已删除的数据ID，用于找到当前被删掉的数据
      const currentIds = this.formdata.detail_list.map(item => item.sales_refund_id)
      const deletedIds = this.originalDetailList
        .filter(item => !currentIds.includes(item.sales_refund_id))
        .map(item => item.sales_refund_id)

      // 拿到当前删除的id 用于查询数据
      const current_delete_ids = deletedIds.length > 0 ? deletedIds.join(',') : ''

      const data = {
        settlement_date_range,
        shop_no,
        filter_ids,
        current_delete_ids
      }
      this.$refs.SalesOrderDialog.openDialog({ ...data })
    },

    /**
     * @description: 引用回调事件
     * @param {Array} selectedData - 选择添加商品的数据
     * @return {type}
     */
    getSalesOrderData(selectedData) {
      if (selectedData && selectedData.length > 0) {
        const listData = deepClone(selectedData)
        this.$set(this.formdata, 'detail_list', [...this.formdata.detail_list, ...listData])
        // 告诉表格重新计算布局
        this.$nextTick(() => {
          this.resizeTable()
        })
      }
    },

    /**
     * @description: 点击当前行操作
     * @param {*} childProps
     * @return {*}
     */
    handleRowClick(childProps) {
      const { row } = childProps
      this.activeTableRow = row

      this.getDetailList()
      this.visible = true
    },

    /**
     * @description: 查询明细数据
     * @param {*} row id
     * @return {*}
     */

    getDetailList() {
      this.detailsListLoading = true
      const params = {
        DocModel: 'JDShopSettlement',
        queryName: 'GetJdSettleOrderGoodsDetailList',
        page_size: this.detailListQuery.page_size,
        page_no: this.detailListQuery.page_no,
        Query: {
          sales_refund_id: this.activeTableRow.sales_refund_id
        }
      }
      const paramsObj = {
        module: 'nc',
        params: { ...params }
      }
      commonListApis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.detailTableList = list
          this.detailFieldConf = res.data.res_content.field_conf
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.detailsListLoading = false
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
          // 处理已删除的数据ID
          const currentIds = this.formdata.detail_list.map(item => item.id)
          const deletedIds = this.originalDetailList
            .filter(item => !currentIds.includes(item.id))
            .map(item => item.id)

          // 如果有删除的ID，添加到formdata中
          if (deletedIds.length > 0) {
            this.formdata.delete_ids = deletedIds.join(',')
          }

          this.$emit('validateForm', this.formdata)
        } else {
          this.$message.error('请检查表单填写是否正确')
        }
      })
    }
  }
}

</script>

<style lang="scss" scoped>
.btnColor{
  color: #46b7b7;
}

/deep/.el-card__header {
  padding: 6px 20px;
  line-height: 29px;
}

</style>
