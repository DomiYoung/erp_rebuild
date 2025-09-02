<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.refund_no" placeholder="退款单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.sales_tid" placeholder="订单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <!-- <el-select v-trim v-model='listQuery.currency' clearable filterable placeholder='选择币种' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
                </el-option>
            </el-select> -->
      <el-date-picker v-trim v-model="listQuery.refund_start_time" type="date" placeholder="退款时间起" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.refund_end_time" type="date" placeholder="退款时间止" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <!-- <el-input placeholder='退款方式' v-trim v-model='listQuery.refund_type' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <el-select v-trim v-model="listQuery.refund_type" clearable filterable placeholder="退款方式" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in refund_type" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.process_status" clearable filterable placeholder="退款状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in process_status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.deduction_state" clearable filterable placeholder="抵扣状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in deduction_state" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <!-- <el-input placeholder='退款状态' v-trim v-model='listQuery.process_status' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <!-- <el-input placeholder='抵扣状态' v-trim v-model='listQuery.deduction_state' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves :loading="downLoading" :disabled="downLoading" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange">
      <el-table-column label="退款单号" sortable="custom" prop="refund_no" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.refund_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单号" sortable="custom" prop="sales_tid" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.sales_tid }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺" sortable="custom" prop="shop_name" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺号" sortable="custom" prop="shop_no" width="75" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="发货仓" sortable="custom" prop="warehouse_name" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退款金额" sortable="custom" prop="refund_amount" width="90" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.refund_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="原币金额" sortable="custom" prop="original_currency_amount" width="90" align="right">
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.original_currency_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="币种" sortable="custom" prop="currency" align="left" width="80">
        <template slot-scope="scope">
          <span>{{ scope.row.currency }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退款状态" sortable="custom" prop="process_status" width="95" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.process_status=='10'" type="warning">已取消</el-tag>
          <el-tag v-if="scope.row.process_status=='20'" type="primary">待审核</el-tag>
          <el-tag v-if="scope.row.process_status=='30'" type="success">已同意</el-tag>
          <el-tag v-if="scope.row.process_status=='40'" type="warning">已拒绝</el-tag>
          <el-tag v-if="scope.row.process_status=='50'" type="primary">待财审</el-tag>
          <el-tag v-if="scope.row.process_status=='60'" type="primary">待收货</el-tag>
          <el-tag v-if="scope.row.process_status=='70'" type="primary">部分到货</el-tag>
          <el-tag v-if="scope.row.process_status=='80'" type="primary">待结算</el-tag>
          <el-tag v-if="scope.row.process_status=='90'" type="success">已完成</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="退货入库单" sortable="custom" prop="rk_order_no" width="95" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.rk_order_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="抵扣状态" sortable="custom" prop="deduction_state" width="95" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.deduction_state=='0'" type="primary">未抵扣</el-tag>
          <el-tag v-if="scope.row.deduction_state=='1'" type="success">已抵扣</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="退款方式" sortable="custom" prop="refund_type" width="95" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.refund_type=='1'" type="primary">退款</el-tag>
          <el-tag v-if="scope.row.refund_type=='2'" type="success">抵扣货款</el-tag>
          <el-tag v-if="scope.row.refund_type=='3'" type="success">转入余额</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="审批状态" sortable="custom" prop="approval_result" width="95" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.approval_result=='1'" type="success">同意</el-tag>
          <el-tag v-if="scope.row.approval_result=='2'" type="danger">驳回</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="审批人" sortable="custom" prop="approval_user_name" width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.approval_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="审批时间" sortable="custom" prop="approval_time" align="left" width="125"/>
      <el-table-column label="操作人" sortable="custom" prop="update_user_name" width="80" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :formatter="parseTime" label="操作时间" sortable="custom" prop="update_time" align="left" width="125"/>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleView(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.approval_result=='1'?true:false" size="mini" icon="el-icon-edit" @click.native="handleLink(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.can_edit==0?true:false" size="mini" icon="el-icon-check" @click.native="handleCheck(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.refund_id" title="操作日志" show-type="text" type="erp_refunds_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :title="operation_type=='view'?'查看':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="70%">
      <el-form ref="send" :model="formdata" :disabled="operation_type=='view'&&formdata.approval_result!=='1'?true:false" :rules="rules" label-position="left" label-width="110px">
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="退款单号" prop="refund_no">
              <el-input v-trim v-model="formdata.refund_no" type="text" placeholder="退款单号" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="订单号" prop="sales_tid">
              <el-input v-trim v-model="formdata.sales_tid" type="text" placeholder="订单号" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="店铺" prop="shop_name">
              <el-input v-trim v-model="formdata.shop_name" type="text" placeholder="店铺" disabled/>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="退款金额" prop="refund_amount">
              <el-input v-trim v-model="formdata.refund_amount" type="text" placeholder="退款金额" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="退款方式" prop="refund_type">
              <el-select v-trim v-model="formdata.refund_type" :disabled="refundStatus" clearable filterable placeholder="退款方式">
                <el-option v-for="item in refund_type" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="选择币种" prop="currency">
              <span :class="formdata.currency?'':'addcolor'">{{ formdata.currency?formdata.currency:'请先维护原单币种' }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item label="原币金额" prop="original_currency_amount">
              <el-input v-trim v-model="formdata.original_currency_amount" type="text" placeholder="原币金额"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-table ref="detailtable" :key="2" :data="detailList" :height="300" border fit stripe highlight-current-row style="width: 100%;margin:0 0 10px 0" header-cell-class-name="headerstyle">
          <el-table-column label="商品编码" width="130" prop="goods_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" width="360" prop="goods_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="单价" prop="price" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.price) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款数量" prop="refund_num" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.refund_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款总金额" prop="total_amount" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.total_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款说明" prop="remark" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.remark }}</span>
            </template>
          </el-table-column>

        </el-table>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button v-if="operation_type=='edit'" type="primary" @click="submitApply('send')">保存</el-button>
        <el-button v-if="operation_type=='view'&&formdata.approval_result==0" type="primary" @click="operation_type='edit'">编辑</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogVisibleAudit" :append-to-body="true" title="审核" width="600px">
      <el-form ref="sendAudit" :model="ruleFormRemark" :rules="rulesRemark" label-position="right" label-width="120px">
        <el-form-item label="审核状态" prop="approval_result">
          <el-radio-group v-trim v-model="ruleFormRemark.approval_result">
            <el-radio label="1">通过</el-radio>
            <el-radio label="2">驳回</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="approval_remark">
          <el-input v-trim :rows="4" v-model="ruleFormRemark.approval_remark" type="textarea" placeholder="请输入内容"/>
        </el-form-item>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleAudit = false">取消</el-button>
        <el-button type="primary" @click="handleSureAudit">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetShopDataList,
  GetRefundOrderPageList,
  GetRefundOrderDetailsList,
  ApprovalRefundOrder,
  UpdateRefundOrderInfo,
  ExportRefundOrderList
} from '@/api/finance'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'

export default {
  name: 'RefundOrder',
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        refund_start_time: parseTime(
          new Date(new Date().getTime() - 3600 * 1000 * 24 * 30),
          '{y}-{m}-{d}'
        ),
        refund_end_time: parseTime(new Date(), '{y}-{m}-{d}')
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      shopList: [],
      currencyList: [],
      refund_type: [
        { label: '退款', value: 1 },
        { label: '抵扣货款', value: 2 },
        { label: '转入余额', value: 3 }
      ],
      process_status: [
        { label: '已取消', value: '10' },
        { label: '待审核', value: '20' },
        { label: '已同意', value: '30' },
        { label: '已拒绝', value: '40' },
        { label: '待财审', value: '50' },
        { label: '待收货', value: '60' },
        { label: '部分到货', value: '70' },
        { label: '待结算', value: '80' },
        { label: '已完成', value: '90' }
      ],
      deduction_state: [
        { label: '未抵扣', value: 0 },
        { label: '已抵扣', value: 1 }
      ],
      detailList: [],
      dialogFormVisible: false,
      dialogVisibleAudit: false,
      formdata: {},
      rules: {
        refund_no: [
          { required: true, message: '请填写退款单号', trigger: 'change' }
        ],
        sales_tid: [
          { required: true, message: '请填写订单号', trigger: 'change' }
        ],
        refund_amount: [
          { required: true, message: '请填写退款金额', trigger: 'change' }
        ],
        shop_name: [
          { required: true, message: '请填写店铺', trigger: 'change' }
        ],
        refund_type: [
          { required: true, message: '请填写退款方式', trigger: 'blur' }
        ],
        currency: [
          { required: true, message: '请先维护原单币种', trigger: 'change' }
        ],
        original_currency_amount: [
          { required: true, message: '请填写原币金额', trigger: 'change' }
        ]
      },
      rulesRemark: {
        approval_result: [
          { required: true, message: '请选择审核状态', trigger: 'blur' }
        ]
      },
      ruleFormRemark: {},
      operation_type: 'edit',
      downLoading: false,
      refundStatus: false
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
    // 获取列表
    getList() {
      this.listLoading = true
      GetRefundOrderPageList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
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
    getInfo() {
      GetShopDataList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleView() {
      this.operation_type = 'view'
      this.handleGetDetail()
    },
    handleLink() {
      this.operation_type = 'edit'
      this.handleGetDetail()
    },
    handleGetDetail() {
      this.formdata = Object.assign(this.activeTableRow, {})
      if (this.formdata.refund_type == 0) {
        this.$set(this.formdata, 'refund_type', '')
      }
      GetRefundOrderDetailsList({ iData: this.formdata.refund_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.$set(
              this.formdata,
              'currency',
              response.data.res_content.refund_head.currency
            )
            if (!this.formdata.shop_name.indexOf('FX|')) {
              this.formdata.refund_type = 3
              this.refundStatus = true
            } else {
              this.refundStatus = false
            }
            this.detailList = response.data.res_content.refund_detail
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      this.dialogFormVisible = true
    },
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          UpdateRefundOrderInfo(this.formdata).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '修改成功！'
              })
              this.getList()
              this.dialogFormVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    handleCheck() {
      this.dialogVisibleAudit = true
      this.ruleFormRemark.refund_id = this.activeTableRow.refund_id
    },
    handleSureAudit() {
      this.$refs['sendAudit'].validate(valid => {
        if (valid) {
          ApprovalRefundOrder(this.ruleFormRemark).then(res => {
            this.dialogVisibleAudit = false
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '审核成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 导出
    handleDownload() {
      this.downLoading = true
      ExportRefundOrderList({
        ...this.listQuery
      }).then(res => {
        this.downLoading = false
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
    parseTime(row, column) {
      if (column.property == 'approval_time') { return parseTime(row.approval_time) }
      if (column.property == 'update_time') return parseTime(row.update_time)
    },
    number_format
  }
}
// {"search":[{"type":"input","placeholder":"退款单号","model":"refund_no","dataname":"","func":"","label":"","value":"","format":""},{"model":"sales_tid","type":"input","placeholder":"订单号"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetShopByUser","value":"shop_no","label":"shop_name"},{"type":"datepicker","placeholder":"退款时间起","model":"refund_start_time"},{"type":"datepicker","placeholder":"退款时间止","model":"refund_end_time"},{"type":"input","placeholder":"退款方式","model":"refund_type"},{"type":"input","placeholder":"退款状态","model":"process_status"},{"type":"input","placeholder":"抵扣状态","model":"deduction_state"}],"add":{"show":false,"link":""},"table":[{"label":"退款单号","type":"text","prop":"refund_no","content":"refund_no"},{"label":"订单号","type":"text","prop":"sales_tid","content":"sales_tid"},{"label":"店铺","type":"text","prop":"shop_name","content":"shop_name"},{"label":"店铺号","prop":"shop_no","type":"text","content":"shop_no"},{"label":"发货仓","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"退款金额","type":"text","prop":"refund_amount","content":"refund_amount"},{"label":"原币金额","type":"text","prop":"original_currency_amount","content":"original_currency_amount"},{"label":"币种","type":"text","prop":"currency","content":"currency"},{"label":"退款状态","type":"tag","prop":"approval_result","content":"approval_result","enum":[{"type":"success","status_code":"1","status":"同意"},{"type":"danger","status_code":"2","status":"驳回"}]},{"label":"退货入库单","type":"text","prop":"rk_order_no","content":"rk_order_no"},{"label":"抵扣状态","type":"tag","prop":"deduction_state","content":"deduction_state","enum":[{"type":"primary","status_code":"0","status":"未抵扣"},{"type":"success","status_code":"1","status":"已抵扣"}]},{"label":"退款方式","type":"tag","prop":"refund_type","content":"refund_type","enum":[{"type":"primary","status_code":"1","status":"退款"},{"status":"抵扣货款","status_code":"2","type":"success"}]},{"label":"审批状态","type":"text","prop":"approval_status","content":"approval_status"},{"label":"审批人","type":"text","prop":"approval_user_name","content":"approval_user_name"},{"label":"审批时间","type":"time","prop":"approval_time","content":"approval_time"},{"label":"操作人","type":"text","prop":"update_user_name","content":"update_user_name"},{"label":"操作时间","type":"time","prop":"update_time","content":"update_time"}],"name":"RefundOrder","file":"finance","pagesize":"50","port":"GetRefundOrderPageList","iscontextmenu":true,"isCustomize":false}
</script>

