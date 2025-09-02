<!-- 委外1.5期需求
1.生产分析(已补原型)
2.打印物料需求单(已补原型)
3.生产单用料分析（原有原型）
4.商品列表（原有原型）
5.权限管理
服装(缙嘉)-本期不做
 -->

<!-- 物料库存查询列表 -->
<template>
  <div class="app-container padding-tabs">
    <split-pane :min-percent="50" :default-percent="50" split="horizontal">
      <template slot="paneL">
        <el-form ref="form" :model="formdata" label-position="right" label-width="100px" style="height:100%;">
          <div class="filter-container flex_between_start">
            <div>
              <el-button
                :disabled="formdata.tableList.length >0 && formdata.orderFlagType !== 1"
                type="default"
                size="mini"
                icon="el-icon-plus"
                @click.stop="handleChooseStock">选择采购单</el-button>
              <el-button
                :disabled="formdata.tableList.length >0 && formdata.orderFlagType !== 0"
                type="default"
                size="mini"
                icon="el-icon-plus"
                @click.stop="handleChooseStockApply">选择采购申请单</el-button>
              <el-button
                :disabled="formdata.tableList.length >0 && formdata.orderFlagType !== 2"
                type="default"
                size="mini"
                icon="el-icon-plus"
                @click.stop="handleChooseProduction">选择生产单</el-button>
              <el-button
                :disabled="formdata.tableList.length >0 && formdata.orderFlagType !== 3"
                type="default"
                size="mini"
                icon="el-icon-plus"
                @click.stop="handleChooseOutSourcing">选择委外单</el-button>
              <el-button
                :disabled="formdata.tableList.length >0 && formdata.orderFlagType !== 4"
                type="default"
                size="mini"
                icon="el-icon-plus"
                @click.stop="handleChooseGoods">选择商品</el-button>
            </div>
            <div>
              <el-button type="default" size="mini" icon="el-icon-delete" @click.stop="handleDelete()">清空</el-button>
            </div>
          </div>
          <div class="table-wrapper">
            <el-table
              v-loading="listLoading"
              ref="table"
              :key="tableKey"
              :data="formdata.tableList"
              :height="tableHeight"
              class="tableStyle2"
              element-loading-text="拼命加载中"
              stripe
              fit
              highlight-current-row
              style="width: 100%;"
              header-cell-class-name="headerstyle2"
              @header-contextmenu="openHeaderMenu"
              @header-dragend="handleDragent"
              @selection-change="handleSelectionChange">
              <el-table-column
                type="selection"
                width="55"/>
              <el-table-column label="产品编号" prop="wdt_spec_no" align="left" width="160">
                <template slot-scope="scope">
                  <span>{{ scope.row.wdt_spec_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="产品名称" prop="goods_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="单位" prop="unit_name" align="left" width="100">
                <template slot-scope="scope">
                  <span>{{ scope.row.unit_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="需求数量" prop="analysis_num" align="right" width="120">
                <template slot-scope="scope">
                  <span>{{ scope.row.analysis_num }}</span>
                </template>
              </el-table-column>
              <el-table-column label="单据类型" prop="bill_type" align="center" width="120">
                <template slot-scope="scope">
                  <span>{{ scope.row.bill_type }}</span>
                </template>
              </el-table-column>
              <el-table-column label="单号" prop="bill_no" align="left" width="150">
                <template slot-scope="scope">
                  <span>{{ scope.row.bill_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="制单人" prop="create_user_name" align="left" width="120">
                <template slot-scope="scope">
                  <span>{{ scope.row.create_user_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="制单日期" prop="create_time" align="left" width="120">
                <template slot-scope="scope">
                  <span>{{ parseTime(scope.row.create_time, '{y}-{m}-{d}') }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
      </template>
      <template slot="paneR">
        <div style="width:100%;height:100%">
          <MaterialAnalysis
            ref="MaterialAnalysis"
            :organization_id="formdata.organization_id"
            :type="formdata.orderFlagType"
            :data="formdata"
            :details="details"/>
        </div>
      </template>
    </split-pane>
    <!-- 采购单分析 -->
    <StockProduction
      ref="StockProduction"
      :organization_id="formdata.organization_id"
      @updateList="updateStockProductionsList"/>
    <!-- 采购单申请单分析 -->
    <StockApplyProduction
      ref="StockApplyProduction"
      :organization_id="formdata.organization_id"
      @updateList="updateStockApplyProductionsList"/>
    <!-- 生产单分析 -->
    <ChooseProduction
      ref="ChooseProduction"
      :organization_id="formdata.organization_id"
      @updateList="updateProductionsList"/>
    <!-- 商品分析 -->
    <ChooseMaterial
      ref="ChooseMaterial"
      :title="'选择商品'"
      :organization_id="formdata.organization_id"
      :material_category="'001'"
      @updateList="updateGoodsList"/>
    <!-- 委外单分析 -->
    <ChooseOutSourcingAnalysis
      ref="ChooseOutSourcingAnalysis"
      :organization_id="formdata.organization_id"
      @updateList="updateOutSourcingList"/>
  </div>
</template>
<script>
import {
  GetErpaOrgBaseList,
  GetBOMByProductionOrder,
  GetMapleOutsourceByOutsourceIdArray,
  GetPurchaseOrderDetailByPurchaseIdArray,
  GetBomWithoutPaginated,
  GetCgPlanneOrderDetailByIdList
} from '@/api/baseInfo'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import splitPane from 'vue-splitpane'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import AdvancedSearch from '@/components/AdvancedSearch'
import ChooseProduction from './components/ChooseProduction'
import StockProduction from './components/StockProduction'
import StockApplyProduction from './components/StockApplyProduction'
import ChooseMaterial from './components/ChooseMaterial'
import MaterialAnalysis from './components/MaterialAnalysis'
import ChooseOutSourcingAnalysis from './components/ChooseOutSourcingAnalysis'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ProductionAnalysis',
  components: {
    AdvancedSearch,
    HeaderContextmenu,
    splitPane,
    ChooseProduction,
    ChooseMaterial,
    MaterialAnalysis,
    ChooseOutSourcingAnalysis,
    StockProduction,
    StockApplyProduction
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: 500
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        outsource_status: '',
        action_flag: '1'
      }, // 搜索条件
      activeTableRow: {},
      field_conf: {},
      formdata: {
        tableList: [],
        organization_id: 3,
        orderFlagType: 0
      },
      details: [],
      organizationList: [],
      typeFunctionName: ''
    }
  },
  mounted() {

  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {},
    getInfo() {
      GetErpaOrgBaseList().then(response => {
        if (response.data.res_status_code === '0') {
          this.organizationList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // bom下拉
    /**
     * @description:
     * @param {*} tableList
     * @param {*} material_ids
     * @param {*} type 0 采购申请单 1 采购单 2 生产单 3 委外单 4 商品
     * @return {*}
     */
    async initBomListAndTableList(tableList, material_ids, type) {
      this.formdata.tableList = []
      this.listLoading = true
      const fnMap = {
        'updateProductionsList': GetBOMByProductionOrder,
        'updateOutSourcingList': GetMapleOutsourceByOutsourceIdArray,
        'updateStockProductionsList': GetPurchaseOrderDetailByPurchaseIdArray,
        'updateStockApplyProductionsList': GetCgPlanneOrderDetailByIdList
      }
      var functionName = fnMap[this.typeFunctionName] || GetBomWithoutPaginated
      if (functionName === GetBomWithoutPaginated) {
        var params = {
          material_ids
        }
      } else {
        if (functionName === GetCgPlanneOrderDetailByIdList) {
          params = {
            ids: material_ids.join(',')
          }
        } else {
          params = [
            ...material_ids
          ]
        }
      }
      await functionName(params).then(response => {
        if (response.data.res_status_code === '0') {
          this.listLoading = false
          const stockSkuList = response.data.res_content
          this.formdata.tableList.push(...(type > 3 ? tableList : stockSkuList))
          this.formdata.orderFlagType = type
        } else {
          this.listLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      }).catch(err => {
        this.listLoading = false
        console.log('err', err)
      })
    },
    // 选择的商品映射后勾选
    handleSelectRow(list) {
      list.forEach(row => {
        this.$refs.table.toggleRowSelection(row)
      })
    },
    // 选择采购单
    handleChooseStock() {
      this.$refs.StockProduction.handleOpen()
    },
    // 映射所选采购单
    async updateStockProductionsList(list) {
      const bill_ids = []
      const tableList = []
      list.forEach(product => {
        tableList.push(product)
        bill_ids.push(product.id)
      })
      // 制造bom_list
      if (!bill_ids) return
      this.typeFunctionName = 'updateStockProductionsList'
      await this.initBomListAndTableList(tableList, bill_ids, 1)
    },
    // 采购申请单
    handleChooseStockApply() {
      this.$refs.StockApplyProduction.handleOpen()
    },
    // 映射所选采购单
    async updateStockApplyProductionsList(list) {
      const bill_ids = []
      const tableList = []
      list.forEach(product => {
        tableList.push(product)
        bill_ids.push(product.id)
      })
      // 制造bom_list
      if (!bill_ids) return
      this.typeFunctionName = 'updateStockApplyProductionsList'
      await this.initBomListAndTableList(tableList, bill_ids, 0)
    },
    // 选择生产单
    handleChooseProduction() {
      this.$refs.ChooseProduction.handleOpen()
    },
    // 映射所选生产单
    async updateProductionsList(list) {
      this.formdata.tableList = []
      const bill_ids = []
      const tableList = []
      list.forEach(product => {
        if (this.formdata.tableList.length !== 0) {
          if (product.bill_type !== '生产单') return
          const isInclude = this.formdata.tableList.some(item => product.bill_no === item.bill_no)
          if (!isInclude) { // 如果列表有就不插入
            tableList.push(product)
            // material_ids += `${product.material_id},`
            bill_ids.push(product.bill_id)
          }
        } else {
          tableList.push(product)
          bill_ids.push(product.bill_id)
          // material_ids += `${product.material_id},`
        }
      })
      // 制造bom_list
      if (!bill_ids) return
      this.typeFunctionName = 'updateProductionsList'
      await this.initBomListAndTableList(tableList, bill_ids, 2)
    },
    // 选择委外单
    handleChooseOutSourcing() {
      this.$refs.ChooseOutSourcingAnalysis.handleOpen()
    },
    // 映射所选委外单
    async updateOutSourcingList(list) {
      this.formdata.tableList = []
      const bill_ids = []
      const tableList = []
      list.forEach(product => {
        if (this.formdata.tableList.length !== 0) {
          if (product.bill_type !== '委外单') return
          const isInclude = this.formdata.tableList.some(item => product.bill_no === item.bill_no)
          if (!isInclude) { // 如果列表有就不插入
            tableList.push(product)
            // material_ids += `${product.material_id},`
            bill_ids.push(product.bill_id)
          }
        } else {
          tableList.push(product)
          // material_ids += `${product.material_id},`
          bill_ids.push(product.bill_id)
        }
      })
      // 制造bom_list
      if (!bill_ids) return
      this.typeFunctionName = 'updateOutSourcingList'
      await this.initBomListAndTableList(tableList, bill_ids, 3)
    },
    // 选择商品
    handleChooseGoods() {
      this.$refs.ChooseMaterial.handlePurchaseNo()
    },
    // 映射所选商品
    async updateGoodsList(list) {
      this.formdata.tableList = []
      let material_ids = ''
      const tableList = []
      list.forEach(product => {
        // 处理字段
        product.bill_type = '产品'
        this.$set(product, 'wdt_spec_no', product.wdt_spec_no) // 产品编号
        this.$set(product, 'goods_name', product.goods_name) // 产品名称
        this.$set(product, 'bom_id', '') // bom
        this.$set(product, 'quantity', 0) // 需求数量
        this.$set(product, 'stock_num', 0) // 产品名称
        this.$set(product, 'analysis_num', 0)
        this.$set(product, 'material_id', product.id) // 产品名称
        if (this.formdata.tableList.length !== 0) {
          if (product.bill_type !== '产品') return
          const isInclude = this.formdata.tableList.some(item => product.id === item.id)
          if (!isInclude) { // 如果列表有就不插入
            tableList.push(product)
            material_ids += `${product.id},`
          }
        } else {
          tableList.push(product)
          material_ids += `${product.id},`
        }
      })
      // 制造bom_list
      if (!material_ids) return
      this.typeFunctionName = 'updateGoodsList'
      await this.initBomListAndTableList(tableList, material_ids, 4)
    },
    // 删除
    handleDelete() {
      this.formdata.tableList = []
      // this.details.forEach(item => {
      //   const index = this.formdata.tableList.indexOf(item)
      //   this.formdata.tableList.splice(index, 1)
      // })
    },
    // 切换公司查询下方仓库下拉
    handleOrganization() {
      this.$nextTick(() => {
        this.$set(this.formdata, 'tableList', [])
        this.$refs['MaterialAnalysis'].getInfo()
      })
    },
    handleSelectionChange(val) {
      this.details = val
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime, amountFormat
  }
}
</script>

<style lang="scss" scoped>
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}
.table-wrapper{
  height: calc(100% - 80px);
}
/deep/.text-left .el-input__inner {
  text-align: left;
}

/deep/.splitter-pane.splitter-paneR.horizontal {
  z-index: 10!important;
}
</style>
