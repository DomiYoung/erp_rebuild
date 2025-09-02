<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.invoice_status"
        clearable
        filterable
        placeholder="开票状态"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceStatusList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <div class="dateStatus">
        <el-select
          v-trim
          v-model="listQuery.dateStatus"
          style="width:120px;font-size:14px;font-weight:700;"
          class="filter-item"
          @change="handleSwitch">
          <el-option v-for="item in dateStatusList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
      </div>
      <el-input
        v-trim
        v-model="listQuery.invoice_no"
        style="width:200px;"
        clearable
        filterable
        class="filter-item"
        placeholder="发票号"
        @keyup.enter.native="handleFilter"/>
      <el-input
        v-trim
        v-model="listQuery.trade_no"
        style="width:200px;"
        clearable
        filterable
        class="filter-item"
        placeholder="订单号"
        @keyup.enter.native="handleFilter"/>
      <div v-if="listQuery.dateStatus == '00'" class="dateStatus">
        <el-date-picker
          v-trim
          v-model="listQuery.datetime_from"
          type="date"
          placeholder="申请时间始"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        />
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          v-trim
          v-model="listQuery.datetime_to"
          type="date"
          placeholder="申请时间止"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        />
      </div>
      <div v-if="listQuery.dateStatus == '01'" class="dateStatus">
        <el-date-picker
          v-trim
          v-model="listQuery.open_time_from"
          type="date"
          placeholder="归档时间始"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        />
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          v-trim
          v-model="listQuery.open_time_to"
          type="date"
          placeholder="归档时间止"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        />
      </div>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button>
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
      @sort-change="sortChange"
    >
      <el-table-column
        label="推广号"
        prop="trade_no"
        align="left"
        width="150"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="红人信息"
        prop="nick_name"
        align="left"
        width="170"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.nick_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开票单位"
        prop="invoice_company"
        align="left"
        min-width="180"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_company }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="币种"
        prop="currency"
        align="left"
        width="50"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.currency }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column
        label='汇率'
        prop='exchange_rate'
        align="left"
        width="110"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.exchange_rate}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column
        label='合同金额'
        prop='contract_amount'
        align="right"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.contract_amount) }}</span>
        </template>
      </el-table-column> -->
      <el-table-column
        label="红人收益RMB"
        prop="trade_amount"
        align="right"
        width="110"
      >
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.trade_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票数量"
        prop="invoice_count"
        align="right"
        width="90"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_count }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票原币金额"
        prop="invoice_amount"
        align="right"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ number_format(scope.row.invoice_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票月份"
        prop="invoice_month"
        align="left"
        width="80"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_month }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开票状态"
        prop="invoice_status"
        align="left"
        width="90"
      >
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.invoice_status=='01'"
            type="primary"
          >待确认</el-tag>
          <el-tag
            v-if="scope.row.invoice_status=='02'"
            type="success"
          >已归档</el-tag>
          <el-tag
            v-if="scope.row.invoice_status=='10'"
            type="success"
          >部分归档</el-tag>
          <el-tag
            v-if="scope.row.invoice_status=='08'"
            type="danger"
          >已驳回</el-tag>
          <el-popover v-if="scope.row.invoice_status == '08'" placement="right" width="600" trigger="click">
            <div style="max-height:600px;overflow-y:auto">
              <span>{{ scope.row.reject_remark }}</span>
              <div v-if="scope.row.reject_remark == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>查看原因</span>
          </el-popover>
        </template>
      </el-table-column>
      <!-- 查看发票 -->
      <el-table-column
        label="查看发票"
        prop="image_url"
        align="left"
        width="110"
      >
        <template slot-scope="scope">
          <span v-if="scope.row.image_url" style="color: #4D939F;text-decoration:underline;cursor:pointer" @click="handleLookPic(scope.row.image_url)">查看发票</span>
        </template>
      </el-table-column>
      <el-table-column
        label="申请人"
        prop="create_user_name"
        align="left"
        width="90"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        label="发票申请时间"
        prop="create_time"
        align="left"
        width="130"
      />
      <el-table-column
        label="审核人"
        prop="open_user_name"
        align="left"
        width="90"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.open_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        label="审核时间"
        prop="open_time"
        align="left"
        width="130"
      />
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          v-show="activeTableRow.show_file_in"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleResolveInvoice(activeTableRow)"
        >
          <span>归档发票</span>
        </el-dropdown-item>

        <el-dropdown-item
          v-show="activeTableRow.show_income_reject"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleRejectInvoice(activeTableRow)"
        >
          <span>驳回发票</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-show="activeTableRow.invoice_status === '02'|| activeTableRow.invoice_status === '10'"
          size="mini"
          icon="el-icon-edit"
          @click.native="handleDeApproval(activeTableRow)"
        >
          <span>反审核</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
    <!-- 驳回 -->
    <el-dialog :visible.sync="dialogVisibleReject" :append-to-body="true" title="驳回发票申请" width="700px">
      <el-form
        ref="rejectForm"
        :model="rejectFormData"
        :rules="rejectRules"
        label-position="right"
        label-width="100px"
      >
        <el-form-item label="驳回原因" prop="reject_remark">
          <el-input
            v-trim
            :rows="4"
            v-model="rejectFormData.reject_remark"
            type="textarea"
            placeholder="请输入驳回原因"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleReject = false">取消</el-button>
        <el-button type="primary" @click="submitRejectApply()">驳回</el-button>
      </div>
    </el-dialog>
    <!-- 查看发票 -->
    <el-dialog :visible.sync="dialogFormVisibleLookPic" :append-to-body="true" title="查看" width="700px">
      <div class="dia-content">
        <UploadFile :files="file_path" :accepted-files="'.jpg,.gif,.png,.pdf'" :max-files="100" :disabled="true" :is-allow="false"/>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisibleLookPic = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import { GetIncomeInvoice, SetHrIncomeInvoiceFileIn, RejectHrIncomeInvoice, TheAduditHrIncomeInvoice } from '@/api/invoiceManagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'RedskinsManage',
  components: { Pagination, Contextmenu, UploadFile },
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
      dialogVisibleReject: false, // 驳回发票
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        dateStatus: '00', // 开票时间或者申请时间
        datetime_from: '', // 申请时间始
        datetime_to: parseTime(new Date(), '{y}-{m}-{d}'), // 申请时间止
        open_time_from: '', // 开票时间始
        open_time_to: '', // 开票时间止
        invoice_no: '', // 发票号
        trade_no: '' // 订单号
      }, // 搜索条件
      invoiceStatusList: [
        { label: '全部', value: '00' },
        { label: '待确认', value: '01' },
        { label: '已归档', value: '02' },
        { label: '已驳回', value: '08' },
        { label: '部分归档', value: '10' }
      ],
      list: [],
      activeTableRow: {},
      rejectFormData: {},
      beg: '',
      rejectRules: {
        reject_remark: [
          { required: true, message: '请输入驳回原因', trigger: 'blur' }
        ]
      },
      dateStatusList: [
        {
          label: '申请时间',
          value: '00'
        },
        {
          label: '归档时间',
          value: '01'
        }
      ], // 选择互斥日期
      dialogFormVisibleLookPic: false, // 查看发票
      file_path: ''
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.defaultDate()
    this.getInfo()
    this.getList()
  },
  methods: {

    defaultDate() {
    // 获取新的时间(2019.4.12）
      const date = new Date()
      // 获取当前时间的年份转为字符串
      const year = date.getFullYear().toString() // '2019'
      // 获取月份，由于月份从0开始，此处要加1，判断是否小于10，如果是在字符串前面拼接'0'
      const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1).toString() : (date.getMonth() + 1).toString() // '04'
      // 获取天，判断是否小于10，如果是在字符串前面拼接'0'
      // const da = date.getDate() < 10 ? '0' + date.getDate().toString() : date.getDate().toString() // '12'
      // 字符串拼接，开始时间，结束时间
      // let end = year + '-' + month + '-' + da  //当天'2019-04-12'
      this.beg = year + '-' + month + '-01' // 当月第一天'2019-04-01'
      this.listQuery.datetime_from = this.beg
      // this.listQuery.open_time_from = this.beg
    // this.dateVals = [beg,end] //将值设置给插件绑定的数据
    },
    // 申请时间与开票时间互斥
    handleSwitch() {
      if (this.listQuery.dateStatus === '00') {
        this.listQuery.datetime_from = this.beg
        this.listQuery.datetime_to = parseTime(new Date(), '{y}-{m}-{d}')
        this.listQuery.open_time_from = ''
        this.listQuery.open_time_to = ''
      } else {
        this.listQuery.datetime_from = ''
        this.listQuery.datetime_to = ''
        this.listQuery.open_time_from = this.beg
        this.listQuery.open_time_to = parseTime(new Date(), '{y}-{m}-{d}')
      }
    },
    // 查看发票
    handleLookPic(url) {
      this.dialogFormVisibleLookPic = true
      this.file_path = url
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetIncomeInvoice(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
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
    getInfo() {},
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
    // 跳转
    linkTo() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: '',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'create_time') {
        if (row.create_time != '0001-01-01T00:00:00') {
          return parseTime(row.create_time)
        } else {
          return ''
        }
      }
      if (column.property == 'open_time') {
        if (row.open_time != '0001-01-01T00:00:00') {
          return parseTime(row.open_time)
        } else {
          return ''
        }
      }
    },
    number_format,
    handleResolveInvoice(row) {
      this.$confirm('确定设置归档发票?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        SetHrIncomeInvoiceFileIn({ id: row.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '设置成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {})
    },
    handleRejectInvoice() {
      this.dialogVisibleReject = true
      this.rejectFormData = {}
      this.$nextTick(() => {
        this.$refs['rejectForm'].clearValidate()
      })
    },
    submitRejectApply() {
      this.$refs['rejectForm'].validate(valid => {
        if (valid) {
          this.rejectFormData.id = this.activeTableRow.id
          RejectHrIncomeInvoice(this.rejectFormData).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogVisibleReject = false
              this.$message({
                type: 'success',
                message: '驳回成功'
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

    /**
     * @description: 反审核
     * @param {*}  id
     * @return {*}
     */
    handleDeApproval(row) {
      this.$confirm('确定反审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        TheAduditHrIncomeInvoice({ id: row.id }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '反审核成功'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {})
    }
  }
}
</script>
<style scoped>
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
.dateClass {
  display: inline-block;
  vertical-align: middle;
  width: 340px;
}
.dateClass span {
  vertical-align: middle;
  width: 60px;
}
.dateClass >>> .el-input__inner {
  vertical-align: middle;
  line-height: 28px;
}
</style>

