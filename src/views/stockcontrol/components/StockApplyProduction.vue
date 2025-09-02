<!-- 生产分析-选择生产单 -->
<template>
  <div class="chooseProduction">
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择采购申请单" top="5vh" width="1250px">
      <div class="filter-container">
        <span class="filter-item">
          <el-date-picker
            v-model="listQuery.deliveryDate"
            style="width: 220px;"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="—"
            start-placeholder="交货日期"
            end-placeholder="结束日期"/>
        </span>
        <el-input
          v-model="listQuery.provider_name"
          placeholder="请输入供应商名称"
          clearable
          filterable
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-model="listQuery.goods_name"
          placeholder="请输入产品名称"
          clearable
          filterable
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-model="listQuery.wdt_spec_no"
          placeholder="请输入产品编号"
          clearable
          filterable
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-input
          v-model="listQuery.planned_no"
          placeholder="请输入采购申请单号"
          clearable
          filterable
          style="width: 150px;"
          class="filter-item"
          @keyup.enter.native="handleFilter" />
        <el-button icon="el-icon-search" class="filter-item" @click="handleFilter"/>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="1"
        :data="list"
        :height="500"
        class="tableStyle2"
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        @selection-change="handleSelectionChange">
        <el-table-column type="selection" width="40"/>
        <el-table-column label="采购申请单号" prop="planned_no" sortable align="left" >
          <template slot-scope="scope">
            <span>{{ scope.row.planned_no }}</span>
          </template>
        </el-table-column>
        <!-- @todo -->
        <el-table-column label="状态" prop="status" sortable align="center" >
          <template slot-scope="scope">
            <tag :scene="statusStyleFitler(scope.row.status)">{{ statusFitler(scope.row.status) }}</tag>
          </template>
        </el-table-column>
        <el-table-column label="供应商名称" prop="provider_name" sortable align="left" >
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单人" prop="create_user_name" sortable align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单日期" prop="create_time" sortable align="left" >
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.create_time, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
      </el-table>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleSure">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { GetBaseData } from '@/api/common'
import Apis from '@/api/commonPage/commonList.js'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'StockProduction',
  components: { },
  props: {
    shareType: {
      type: Number,
      default: 1 // 打开/关闭供应商模态框
    },
    ignore: {
      type: Array,
      default: function() {
        return []
      }
    },
    organization_id: {
      type: Number,
      default: null,
      reqiure: true
    }
  },
  data() {
    return {
      listLoading: false,
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        material_category: '001'
      },
      list: [],
      multipleSelection: [],
      dialogVisible: false, //
      organizationList: [],
      material_category_list: [],
      baseInfo: {}
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    async getInfo() {
      await GetBaseData({ codetypes: 'plannedOrderStatus' }).then(response => {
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
    initListQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      // 制单开始/结束日期
      if (this.listQuery.deliveryDate && this.listQuery.deliveryDate.length > 0) {
        listQuery.expected_in_time_start = this.listQuery.deliveryDate[0]
        listQuery.expected_in_time_end = this.listQuery.deliveryDate[1]
      } else {
        listQuery.expected_in_time_start = ''
        listQuery.expected_in_time_end = ''
      }
      return listQuery
    },
    getList() {
      this.listLoading = true
      const listQuery = this.initListQuery()
      const listQueryData = {
        DocModel: 'PlannedOrder',
        queryName: null,
        Query: listQuery,
        page_size: listQuery.page_size,
        page_no: listQuery.page_no
      }
      const params = {
        module: 'erp',
        params: { ...listQueryData }
      }
      Apis.GetDocumentPageList({
        ...params
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          const { data_list } = res.data.res_content
          this.list = data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 点击打开弹窗
    handleOpen() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.table.clearSelection()
        this.getList()
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleSure() {
      console.log('this.multipleSelection', this.multipleSelection)
      this.$emit('updateList', this.multipleSelection)
      this.dialogVisible = false
    },
    statusStyleFitler(value) {
      let style = ''
      this.baseInfo.plannedOrderStatus.forEach(element => {
        if (value == element.value) {
          style = element.style_label
        }
      })
      return style
    },
    statusFitler(value) {
      let label = ''
      this.baseInfo.plannedOrderStatus.forEach(element => {
        if (value == element.value) {
          label = element.name
        }
      })
      return label
    }
  }
}
</script>

<style scoped>
.chooseMain >>> .el-input__suffix .el-input__validateIcon {
  display: none !important;
}
.purchaseNo >>> .el-input__inner {
  padding-right: 15px;
  padding-left: 15px;
}
.el-table >>> .warning-row {
  background-color: blue;
}
</style>
