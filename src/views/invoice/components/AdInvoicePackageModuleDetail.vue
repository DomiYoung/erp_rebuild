<!--
 * @Descripttion: 发票详情
 * @Author: etong
 * @Date: 2021-03-15 16:37:57
 * @LastEditors: your name
 * @LastEditTime: 2022-11-02 11:07:36
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="16">
                <el-button
                  size="mini"
                  class="hasIcon-btn color333"
                  type="default"
                  icon="el-icon-back"
                  @click="closeCurrentPage">返回</el-button>
              </el-col>
              <el-col v-if="type==3" :span="8">
                <div class="flex_end_center pd0_5">
                  <DetailPreNextBtn
                    v-if="type==3"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    @handleArrowDown="handleArrowDown"
                    @handleArrowUp="handleArrowUp" />
                </div>
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form :model="formdata" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="发票代码">
                        <el-input v-model.trim="formdata.invoice_head.invoice_code" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="发票号码">
                        <el-input v-model.trim="formdata.invoice_head.invoice_no" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="购买方/公司">
                        <el-input v-model.trim="formdata.invoice_head.purchaser_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="供应商/销售方">
                        <el-input v-model.trim="formdata.invoice_head.sales_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="发票类型">
                        <el-input v-model.trim="formdata.invoice_head.bill_type_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="查验状态">
                        <el-input v-model.trim="formdata.invoice_head.check_status_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="发票状态">
                        <el-input v-model.trim="formdata.invoice_head.invoice_status_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="报销状态">
                        <el-input v-model.trim="formdata.invoice_head.reimbursement_status_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="币种">
                        <el-input v-model.trim="formdata.invoice_head.currency_name" disabled clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="开票日期">
                        <el-date-picker v-model.trim="formdata.invoice_head.invoice_date" disabled type="date" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="备注">
                        <el-input v-trim v-model="formdata.invoice_head.remarks" :disabled="type == 3" :rows="1" placeholder="请填写" clearable class="filter-item w100" type="textarea" />
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-row>
                <el-tabs v-trim v-model="activeName">
                  <el-tab-pane label="源单详情" name="invoice_order_detail"/>
                  <el-tab-pane label="发票详情(产品汇总)" name="invoice_product_detail"/>
                </el-tabs>
                <div v-if="activeName=='invoice_order_detail'">
                  <el-row v-if="type<3 " class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-col :span="14">
                      <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                        <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                      </el-button>
                    </el-col>
                    <el-col :span="10" class="text-right">
                      <span v-if="modular_key === 'po_invoice_apply'">
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceOrder(1)">引用采购对账订单</el-button>
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceOrder(2)">引用采购单</el-button>
                      </span>
                      <el-button v-waves v-if="modular_key === 'kol_settlement_invoice_approval'" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="redManReferenceBill">引用单据</el-button>
                    </el-col>
                  </el-row>
                  <el-table
                    id="orderDetail"
                    ref="table1"
                    :key="999"
                    :data="formdata.invoice_order_deteail_list"
                    :summary-method="getSummary"
                    :class="'tableStyle3'"
                    border
                    fit
                    stripe
                    highlight-current-row
                    show-summary
                    header-cell-class-name="headerstyle2">
                    <el-table-column v-if="type < 3" type="selection" align="center" width="30"/>
                    <el-table-column label="  " align="center" width="40" prop="index" type="index"/>
                    <el-table-column label="源单类型" prop="src_order_type_name" align="left"/>
                    <el-table-column :sortable="type==3" label="源单单号" prop="src_order_no" align="left"/>
                    <el-table-column label="含税单价" prop="tax_price" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.tax_price) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="含税金额" prop="tax_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.tax_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="税率" prop="taxrate_name" align="left"/>
                    <el-table-column label="不含税金额" prop="no_tax_amount" align="right">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.no_tax_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left" width="400"/>
                  </el-table>
                </div>
                <el-table
                  v-if="activeName=='invoice_product_detail'"
                  id="productDetail"
                  ref="table2"
                  :key="999"
                  :data="formdata.invoice_product_list"
                  :summary-method="getSummaryProduct"
                  :class="'tableStyle3'"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  header-cell-class-name="headerstyle2">
                  <el-table-column label="  " align="center" width="40" prop="index" type="index"/>
                  <el-table-column label="货品及服务" prop="goods_name" align="left" width="400"/>
                  <el-table-column label="数量" prop="count" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.count,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="不含税单价" prop="price" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.price) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="不含税金额" prop="no_tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.no_tax_amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="税率" prop="taxrate_name" align="left"/>
                  <el-table-column label="税额" prop="tax" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.tax) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="小计" prop="tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.tax_amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="预览" prop="out_invoice_id" align="right">
                    <template slot-scope="scope">
                      <a @click="handleLookfile(scope.row.out_invoice_id)">预览</a>
                    </template>
                  </el-table-column>
                </el-table>
                <div v-if="activeName=='invoice_order_detail'" class="amount_footer text-right color7f" >
                  <p><span>税金</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(tax_amount_total - no_tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency }}</span></p>
                  <p><span>不含税金额</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(no_tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency }}</span></p>
                  <p><span>含税金额</span> <span :class="[isLongAmount ? 'min_130 orangeColor fz-ll':'min_90 orangeColor fz-ll']">{{ number_format(tax_amount_total) }}</span> <span>{{ formdata.invoice_head.currency }}</span></p>
                </div>
              </el-form>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script>

import { GetInvoiceDetail, GetViewInvoiceById } from '@/api/finance'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, addClac } from '@/utils/index'
import waves from '@/directive/waves'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import '@/styles/purchaseSettlement/index.scss'

export default {
  name: 'AdInvoicePackageModuleDetail',
  directives: { waves },
  components: { UploadFile, DetailPreNextBtn },
  data() {
    return {
      type: this.$route.query.type, // 1 新增 2 修改 3 查看
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      loading: false,
      formdata: {
        invoice_head: {},
        invoice_order_deteail_list: [],
        invoice_product_list: []
      },
      btnPrev: false,
      btnNext: false,
      activeName: 'invoice_order_detail',
      tax_amount_total: 0.00,
      invoice_amount_total: 0.00,
      no_tax_amount_total: 0.00
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.tax_amount_total).toString().length > 5
    }
  },
  created() {
    this.getDetail(this.detailId, 0)
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.getDetail(this.detailId, 1)
    },
    getDetail(id, offset) {
      this.loading = true
      GetInvoiceDetail({
        id,
        offset
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          const info = response.data.res_content
          if (this.type == 3 && this.detailId != info.invoice_head.id) this.editRoute(info.invoice_head.id)
          this.btnNext = info.enable_forward
          this.btnPrev = info.enable_backforward
          this.$set(this, 'formdata', info)
          this.detailId = info.invoice_head.id
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.loading = false
      })
    },
    // 更新路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      route.query = {
        backPath: this.backPath,
        type: this.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    handleLookfile(Id) {
      GetViewInvoiceById({ out_invoice_id: Id }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          window.open(response.data.res_content)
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
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    // 总计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['tax_price'] = data.map(item => Number(item['tax_price']))
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      values['no_tax_amount'] = data.map(item => Number(item['no_tax_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'tax_price':
            sums[index] = this.sum(values['tax_price'])
            sums[index] = this.number_format(sums[index])
            break
          case 'tax_amount':
            this.tax_amount_total = this.sum(values['tax_amount'])
            sums[index] = this.number_format(this.tax_amount_total)
            break
          case 'no_tax_amount':
            this.no_tax_amount_total = this.sum(values['no_tax_amount'])
            sums[index] = this.number_format(this.no_tax_amount_total)
            break
          default:
            break
        }
      })
      return sums
    },
    getSummaryProduct(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['tax'] = data.map(item => Number(item['tax']))
      values['tax_amount'] = data.map(item => Number(item['tax_amount']))
      values['no_tax_amount'] = data.map(item => Number(item['no_tax_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'tax':
            sums[index] = this.sum(values['tax'])
            sums[index] = this.number_format(sums[index])
            break
          case 'tax_amount':
            sums[index] = this.sum(values['tax_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'no_tax_amount':
            sums[index] = this.sum(values['no_tax_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.backPath,
        query: {
          t: +new Date()
        }
      })
    }
  }
}
</script>
