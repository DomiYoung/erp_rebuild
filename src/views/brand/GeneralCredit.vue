<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input placeholder="Credit NO " v-trim v-model="listQuery.credit_note_no" clearable filterable style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.customer_name" clearable filterable placeholder="客户名称" style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in customer_name" :key="item" :label="item" :value="item"></el-option>
      </el-select>
      <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="抵扣状态" style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"></el-option>
      </el-select>
      <el-input placeholder="抵扣订单" v-trim v-model="listQuery.related_order_no" clearable filterable style="width: 200px" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      :key="tableKey"
      ref="table"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      style="width: 100%"
      @selection-change="handleSelectionListChange"
      :height="height"
      header-cell-class-name="headerstyle"
    >
      <el-table-column type="selection" width="40"></el-table-column>
      <el-table-column label="Credit NO" sortable="custom" width="120" prop="credit_note_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.credit_note_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户名称" sortable="custom" width="120" prop="customer_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.customer_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Credit 日期" sortable="custom" width="130" prop="credit_date" align="center"></el-table-column>
      <!-- 新加字段 -->
      <el-table-column label="币种" sortable="custom" width="130" prop="currency_code" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="汇率" sortable="custom" width="100" prop="exchange_rate" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.exchange_rate }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单客户备注" sortable="custom" width="300" prop="order_cs_remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.order_cs_remark }}</span>
        </template>
      </el-table-column>

      <el-table-column label="产生原因" sortable="custom" width="140" prop="credit_reason" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.credit_reason_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Credit总金额" sortable="custom" width="130" prop="total_credit_amount" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.total_credit_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="抵扣状态" sortable="custom" width="100" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag type="success" v-if="scope.row.status == 'Y'">已抵扣</el-tag>
          <el-tag type="danger" v-if="scope.row.status == 'N'">未抵扣</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="抵扣订单" sortable="custom" width="140" prop="related_order_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.related_order_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="抵扣日期" sortable="custom" width="140" prop="pay_date" align="center"></el-table-column>
      <el-table-column label="备注" sortable="custom" width="200" prop="memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.memo }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type == 'create' ? '新增' : '编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" width="70%">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="110px">
        <el-form-item label="Credit NO" prop="credit_note_no">
          <el-input type="text" placeholder="请填写JY单号" :disabled="type == 'edit' ? true : false" v-trim v-model="formdata.credit_note_no" @change="getCredit"></el-input>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="客户名称" prop="customer_name">
              <el-input type="text" placeholder="客户名称" disabled v-trim v-model="formdata.customer_name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="Credit 日期" prop="credit_date">
              <el-date-picker type="date" placeholder="Credit 日期" v-trim v-model="formdata.credit_date" value-format="yyyy-MM-dd" style="width: 100%"></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="产生原因" prop="credit_reason">
              <el-select style="width: 100%" v-trim v-model="formdata.credit_reason" clearable filterable placeholder="产生原因">
                <el-option v-for="item in credit_reason" :key="item.value" :label="item.label" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <!-- 新增汇率转换 -->
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="订单客户备注" prop="order_cs_remark">
              <el-input type="textarea" :rows="3" placeholder="订单客户备注" disabled v-trim v-model="formdata.order_cs_remark"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="币种" prop="currency_code">
              <el-select v-trim v-model="formdata.currency_code" style="width: 100%" clearable filterable placeholder="币种">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-row :gutter="20">
              <el-col :span="18">
                <el-form-item label="汇率" prop="exchange_rate">
                  <el-input type="number" placeholder="汇率" v-trim v-model="formdata.exchange_rate"></el-input>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-button v-waves class="filter-item" type="primary" icon="el-icon-edit" @click="handleCalculation">计算原币</el-button>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
        <el-table
          :key="2"
          ref="detailtable"
          :data="formdata.detail_list"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%; margin: 0 0 10px 0"
          :height="300"
          @selection-change="handleSelectionChange"
          header-cell-class-name="headerstyle"
        >
          <el-table-column type="selection" width="40"></el-table-column>
          <el-table-column label="商品编码" width="100" prop="goods_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" width="280" prop="goods_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" width="90" prop="num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.num }}</span>
            </template>
          </el-table-column>
          <!-- 改动 -->
          <el-table-column label="销售单价（RMB）" width="130" prop="price_rmb" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.price_rmb }}</span>
            </template>
          </el-table-column>
          <el-table-column label="销售金额（RMB）" width="130" prop="amount_rmb" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.amount_rmb }}</span>
            </template>
          </el-table-column>
          <el-table-column label="销售单价（原币）" width="150" prop="price" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.price" type="number" placeholder="销售单价（原币）"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="销售金额（原币）" width="150" prop="amount" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.amount" type="number" placeholder="销售金额（原币）"></el-input>
            </template>
          </el-table-column>
          <el-table-column label="Credit 数量" width="150" prop="credit_num" align="center">
            <template slot-scope="scope">
              <el-input-number v-trim v-model="scope.row.credit_num" @change="changeAmount(scope.row.credit_num, scope.row.credit_price, scope.$index)"></el-input-number>
            </template>
          </el-table-column>
          <el-table-column label="Credit 单价" width="130" prop="credit_price" align="center">
            <template slot-scope="scope">
              <el-input
                v-trim v-model="scope.row.credit_price"
                type="number"
                @change="changeAmount(scope.row.credit_num, scope.row.credit_price, scope.$index)"
                placeholder="Credit 单价"
              ></el-input>
            </template>
          </el-table-column>
          <el-table-column label="Credit 金额" width="130" prop="credit_amount" align="center">
            <template slot-scope="scope">
              <el-input v-trim v-model="scope.row.credit_amount" type="number" @change="figureUp()" placeholder="Credit 金额"></el-input>
            </template>
          </el-table-column>
        </el-table>
        <el-form-item label="Credit总金额" prop="total_credit_amount">
          <el-input placeholder="Credit总金额" type="number" v-trim v-model="formdata.total_credit_amount"></el-input>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="抵扣状态" prop="status">
              <el-select v-trim v-model="formdata.status" clearable filterable placeholder="抵扣状态">
                <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="抵扣订单" prop="related_order_no">
              <el-input type="text" placeholder="抵扣订单" v-trim v-model="formdata.related_order_no"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="抵扣日期" prop="pay_date">
              <el-date-picker type="date" placeholder="抵扣日期" v-trim v-model="formdata.pay_date" value-format="yyyy-MM-dd" style="width: 100%"></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注" prop="memo">
          <el-input type="textarea" placeholder="备注" v-trim v-model="formdata.memo"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" :disabled="isCanSave ? false : true" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total > 0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  InternationalSalesCreditList,
  RequestTradeDetail,
  SaveInternationalSalesCredit,
  InternationalSalesCreditDetail,
  ExportSalesCredit,
  RequestCreditCustList
} from '@/api/brand'
import waves from '@/directive/waves' // Waves directive
import { GetBaseDataByCodetype } from '@/api/common'
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'generalCredit',
  components: { Pagination, Contextmenu },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    var checkremark = (rule, value, callback) => {
      setTimeout(() => {
        if (this.formdata.status == 'Y' && value == '') {
          callback(new Error('请填写抵扣订单'))
        } else {
          callback()
        }
      }, 100)
    }
    var checkremark2 = (rule, value, callback) => {
      setTimeout(() => {
        if (this.formdata.status == 'Y' && !value) {
          callback(new Error('请填写抵扣日期'))
        } else {
          callback()
        }
      }, 100)
    }
    return {
      currencyList: [], //币种optionlist
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      formdata: {},
      credit_reason: [
        { label: '客户退货', value: '1' },
        { label: '客户多余回款', value: '2' },
        { label: '货损', value: '3' },
        { label: '折扣', value: '4' }
      ],
      status: [
        { label: '已抵扣', value: 'Y' },
        { label: '未抵扣', value: 'N' }
      ],
      multipleSelection: [],
      multipleSelectionList: [],
      customer_name: [],
      isCanSave: true,
      rules: {
        related_order_no: [
          {
            validator: checkremark,
            trigger: 'blur'
          }
        ],
        pay_date: [
          {
            validator: checkremark2,
            trigger: 'blur'
          }
        ]
      }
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
    amountFormat,
    // 计算原币
    handleCalculation() {
      // 币种和汇率必须都填写完毕才可计算
      let { currency_code, exchange_rate } = this.formdata
      if (!currency_code || !exchange_rate) {
        return this.$message({
          type: 'error',
          message: '请分别填写币种和汇率'
        })
      }
      // detail_list
      let list = this.formdata.detail_list
      list.forEach((item, index) => {
        this.$set(item, 'price', (item.price_rmb / exchange_rate).toFixed(2))
        this.$set(item, 'amount', (item.amount_rmb / exchange_rate).toFixed(2))
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      InternationalSalesCreditList(this.listQuery).then(response => {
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
      RequestCreditCustList().then(response => {
        if (response.data.res_status_code == 0) {
          this.customer_name = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 币种option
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
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {})
      this.dialogFormVisible = true
      this.type = 'create'
      this.$set(this.formdata, 'status', 'N')
      // 默认选中第一项
      if (this.credit_reason.length > 0) this.$set(this.formdata, 'credit_reason', this.credit_reason[0].value)
      if (this.currencyList.length > 0) this.$set(this.currency_code, 'currencyList', this.currencyList[0].value)
      this.isCanSave = true
    },
    // 编辑
    handleEdit() {
      this.formdata = Object.assign(this.activeTableRow, {})
      this.dialogFormVisible = true
      this.type = 'edit'
      if (this.activeTableRow.status == 'Y') {
        this.isCanSave = false
      } else {
        this.isCanSave = true
      }
      this.getDetail()
    },
    // 导出
    handleDownload() {
      let nos = []
      this.multipleSelectionList.forEach(element => {
        nos.push(element.credit_note_no)
      })
      ExportSalesCredit({
        credit_note_nos: nos.join(',')
      }).then(res => {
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
    getDetail() {
      InternationalSalesCreditDetail({
        credit_note_no: this.activeTableRow.credit_note_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content
          let multipleSelection = []
          this.$nextTick(() => {
            this.formdata.detail_list.forEach(element => {
              if (element.is_selected) {
                this.$refs.detailtable.toggleRowSelection(element)
              }
            })
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    //输入credit_no
    getCredit() {
      RequestTradeDetail({
        trade_no: this.formdata.credit_note_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          let formdata = Object.assign(this.formdata, {})
          let { credit_reason, currency_code, exchange_rate } = this.formdata
          if (!credit_reason || !currency_code || !exchange_rate) {
            return this.$message({
              type: 'error',
              message: '请填写产生原因，币种，汇率！'
            })
          }
          if (formdata.credit_reason !== '2' && this.multipleSelection.length == 0) {
            this.$message({
              type: 'error',
              message: '您没有勾选任何商品'
            })
            return false
          }
          this.multipleSelection.forEach(element => {
            formdata.detail_list.forEach(a => {
              if (a.id == element.id) {
                a.is_selected = 1
              }
            })
          })
          let is_new = true
          if (this.type == 'create') {
            is_new = true
          } else {
            is_new = false
          }
          SaveInternationalSalesCredit({
            ...formdata,
            is_new
          }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.getList()
              this.$confirm('是否导出?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              })
                .then(() => {
                  ExportSalesCredit({
                    credit_note_nos: formdata.credit_note_no
                  }).then(res => {
                    if (res.data.res_status_code == 0) {
                      window.open(res.data.res_content)
                    } else {
                      this.$message({
                        type: 'error',
                        message: res.data.res_message
                      })
                    }
                  })
                })
                .catch(() => {
                  this.$message({
                    type: 'info',
                    message: '已取消操作'
                  })
                })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 计算单条金额
    changeAmount(count, amount, index) {
      this.$set(this.formdata.detail_list[index], 'credit_amount', count * amount)
      this.figureUp()
    },
    // 计算总金额
    figureUp() {
      let account = 0
      this.multipleSelection.forEach(element => {
        account = account + Number(element.credit_amount)
      })
      this.$set(this.formdata, 'total_credit_amount', account)
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
      this.figureUp()
    },
    handleSelectionListChange(val) {
      this.multipleSelectionList = val
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'credit_date') return parseTime(row.credit_date)
      if (column.property == 'pay_date') return parseTime(row.pay_date)
    }
  }
}
//{"search":[{"type":"input","placeholder":"Credit NO ","model":"credit_note_no"},{"type":"input","placeholder":"客户名称","model":"customer_name"},{"type":"input","placeholder":"抵扣状态","model":"status"},{"type":"input","placeholder":"抵扣订单","model":"related_order_no"}],"add":{"show":true,"link":""},"table":[{"label":"Credit NO ","prop":"credit_note_no","type":"text","content":"credit_note_no"},{"label":"客户名称","prop":"customer_name","content":"customer_name","type":"text"},{"label":"Credit 日期 ","type":"time","prop":"credit_date","content":"credit_date"},{"label":"产生原因","prop":"credit_reason","content":"credit_reason","type":"text"},{"label":"Credit总金额","prop":"total_credit_amount","content":"total_credit_amount","type":"text"},{"label":"抵扣状态","prop":"status","content":"status","type":"tag","enum":[{"type":"success","status_code":"Y","status":"已抵扣"},{"type":"danger","status_code":"N","status":"未抵扣"}]},{"label":"抵扣订单","prop":"related_order_no","content":"related_order_no","type":"text"},{"label":"抵扣日期","prop":"pay_date","content":"pay_date","type":"time"},{"label":"备注","prop":"memo","content":"memo","type":"text"}],"name":"generalCredit","file":"brand","pagesize":"50","port":"InternationalSalesCreditList","iscontextmenu":true}
</script>

