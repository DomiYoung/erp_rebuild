<template>
  <div>
    <div class="filter-container">
      <el-button :disabled="multipleSelection.length>0?false:true" type="primary" @click="handleDeal">处理</el-button>
    </div>
    <CommonTable
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      :selection="true"
      :select-init="selectInit"
      style="padding-top: 10px"
      height="50vh"
      @getSelectionData="getSelectionData"
      @refresh="getList"
    >

      <!-- 出入库单号 -->
      <template slot-scope="scope" slot="stockio_no">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.stockio_no }}</span>
      </template>

      <!-- 来源单号 -->
      <template slot-scope="scope" slot="src_order_no">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.src_order_no }}</span>
      </template>

      <!-- 类型 -->
      <template slot-scope="scope" slot="type">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.type }}</span>
      </template>

      <!-- 期初 -->
      <template slot-scope="scope" slot="stock_num_old">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.stock_num_old }}</span>
      </template>

      <!-- 期末 -->
      <template slot-scope="scope" slot="stock_num_new">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.stock_num_new }}</span>
      </template>

      <!-- 数量 -->
      <template slot-scope="scope" slot="num">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.num }}</span>
      </template>

      <!-- 操作时间 -->
      <template slot-scope="scope" slot="process_time">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ parseTime(scope.row.process_time) }}</span>
      </template>

      <!-- 备注 -->
      <template slot-scope="scope" slot="remark">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.remark }}</span>
      </template>

      <!-- WDT出入库 -->
      <template slot-scope="scope" slot="wdt_stockio_no">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_stockio_no }}</span>
      </template>

      <!-- WDT来源单 -->
      <template slot-scope="scope" slot="wdt_src_order_no">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_src_order_no }}</span>
      </template>

      <!-- 类型 -->
      <template slot-scope="scope" slot="wdt_type">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_type }}</span>
      </template>

      <!-- 期初 -->
      <template slot-scope="scope" slot="wdt_stock_num_old">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_stock_num_old }}</span>
      </template>

      <!-- 期末 -->
      <template slot-scope="scope" slot="wdt_stock_num_new">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_stock_num_new }}</span>
      </template>

      <!-- 数量 -->
      <template slot-scope="scope" slot="wdt_num">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_num }}</span>
      </template>

      <!-- 操作时间 -->
      <template slot-scope="scope" slot="wdt_process_time">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ parseTime(scope.row.wdt_process_time) }}</span>
      </template>

      <!-- 备注 -->
      <template slot-scope="scope" slot="wdt_remark">
        <span :style="{ color: scope.row.is_red ? 'red' : '' }">{{ scope.row.wdt_remark }}</span>
      </template>

      <template slot-scope="scope" slot="action_type">
        <el-select v-trim v-model="scope.row.action_type" style="width:100%;" clearable filterable placeholder="处理类型">
          <el-option v-for="item in wdt_diffActionList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
      </template>
    </CommonTable>

    <div slot="footer" class="flex_end_center">
      <el-button @click="handlerCloseDialogDetail()">关闭</el-button>
    </div>

  </div>
</template>

<script>
import { DealWithstatus, QueryDifferenceHistoryDetails } from '@/api/systemOperation'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import { GetBaseDataByCodetype } from '@/api/common'

export default {
  name: 'MiddleDetailDiff',
  directives: { waves },
  components: { CommonTable },
  props: {
    detailData: {
      type: Object,
      default: Object
    }
  },
  data() {
    return {
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      multipleSelection: [],
      wdt_diffActionList:[],
      typeList: [
        {
          value: '1',
          name: '入库反审核'
        },
        {
          value: '2',
          name: '撤销出库'
        },
        {
          value: '3',
          name: '未同步出库单'
        },
        {
          value: '4',
          name: '未同步入库单'
        },
        {
          value: '5',
          name: '撤销出库多余'
        }
      ]
    }
  },
  watch: {

  },
  created() {
    // 获取信息
    this.getInfo()
  },
  mounted() {

  },
  methods: {
    parseTime,
    // number_format,

    getList() {
      this.listLoading = true
      this.listQuery.type_name = this.detailData.type_name
      this.listQuery.goods_no = this.detailData.goods_no
      this.listQuery.warehouse_no = this.detailData.warehouse_no
      this.listQuery.statistic_date = parseTime(this.detailData.statistic_date)
      QueryDifferenceHistoryDetails(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    async getInfo() {
      await this.handleGetBaseDataByCodetype('oak_wdt_diff_actiontype', 'wdt_diffActionList')
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    selectInit(row, index) {
      return true
    },

    getSelectionData(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },

    // 处理
    handleDeal() {
      const statusFlag = this.multipleSelection.every(item => {
        // eslint-disable-next-line eqeqeq
        return item.action_type !== ''
      })
      console.log(statusFlag)
      if (!statusFlag) {
        return this.$message({
          type: 'error',
          message: '请先选择处理状态',
          duration: '2000'
        })
      }
      // this.listLoading = true
      DealWithstatus(this.multipleSelection).then(response => {
        // this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '处理成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handlerCloseDialogDetail() {
      this.$emit('handlerCloseDialogDetail')
    }
  }
}
</script>
