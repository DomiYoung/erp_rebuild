<template>
  <div style="margin-top:20px;">
    <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="订单详情" name="first">
        <el-form ref="order_info" :rules="rulesInfo" :model="order_info" class="lookDetailActive" style="margin-top:10px;" label-position="right" label-width="120px">
          <el-row>
            <el-col :span="8">
              <el-form-item label="订单号" prop="trade_no">
                <el-input v-trim v-model="order_info.trade_no" placeholder="订单号" style="width:100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="店铺" prop="shop_name">
                <el-input v-trim v-model="order_info.shop_name" placeholder="店铺" style="width:100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单类型" prop="order_type">
                <el-select v-trim v-model="order_info.order_type" :disabled="flag === 3" style="width:100%;" clearable filterable placeholder="订单类型">
                  <el-option v-for="item in order_typeList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="客户网名" prop="customer_name">
                <el-input v-trim v-model="order_info.customer_name" placeholder="客户网名" style="width:100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="客户主体" prop="biz_customer_id">
                <ChooseMain :nc-id.sync="order_info.biz_customer_id" :nc-name.sync="order_info.company_name" :is-can-edit="flag !== 3" :is-check-link="false" :is-can-clear="isCanClear" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="预计打款日期" prop="expect_paytime">
                <el-date-picker :disabled="flag === 3" v-trim v-model="order_info.expect_paytime" placeholder="预计打款日期" value-format="yyyy-MM-dd" style="width:100%;" type="date"/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="16">
              <el-form-item label="备注" prop="remark">
                <!-- <el-input placeholder='备注' style="width:100%;" disabled v-trim v-model='order_info.remark'/> -->
                <div class="wrap">
                  <el-tooltip :content="order_info.remark" class="item" effect="dark" placement="top-start">
                    <span>{{ order_info.remark }}</span>
                  </el-tooltip>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="订单金额" prop="wdt_amount">
                <el-input v-trim v-model="order_info.wdt_amount" placeholder="订单金额" style="width:100%;" disabled/>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="8">
              <el-form-item label="币种" prop="currency_code">
                <el-select v-trim v-model="order_info.currency_code" :disabled="flag === 3" style="width:100%;" clearable filterable placeholder="币种" @change="handleCurrency">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="汇率" prop="exchange_rate">
                <el-input v-trim v-model="order_info.exchange_rate" placeholder="汇率" style="width:100%;" disabled/>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="原币金额" prop="origin_amount">
                <el-input :disabled="flag === 3 || order_info.currency_code == 'CNY'" v-trim v-model="order_info.origin_amount" placeholder="原币金额" style="width:60%;margin-right:30px;" @keyup.native="handleKeyUp($event)"/>
                <el-button v-if="flag !== 3" :disabled="order_info.currency_code == 'CNY'" type="primary" @click="handleCalc">计算</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <el-table
          ref="tableGoods"
          :summary-method="getSummaries"
          :data="order_info.detail_list"
          :height="230"
          class="lookDetailActive"
          show-summary
          border
          fit
          stripe
          highlight-current-row
          style="width:100%;margin-top:10px;">
          <el-table-column type="index" width="50"/>
          <el-table-column label="商品编码" width="120" prop="goods_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" min-width="200" prop="goods_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" width="100" prop="num" align="right">
            <template slot-scope="scope">
              <span>{{ scope.row.num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="旺店通单价" width="120" prop="wdt_price" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.wdt_price) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="旺店通金额" width="120" prop="wdt_amount" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.wdt_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="原币单价" width="120" prop="origin_price" align="center">
            <template slot-scope="scope">
              <el-input :disabled="flag===3 || order_info.currency_code == 'CNY'" v-trim v-model="scope.row.origin_price" type="text" @keyup.native="handleKey4sum($event)" @blur="handleBlurPrice(scope.row)"/>
            </template>
          </el-table-column>
          <el-table-column label="原币金额" width="120" prop="origin_amount" align="center">
            <template slot-scope="scope">
              <el-input :disabled="flag===3 || order_info.currency_code == 'CNY'" v-trim v-model="scope.row.origin_amount" type="text" @keyup.native="handleKeyUp($event)" @blur="handleBlurAmount(scope.row)"/>
            </template>
          </el-table-column>
        </el-table>
        <el-row style="margin-top:30px;">
          <el-col :span="24" class="flex_end_center">
            <el-button v-if="flag == 3 && order_info.order_source_type != 'FX'" @click="handleGoEdit">去修改</el-button>
            <el-button v-if="flag != 3" @click="handleCencel">取消</el-button>
            <el-button v-if="flag != 3" type="primary" @click="handleSave">保存</el-button>
          </el-col>
        </el-row>
      </el-tab-pane>
      <el-tab-pane label="订单发货记录" name="second">
        <div class="orderRecord">
          <p>
            <span class="inBlock bcomplate mr20">{{ sendout_info.send_status }}</span>
            <span class="inBlock mr20">订单号：{{ sendout_info.trade_no }}</span>
            <span class="inBlock">收货信息：{{ sendout_info.receiver_info }}</span>
          </p>
          <el-collapse accordion>
            <el-collapse-item v-for="item in sendout_info.sendout_list" :key="item.id">
              <template slot="title">
                <div class="inBlock mr20 w120 wrap">
                  <el-tooltip :content="item.stockout_order" class="item" effect="dark" placement="top-start">
                    <span>{{ item.stockout_order }}</span>
                  </el-tooltip>
                </div>
                <div class="inBlock mr20 w100 wrap" style="text-align:center">
                  <div v-if="item.order_status == '5'"><Mkstag :type="'ready'">已取消</Mkstag></div>
                  <div v-else-if="item.order_status == '10'"><Mkstag :type="'primary'">待付款</Mkstag></div>
                  <div v-else-if="item.order_status == '15'"><Mkstag :type="'primary'">等未付</Mkstag></div>
                  <div v-else-if="item.order_status == '16'"><Mkstag :type="'primary'">延时审核</Mkstag></div>
                  <div v-else-if="item.order_status == '30'"><Mkstag :type="'primary'">待客审</Mkstag></div>
                  <div v-else-if="item.order_status == '35'"><Mkstag :type="'primary'">待财审</Mkstag></div>
                  <div v-else-if="item.order_status == '55'"><Mkstag :type="'success'">已审核</Mkstag></div>
                  <div v-else-if="item.order_status == '95'"><Mkstag :type="'success'">已发货</Mkstag></div>
                  <div v-else-if="item.order_status == '100'"><Mkstag :type="'success'">已签收</Mkstag></div>
                  <div v-else-if="item.order_status == '105'"><Mkstag :type="'primary'">部分打款</Mkstag></div>
                  <div v-else-if="item.order_status == '110'"><Mkstag :type="'success'">已完成</Mkstag></div>
                  <div v-else></div>
                </div>
                <div class="inBlock mr20 w180 warp">
                  <el-tooltip :content="`${item.operator_name} ${parseTime(item.create_time)}`" class="item" effect="dark" placement="top-start">
                    <span>{{ item.operator_name }} {{ parseTime(item.create_time) }}</span>
                  </el-tooltip>
                </div>
                <div class="inBlock mr20 w190 wrap">
                  <el-tooltip :content="item.logistics_time ? parseTime(item.logistics_time) : '无'" class="item" effect="dark" placement="top-start">
                    <span>物流日期：{{ item.logistics_time ? parseTime(item.logistics_time) : '无' }}</span>
                  </el-tooltip>
                </div>
                <div class="inBlock mr20 w180 wrap">
                  <el-tooltip :content="item.logistics_company ? item.logistics_company : '无'" class="item" effect="dark" placement="top-start">
                    <span>物流公司：{{ item.logistics_company ? item.logistics_company : '无' }}</span>
                  </el-tooltip>
                </div>
                <div class="inBlock mr20 w160 wrap">
                  <el-tooltip :content="item.logistics_order ? item.logistics_order : '无'" class="item" effect="dark" placement="top-start">
                    <span>物流单号：{{ item.logistics_order ? item.logistics_order : '无' }}</span>
                  </el-tooltip>
                </div>
                <div class="inBlock mr20 w160 wrap">
                  <el-tooltip :content="item.logistics_remark ? item.logistics_remark : '无'" class="item" effect="dark" placement="left-start">
                    <span>物流备注：{{ item.logistics_remark ? item.logistics_remark : '无' }}</span>
                  </el-tooltip>
                </div>
              </template>
              <div>
                <el-table :data="item.detail_list" :height="230" border fit stripe highlight-current-row style="width:100%">
                  <el-table-column type="index" width="50"/>
                  <el-table-column label="货品编号" width="120" prop="goods_no" align="center">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="货品名称" min-width="200" prop="goods_name" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="规格" width="100" prop="specs" align="center">
                    <template slot-scope="scope">
                      <span>{{ scope.row.specs }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="条形码" width="120" prop="bar_code" align="center">
                    <template slot-scope="scope">
                      <span>{{ scope.row.bar_code }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="出货数量" width="120" prop="num" align="right">
                    <template slot-scope="scope">
                      <span>{{ scope.row.num }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="货位" width="120" prop="goods_position" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_position }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="批次" width="120" prop="batch" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.batch }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="效期" width="120" prop="expire_time" align="left">
                    <template slot-scope="scope">
                      <span>{{ parseTime(scope.row.expire_time) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column :show-overflow-tooltip="true" label="批次备注" width="120" prop="batch_remark" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.batch_remark }}</span>
                    </template>
                  </el-table-column>
                </el-table>
                <div style="margin-top:15px;padding-left:20px;">
                  <div class="inBlock mr20">
                    <div v-if="item.order_status == '5'"><Mkstag :type="'ready'">已取消</Mkstag></div>
                    <div v-else-if="item.order_status == '10'"><Mkstag :type="'primary'">待付款</Mkstag></div>
                    <div v-else-if="item.order_status == '15'"><Mkstag :type="'primary'">等未付</Mkstag></div>
                    <div v-else-if="item.order_status == '16'"><Mkstag :type="'primary'">延时审核</Mkstag></div>
                    <div v-else-if="item.order_status == '30'"><Mkstag :type="'primary'">待客审</Mkstag></div>
                    <div v-else-if="item.order_status == '35'"><Mkstag :type="'primary'">待财审</Mkstag></div>
                    <div v-else-if="item.order_status == '55'"><Mkstag :type="'success'">已审核</Mkstag></div>
                    <div v-else-if="item.order_status == '95'"><Mkstag :type="'success'">已发货</Mkstag></div>
                    <div v-else-if="item.order_status == '100'"><Mkstag :type="'success'">已签收</Mkstag></div>
                    <div v-else-if="item.order_status == '105'"><Mkstag :type="'primary'">部分打款</Mkstag></div>
                    <div v-else-if="item.order_status == '110'"><Mkstag :type="'success'">已完成</Mkstag></div>
                    <div v-else></div>
                  </div>
                  <div class="inBlock mr20">
                    <span>{{ item.operator_name }} {{ parseTime(item.create_time) }}</span>
                  </div>
                  <div class="inBlock mr20">
                    <span>
                      附件：<a :href="`${exampleFile}${item.attach}`" style="color:#428bca;text-decoration:underline;" target="_blank" download="附件">下载</a>
                    </span>
                  </div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </el-tab-pane>
      <el-tab-pane label="收款记录" name="third">
        <div>订单号：{{ payment_info.trade_no }}</div>
        <div style="margin-top:10px;">
          <span class="mr10">订单金额：<b>{{ number_format(payment_info.origin_amount) }}</b></span>
          <span class="mr10">已收款：<b>{{ number_format(payment_info.received_amount) }}</b></span>
          <span class="mr10">待收款：<b>{{ number_format(payment_info.not_received_amount) }}</b></span>
        </div>
        <el-table :data="payment_info.receive_detail" :summary-method="getSummariesOrder" :height="230" show-summary border fit stripe highlight-current-row style="width:100%;margin-top:10px;">
          <el-table-column type="index" width="50"/>
          <el-table-column label="收款号" width="140" prop="pay_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.pay_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="制单时间" width="130" prop="create_time" align="center">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.create_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="确认时间" width="130" prop="check_time" align="center">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.check_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="支付流水号" width="160" prop="receipts_order_no" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receipts_order_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="支付方式" width="140" prop="pay_way" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.pay_way }}</span>
            </template>
          </el-table-column>
          <el-table-column label="收款账户" min-width="140" prop="receive_account" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.receive_account }}</span>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="100" prop="remit_claim_status" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.remit_claim_status }}</span>
            </template>
          </el-table-column>
          <el-table-column label="付款金额" width="100" prop="pay_price" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.pay_price) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="本单分摊金额" width="120" prop="this_order_amount" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.this_order_amount) }}</span>
            </template>
          </el-table-column>
        </el-table>
        <p>退款记录</p>
        <el-table :data="payment_info.refund_detail" :summary-method="getSummariesRefund" :height="230" show-summary border fit stripe highlight-current-row style="width:100%">
          <el-table-column type="index" width="50"/>
          <el-table-column label="退款单" width="140" prop="refund_order" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.refund_order }}</span>
            </template>
          </el-table-column>
          <el-table-column label="制单时间" width="140" prop="create_time" align="center">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.create_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="完成时间" width="140" prop="finish_time" align="center">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.finish_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款类型" width="100" prop="refund_type" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.refund_type }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退货入库单" width="140" prop="stockin_order" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_order }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款方式" min-width="100" prop="refund_way" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.refund_way }}</span>
            </template>
          </el-table-column>
          <el-table-column label="付款账户" min-width="140" prop="pay_account" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.pay_account }}</span>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="120" prop="refund_status" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.refund_status }}</span>
            </template>
          </el-table-column>
          <el-table-column label="退款金额" width="100" prop="refund_amount" align="right">
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.refund_amount) }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-tab-pane>
      <el-tab-pane label="操作日志" name="fourth">
        <el-table :data="logList" :height="400" border fit stripe highlight-current-row style="width:100%">
          <el-table-column type="index" width="60"/>
          <el-table-column label="操作员" width="120" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.user_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作" min-width="200" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.operation_log }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作时间" width="150" align="left" prop="operation_date_time">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.operation_date_time) }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getLog"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { logList } from '@/api/log'
import { CalculateDetailOrigin, SaveOfflineOriginInfo } from '@/api/finance'
import { GetBaseDataByCodetype } from '@/api/common'
import { parseTime, number_format, addClac, rideClac, excClac } from '@/utils/index'
import Pagination from '@/components/Pagination'
import Mkstag from '@/components/Mkstag'
import ChooseMain from '@/components/ChooseMain' // 客户主体

export default {
  name: 'CurrencyConversionDetail',
  components: {
    Mkstag,
    Pagination,
    ChooseMain
  },
  props: {
    flag: {
      type: Number,
      default: 2 // 2代表编辑，3代表查看
    },
    objData: {
      type: Object,
      default: function() {
        return {}
      }
    }
  },
  data() {
    return {
      activeName: 'first',
      id: null, // 当前数据id
      order_info: {}, // 订单详情
      sendout_info: {}, // 订单发货记录
      payment_info: {}, // 收款记录
      operate_log: [], // 操作日志
      currencyList: [], // 币种
      logList: [],
      total: 0, // 总页数
      listQuery: {
        page_size: 20,
        page_no: 1
      },
      isCanClear: false, // 是否清除
      order_typeList: [
        {
          name: '先款后货',
          value: '00'
        },
        {
          name: '先货后款',
          value: '10'
        }
      ],
      exampleFile: process.env.BASE_CDN_API
    }
  },
  computed: {
    rulesInfo: function() {
      const rules = {
        biz_customer_id: [{ required: true, message: '请填写客户主体', trigger: 'blur' }],
        currency_code: [{ required: true, message: '请选择币种', trigger: 'change' }],
        // exchange_rate: [{required: true,message: "请填写汇率",trigger: "blur"}],
        origin_amount: [{ required: true, message: '请填写原币金额', trigger: 'blur' }]
      }
      return rules
    }
  },
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        this.id = newValue.trade_no || ''
        this.order_info = newValue.order_info || {} // 订单详情
        if (this.order_info.expect_paytime == '0001-01-01T00:00:00') {
          this.$set(this.order_info, 'expect_paytime', '')
        }
        this.sendout_info = newValue.sendout_info || {} // 订单发货记录
        this.payment_info = newValue.payment_info || {} // 收款记录
        if (this.id) {
          this.getLog()
        }
      },
      deep: true,
      immediate: true
    }
  },
  created() {
    this.requestCommon('currency', 'currencyList') // 币种
  },

  methods: {
    parseTime,
    number_format,
    addClac,
    excClac,
    rideClac,
    // 请求公用接口
    requestCommon(type, list) {
      GetBaseDataByCodetype({ codetype: type }).then(res => {
        if (res.data.res_status_code == 0) {
          this[list] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleClick() {},
    // 详情当币种是rmb的时候禁用填写
    handleCurrency() {
      // CNY先清空
      this.$set(this.order_info, 'origin_amount', '')
      this.order_info.detail_list.forEach(a => {
        this.$set(a, 'origin_price', '')
        this.$set(a, 'origin_amount', '')
      })
      // 将汇率置为空，// 如果是人民币，直接置为1
      this.$set(this.order_info, 'exchange_rate', '')
      if (this.order_info.currency_code === 'CNY') {
        this.$set(this.order_info, 'exchange_rate', 1)
        this.$set(this.order_info, 'origin_amount', this.order_info.wdt_amount) // 订单金额的赋值
        // 下面表格金额的赋值
        this.order_info.detail_list.forEach(item => {
          this.$set(item, 'origin_price', item.wdt_price)
          this.$set(item, 'origin_amount', item.wdt_amount)
        })
      }
    },
    // 计算
    handleCalc() {
      CalculateDetailOrigin(this.order_info).then(res => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.$set(this, 'order_info', data)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 去修改
    handleGoEdit() {
      this.$emit('handleGoEdit')
    },
    // 取消关闭弹框
    handleCencel() {
      this.$emit('handleCloseCencel')
    },
    // 填写原币金额计算原币单价
    handleBlurAmount(row) {
      const price = (row.origin_amount / row.num).toFixed(8)
      this.$set(row, 'origin_price', price)
    },
    // 填写单价计算原币金额
    handleBlurPrice(row) {
      const amount = rideClac(row.origin_price, row.num)
      this.$set(row, 'origin_amount', amount.toFixed(2))
    },
    // 保存
    handleSave() {
      // this.$refs['order_info'].resetFields();
      // 判断原币金额原币单价的校验是否全部填写
      this.$refs['order_info'].validate((valid) => {
        if (valid) {
          // 判断原币金额和原币总金额是否一致，不一致无法进行保存
          const allAmount = JSON.parse(JSON.stringify(this.order_info.detail_list))
          let sum = 0
          allAmount.forEach(item => {
            sum += Number(item.origin_amount)
          })
          if (sum.toFixed(2) != Number(this.order_info.origin_amount)) {
            return this.$message({
              type: 'error',
              message: '原币金额总金额必须保持一致！'
            })
          }
          // 保存
          SaveOfflineOriginInfo(this.order_info).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功！'
              })
              // 关闭弹框，刷新列表
              this.$emit('handleCloseCencel', 1)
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
    // todos 输入数字和小数点
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 八位小数
    handleKey4sum(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,8}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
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
    }, // 单页合计金额
    // 表格统计处理
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data)) || []
      values['num'] = dataii.map((item, index) => {
        return Number(item['num'])
      })
      values['wdt_amount'] = dataii.map(item =>
        Number(item['wdt_amount'])
      )
      values['origin_amount'] = dataii.map(item =>
        Number(item['origin_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'num':
            sums[index] = this.sum(values['num'])
            sums[index] = sums[index]
            break
          case 'wdt_amount':
            sums[index] = this.sum(values['wdt_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'origin_amount':
            sums[index] = this.sum(values['origin_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    // 订单详情
    getSummariesOrder(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data)) || []
      values['pay_price'] = dataii.map((item, index) => {
        return Number(item['pay_price'])
      })
      values['this_order_amount'] = dataii.map(item =>
        Number(item['this_order_amount'])
      )
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'pay_price':
            sums[index] = this.sum(values['pay_price'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          case 'this_order_amount':
            sums[index] = this.sum(values['this_order_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    // 退款记录
    getSummariesRefund(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      const dataii = JSON.parse(JSON.stringify(data)) || []
      values['refund_amount'] = dataii.map((item, index) => {
        return Number(item['refund_amount'])
      })
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'refund_amount':
            sums[index] = this.sum(values['refund_amount'])
            sums[index] = this.number_format(sums[index].toFixed(2))
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    // 请求操作日志
    getLog() {
      this.listQuery.operation_name = 'ConfirmReceipt,TradeExtension'
      this.listQuery.key = this.id + ',' + this.id
      logList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          this.logList = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style scoped>
    .inBlock{
        display: inline-block;
    }
    .bcomplate{
        font-size:18px;
        color:#b81c29;
    }
    .mr20{
        margin-right:20px;
    }
    .mr10{
        margin-right:10px;
    }
    .w160{
        width:160px;
    }
    .w180{
        width:180px;
    }
    .w190{
        width:190px;
    }
    .w120{
        width:120px;
    }
    .w100{
        width:100px;
    }
    .orderRecord >>> .el-collapse-item__header{
        background:#ddeceb;
        padding-left:20px;
    }
    .orderRecord >>> .el-collapse-item__content{
        padding-bottom:10px;
    }
    .orderRecord >>> .el-collapse-item{
        margin-top:10px;
    }
    .wrap{
        overflow:hidden;
        text-overflow:ellipsis;
        white-space:nowrap
    }
    .blod{
        font-weight:700;
    }
    .lookDetailActive >>> .el-input.is-disabled .el-input__inner {
        color: #606266;
    }
</style>
