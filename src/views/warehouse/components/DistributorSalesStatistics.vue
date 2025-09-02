<template>
  <div class="bigclient-statistics-wrapper">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.distributor_nick" placeholder="请输入客户网名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.shop_type" clearable filterable placeholder="请选择店铺类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_type_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.year" :picker-options="pickerOptions" type="year" placeholder="请选择年份" value-format="yyyy" class="filter-item" style="width: 200px;"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      fit
      :height="height"
      stripe 
      highlight-current-row
      :show-summary="summary"
      :summary-method="getSummaries"
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="客户网名" align="left" width="150" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.distributor_nick }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺类型" sortable="custom" prop="shop_type" align="center" width="100" fixed>
        <template slot-scope="scope">
          <el-tag v-if="scope.row.shop_type=='01'" type="success">淘宝</el-tag>
          <el-tag v-if="scope.row.shop_type=='02'" type="primary">天猫</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="币种" align="left" width="100" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.currency }}</span>
        </template>
      </el-table-column>
      <el-table-column label="1月" sortable="custom" prop="jan_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.jan_count==0" class="hover-detail" @click="handleOrderDetail('1', scope.row.distributor_nick, scope.row.year+'-01', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.jan_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.jan_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.jan_amount==0" class="hover-detail" @click="handleAmountDetail('1', scope.row.distributor_id, scope.row.year+'-01', scope.row.seller_nickname, scope.row.jan_salesman_name)">{{ amountFormat(scope.row.jan_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.m1_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="2月" sortable="custom" prop="feb_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.feb_amount==0" class="hover-detail" @click="handleOrderDetail('2', scope.row.distributor_nick, scope.row.year+'-02', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.feb_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.feb_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.feb_amount==0" class="hover-detail" @click="handleAmountDetail('2', scope.row.distributor_id, scope.row.year+'-02', scope.row.seller_nickname, scope.row.m2_salesman_name)">{{ amountFormat(scope.row.feb_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.m2_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="3月" sortable="custom" prop="mar_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.mar_count==0" class="hover-detail" @click="handleOrderDetail('3', scope.row.distributor_nick, scope.row.year+'-03', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.mar_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.mar_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.mar_amount==0" class="hover-detail" @click="handleAmountDetail('3', scope.row.distributor_id, scope.row.year+'-03', scope.row.seller_nickname, scope.row.mar_salesman_name)">{{ amountFormat(scope.row.mar_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.mar_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="4月" sortable="custom" prop="apr_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.apr_count==0" class="hover-detail" @click="handleOrderDetail('4', scope.row.distributor_id, scope.row.year+'-04', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.apr_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.apr_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.apr_amount==0" class="hover-detail" @click="handleAmountDetail('4', scope.row.distributor_id, scope.row.year+'-04', scope.row.seller_nickname, scope.row.m4_salesman_name)">{{ amountFormat(scope.row.apr_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.m4_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="5月" sortable="custom" prop="may_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.may_count==0" class="hover-detail" @click="handleOrderDetail('5', scope.row.distributor_id, scope.row.year+'-05', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.may_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.may_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.may_amount==0" class="hover-detail" @click="handleAmountDetail('5', scope.row.distributor_id, scope.row.year+'-05', scope.row.seller_nickname, scope.row.m5_salesman_name)">{{ amountFormat(scope.row.may_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.m5_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="6月" sortable="custom" prop="jun_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.jun_count==0" class="hover-detail" @click="handleOrderDetail('6', scope.row.distributor_id, scope.row.year+'-06', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.jun_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.jun_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.jun_amount==0" class="hover-detail" @click="handleAmountDetail('6', scope.row.distributor_id, scope.row.year+'-06', scope.row.seller_nickname, scope.row.jun_salesman_name)">{{ amountFormat(scope.row.jun_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.m6_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="7月" sortable="custom" prop="jul_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.jul_count==0" class="hover-detail" @click="handleOrderDetail('7', scope.row.distributor_id, scope.row.year+'-07', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.jul_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.jul_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.jul_amount==0" class="hover-detail" @click="handleAmountDetail('7', scope.row.distributor_id, scope.row.year+'-07', scope.row.seller_nickname, scope.row.jul_salesman_name)">{{ amountFormat(scope.row.jul_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.jul_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="8月" sortable="custom" prop="aug_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.aug_count==0" class="hover-detail" @click="handleOrderDetail('8', scope.row.distributor_id, scope.row.year+'-08', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.aug_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.aug_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.aug_amount==0" class="hover-detail" @click="handleAmountDetail('8', scope.row.distributor_id, scope.row.year+'-08', scope.row.seller_nickname, scope.row.aug_salesman_name)">{{ amountFormat(scope.row.aug_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.aug_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="9月" sortable="custom" prop="sept_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.sept_count==0" class="hover-detail" @click="handleOrderDetail('9', scope.row.distributor_id, scope.row.year+'-09', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.sept_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.sept_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.sept_amount==0" class="hover-detail" @click="handleAmountDetail('9', scope.row.distributor_id, scope.row.year+'-09', scope.row.seller_nickname, scope.row.sept_salesman_name)">{{ amountFormat(scope.row.sept_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.sept_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="10月" sortable="custom" prop="oct_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.oct_count==0" class="hover-detail" @click="handleOrderDetail('10', scope.row.distributor_id, scope.row.year+'-10', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.oct_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.oct_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.oct_amount==0" class="hover-detail" @click="handleAmountDetail('10', scope.row.distributor_id, scope.row.year+'-10', scope.row.seller_nickname, scope.row.oct_salesman_name)">{{ amountFormat(scope.row.oct_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.oct_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="11月" sortable="custom" prop="nov_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.nov_count==0" class="hover-detail" @click="handleOrderDetail('11', scope.row.distributor_id, scope.row.year+'-11', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.nov_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.nov_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.nov_amount==0" class="hover-detail" @click="handleAmountDetail('11', scope.row.distributor_id, scope.row.year+'-11', scope.row.seller_nickname, scope.row.nov_salesman_name)">{{ amountFormat(scope.row.nov_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.nov_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="12月" sortable="custom" prop="dec_amount" align="right" width="150">
        <template slot-scope="scope">
          <div>订单量：<el-link :underline="false" :disabled="scope.row.dec_count==0" class="hover-detail" @click="handleOrderDetail('12', scope.row.distributor_id, scope.row.year+'-12', scope.row.shop_type, scope.row.currency, scope.row.id)">{{ scope.row.dec_count }}</el-link></div>
          <div>销售额：<span>{{ amountFormat(scope.row.dec_amount) }}</span>
            <!-- <el-link :underline="false" :disabled="scope.row.dec_amount==0" class="hover-detail" @click="handleAmountDetail('12', scope.row.distributor_id, scope.row.year+'-12', scope.row.seller_nickname, scope.row.dec_salesman_name)">{{ amountFormat(scope.row.dec_amount)}}</el-link> -->
          </div>
          <!-- <div>业务员：{{ scope.row.dec_salesman_name}}</div> -->
        </template>
      </el-table-column>
      <el-table-column label="合计" sortable="custom" prop="total_amount" align="right" width="160">
        <template slot-scope="scope">
          <div>订单量：<span>{{ scope.row.total_count }}</span></div>
          <div>销售额：<span>{{ amountFormat(scope.row.total_amount) }}</span></div>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <!-- <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改大客户</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-document"
        >
          <Log showType="text" type="CustomerSalesmanRelation" :id="activeTableRow.distributor_id" />
        </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 订单量详情 -->
    <el-dialog :title="month + '月订单详情'" :visible.sync="dialogOrderDetailVisible" :append-to-body="true" width="1000px">
      <el-header>
        <span class="nick-name">客户网名：{{ this.distributor_nick }}</span>
        <span class="salesman-name">店铺类型：{{ this.shop_name }}</span>
        <span>币种： {{ this.currency }}</span>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleOrderDetailDownload">导出</el-button>
      </el-header>
      <el-table
        v-loading="listLoading1"
        ref="table1"
        :key="tableKey1"
        :data="orderDetailList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;" 
height="400"
        header-cell-class-name="headerstyle"
        @sort-change="sortChange1">
        <el-table-column fixed label="分销平台" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单" sortable="custom" prop="total_count" width="180" align="right">
          <template slot-scope="scope">
            <div>{{ scope.row.total_count }}</div>
          </template>
        </el-table-column>
        <el-table-column label="订单金额" width="120" align="right">
          <template slot-scope="scope">
            <div>{{ scope.row.total_amount }}</div>
          </template>
        </el-table-column>
      </el-table>
      <!-- <pagination v-show="total1>0" :total="total1" :page.sync="orderDetailListQuery.page_no" :limit.sync="orderDetailListQuery.page_size" @pagination="getOrderDetailList" /> -->
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogOrderDetailVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import * as Yinhe from '@/api/warehouse'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
export default {
  name: 'BigclientStatistics',
  components: { Pagination, Contextmenu, Log },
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
      tableKey1: 1,
      total1: 0,
      tableKey2: 1,
      total2: 0,
      listLoading: true, // 加载loading
      listLoading1: true, // 加载loading
      listLoading2: true, // 加载loading
      type: 0,
      dialogVisible: false,
      dialogOrderDetailVisible: false,
      dialogAmountVisible: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        year: new Date().getFullYear().toString()
      }, // 搜索条件
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() > Date.now()
        }
      }, // 超过今年不可选
      month: 1,
      list: [],
      activeTableRow: {},
      customer_id_list: [],
      salesman_id_list: [],
      customer_allid_list: [],
      ruleForm: {},
      rules: {
        distributor_id: [
          { required: true, message: '请选择客户网名', trigger: 'change' }
        ],
        salesman_id: [
          { required: true, message: '请选择所属业务员', trigger: 'change' }
        ]
      },
      shop_type_list: [
        { label: '淘宝', value: '01' },
        { label: '天猫', value: '02' }
      ],
      sum_data: {},
      nickname: '',
      distributor_nick: '',
      shop_name: '',
      currency: '',
      salesman_name: '',
      orderDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      orderDetailList: [],
      amountDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      amountDetailList: [],
      summary: false,
      summaryHeight: 0
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true
      Yinhe.GetDistributorSalesvolumeList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list.slice(0, response.data.res_content.data_list.length - 1)
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.data_list.slice(response.data.res_content.data_list.length - 1, response.data.res_content.data_list.length)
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
    sortChange1(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.orderDetailListQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.orderDetailListQuery.direction = 'asc'
      } else {
        this.orderDetailListQuery.direction = ''
      }
      this.orderDetailListQuery.order_by = prop
      this.getOrderDetailList()
    },
    sortChange2(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.amountDetailListQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.amountDetailListQuery.direction = 'asc'
      } else {
        this.amountDetailListQuery.direction = ''
      }
      this.amountDetailListQuery.order_by = prop
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleDownload() {
      Yinhe.GetDistributorSalesvolumeList({ ...this.listQuery, export_excel: 1 }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 修改大客户
    async handleEdit() {
      this.type = 1
      this.dialogVisible = true
      await this.remoteMethod(this.activeTableRow.seller_nickname)
      this.$nextTick(() => {
        this.ruleForm = {}
        this.ruleForm.id = this.activeTableRow.id
        this.$set(this.ruleForm, 'distributor_id', this.activeTableRow.distributor_id)
        this.$set(this.ruleForm, 'salesman_id', this.activeTableRow.salesman_id.toString())
        this.$refs['ruleForm'].resetFields()
      })
    },
    // 订单量详情
    handleOrderDetail(dialogTitle, distributor_nick, cal_month, shop_type, currency, distributor_id) {
      this.dialogOrderDetailVisible = true
      this.month = dialogTitle
      this.distributor_nick = distributor_nick
      if (shop_type == '01') {
        this.shop_name = '淘宝'
      } else {
        this.shop_name = '天猫'
      }

      this.currency = currency
      this.orderDetailListQuery.distributor_id = distributor_id
      this.orderDetailListQuery.year = cal_month.substr(0, 4)
      this.orderDetailListQuery.month = cal_month.substr(5, 8)
      this.getOrderDetailList()
    },
    // 订单量list
    getOrderDetailList() {
      this.listLoading1 = true
      Yinhe.GetSalesvolumeByDistributorAndMonth(this.orderDetailListQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.listLoading1 = false
          this.orderDetailList = response.data.res_content
          // this.total1 = response.data.res_content.total_count;
          this.$nextTick(() => {
            this.$refs.table1.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 订单量详情导出
    handleOrderDetailDownload() {
      Yinhe.GetSalesvolumeByDistributorAndMonth({ ...this.orderDetailListQuery, export: 1 }).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 销售额详情
    handleAmountDetail(dialogTitle, distributor_id, cal_month, nickname, salesman_name) {
      this.dialogAmountVisible = true
      this.month = dialogTitle
      this.nickname = nickname
      this.salesman_name = salesman_name
      this.amountDetailListQuery.distributor_id = distributor_id
      this.amountDetailListQuery.cal_month = cal_month
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '销售额合计：'
          return
        }
        if (!this.sum_data[0]) return
        switch (column.property) {
          case 'jan_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].jan_amount)}
            `
            break
          case 'feb_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].feb_amount)}
            `
            break
          case 'mar_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].mar_amount)}
            `
            break
          case 'apr_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].apr_amount)}
            `
            break
          case 'may_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].may_amount)}
            `
            break
          case 'jun_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].jun_amount)}
            `
            break
          case 'jul_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].jul_amount)}
            `
            break
          case 'aug_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].aug_amount)}
            `
            break
          case 'sept_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].sept_amount)}
            `
            break
          case 'oct_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].oct_amount)}
            `
            break
          case 'nov_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].nov_amount)}
            `
            break
          case 'dec_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].dec_amount)}
            `
            break
          case 'total_amount':
            sums[index] = `人民币：${this.amountFormat(this.sum_data[0].total_amount)}
            `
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

<style lang="scss" scoped>
  .hover-detail{
    text-decoration: underline;
    color: rgb(66, 185, 131);
    cursor: pointer;
  }
  .nick-name{
    display: inline-block;
    margin-right: 30px;
  }
  .salesman-name{
    display: inline-block;
    margin-right: 30px;
  }
</style>
