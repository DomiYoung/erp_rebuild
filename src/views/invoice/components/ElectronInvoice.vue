<!-- 电子发票 -->
<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.invoice_from"
        clearable
        filterable
        placeholder="开票来源"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceFormList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.src_tids"
        placeholder="原始订单号/红人合同号"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim
        v-model="listQuery.trade_no"
        placeholder="订单号"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim
        v-model="listQuery.platform_id_arr"
        clearable
        filterable
        multiple
        collapse-tags
        placeholder="平台类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in platform_id_list"
          :key="item.value"
          :label="item.name"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.shop_no"
        clearable
        filterable
        placeholder="选择店铺"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in shopList"
          :key="item.shop_no"
          :label="item.shop_name"
          :value="item.shop_no"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.red_rush"
        filterable
        placeholder="发票类别"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in invoiceList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.head_type"
        filterable
        placeholder="抬头类型"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in headTypeList"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
      <div class="dateStatus">
        <el-select v-trim v-model="listQuery.dateStatus" style="width:120px;font-size:14px;font-weight:700;" class="filter-item" @change="handleSwitch">
          <el-option v-for="item in dateStatusList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
      </div>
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
          placeholder="开票时间始"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"
        />
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          v-trim
          v-model="listQuery.open_time_to"
          type="date"
          placeholder="开票时间止"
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
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleExport"
      >导出</el-button>
    </div>
    <!--
      @row-contextmenu="openMenu"
      @row-click="openMenu" -->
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
      @sort-change="sortChange"
    >
      <el-table-column
        label=" "
        type="index"
        width="50"/>
      <el-table-column
        label="原始订单号/红人合同号"
        sortable="custom"
        prop="src_tids"
        align="left"
        width="160"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.src_tids }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="订单号"
        sortable="custom"
        prop="trade_no"
        align="left"
        width="150"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="平台类型"
        sortable="custom"
        prop="platform_name"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.platform_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="店铺名称"
        sortable="custom"
        prop="shop_name"
        align="left"
        width="150"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开票金额（元）"
        sortable="custom"
        prop="trade_amount"
        align="right"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.trade_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开票状态/开票失败原因"
        sortable="custom"
        prop="invoice_status"
        align="center"
        width="160"
      >
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.invoice_status == '01'"
            type="primary"
          >待开票</el-tag>
          <el-tag
            v-if="scope.row.invoice_status == '02'"
            type="success"
          >已开票</el-tag>
          <el-tag
            v-if="scope.row.invoice_status == '07'"
            type="warning"
          >开票失败</el-tag>
          <el-popover v-if="scope.row.invoice_status == '07'" placement="right" width="600" trigger="click">
            <div style="max-height:600px;overflow-y:auto">
              <span>失败原因： </span>
              <br/>
              <span>{{ `&nbsp;&nbsp;&nbsp;&nbsp;${scope.row.faild_remark}
                ` }}</span>
              <br/>
              <span>需要重新开票，请联系管理员。</span>
              <div v-if="scope.row.faild_remark == 0">
                <span style="min-height:300px;text-algin:center;">暂无数据</span>
              </div>
            </div>
            <span slot="reference" style="cursor: pointer;color:rgb(66, 185, 131);text-decoration:underline">
            <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px;" ></i>查看原因</span>
          </el-popover>
        </template>
      </el-table-column>

      <el-table-column
        label="发票类别"
        sortable="custom"
        prop="red_rush"
        align="center"
        width="100"
      >
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.red_rush == '0'"
            type="primary"
          >正常</el-tag
          >
          <el-tag
            v-if="scope.row.red_rush == '1'"
            type="danger"
          >红冲</el-tag
          >
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        label="开票时间"
        sortable="custom"
        prop="open_time"
        align="left"
        width="100"
      />
      <el-table-column
        label="发票代码"
        sortable="custom"
        prop="invoice_code"
        align="left"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_code }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票号码"
        sortable="custom"
        prop="invoice_no"
        align="left"
        width="150"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_no }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票备注"
        sortable="custom"
        prop="remark"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="红冲备注"
        sortable="custom"
        prop="red_rush_remark"
        align="left"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{ scope.row.red_rush_remark }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column
        label="开票失败原因"
        sortable="custom"
        prop="faild_remark"
        align="center"
        width="150"
        show-overflow-tooltip
      >
        <template slot-scope="scope">
          <span>{{scope.row.faild_remark}}</span>
        </template>
      </el-table-column> -->
      <el-table-column
        label="抬头类型"
        sortable="custom"
        prop="head_type"
        align="center"
        width="100"
      >
        <template slot-scope="scope">
          <el-tag
            v-if="scope.row.head_type == '0'"
            type="primary"
          >个人</el-tag>
          <el-tag
            v-if="scope.row.head_type == '1'"
            type="primary"
          >企业</el-tag>
        </template>
      </el-table-column>
      <el-table-column
        label="发票抬头"
        sortable="custom"
        prop="head_name"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.head_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="税号"
        sortable="custom"
        prop="duty_paragraph"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.duty_paragraph }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="开户银行"
        sortable="custom"
        prop="deposit_bank"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.deposit_bank }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="银行账号"
        sortable="custom"
        prop="bank_account"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.bank_account }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="企业地址"
        sortable="custom"
        prop="company_address"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.company_address }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="企业电话"
        sortable="custom"
        prop="company_phone"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.company_phone }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="发票内容"
        sortable="custom"
        prop="company_phone"
        align="left"
        width="120"
      >
        <template slot-scope="scope">
          <a
            href="javascript:void(0)"
            style="color: #4D939F;text-decoration:underline;"
            @click="downLoadinvoice(scope.row.id)"
          >PDF及明细下载</a>
        </template>
      </el-table-column>
      <el-table-column
        label="申请发票截图"
        align="center"
        width="100"
      >
        <template slot-scope="scope">
          <a :href="cdnUrl + scope.row.image_url" target="_blank">
            <img
              :src="
                cdnUrl +
                  scope.row.image_url
              "
              width="64"
              height="64"
            />
          </a>
        </template>
      </el-table-column>
      <el-table-column
        label="申请人"
        sortable="custom"
        prop="create_user_name"
        align="left"
        width="100"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        label="申请时间"
        sortable="custom"
        prop="create_time"
        align="left"
        width="100"
      />
    </el-table>
    <!-- <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleLink(activeTableRow)"
        >
          <span>点击事件</span>
        </el-dropdown-item>
      </div>
    </Contextmenu> -->
    <pagination
      v-show="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>
<script>
import { GetShopByUser, GetBaseDataByCodetype } from '@/api/common'
import { GetElectronInvoiceToCustomer } from '@/api/invoiceManagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'ElectronInvoice',
  components: { Pagination, Contextmenu },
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
        red_rush: -1,
        head_type: -1,
        dateStatus: '00', // 开票时间或者申请时间
        datetime_from: '', // 申请时间始
        datetime_to: '', // 申请时间止
        open_time_from: '', // 开票时间始
        open_time_to: '' // 开票时间止
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      platform_id_list: [],
      shopList: [],
      invoiceList: [
        { label: '全部发票类别', value: -1 },
        { label: '正常', value: 0 },
        { label: '红冲', value: 1 }
      ],
      headTypeList: [
        { label: '全部抬头类型', value: -1 },
        { label: '企业', value: 1 },
        { label: '个人', value: 0 }
      ],
      invoiceFormList: [ // 开票来源
        { label: '订单', value: '0' },
        { label: '红人广告主', value: '1' }
      ],
      cdnUrl: process.env.BASE_CDN_API,
      dateStatusList: [
        {
          label: '申请时间',
          value: '00'
        },
        {
          label: '开票时间',
          value: '01'
        }
      ] // 选择互斥日期
    }
  },
  // mounted() {
  //   this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
  //     this.$refs.menu.closeMenu();
  //   });
  // },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 申请时间与开票时间互斥
    handleSwitch() {
      this.listQuery.datetime_from = ''
      this.listQuery.datetime_to = ''
      this.listQuery.open_time_from = ''
      this.listQuery.open_time_to = ''
    },
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.listQuery.platform_id_arr) {
        this.listQuery.platform_id = this.listQuery.platform_id_arr.join(',')
      } else {
        this.listQuery.platform_id = ''
      }
      GetElectronInvoiceToCustomer(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: 'platform_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
    parseTime(row, column) {
      if (column.property == 'open_time') {
        if (row.open_time === '0001-01-01T00:00:00') {
          return ''
        } else {
          return parseTime(row.open_time, '{y}-{m}-{d}')
        }
      }
      if (column.property == 'create_time') return parseTime(row.create_time, '{y}-{m}-{d}')
    },
    amountFormat,
    handleExport() {
      // 导出
      GetElectronInvoiceToCustomer({ ...this.listQuery, export_excel: 1 }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    downLoadinvoice(id) {
      GetElectronInvoiceToCustomer({ id: id, export_excel: 2 }).then(
        response => {
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    }
  }
}
</script>
<!-- sr:路由没有找到，组件引入也没有找到 -->
<style lang='scss' scoped>
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
</style>

