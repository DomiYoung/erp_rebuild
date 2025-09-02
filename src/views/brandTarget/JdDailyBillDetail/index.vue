<template>
  <div>
    <!-- 京东账单明细 -->
    <el-row class="approvalTitle pd10">
      <span class="statusColor">{{ billDetailInfo.status_name }}</span>
      <el-button v-waves class="filter-item ml_10" type="default" @click="closeCurrentPage">返回</el-button>
      <el-button v-waves v-if="billDetailInfo.status==0" class="filter-item saveBtn ml_10" @click="handleGenerate">生成数据报表</el-button>
      <div class="inline-block ml_10" @click="handleMore">
        <span class="cp fz-m color7f">更多操作<i class="el-icon-arrow-down"></i></span>
      </div>
    </el-row>
    <div class="detail-setting-container pd0_10">
      <div class="billDetail pd10_0">
        <span>账单日期：{{ billDetailInfo.bill_date_yyyymmdd }}</span>
        <span>店铺名称：{{ billDetailInfo.shop_name }}</span>
        <span>客户网名：{{ billDetailInfo.nick_name }}</span>
        <span>币种：{{ billDetailInfo.currency_code }}</span>
        <span>汇率：{{ billDetailInfo.rate }}</span>
      </div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="0"
        :data="list"
        :summary-method="getSummaries"
        class="approval tableStyle2"
        height="60vh"
        border
        fit
        stripe
        highlight-current-row
        show-summary
        style="width:100%;"
        header-cell-class-name="headerstyle2">
        <el-table-column align="left" label="平台商品编码" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.platform_goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column align="left" label="旺店通商品编码" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column align="left" label="商品名称" >
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column align="left" label="商品类型" width="80">
          <template slot-scope="scope">
            <span>{{ scope.row.sku_type }}</span>
          </template>
        </el-table-column>
        <el-table-column align="right" label="发货数量" prop="sales_num" width="80">
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.sales_num,0) }}</span>
          </template>
        </el-table-column>
        <el-table-column align="right" label="供货单价（原币）" prop="price" width="130">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.price) }}</span>
          </template>
        </el-table-column>
        <el-table-column align="right" label="销售额（原币）" prop="total_amount" width="130">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.total_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column align="right" label="销售额（人民币）" prop="total_amount_rmb" width="150">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.total_amount_rmb) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div class="billDetail">
        <p class="color7f" style="font-size:13px;line-height: 18px;">备注：{{ billDetailInfo.remark }}</p>
        <span>上传人：{{ billDetailInfo.create_name }}</span>
        <span>上传时间：{{ billDetailInfo.create_time_yyyymmdd }}</span>
        <span>数据生成人：{{ billDetailInfo.generate_name }}</span>
        <span>数据生成时间：{{ billDetailInfo.generate_time_yyyymmdd }}</span>
      </div>
    </div>
    <Contextmenu ref="menuMore">
      <div slot="menuList">
        <el-dropdown-item v-if="billDetailInfo.status==0" size="mini" icon="el-icon-upload2" @click.native="handleUpload(2)">
          <span>重新上传</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExport()">
          <span>导出</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <UploadBills ref="uploadBill" :flag="flag" :upload-info="uploadInfo" :id="id" :import-type="importType" @getList="getList" />
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import Api from '@/api/brandTarget/jdDailyBill'
import waves from '@/directive/waves'
import Contextmenu from '@/components/Contextmenu'
import UploadBills from '../components/UploadBills'
import { amountFormat, number_format } from '@/utils/index'
export default {
  name: 'JdDailyBillDetail',
  directives: { waves },
  components: { Contextmenu, UploadBills },
  data() {
    return {
      listLoading: true,
      list: [],
      id: '',
      billDetailInfo: {},
      flag: 2,
      uploadInfo: {},
      importType: ''
    }
  },
  created() {
    if (this.$route.query) {
      this.id = this.$route.query.id
    }
    this.getList(this.id)
  },
  methods: {
    amountFormat,
    number_format,
    getList(id) {
      this.listLoading = true
      Api.GetJingDongDailyBillDetailList({ id: id }).then((res) => {
        this.listLoading = false
        if (+res.data.res_status_code === 0) {
          this.list = res.data.res_content.detail_view_list
          this.billDetailInfo = res.data.res_content.master_view
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 更多操作
    handleMore() {
      this.$refs.menuMore.openMenu('', '', 'click')
    },

    // 生成数据报表
    handleGenerate() {
      const h = this.$createElement
      this.$msgbox({
        title: ' ',
        message: h('div', null, [
          h('p', null, `数据一旦生成后，`),
          h('p', null, `已上传的数据将不再重新处理！`)
        ]),
        showCancelButton: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        center: true,
        dangerouslyUseHTMLString: true,
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.GenerateJingDongDailyBill({
              id: this.id
            })
              .then((res) => {
                done()
                if (+res.data.res_status_code === 0) {
                  this.$message({
                    type: 'success',
                    message: '生成数据成功'
                  })
                  this.getList(this.id)
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                instance.confirmButtonLoading = false
              })
              .catch((err) => {
                console.log(err)
              })
          } else {
            done()
          }
        }
      }).catch((action) => {})
    },

    // 重新上传
    handleUpload(flag) {
      this.$set(this, 'flag', flag)
      this.$set(this, 'importType', 'detail')
      this.$set(this.uploadInfo, 'bill_date', this.billDetailInfo.bill_date_yyyymmdd)
      this.$set(this.uploadInfo, 'nick_name', this.billDetailInfo.nick_name)
      this.$set(this.uploadInfo, 'shop_no', this.billDetailInfo.shop_no)
      this.$set(this.uploadInfo, 'currency_code', this.billDetailInfo.currency_code)
      this.$set(this.uploadInfo, 'remark', this.billDetailInfo.remark)
      this.$nextTick(() => {
        this.$refs.uploadBill.handleOpen()
      })
    },

    // 导出
    handleExport() {
      Api.ExportJingDongDailyBillDetail({ id: this.id }).then((res) => {
        if (+res.data.res_status_code === 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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

    // 表格合计
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data))
      values['sales_num'] = dataii.map((item, index) => { return Number(item['sales_num']) })
      values['total_amount'] = dataii.map((item) => Number(item['total_amount']))
      values['total_amount_rmb'] = dataii.map((item) => Number(item['total_amount_rmb']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'sales_num':
            sums[index] = this.sum(values['sales_num'])
            break
          case 'total_amount':
            sums[index] = this.sum(values['total_amount'])
            sums[index] = this.amountFormat(sums[index].toFixed(2))
            break
          case 'total_amount_rmb':
            sums[index] = this.sum(values['total_amount_rmb'])
            sums[index] = this.amountFormat(sums[index].toFixed(2) * 100 / 100)
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },

    // 关闭当前页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'jdDailyBill',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'jdDailyBill'
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.billDetail {
  span{
    color: #7f7f7f;
    margin-right: 20px;
    display: inline-block;
    font-size: 13px;
    min-width: 200px;
    max-width: 300px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    vertical-align: bottom;
  }
}
</style>
