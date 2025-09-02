<template>
  <div v-if="visible" class="app-container padding-10-container">
    >
    <div class="filter-container">
      <el-dialog :visible.sync="visible" :append-to-body="true" :close-on-click-modal="false" title="选择源单" width="1000px">
        <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
          <div slot="searchHeader">
            <el-input
              v-trim v-model="listQuery.src_tids"
              placeholder="原始单号"
              clearable
              filterable
              class="filter-item"
              style="width: 180px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.trade_no"
              placeholder="JY单号"
              clearable
              filterable
              class="filter-item"
              style="width: 180px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.receiver_mobile"
              placeholder="电话号码"
              clearable
              filterable
              class="filter-item"
              style="width: 180px"
              @keyup.enter.native="handleFilter"
            />
            <el-input
              v-trim v-model="listQuery.src_no"
              placeholder="物流单号"
              clearable
              filterable
              class="filter-item"
              style="width: 180px"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter" />
          </div>
        </AdvancedSearch>
        <el-table
          v-loading="loading"
          :data="tableData"
          :row-style="rowStyle"
          style="width: 100%; margin-top: 30px; height: 300px"
          max-height="500"
          class="table"
          header-cell-class-name="headerstyle"
          border
          @selection-change="selectChange"
        >
          <el-table-column type="selection" width="50" align="center" />
          <el-table-column label="JY单号" prop="trade_no" align="center" />
          <el-table-column label="原始单号" prop="src_tids" align="center" />
          <el-table-column label="店铺" prop="shop_name" align="center" />
          <el-table-column label="发货仓库" prop="warehouse_name" align="center" width="120" />
          <el-table-column label="物流公司" prop="delivery_logistics" align="center" />
          <el-table-column label="物流单号" prop="src_no" align="center" width="130" />
          <el-table-column label="客户网名" prop="buyer_nick" align="center" />
          <el-table-column label="电话号码" prop="receiver_mobile" align="center" width="100" />
        </el-table>
        <pagination v-show="total > 0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <span slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取 消</el-button>
          <el-button :disabled="disabled" type="primary" @click="handleSubmit()">确 定</el-button>
        </span>
      </el-dialog>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import waves from '@/directive/waves' // Waves directive
import {
  GetCompensationTrackingTradesList // 赔付追踪查询订单信息
} from '@/api/compensation/CompensationTrack'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
export default {
  name: 'SourceOrder',
  components: {
    // 组件的引用
    AdvancedSearch,
    Pagination
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      visible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        src_tids: '',
        trade_no: '',
        src_no: '',
        logistics_no: '',
        receiver_mobile: '',
        flag: 1,
        //  0正常查询 1初始化查询
        query_type: 0
      },
      total: 0,
      tableData: [],
      rowStyle: { height: '40px' },
      rowsArr: [],
      disabled: true,
      loading: false
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.visible = true
    this.getList()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    // 方法
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.loading = true
      GetCompensationTrackingTradesList(this.listQuery).then(res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          this.tableData = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    // 勾选框事件
    selectChange(val) {
      if (!this.isAllEqual(val)) {
        this.disabled = true
        return this.$message({
          type: 'error',
          message: '不同物流单号不可同时添加',
          duration: '2000'
        })
      } else {
        this.disabled = false
        this.rowsArr = val
      }
    },
    // 判断勾选的物流单号是否相同
    isAllEqual(array) {
      if (array.length > 0) {
        return !array.some(function(value, index) {
          return value.src_no !== array[0].src_no
        })
      } else {
        return true
      }
    },

    handleSubmit() {
      this.$emit('rowsArr', this.rowsArr) // 客户主体的返还
      this.visible = false
    }
  }
}
</script>
<style scoped lang='scss'>
</style>
