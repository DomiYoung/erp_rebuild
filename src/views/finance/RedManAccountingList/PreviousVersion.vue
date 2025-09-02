<!-- 账单配置-历史版本 -->
<template>
  <div class="app-container">
    <el-dialog :title="myTitle" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" top="2vh" width="1300px">
      <el-form v-loading="loading" ref="send" :rules="formRules" :model="formdata" class="send-wrapper" label-position="left">
        <el-tabs v-trim v-model="activeName" :tab-position="tabPosition" type="card">
          <el-tab-pane v-for="item in formdata.list" :key="item.id" :label="item.rule_name" :name="'tab-'+item.id">
            <div class="tab-wrapper">
              <div style="height:510px;overflow:auto">
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="成本价规则:" prop="cost_price_name">
                      <span>{{ item.shop_bill.cost_price_name }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="价格调整:" prop="cost_price_value">
                      <span>{{ item.shop_bill.cost_price_value }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="运费规则:" prop="rule_name">
                      <span>{{ item.shop_bill.rule_name }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="人工费用:" prop="cost_rate">
                      <span>{{ item.shop_bill.cost_rate * 100 }}%</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="汇率:" prop="rate">
                      <span>{{ item.shop_bill.rate }} {{ item.shop_bill.currency_name }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="结算账单模板:" prop="bill_template_name">
                      <span>{{ item.shop_bill.bill_template_name }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="item.shop_bill.share_profit_mode=='constant_ratio'" :span="8">
                    <el-form-item label="分润比例:" prop="share_profit_proportion">
                      <span>{{ item.shop_bill.share_profit_proportion*100 }}%</span>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="" prop="">
                      <div v-if="!item.shop_bill.config_tbl.length" style="text-align: center;">
                        暂无数据
                      </div>
                      <div v-for="tree in item.shop_bill.config_tbl" v-else :key="tree.id" style="padding:2px 0;">
                        <span>{{ tree.field_name }}</span>
                      </div>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="item.shop_bill.share_profit_mode!='constant_ratio'" :span="16">
                    <el-form-item label="" prop="">
                      <el-table :data="item.shop_bill.sharing_rate" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="repository_name" label="仓库名称"/>
                        <el-table-column property="low_margin" label="低边界值"/>
                        <el-table-column property="high_margin" label="高边界值"/>
                        <el-table-column property="share_rate" label="分润比分类"/>
                        <el-table-column property="display_rate" label="实际分润比"/>
                      </el-table>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col :span="8">
                    <el-form-item label="是否二次分成:" prop="is_second_share">
                      <span>{{ item.shop_bill.is_second_share?'是':'否' }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="item.shop_bill.is_second_share" :span="8">
                    <el-form-item label="毛利率大于:" prop="rate_of_margin">
                      <span>{{ item.shop_bill.rate_of_margin*100 }} %</span>
                    </el-form-item>
                  </el-col>
                  <el-col v-if="item.shop_bill.is_second_share" :span="8">
                    <el-form-item label="分成比例:" prop="extra_share_rate">
                      <span>{{ item.shop_bill.extra_share_rate*100 }} %</span>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-divider v-if="item.shop_bill.special_config_tbl" content-position="left" style="margin: 5px 0 20px 0;">
                  特殊规则
                </el-divider>
                <el-row v-if="item.shop_bill.special_config_tbl" style="margin-bottom:10px;">
                  <el-col v-for="item in item.shop_bill.special_config_tbl" :span="8" :key="item.field_value">
                    <span v-if="item.choose_status===1">{{ item.field_name }}</span>
                  </el-col>
                </el-row>
                <el-row>
                  <el-tabs v-trim v-model="confActiveName" class="mytab">

                    <el-tab-pane label="优惠机制" name="zero">
                      <el-table :data="item.shop_bill.discount_config_tbl" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="brand_name" label="品牌名称"/>
                        <el-table-column property="profit_rate_limit" label="毛利低边界"/>
                        <el-table-column prop="share_profit_name" label="分润档位"/>
                      </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="特殊品牌结算规则" name="first">
                      <el-table :data="item.shop_bill.special_tbl" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="brand_code" label="品牌编码"/>
                        <el-table-column property="brand_name" label="品牌名称"/>
                        <el-table-column prop="kol_share_rate" label="红人分成比例%">
                          <template slot-scope="scope">
                            <div>{{ Math.floor(scope.row.kol_share_rate * 100) }}</div>
                          </template>
                        </el-table-column>
                      </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="商品配置" name="second">
                      <el-table :data="item.cost_price_rule" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="shop_name" label="店铺名称" min-width="120"/>
                        <el-table-column property="warehouse_name" label="仓库名称" min-width="120"/>
                        <el-table-column property="goods_no" label="商品编码" min-width="80"/>
                        <el-table-column property="goods_name" label="商品名称" min-width="150"/>
                        <el-table-column label="计入分成" prop="is_include_share" align="center" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ scope.row.create_user?'是':'否' }}</div>
                          </template>
                        </el-table-column>
                        <el-table-column :formatter="formatParseTime" property="start_time" label="开始时间" min-width="80"/>
                        <el-table-column :formatter="formatParseTime" property="end_time" label="结束时间" min-width="80"/>
                        <el-table-column label="时间类型" prop="time_type" align="center" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ scope.row.time_type=='01'?'交易时间':'到账时间' }}</div>
                          </template>
                        </el-table-column>
                        <el-table-column label="价格类型" prop="price_type" align="center" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ scope.row.price_type=='01'?'成本价':'折扣' }}</div>
                          </template>
                        </el-table-column>
                        <el-table-column label="折扣" prop="discount_rate" align="right" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ scope.row.discount_rate *100 }}%</div>
                          </template>
                        </el-table-column>
                        <el-table-column property="settlement_cost_price" label="结算成本价" align="right" min-width="100"/>
                        <el-table-column property="cost_price" label="月度旺店通成本" align="right" min-width="100"/>
                      </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="品牌配置" name="third">
                      <el-table :data="item.brand_config" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="shop_name" label="店铺名称" min-width="120"/>
                        <el-table-column property="warehouse_name" label="仓库名称" min-width="200"/>
                        <el-table-column property="brand_code" label="品牌编码" min-width="100"/>
                        <el-table-column property="brand_name" label="品牌名称" min-width="100"/>
                        <el-table-column :formatter="formatParseTime" property="effective_date" label="生效时间" min-width="100"/>
                        <el-table-column :formatter="formatParseTime" property="expire_date" label="失效时间" min-width="100"/>
                        <el-table-column property="date_clearing_type" label="时间类型" align="center" min-width="70"/>
                        <el-table-column label="折扣" prop="discount_rate" align="right" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ Math.floor(scope.row.discount_rate*100) }}%</div>
                          </template>
                        </el-table-column>
                      </el-table>
                    </el-tab-pane>
                    <el-tab-pane label="直播配置" name="fourth">
                      <el-table :data="item.live_config" border fit highlight-current-row style="width: 100%;">
                        <el-table-column property="from_shop" label="来源店铺" min-width="130"/>
                        <el-table-column property="target_shop" label="目标店铺" min-width="130"/>
                        <el-table-column :formatter="formatParseTime" property="live_broadcast" label="直播场次" min-width="100"/>
                        <el-table-column property="plat_item_code" label="平台货品ID"/>
                        <el-table-column property="product_code" label="产品编码"/>
                        <el-table-column property="warehouse_name" label="仓库"/>
                        <el-table-column property="taoke_nickname" label="淘客昵称" min-width="130"/>
                        <el-table-column prop="negotiation_ratio" label="约定佣金" align="right" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ Math.floor(scope.row.negotiation_ratio*100) }}%</div>
                          </template>
                        </el-table-column>
                        <el-table-column prop="taoke_rate" label="淘客佣金" align="right" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ Math.floor(scope.row.taoke_rate*100) }}%</div>
                          </template>
                        </el-table-column>
                        <el-table-column prop="supplementary_rate" label="补佣金" align="right" min-width="70">
                          <template slot-scope="scope">
                            <div>{{ Math.floor(scope.row.supplementary_rate*100) }}%</div>
                          </template>
                        </el-table-column>
                        <el-table-column property="mechanism" label="机制" min-width="250"/>
                      </el-table>
                    </el-tab-pane>
                  </el-tabs>
                </el-row>
              </div>
              <el-row>
                <!-- todo 后端没好 -->
                <el-divider/>
                <h4>历史生成账单</h4>
                <el-table :data="item.co_order" border fit highlight-current-row style="width: 100%;">
                  <el-table-column property="create_time_yyyymmdd" label="生成时间" align="center"/>
                  <el-table-column property="year_month" label="月份" align="center"/>
                  <el-table-column property="kol_service_amount" label="结算金额" align="center"/>
                  <el-table-column property="status" label="状态" align="center">
                    <template slot-scope="scope">
                      <el-tag v-if="scope.row.status=='10'" type="primary">生成中</el-tag>
                      <el-tag v-if="scope.row.status=='30'" type="primary">规则待审核</el-tag>
                      <el-tag v-if="scope.row.status=='50'" type="primary"> 账单待确认</el-tag>
                      <el-tag v-if="scope.row.status=='60'" type="primary">待付款</el-tag>
                      <el-tag v-if="scope.row.status=='70'" type="primary">付款审核中</el-tag>
                      <el-tag v-if="scope.row.status=='99'" type="success">已结清</el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column property="id" label="版本号" align="center"/>
                  <el-table-column prop="file_path" label="下载账单" align="center">
                    <template slot-scope="scope">
                      <a v-if="scope.row.file_path" :href="scope.row.file_path?BASE_CDN_API+scope.row.file_path:''" target="_blank" title="下载账单" style="text-decoration: underline;">点击下载</a>
                    </template>
                  </el-table-column>
                </el-table>
              </el-row>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">关闭</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetVersionHistory } from '@/api/onlineCelebrity/redManAccountConf'
import { GetShopList, GetBaseDataByCodetype, GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
export default {
  name: 'RedManAccountBillPreviousVersion',
  components: { Pagination },
  directives: { waves },
  props: {
    shopNo: {
      type: String,
      require: true
    }
  },
  data() {
    return {
      loading: false,
      myTitle: '',
      activeName: '',
      dialogVisible: false,
      formRules: {},
      formdata: { list: [] },
      tabPosition: 'left',
      confActiveName: 'zero',
      BASE_CDN_API: process.env.BASE_CDN_API
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {},
    // 新增
    async handleVisible() {
      this.loading = true
      this.dialogVisible = true
      this.myTitle = '历史版本——'
      this.confActiveName = 'zero'
      await this.getHistory()
    },
    async getHistory() {
      await GetVersionHistory({ shop_no: this.shopNo }).then(res => {
        if (res.data.res_status_code == 0) {
          this.loading = false
          this.formdata.list = res.data.res_content
          this.myTitle = `历史版本——${
            this.formdata.list[0].shop_bill.shop_name
          }`
          this.activeName = `tab-${this.formdata.list[0].id}`
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    formatParseTime(row, column) {
      if (column.property == 'effective_date') { return parseTime(row.effective_date, '{y}-{m}-{d}') }
      if (column.property == 'expire_date') { return parseTime(row.expire_date, '{y}-{m}-{d}') }
      if (column.property == 'start_time') { return parseTime(row.start_time, '{y}-{m}-{d}') }
      if (column.property == 'end_time') { return parseTime(row.end_time, '{y}-{m}-{d}') }
      if (column.property == 'live_broadcast') { return parseTime(row.live_broadcast, '{y}-{m}-{d}') }
    }
  }
}
</script>

<style lang="scss" scoped>
.send-wrapper {
  height: calc(100vh - 200px);
  overflow: scroll;
  padding: 0 5px;
  font-size: 14px;
}

.tab-wrapper {
  padding: 10px;
}
/deep/.el-tabs {
  height: 100%;
}
/deep/.el-tabs__header {
  height: 100%;
}
/deep/.el-tabs__header .el-tabs__nav-scroll {
  height: 100%;
  overflow: scroll;
}
/deep/.el-tabs__content {
  height: 100%;
  overflow: scroll;
}
.mytab {
  /deep/.el-tabs {
    height: 100%;
  }
  /deep/.el-tabs__header {
    height: 100%;
  }
  /deep/.el-tabs__header .el-tabs__nav-scroll {
    height: 100%;
    overflow: hidden;
  }
  /deep/.el-tabs__content {
    height: 100%;
    overflow: hidden;
  }
}
</style>
