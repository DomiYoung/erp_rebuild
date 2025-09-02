<template>
  <!--  退货处置 -->
  <div class="app-container padding-10-container">
    <div v-if="!isShowSelection" class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-trim
            v-model="listQuery.import_month"
            value-format="yyyy-MM"
            clearable
            style="width: 120px;vertical-align: middle;margin-bottom: 10px;"
            type="month"
            placeholder="账期"
            @keyup.enter.native="handleFilter"/>
          <el-select v-trim v-model="listQuery.order_status" class="filter-item" clearable style="width: 120px;" placeholder="状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.shipment_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.new_src_tid" placeholder="样品单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.new_trade_no" placeholder="样品单旺店通单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.material_out_order" placeholder="材料出库单" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.receivable_order" placeholder="应收单" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.receivable_package" placeholder="应收单打包号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.ori_src_tids" placeholder="原始单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.ori_trade_no" placeholder="旺店通单号" clearable filterable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.outstore_sned_status" class="filter-item" clearable style="width: 110px;" placeholder="出库单推送状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.materialout_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.receivable_send_status" class="filter-item" clearable style="width: 110px;" placeholder="应收单推送状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.receivable_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.receivable_data_status" class="filter-item" clearable style="width: 130px;" placeholder="应收单生成状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.receivable_data_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.receivable_package_status" class="filter-item" clearable style="width: 130px;" placeholder="应收单打包状态" @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.receivable_package_status" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <el-button v-waves :loading="exportLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleExport()">导 出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px"/>
        </div>
      </AdvancedSearch>
    </div>
    <el-row v-if="isShowSelection&&multipleSelection.length>0" type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        <div class="left-choose-container">
          <i class="el-icon-close cp" @click="closeFloatHeader"></i>
        </div>
        <span class="choose-text-container">已选择 {{ multipleSelection.length }} 项</span>
        <div class="opr-button-container">
          <el-button v-waves size="mini" round type="default" @click="handleOperate('0')">生成材料出库单</el-button>
          <el-button v-waves size="mini" round type="default" @click="handleOperate('1')">推送材料出库单</el-button>
          <el-button v-waves size="mini" round type="default" @click="handleOperate('2')">生成应收单</el-button>
          <el-button v-waves size="mini" round type="default" @click="handleOperate('3')">应收单打包</el-button>
          <el-button v-waves size="mini" round type="default" @click="handleOperate('4')">推送应收单</el-button>
        </div>
      </el-col>
    </el-row>
    <el-row type="flex" align="middle">
      <el-col :span="24" class="listChoose-floatHeader-container">
        金额合计：{{ totalPrice }} 元
      </el-col>
    </el-row>
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      height="68vh"
      @refresh="getList"
      @getSelectionData="getSelectionData"
      @handleSelectionChangeAll="handleSelectionChangeAll"/>
  </div>

</template>

<script>
import { QueryReturnDisposal, CreateMaterialOutOrder, CreateMaterialRecOrder, PushMaterialRecOrder, PushMaterialOutOrder, MaterialRecOrderPackage, ExportExcel } from '@/api/finance'
import {
  GetBaseDataInt
} from '@/api/common'
import { parseTime, deepClone } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'ReturnDisposal',
  components: {
    CommonTable,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        import_month: this.getdatatime() // 默认上个月
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      isShowSelection: false, // 是否显示选中项顶部显示栏
      multipleSelection: [],
      total: 0,
      baseInfo: {},
      apiList: [
        CreateMaterialOutOrder, // 生成材料出库单
        PushMaterialOutOrder, // 推送材料出库单
        CreateMaterialRecOrder, // 生成应收单
        MaterialRecOrderPackage, // 应收单打包
        PushMaterialRecOrder // 推送应收单
      ],
      exportLoading: false,
      totalPrice: 0

    }
  },
  computed: {},
  watch: {
    multipleSelection: {
      handler(newVal, oldVal) {
        if (newVal.length > 0) {
          this.isShowSelection = true
        } else {
          this.isShowSelection = false
        }
      },
      deep: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    this.getList()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    checkPermissionByMeta,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */

    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      QueryReturnDisposal({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
          this.totalPrice = response.data.res_content.sum_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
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
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseDataInt({
        codetypes:
          'materialout_status,receivable_status,shipment_status,receivable_data_status,receivable_package_status'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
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
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleOperate(type) {
      if (this.multipleSelection.length < 1) return
      // type == '0' && this.multipleSelection.every(item => item.order_status == 3) 生成材料出库单=》状态为当月发货或历史发货
      // type == '1' && this.multipleSelection.every(item => item.material_send_status == 0) 推送材料出库单=》出库单推送状态为待推送
      // type == '2' && this.multipleSelection.every(item => item.order_status == 3) 生成应收单=》出库单推送状态必须为推送成功并且状态为当月发货或历史发货
      // type == '3' && this.multipleSelection.every(item => item.receivable_package_status == true) 应收单打包=》状态为待打包
      // type == '4' && this.multipleSelection.every(item => item.receivable_send_status == 0) 推送应收单=》应收单推送状态为待推送
      if ((type == '0') && !this.multipleSelection.every(item => item.order_status == 3 || item.order_status == 5)) {
        return this.$message.warning('状态必须为当月发货或历史发货')
      } else if (type == '1' && !this.multipleSelection.every(item => item.material_send_status == 0)) {
        return this.$message.warning('出库单推送状态必须为待推送')
      } else if (type == '2' && !this.multipleSelection.every(item => item.material_send_status == 1 && (item.order_status == 3 || item.order_status == 5))) {
        return this.$message.warning('出库单推送状态必须为推送成功并且状态为当月发货或历史发货')
      } else if (type == '3' && !this.multipleSelection.every(item => item.receivable_package_status == false)) {
        return this.$message.warning('应收单打包状态必须为待打包')
      } else if (type == '4' && !this.multipleSelection.every(item => item.receivable_send_status == 0)) {
        return this.$message.warning('应收单推送状态必须为待推送')
      } else {
        const id = this.multipleSelection.map(m => m.id)
        this.apiList[+type]({ id }).then(response => {
          if (+response.data.res_status_code === 0) {
            this.$message.success('操作成功')
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    selectChange() {},
    /**
     * @description: 关闭头部浮窗事件
     * @param {*}
     * @return {*}
     */
    closeFloatHeader() {
      this.isShowSelection = false
      this.$refs.commonTable.$emit('tableclearSelection', '')
    },
    /**
     * @description: 全选
     * @param {*}
     * @return {*}
     */
    handleSelectionChangeAll(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    getdatatime() { // 默认显示上个月
      const ct_month = new Date()
      let y = ct_month.getFullYear()
      let m = ct_month.getMonth()
      y = m == 0 ? y - 1 : y
      m = m < 10 ? '0' + m : m
      return y + '-' + m
    },

    // 导出数据
    handleExport() {
      this.exportLoading = true
      ExportExcel(this.listQuery).then(res => {
        this.exportLoading = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}
/deep/.advancedBtn {
  margin: 0px 0 -20px 0;
}
</style>
