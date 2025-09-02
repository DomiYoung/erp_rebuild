<!-- 生产分析-选择生产单 -->
<template>
  <div class="chooseProduction">
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="选择生产单" top="5vh" width="1250px">
      <div class="filter-container">
        <span class="filter-item">
          <el-date-picker v-model="listQuery.deliveryDate" style="width: 220px;" type="daterange" value-format="yyyy-MM-dd" range-separator="—" start-placeholder="交货日期" end-placeholder="结束日期"/>
        </span>
        <el-input v-model="listQuery.provider_name" placeholder="请输入供应商名称" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-model="listQuery.goods_name" placeholder="请输入产品名称" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-model="listQuery.wdt_spec_no" placeholder="请输入产品编号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-model="listQuery.process_no" placeholder="请输入生产单号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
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
        <el-table-column label="生产单号" prop="bill_no" sortable align="left" width="110">
          <template slot-scope="scope">
            <span>{{ scope.row.bill_no }}</span>
          </template>
        </el-table-column>
        <!-- @todo -->
        <el-table-column label="状态" prop="process_status" sortable align="center" width="100">
          <template slot-scope="scope">
            <tag :scene="statusStyleFitler(scope.row.process_status)">{{ statusFitler(scope.row.process_status) }}</tag>
          </template>
        </el-table-column>
        <el-table-column label="交货日期" prop="delivery_date" sortable align="left" width="100">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.delivery_date, '{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="委外供应商" prop="provider_name" sortable align="left" width="170">
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="产品编号" prop="wdt_spec_no" sortable align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="产品名称" prop="goods_name" sortable align="left" width="220">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" prop="quantity" sortable align="right" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.quantity }}</span>
          </template>
        </el-table-column>
        <el-table-column label="单位" prop="unit_name" sortable align="left" width="80">
          <template slot-scope="scope">
            <span>{{ scope.row.unit_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单人" prop="create_user_name" sortable align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.create_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="制单日期" prop="create_time" sortable align="left" width="100">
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
import { GetMapleProductionAuditList } from '@/api/production'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'ChooseProduction',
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
      status_list: [
        { label: '全部状态', value: '', style: 'start' },
        { label: '草稿', value: '00', style: 'start' },
        { label: '待审核', value: '10', style: 'wait' },
        { label: '已审核', value: '20', style: 'primary' },
        { label: '生产中', value: '30', style: 'success' },
        { label: '生产暂停', value: '40', style: 'danger' },
        { label: '已完成', value: '50', style: 'finish' },
        { label: '已作废', value: '90', style: 'finish' },
        { label: '终止生产', value: '100', style: 'finish' }
      ],
      baseInfo: {}
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    initListQuery() {
      const listQuery = Object.assign({}, this.listQuery)
      // if (listQuery.organization_id) {
      //   listQuery.organization_id = listQuery.organization_id.join(',')
      // }
      // 制单开始/结束日期
      if (this.listQuery.deliveryDate && this.listQuery.deliveryDate.length > 0) {
        listQuery.s_delivery_date = this.listQuery.deliveryDate[0]
        listQuery.e_delivery_date = this.listQuery.deliveryDate[1]
      } else {
        listQuery.s_delivery_date = ''
        listQuery.e_delivery_date = ''
      }
      return listQuery
    },
    getList() {
      this.listLoading = true
      const listQuery = this.initListQuery()
      GetMapleProductionAuditList({
        organization_id: this.organization_id,
        ...listQuery
      }).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 查询
    handleFilter() {
      this.listQuery.page_no = 1
      // 默认按交货日期降序排序
      this.listQuery.direction = 'desc'
      this.listQuery.order_by = 'delivery_date'
      this.getList()
    },
    getInfo() {
      // GetErpaOrgBaseList().then(response => {
      //   if (response.data.res_status_code == 0) {
      //     this.organizationList = response.data.res_content
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: response.data.res_message,
      //       duration: '5000'
      //     })
      //   }
      // })
      GetBaseData({ codetypes: 'process_status' }).then(response => {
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
    // 点击打开弹窗
    handleOpen() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs.table.clearSelection()
        this.$set(this.listQuery, 'organization_id', this.organization_id)
        this.getList()
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleSure() {
      this.$emit('updateList', this.multipleSelection)
      this.dialogVisible = false
    },
    statusStyleFitler(value) {
      let style = ''
      this.baseInfo.process_status.forEach(element => {
        if (value == element.value) {
          style = element.style_label
        }
      })
      return style
    },
    statusFitler(value) {
      let label = ''
      this.baseInfo.process_status.forEach(element => {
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
