<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.trade_no" placeholder="订单号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.shops" clearable filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.trade_statuses" clearable placeholder="选择状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.created_from" type="date" placeholder="下单日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.created_to" type="date" placeholder="下单日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.trade_time_from" type="date" placeholder="导入日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.trade_time_to" type="date" placeholder="导入日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-input v-trim v-model="listQuery.receiver_name" placeholder="收件人姓名" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.receiver_mobile" placeholder="收件人电话" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.wx_mini_shop_name" placeholder="小程序店铺名" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
      <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
      <el-button v-waves class="filter-item" type="danger" icon="el-icon-delete" @click="handleDelete">删除</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-20-summaryHeight"
      :summary-method="getSummaries"
      :show-summary="summary"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="50"/>
      <el-table-column label="订单号" width="170" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="下单时间" sortable="custom" prop="trade_time" align="center"/>
      <el-table-column :formatter="parseTime" label="付款时间" sortable="custom" prop="pay_time" align="center"/>
      <el-table-column label="收件人姓名" sortable="custom" prop="receiver_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收件人电话" sortable="custom" prop="receiver_mobile" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_mobile }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收件地址" width="170" sortable="custom" prop="receiver_address" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_address }}</span>
        </template>
      </el-table-column>
      <el-table-column label="货品金额" width="100" sortable="custom" prop="goods_amount" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="支付金额" width="100" sortable="custom" prop="receivable" align="center">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.receivable) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单状态" sortable="custom" prop="trade_status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.trade_status=='10'" type="primary">新建</el-tag>
          <el-tag v-if="scope.row.trade_status=='20'" type="primary">清关中</el-tag>
          <el-tag v-if="scope.row.trade_status=='30'" type="primary">清关完成</el-tag>
          <el-tag v-if="scope.row.trade_status=='40'" type="primary">配货中</el-tag>
          <el-tag v-if="scope.row.trade_status=='41'" type="primary">生成旺店通订单</el-tag>
          <el-tag v-if="scope.row.trade_status=='50'" type="warning ">订单取消</el-tag>
          <el-tag v-if="scope.row.trade_status=='51'" type="primary">旺店通取消申请</el-tag>
          <el-tag v-if="scope.row.trade_status=='52'" type="success ">旺店通取消完成</el-tag>
          <el-tag v-if="scope.row.trade_status=='58'" type="success ">部分发货</el-tag>
          <el-tag v-if="scope.row.trade_status=='60'" type="success ">全部发货</el-tag>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="导入时间" sortable="custom" prop="created" align="center"/>
      <el-table-column label="物流单号" sortable="custom" prop="logistics_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_no }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 导入 -->
    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="bao_order_import"
      @submitFile="submitApply"
    />
  </div>
</template>
<script>
import { QZOrderList, DeleteQzOrder } from '@/api/order'
import { GetShopByUser } from '@/api/common'
import { GeneralUploadFile } from '@/api/toolBox/GeneralFileUpload'
import { GetGeneralUploadConfigList } from '@/api/toolBox/generalFileTemConf'
import waves from '@/directive/waves' // Wa'es directive'
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'OriginalOrderList',
  components: { Pagination, UploadTemplate },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        trade_time_from: parseTime(
          new Date(new Date().getTime() - 14 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        trade_time_to: ''
      }, // 搜索条件
      list: [],
      shopList: [],
      status: [
        { label: '新建', value: '10' },
        { label: '清关中', value: '20' },
        { label: '清关完成', value: '30' },
        { label: '配货中', value: '40' },
        { label: '生成旺店通订单', value: '41' },
        { label: '订单取消', value: '50' },
        { label: '旺店通取消申请', value: '51' },
        { label: '旺店通取消完成', value: '52' },
        { label: '部分发货', value: '58' },
        { label: '全部发货', value: '60' }
      ],
      file_url: '',
      multipleSelection: [],
      summary: false,
      summaryHeight: 0,
      templateList: [],
      TEMPLATE_NAME: '原始订单导入模板.xlsx',
      temp_id: ''
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      QZOrderList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询文件配置列表的接口
      GetGeneralUploadConfigList({ page_size: 9999, page_no: 1 }).then(res => {
        if (res.data.res_status_code === '0') {
          this.templateList = res.data.res_content.data_list
          const temp = this.templateList.filter(item => item.file_name === this.TEMPLATE_NAME)
          this.temp_id = temp.length > 0 ? temp[0].id : ''
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    parseTime(row, column) {
      if (column.property === 'trade_time') return parseTime(row.trade_time)
      if (column.property === 'pay_time') return parseTime(row.pay_time)
      if (column.property === 'created') return parseTime(row.created)
    },
    handleOpen() {
      this.$refs.uploadTemplate.handleOpen()
    },
    changeFile(i) {
      this.file_url = i
    },
    // 导入修改为走文件上传模块
    submitApply(file_path) {
      GeneralUploadFile({ temp_id: this.temp_id, file_path }).then(response => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功，3秒后自动跳转到文件上传明细',
            duration: 3000
          })
          this.$refs.uploadTemplate.handleClose()
          this.getList()

          // 导入成功跳转到文件上传明细
          setTimeout(() => {
            const id = response.data.res_content
            this.$router.push({
              name: 'generalFileUploadDetail',
              query: {
                id,
                config_id: this.temp_id,
                t: +new Date(),
                backUrl: 'generalFileUpload'
              }
            })
          }, 3000)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleDelete() {
      const trade_ids = []
      this.multipleSelection.forEach(element => {
        trade_ids.push(element.trade_id)
      })
      const src_tids = trade_ids.join(',')
      DeleteQzOrder({ trade_ids: trade_ids.join(',') }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '删除成功'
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
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['goods_amount'] = data.map(item => Number(item['goods_amount']))
      values['receivable'] = data.map(item => Number(item['receivable']))
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '单页合计：'
          return
        }
        switch (column.property) {
          case 'goods_amount':
            sums[index] = this.sum(values['goods_amount'])
            sums[index] = this.amountFormat(sums[index])
            break

          case 'receivable':
            sums[index] = this.sum(values['receivable'])
            sums[index] = this.amountFormat(sums[index])
            break

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    amountFormat
  }
}
</script>

