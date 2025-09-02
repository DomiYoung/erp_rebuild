<!--
 * @Descripttion: 采购入库详情
 * @Author: etong
 * @Date: 2021-01-18 09:59:26
 * @LastEditors: WangQi
 * @LastEditTime: 2021-12-28 11:35:19
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="w1440">
            <el-col :span="16"/>
            <el-col :span="8" class="flex_end_center">
              <span v-if="parseTime(formdata.update_time)" class="fz-s">最后一次同步时间: {{ parseTime(formdata.update_time) }} </span>
              <el-button v-waves v-if="flag==3" :loading="syncDataLoading" class="color333 hasIcon-btn mg_0_10" size="mini" round type="default" icon="el-icon-refresh" @click="syncLastestData">获取最新数据</el-button>
              <DetailPreNextBtn
                v-if="flag==3"
                :btn-prev="btnPrev"
                :btn-next="btnNext"
                :cannot-tab-change="loading"
                @handleArrowDown="handleArrowDown"
                @handleArrowUp="handleArrowUp" />
            </el-col>
          </div>
        </el-row>
      </div>
    </div>
    <div class="body">
      <el-card class="w1440">
        <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
          <el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="入库单号" prop="order_no">
                  <el-input v-trim v-model="formdata.order_no" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="订单状态" prop="zt_status">
                  <el-select ref="shopselect" v-trim v-model="formdata.zt_status" disabled filterable style="width:100%;" placeholder="请选择订单状态">
                    <el-option v-for="(item) in baseInfo.purchase_stockin_zt_status" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="供应商简称" prop="provider_id">
                  <SupplierTemplate :logistics-id-prop.sync="formdata.provider_id" :ten-data-flag="false" disabled />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="入库类型" prop="order_type">
                  <el-select v-trim v-model="formdata.order_type" class="filter-item w100" clearable disabled placeholder="请选择" >
                    <el-option v-for="item in baseInfo.wdt_stockin_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="公司主体" prop="company_no">
                  <el-select v-trim v-model="formdata.company_no" class="filter-item w100" clearable disabled placeholder="选择公司">
                    <el-option v-for="item in organizationList" :key="item.org_code + item.org_short_name" :label="item.org_short_name" :value="item.org_code"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收货仓库" prop="warehouse_no">
                  <el-select v-trim v-model="formdata.warehouse_no" class="filter-item w100" clearable disabled placeholder="请选择">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="入库时间" prop="stockin_time">
                  <el-date-picker v-trim v-model="formdata.stockin_time" type="date" placeholder="请选择" class="filter-item w100" clearable disabled value-format="yyyy-MM-dd"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="6">
                <el-form-item label="币种" prop="currency_code">
                  <el-select v-trim v-model="formdata.currency_code" class="filter-item w100" clearable disabled placeholder="请选择" >
                    <el-option v-for="item in baseInfo.currency_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="汇率" prop="exchange_rate">
                  <el-input v-trim v-model="formdata.exchange_rate" placeholder="请填写" clearable disabled style="width:85%" />
                  <i v-if="flag < 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="物流单号" prop="logistics_no">
                  <el-input v-trim v-model="formdata.logistics_no" :disabled="flag == 3" placeholder="请填写" clearable class="filter-item w100" />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="供应商参考号" prop="provider_reference_no">
                  <el-input v-trim v-model="formdata.logistics_no" :disabled="flag == 3" placeholder="请填写" clearable class="filter-item w100" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="18">
                <el-form-item label="备注" prop="remark">
                  <el-input v-trim v-model="formdata.remark" :disabled="flag==3" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="入库标记" prop="mark">
                  <el-input v-trim v-model="formdata.mark" :disabled="flag==3" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="18">
                <el-form-item label="附件" prop="attachments_url">
                  <UploadFile
                    id="logo2"
                    :is-allow="flag < 3"
                    :files="formdata.attachments_url"
                    :max-files="9999"
                    :disabled="flag == 3"
                    class="uploadClas"
                    @changeFile="changeFile"/>
                </el-form-item>
              </el-col>
            </el-row>
          </el-row>
          <el-table
            v-loading="listLoading"
            v-if="formdata.order_detail"
            id="goodDetail"
            ref="table1"
            :key="999"
            :data="formdata.order_detail"
            :summary-method="getSummary"
            border
            fit
            stripe
            highlight-current-row
            show-summary
            header-cell-class-name="headerstyle2"
            class="tableStyle2">
            <el-table-column label="  " align="center" width="40" type="index"/>
            <el-table-column label="采购单号" prop="purchase_no" align="left" width="120"/>
            <el-table-column :sortable="flag==3" label="货品编号" prop="wdt_spec_no" align="left" width="100"/>
            <el-table-column label="货品名称" prop="goods_name" align="left" width="260"/>
            <el-table-column label="批次号" prop="batch_no" align="left"/>
            <el-table-column label="生产日期" prop="production_date" align="left"/>
            <el-table-column label="有效期" prop="expire_date" align="left"/>
            <el-table-column label="货架号" prop="position_no" align="left"/>
            <el-table-column :sortable="flag==3" label="预期数量" prop="expect_count" align="right" width="100">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.expect_count,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column :sortable="flag==3" label="入库数" prop="goods_count" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.goods_count,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="旺店通单价" prop="right_price" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.right_price,6) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="旺店通金额" prop="right_cost" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.right_cost) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="原币单价" prop="oversea_price" align="right" width="80">
              <template slot-scope="scope">
                <span>{{ scope.row.oversea_price == -999999999.99 ? undefined :number_format(scope.row.oversea_price,6) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="原币金额" prop="oversea_amount" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ scope.row.oversea_amount >= 0 ? number_format(scope.row.oversea_amount): undefined }}</span>
              </template>
            </el-table-column>
            <el-table-column label="折扣(%)" prop="discount" align="right" width="70">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.discount*100) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="实际金额" prop="actual_amount" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ scope.row.actual_amount >= 0 ? number_format(scope.row.actual_amount): undefined }}</span>
              </template>
            </el-table-column>
            <el-table-column label="税率" prop="tax_group" align="right" width="90">
              <template slot-scope="scope">
                <span v-if="flag == 3">{{ scope.row.taxrate_name }}</span>
                <el-form-item v-else ref="tax_group" :prop="'list_purchase_order_detail.'+scope.$index+'.tax_group'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                  <el-select v-trim v-model="scope.row.tax_group" class="filter-item w100" clearable placeholder="请选择" style="width:100%;">
                    <el-option v-for="item in baseInfo.PurchaseTaxRate" :key="item.tax_group" :label="item.taxrate_name" :value="item.tax_group"/>
                  </el-select>
                </el-form-item>
              </template>
            </el-table-column>
            <el-table-column label="备注" prop="remark" align="left" width="90">
              <template slot-scope="scope">
                <span>{{ scope.row.remark }}</span>
              </template>
            </el-table-column>
          </el-table>
          <div class="amount_footer color7f">
            <p>
              <span>订单实际金额</span>
              <span class="orangeColor fz-ll mg_0_5">{{ number_format(total_amounts) || 0.00 }} </span><span> {{ formdata.currency_code }} </span>
            </p>
            <p v-if="formdata.currency_code !== standard_currency" class="mg_0_10">
              <span class="mg_0_5">{{ number_format(total_amounts*formdata.exchange_rate) || 0.00 }}</span><span class="fz-s"> {{ standard_currency }}</span>
            </p>
          </div>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import Api from '@/api/purchaseSettlement/purchaseStockinOrder'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, addClac } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import { getWarehouseList, getCurrencyRateByCode, getBaseData, getCreatePaymentOrgList } from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import '@/styles/purchaseSettlement/index.scss'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'

export default {
  name: 'PurchaseStockinOrderDetail',
  directives: { waves },
  components: { UploadFile, SupplierTemplate, DetailPreNextBtn },
  data() {
    return {
      tableKey2: 1,
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      detailId: this.$route.query.id,
      backUrl: this.$route.query.backUrl,
      formdata: {
        list_purchase_refund_order_detail: []
      },
      loading: false,
      saveLoading: false,
      btnPrev: false,
      btnNext: false,
      listLoading: false,
      baseInfo: {},
      organizationList: [],
      warehouseList: [],
      rules: {
        settlement_type: [{ required: true, message: '请填写结算类型', trigger: 'change' }],
        refund_reason: [{ required: true, message: '请填写退货原因', trigger: 'change' }]
      },
      syncDataLoading: false,
      total_amounts: 0.00,
      standard_currency: '' // 本位币种
    }
  },
  created() {
    this.getInfo()
    this.getDetail(this.detailId, 0)
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    getInfo() {
      getWarehouseList().then((data) => {
        this.warehouseList = data
      })
      getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
        this.organizationList = data
      })
      getBaseData().then((data) => {
        this.baseInfo = data
      })
    },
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
    async getDetail(id, offset) {
      this.loading = true
      Api.GetPurchaseStockinOrderById({ stockin_id: id, offset }).then(async res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          const info = res.data.res_content.info
          if (this.flag == 3 && this.detailId != info.stockin_id) this.editRoute(info.stockin_id)
          if (info) {
            this.detailId = info.stockin_id
            await this.getValueAddedTaxList(info.company_nc_org_id) // 获取税率
            if (info.order_detail && info.order_detail.length > 0) {
              info.order_detail.forEach(el => {
                el.production_date = this.parseTime(el.production_date, '{y}-{m}-{d}') // 格式化日期
                el.expire_date = this.parseTime(el.expire_date, '{y}-{m}-{d}') // 格式化日期
                if (el.tax_group && this.flag == 3) {
                  this.baseInfo.PurchaseTaxRate && this.baseInfo.PurchaseTaxRate.forEach(item => {
                    if (el.tax_group == item.tax_group) {
                      el.purchase_tax_rate_name = item.taxrate_name // 查看时匹配税率名称
                    }
                  })
                }
              })
            }
            this.$set(this, 'formdata', info)
            this.getCreatePaymentOrg()
          }
          this.btnNext = res.data.res_content.enable_forward
          this.btnPrev = res.data.res_content.enable_backforward
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 翻页时替换路由地址
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.backUrl,
        flag: this.flag,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    // 根据公司id获取税率
    async getValueAddedTaxList(Id) {
      if (Id) {
        await getValueAddedTax({ org_id: Id }).then((data) => {
          this.$set(this.baseInfo, 'PurchaseTaxRate', data)
        })
      }
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.organizationList && this.organizationList.forEach(el => {
        if (el.org_code == this.formdata.company_no) {
          this.$set(this, 'standard_currency', el.standard_currency)
        }
      })
    },
    // 更新数据
    syncLastestData() {
      this.syncDataLoading = true
      Api.GetNewPurchaseStockinOrder({
        purchasenos: this.formdata.order_no
      }).then(response => {
        this.syncDataLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getDetail(this.detailId, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeFile(i) {
      this.$set(this.formdata, 'attachments_url', i)
    },
    // 更新汇率
    changeRate() {
      getCurrencyRateByCode({ currency_code: this.formdata.currency_code }).then((data) => {
        this.$set(this.formdata, 'exchange_rate', data)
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
      values['expect_count'] = data.map(item => Number(item['expect_count']))
      values['goods_count'] = data.map(item => Number(item['goods_count']))
      values['right_cost'] = data.map(item => Number(item['right_cost']))
      values['oversea_amount'] = data.map(item => item['oversea_amount'] > 0 ? Number(item['oversea_amount']) : 0)
      values['actual_amount'] = data.map(item => item['actual_amount'] > 0 ? Number(item['actual_amount']) : 0)
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'expect_count':
            sums[index] = this.sum(values['expect_count'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'goods_count':
            sums[index] = this.sum(values['goods_count'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'right_cost':
            sums[index] = this.sum(values['right_cost'])
            sums[index] = this.number_format(sums[index])
            break
          case 'oversea_amount':
            sums[index] = this.sum(values['oversea_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'actual_amount':
            sums[index] = this.sum(values['actual_amount'])
            sums[index] = this.number_format(sums[index])
            this.$set(this, 'total_amounts', this.sum(values['actual_amount']))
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
        name: this.backUrl,
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    }
  }
}
</script>
