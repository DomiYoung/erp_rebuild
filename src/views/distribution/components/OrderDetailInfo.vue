<template>
  <div class="flexboxContainer">
    <el-form v-loading="detailloading" ref="ruleForm" :model="formdata" class="rule-form pd0_10" label-width="110px" label-position="right">
      <el-tabs v-trim v-model="activeName" :before-leave="moreState" @tab-click="handleClick">
        <el-tab-pane label="订单详情" name="first">
          <el-row>
            <el-col :span="6">
              <el-form-item label="订单号">
                <span class="fz-m color444">
                  <span ref="detail-copy" title="点击复制" style="cursor:pointer;" @click="handleCopy($event)">{{ formdata.trade_no }}</span>
                </span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="店铺">
                <span class="fz-m color444">{{ formdata.shop_name }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="订单类型">
                <span class="fz-m color444">{{ formdata.trade_type_name }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="客户网名">
                <span class="fz-m color444">{{ formdata.buyer_nick }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="客户信息">
                <!-- <span class="bold fz-m color444">{{ formdata.buyer_nick }}</span> -->
                <span class="fz-m color444">{{ formdata.company_name }}</span>
                <ContractFile v-if="formdata.contract_no" :contract-no="formdata.contract_no" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="发货仓库">
                <span class="fz-m color444">{{ formdata.warehouse_name }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="应收金额(¥)">
                <span class="fz-m color444">{{ amountFormat(formdata.paid) }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="结算类型">
                <span v-if="formdata.settlement_type == 0" class="fz-m color444">先款后货</span>
                <span v-if="formdata.settlement_type == 1" class="fz-m color444">先货后款</span>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="6">
                            <el-form-item label="收款状态">
                            <el-tag type="danger" v-if="formdata.receipt_confirm_status == 0">未收款</el-tag>
                            <el-tag type='primary' v-if="formdata.receipt_confirm_status == 10">部分收款待确认</el-tag>
                            <el-tag type='primary' v-if="formdata.receipt_confirm_status == 20">收款待确认</el-tag>
                            <el-tag type="warning" v-if="formdata.receipt_confirm_status == 30">部分收款</el-tag>
                            <el-tag type="success" v-if="formdata.receipt_confirm_status == 40">全部收款</el-tag>
                            </el-form-item>
                        </el-col> -->
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label="币种 / 汇率">
                <span class="fz-m color444">{{ formdata.currency_code }} / {{ formdata.exchange_rate }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="应收金额(原币)">
                <span class="fz-m color444">{{ amountFormat(formdata.origin_paid) }}</span>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="6">
                            <el-form-item label="开票状态">
                            <span class="bold fz-m color444">未开票</span>
                            </el-form-item>
                        </el-col> -->
            <el-col :span="6">
              <el-form-item label="业务员">
                <span class="fz-m color444">{{ formdata.salesman }}</span>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="配货单下载">
                <a target="_blank" rel="noopener noreferrer" @click="handleDownLoadDetail(formdata.trade_no)">下载明细</a>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="附件">
                <UploadFile
                  id="logo"
                  :files="formdata.file_list"
                  :version="2"
                  :accepted-files="'.xlsx,.xls,.pdf,.png,.jpg'"
                  :max-files="3"
                  :is-allow="false"
                  disabled
                />
              </el-form-item>
            </el-col>
          </el-row>
          <!-- <el-row>  -->
          <!-- <el-col :span="18">
                        <el-form-item label="客户信息">
                        <span class="bold fz-m color444">{{ formdata.buyer_nick }}</span>
                        <span class="bold fz-m color444">{{ formdata.company_name}}</span>
                        <ContractFile v-if="formdata.contract_no" :contractNo="formdata.contract_no" />
                        </el-form-item>
                    </el-col> -->
          <!-- </el-row> -->
          <el-table
            id="table1"
            ref="table1"
            :key="1"
            :data="formdata.goods_list"
            :summary-method="getSummaries"
            :show-summary="true"
            border
            stripe
            fit
            highlight-current-row
            header-cell-class-name="headerstyle2"
            class="tableStyle2"
            style="margin-top:10px;border-right:none;">
            <!-- <el-table-column label='商品信息' prop='goods_name' width="368"> -->
            <!-- <template slot-scope="scope">
                        <div>
                            <span v-if="scope.row.is_gift == 1" style="padding: 3px;background: red;color: #fff;border-radius: 5px;">配货</span>
                            <span>[{{ scope.row.goods_no }}]</span>
                            <span>{{ scope.row.goods_name}}</span>
                            <span>条形码:{{ scope.row.barcode }}</span>
                        </div>
                        </template>
                    </el-table-column> -->
            <!-- <el-table-column
                        label="序号"
                        type="index"
                        width="50">
                    </el-table-column> -->
            <el-table-column label="商品编码" prop="wdt_spec_no" width="140">
              <template slot-scope="scope">
                <div class="goods_no-pl-22 text-left">
                  <span v-if="scope.row.is_satisfy == 1" style="padding: 3px;background: rgba(0, 204, 51, 1);color: #fff;border-radius: 5px;">折</span>
                  <span v-if="scope.row.is_gift == 1" style="padding: 3px;background: red;color: #fff;border-radius: 5px;">配</span>
                  <span>{{ scope.row.wdt_spec_no }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" prop="goods_name">
              <template slot-scope="scope">
                <div>
                  <!-- <span v-if="scope.row.is_gift == 1" style="padding: 3px;background: red;color: #fff;border-radius: 5px;">配货</span> -->
                  <span>{{ scope.row.goods_name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="箱规" prop="quantity" align="right" width="50">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.quantity }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="毛重kg" prop="gross_weight" align="right" width="80">
              <template slot-scope="scope">
                <span>{{ number_format((scope.row.gross_weight || 0), 4, '.', '') }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column label='库存' prop='warehouse_name' align="left" width="130">
                        <template slot-scope="scope">
                        <div>实际库存：{{ scope.row.stock_num }}</div>
                        <div>在途库存：{{ scope.row.purchase_num}}</div>
                        <span>可发库存：{{ scope.row.avaliable_num}}</span>
                        </template>
                    </el-table-column> -->
            <el-table-column label="数量" prop="num" align="right" width="70">
              <template slot-scope="scope">
                <span>{{ scope.row.num }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="goodsCostCheck" label="指导价(¥)" prop="wholesale_price" align="right" width="70">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.wholesale_price) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="goodsCostCheck" label="活动价(¥)" prop="activity_price" align="right" width="70">
              <template slot-scope="scope">
                <span>{{ scope.row.activity_id>0?scope.row.activity_price.toFixed(2):scope.row.wholesale_price.toFixed(2) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="goodsCostCheck" label="成本价(¥)" prop="goods_cost" align="right" width="90">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.goods_cost) }}</span>
              </template>
            </el-table-column>
            <el-table-column v-if="goodsCostCheck" label="分摊后成本价(¥)" prop="share_goods_cost" align="right" width="100">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.share_goods_cost) }}</span>
              </template>
            </el-table-column>
            <!-- <el-table-column label='成本价(¥)' prop='goods_cost' align="right" width="90" v-if="goodsCostCheck">
                        <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.goods_cost) }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='批发价(¥)' prop='wholesale_price' align="right" width="90">
                        <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.wholesale_price )}}</span>
                        </template>
                    </el-table-column>
                    <el-table-column label='销售价(¥)' prop='price' align="right" width="90">
                        <template slot-scope="scope"> -->
            <!-- 折后价 < 成本价 -->
            <!-- <span v-if="scope.row.price < scope.row.goods_cost && goodsCostCheck" title="销售价低于成本价" style="color:red;">{{ amountFormat(scope.row.price )}}</span> -->
            <!-- 折后价 < 批发价 -->
            <!-- <span v-else-if="scope.row.price < scope.row.wholesale_price" title="销售价低于批发价" style="color:red;">{{ amountFormat(scope.row.price )}}</span> -->
            <!-- <span v-else>{{ scope.row.price }}</span> -->
            <!-- </template> -->
            <!-- </el-table-column> -->
            <!-- <el-table-column label='销售价(原币)' prop='origin_price' align="right" width="90">
                        <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.origin_price) }}</span>
                        </template>
                    </el-table-column> -->
            <!-- (¥/原币) -->
            <!-- <el-table-column label='成交价' prop='actual_price' align="right" width="100">
                        <template slot-scope="scope" v-if="scope.row.type !== 'create'">
                        <div>{{ scope.row.actual_price.toFixed(8) }}</div>
                        <div>{{ scope.row.actual_origin_price.toFixed(8) }}</div>
                        </template>
                    </el-table-column> -->
            <!-- <el-table-column label='小计(¥)' prop='amount' align="right" width="90">
                        <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.amount) }}</span>
                        </template>
                    </el-table-column> -->
            <el-table-column label="毛重小计kg" prop="total_gross_weight" align="right" width="100">
              <template slot-scope="scope">
                <span>{{ (scope.row.total_gross_weight||0).toFixed(4) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="金额小计(¥/原币)" prop="origin_amount" align="right" width="120">
              <template slot-scope="scope">
                <div>{{ amountFormat(scope.row.amount) }}</div>
                <div>{{ amountFormat(scope.row.origin_amount) }}</div>
              </template>
            </el-table-column>
            <div v-if="activityProgrammeList.length>0" slot="append" class="discountContainer">
              <el-row v-for="(item,index) in activityProgrammeList" :key="index">
                <el-col v-if="item.CopywritingStr">
                  <el-tag v-if="item.activity_type === '10'" type="success" effect="dark">折扣</el-tag>
                  <span>{{ item.CopywritingStr }}</span>
                </el-col>
              </el-row>
            </div>
            <el-table-column label="备注" prop="remark" align="center" width="180">
              <template slot-scope="scope">
                <span>
                  <span>{{ scope.row.remark }}</span>
                  <el-popover v-trim v-model="scope.row.visibleRemark" placement="right" width="400" trigger="click" @show="handleShowRemark(scope.row.remark)">
                    <div style="margin-bottom:10px;">请填写备注</div>
                    <el-form ref="ruleFormRemark" :model="ruleFormRemark" label-width="70px" class="demo-ruleForm">
                      <el-form-item label="备注" prop="remark">
                        <el-input v-trim :rows="3" v-model="ruleFormRemark.note" type="textarea"/>
                      </el-form-item>
                      <el-form-item>
                        <el-button size="mini" @click="scope.row.visibleRemark = false">取消</el-button>
                        <el-button type="primary" size="mini" @click="handleSaveRemark(scope.row)">确定</el-button>
                      </el-form-item>
                    </el-form>
                    <!-- <i class="el-icon-edit" v-if="orderFlag !== 3" slot="reference"></i> -->
                  </el-popover>
                </span>
              </template>
            </el-table-column>
          </el-table>
          <div class="orderDetail-cost-paid" style="height:60px;text-align: right;padding:6px 2px;">
            <p style="margin: 0;padding: 4px;">
              <span class="fz-m color444">应收金额(¥)：</span>
              <span class="fz-s" style="color:red;">{{ amountFormat(formdata.origin_paid) }}</span>
              <span class="fz-s">( 订单金额 {{ amountFormat(formdata.origin_goods_cost) }} + 运费 {{ amountFormat(formdata.origin_post_cost) }} - 优惠金额 {{ amountFormat(formdata.origin_discount) }} - 配货优惠金额 {{ amountFormat(formdata.origin_gift_discount_amount) }} )</span>
            </p>
            <!-- <p style="margin: 0;padding: 4px;" v-if="formdata.currency_code">
                        <span class="bold fz-m color444">应收金额（原币）:</span>
                        <span class="bold" style="color:red;">{{amountFormat(formdata.origin_paid)}}</span>
                        (订单金额{{amountFormat(formdata.origin_goods_cost)}} + 运费{{amountFormat(formdata.origin_post_cost)}} - 优惠金额{{amountFormat(formdata.origin_discount)}})
                        </p> -->
          </div>
          <div class="infoContainer">
            <el-row>
              <el-col :span="12">
                <span class="fz-m color444">物流信息：</span>
                <span>{{ formdata.new_logistics_name }}</span>
                <!-- 价格  包邮 20【包邮】  最优物流：无锡-申通  18 -->
                <span class="logistics">{{ formdata.origin_post_cost }}</span>
                <span v-show="formdata.freight_type==1">到付</span>
                <span v-show="formdata.freight_type==2">寄付</span>
                <span v-show="formdata.freight_type==3">包邮</span>
                <span class="fz-m color444  logistics logisticsColor ">最优物流:</span>
                <span class="logisticsColor logisticsMode">{{ formdata.min_logistics_name }}</span>
                <span class="logisticsColor logisticsMode">{{ formdata.origin_minpost_cost }}</span>
              </el-col>
              <el-col :span="12">
                <span class="fz-m color444">收货信息：</span>
                <span>{{ formdata.receiver_name }}</span>
                <span>{{ formdata.receiver_province }}{{ formdata.receiver_city }}{{ formdata.receiver_district }}{{ formdata.receiver_address }}</span>
                <span>{{ formdata.receiver_mobile }}</span>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <span class="fz-m color444">业务备注：</span>
                <span>{{ formdata.remark }}</span>
              </el-col>
              <el-col :span="12">
                <span class="fz-m color444">打印备注：</span>
                <span>{{ formdata.printing_remark }}</span>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <span class="fz-m color444">建单信息：</span>
                <span>{{ formdata.create_user_name }}</span>
                <span>{{ parseTime(formdata.trade_time) }}</span>
              </el-col>
              <el-col :span="12">
                <span class="fz-m color444">更新信息：</span>
                <span>{{ formdata.update_user_name }}</span>
                <span>{{ parseTime(formdata.update_time) }}</span>
              </el-col>
            </el-row>
          </div>
        </el-tab-pane>
        <el-tab-pane label="收款记录" name="second">
          <div class="orderDetailHeader">
            <div class="top-info-style">
              <span>{{ formdata.currency_code&&formdata.exchange_rate&&`币种 / 汇率：${formdata.currency_code} / ${formdata.exchange_rate}` }}</span>
              <span>{{ `订单金额： ${amountFormat(formdata.paid)}` }}</span>
              <span>{{ `已收款： ${amountFormat(formdata.received_amount)}` }}</span>
              <span>{{ `待收款： ${amountFormat(formdata.un_received_amount)}` }}</span>
            </div>
          </div>
          <!-- header-cell-class-name="headerstyle" -->

          <el-table
            id="table3"
            ref="table3"
            :key="3"
            :data="formdata.payment_list"
            :height="350"
            border
            fit
            stripe
            highlight-current-row
            header-cell-class-name="headerstyle2"
            class="tableStyle2">
            <el-table-column label="序号" type="index" width="40"/>
            <el-table-column label="收款号" prop="pay_no" width="160">
              <template slot-scope="scope">
                <span>{{ scope.row.pay_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="制单时间" prop="create_time" width="126">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.create_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="确认时间" prop="pay_is_claimed_time" width="126">
              <template slot-scope="scope">
                <span>{{ parseTime(scope.row.pay_is_claimed_time) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="支付流水号" prop="pay_no" width="140">
              <template slot-scope="scope">
                <span>{{ scope.row.receipts_order_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="是否余额抵扣" prop="use_deposit" align="center" width="90">
              <template slot-scope="scope">
                <span v-if="scope.row.use_deposit==0">否</span>
                <span v-else>是</span>
              </template>
            </el-table-column>
            <el-table-column label="收款账户" prop="pay_man" align="left" width="290">
              <template slot-scope="scope">
                <div>收款人: {{ scope.row.receive_name }}</div>
                <div>收款账户: {{ scope.row.pay_company_account }}</div>
              </template>
            </el-table-column>
            <el-table-column label="状态" prop="pay_is_claimed" align="center" width="60">
              <template slot-scope="scope">
                <span>{{ scope.row.remit_claim_status }}</span>
              </template>
            </el-table-column>
            <el-table-column label="付款金额" prop="pay_price" align="right" width="110">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.pay_price ) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="备注" prop="remark" align="right">
              <template slot-scope="scope">
                <span>{{ scope.row.remark }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="订单发货记录" name="three">
          <div class="orderDetailHeader">
            <div class="top-info-style">
              <span>
              <el-tag v-if="formdata.send_goods_status" style="margin-right: 6px;">{{ formdata.send_goods_status }}</el-tag>{{ formdata.trade_no && `订单号： ${formdata.trade_no}` }}</span>
              <span>{{ formdata.new_logistics_name && `物流信息： ${formdata.new_logistics_name}` }}</span>
            </div>
            <el-collapse v-trim v-for="item in wdtTradeList" :key="item.trade_no" v-model="activeNames">
              <el-collapse-item :name="item.trade_no">
                <template slot="title">
                  <span style="margin-right: 20px;">{{ item.trade_no }}</span>
                  <el-tag style="margin-right: 20px;">{{ item.trade_status_name }}</el-tag>
                  <span style="margin-right: 20px;">{{ item.create_user_name }}</span>
                  <span style="margin-right: 20px;">{{ item.consign_time && `物流时间 ${item.consign_time}` }}</span>
                  <span style="margin-right: 20px;">{{ item.logistics_name && `物流公司 ${item.logistics_name}` }}</span>
                  <span style="margin-right: 20px;">{{ item.logistics_no && `物流单号 ${item.logistics_no}` }}</span>
                </template>
                <el-table
                  ref="table4"
                  :key="4"
                  :data="item.goods_list"
                  :height="350"
                  :summary-method="getproductsSummaries"
                  :show-summary="true"
                  border
                  fit
                  stripe
                  highlight-current-row
                  header-cell-class-name="headerstyle2"
                  class="tableStyle2">
                  <el-table-column label="序号" align="left" type="index" width="40"/>
                  <el-table-column label="商品编号" prop="wdt_spec_no" width="80">
                    <template slot-scope="scope">
                      <span>{{ scope.row.wdt_spec_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="商品名称" prop="goods_name">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="规格" prop="spec_name" align="right" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.row.spec_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="条形码" prop="spec_code" width="180">
                    <template slot-scope="scope">
                      <span>{{ scope.row.spec_code }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="数量" prop="actual_num" align="right" width="80">
                    <template slot-scope="scope">
                      <span>{{ scope.row.actual_num }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="单价" prop="price" align="right" width="100">
                    <template slot-scope="scope">
                      <span>{{ scope.row.price }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="小计" prop="order_price" align="right" width="100">
                    <template slot-scope="scope">
                      <span>{{ scope.row.order_price }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="备注" prop="remark" align="left">
                    <div class="textOverFlow">
                      <template slot-scope="scope">
                        <span v-if="scope.row.remark" :title="scope.row.remark">{{ scope.row.remark }}</span>
                      </template>
                    </div>
                  </el-table-column>
                </el-table>
              </el-collapse-item>
            </el-collapse>
          </div>
        </el-tab-pane>
        <el-tab-pane label="退换详情" name="four">
          <div class="orderDetailHeader">
            <div class="top-info-style">
              <span>{{ formdata.currency_code&&formdata.exchange_rate&&`币种 / 汇率： ${formdata.currency_code} / ${formdata.exchange_rate}` }}</span>
              <span>{{ `退款金额： ${amountFormat(formdata.refund_amount)}` }}</span>
              <span>{{ `已付款： ${amountFormat(formdata.used_refund_amount)}` }}</span>
              <span>{{ `待付款： ${amountFormat(formdata.not_refund_amount || 0)}` }}</span>
            </div>
          </div>
          <el-table
            id="table2"
            ref="table2"
            :key="2"
            :data="formdata.refund_list"
            :height="350"
            border
            stripe
            fit
            highlight-current-row
            header-cell-class-name="headerstyle2"
            class="tableStyle2">
            <el-table-column label="退款单号" prop="refund_no" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.refund_no }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="制单时间" prop="created " align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.created }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="完成时间" prop="finish_time " align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.finish_time }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="退款类型" prop="goods_name" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ +scope.row.refund_type===1?'退款':'抵扣货款' }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="退款入库单" prop="order_no" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.order_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="退款方式" prop="refund_type_name" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.refund_type_name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="付款账户" prop="goods_name" align="left">
              <template slot-scope="scope">
                <div>付款人:{{ scope.row.receive_name }}</div>
                <div>付款账户:{{ scope.row.pay_company_account }}</div>
              </template>
            </el-table-column>
            <el-table-column label="退款状态" prop="process_status" align="center">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.process_status_name) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="退款金额（¥）" prop="refund_amount" align="right">
              <template slot-scope="scope">
                <span>{{ amountFormat(scope.row.refund_amount ) }}</span>
              </template>
            </el-table-column>
            <el-table-column label="退款金额（原币）" prop="origin_refund_amount" align="right">
              <template slot-scope="scope">
                <span>{{ scope.row.origin_refund_amount }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <el-tab-pane label="开票记录" name="five">
          <el-table
            id="table2"
            ref="table2"
            :key="2"
            :data="formdata.invoice_list"
            :height="350"
            border
            stripe
            fit
            highlight-current-row
            header-cell-class-name="headerstyle2"
            class="tableStyle2">
            <el-table-column label="发票代码" prop="invoice_code" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.invoice_code }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="发票号码" prop="bill_No " align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.bill_No }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="发票状态" prop="invoice_status_name " align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.invoice_status_name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="发票类型" prop="invoice_type_name" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.invoice_type_name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="开票类型" prop="red_rush_name" align="left">
              <template slot-scope="scope">
                <span v-if="scope.row.red_rush_name === '蓝票'" class="blue-invoice"></span>
                <span v-if="scope.row.red_rush_name === '红票'" class="red-invoice"></span>
                <span>{{ scope.row.red_rush_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="开票金额" prop="trade_amount" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.trade_amount }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="开票时间" prop="open_time" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ parseTime(scope.row.open_time) }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="物流名称" prop="express_company_name" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.express_company_name }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="物流单号" prop="express_order_no" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.express_order_no }}</span>
                </div>
              </template>
            </el-table-column>
            <el-table-column label="发票备注" prop="remark" align="left">
              <template slot-scope="scope">
                <div>
                  <span>{{ scope.row.remark }}</span>
                </div>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
        <!-- <el-tab-pane label="操作日志" name="five" style="min-height:300px;">
                    <Log title='操作日志' showType="text" type="ManualOrder" :id="activeTableRow.id" :inDialog="false" />
                </el-tab-pane> -->
      </el-tabs>
    </el-form>

  </div>
</template>
<script>
import { parseTime, amountFormat, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import UploadFile from '@/components/UploadFile'

import {
  SubmitFXOrderApproval, // 分销订单提交申请
  ExportForOrderBlank, SubmitReview
} from '@/api/order'
import ContractFile from '@/components/ContractFile'
export default {
  name: 'OrderDetailInfo',
  components: {
    ContractFile,
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      detailloading: false,
      formdata: {},
      activeName: 'first',
      activeNames: [],
      activeTableRow: {},
      goodsCostCheck: false, // 查看成本价权限
      activityProgrammeList: [], // 活动列表
      wdtTradeList: [], // 订单发货记录列表
      ruleFormRemark: {
        note: '' // 备注
      }, // 添加备注
      dialogRejectToCustomerAuditVisible: false,
      rejectToCustomerAuditFormdata: { op_type: 1 },
      customerAuditLoading: false,
      submitCustomeLoading: false
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        const { id } = newValue
        if (id) {
          console.log(newValue, 'newValue')
          const formData = newValue
          this.formdata = newValue
          this.activeTableRow = newValue
          this.wdtTradeList = formData.wdt_trade_list
          this.activityProgrammeList = []
          this.getActivityInfo(this.formdata.goods_list)
          this.formdata.goods_list.forEach(item => {
            item.origin_price = (
              item.price / this.formdata.exchange_rate
            ).toFixed(2)
            item.amount = this.formatNumberDot(
              Number(item.price) * Number(item.num)
            ) // 小计RMB
            if (this.formdata.exchange_rate) {
              item.origin_amount = this.formatNumberDot(
                Number(item.price) *
                  Number(item.num) /
                  this.formdata.exchange_rate
              )
            } // 小计原币
          })
          // 处理收款详情-打款截图
          this.formdata.payment_list.map(payItem => {
            const pay_photo = []
            payItem.upload_file_list.map(file => {
              pay_photo.push(file.file_url)
            })
            payItem.pay_photo = pay_photo.join(',')
          })
          // this.detailloading = false;
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.submitCustomeLoading = false
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 查看成本价权限
    this.goodsCostCheck =
      checkPermissionByMeta(
        'goodsCostCheck',
        this.$route.meta.page_functions
      ) == '9'
    console.log(this.goodsCostCheck)
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    number_format,
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    moreState(tab, event) {
      if (tab == 'more') {
        console.log('/////', tab, event)
        return false
      }
    },
    /**
     * @description: 切换详情的tab
     * @param {type}
     * @return {type}
     */
    handleClick(e) {
      // if (e.name == "first") {
      //   this.getStockInList();
      // }
      // if (e.name == "third") {
      //   this.getOrderFreight();
      // }
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    getActivityInfo(data) {
      const _activityIdMap = new Map()
      const res_content = data
      const newActivityId = []
      if (res_content.length > 0) {
        const activityObj = res_content.slice(0).reduce((pre, cur) => {
          if (cur.activity_id > 0) {
            if (!pre[cur.activity_id]) {
              pre[cur.activity_id] = [cur]
            } else {
              pre[cur.activity_id].push(cur)
            }
          }
          return pre
        }, {})
        Object.keys(activityObj).forEach(function(key) {
          const _temp = activityObj[key]
          if (!_activityIdMap.has(key)) {
            const isHasSatisfy = _temp.some(el => el.is_satisfy > 0)
            _activityIdMap.set(key, 1)
            console.log(
              '_temp.filter(item=>item.is_satisfy>0)',
              _temp.filter(item => item.is_satisfy > 0)
            )
            newActivityId.push(
              isHasSatisfy
                ? _temp.filter(item => item.is_satisfy > 0)[0]
                : _temp[0]
            )
          }
        })
      }
      console.log('newActivityId', newActivityId)
      this.activityProgrammeList = newActivityId
    },
    amountFormat,
    parseTime,
    checkPermissionByMeta,
    showLoading() {
      this.detailloading = true
    },
    closeLoading() {
      this.$refs['table1'].doLayout()
      this.detailloading = false
    },
    handlerClose() {
      this.$emit('handleCloseThat', true)
    },
    /**
     * @description: 查看详情时 点击去修改
     * @param {type}
     * @return {type}
     */
    goToEditDetail() {
      this.$emit('handleEditThat', this.activeTableRow)
    },
    goToFreshThat() {
      this.$emit('handleFreshThat', this.activeTableRow)
    },
    /**
     * @description: 提交客审
     * @param {type}
     * @return {type}
     */
    handleSubmitCustomerCheck(row, modular_key) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            this.cancelAuditLoading = true
            SubmitReview({
              id: row.id,
              modular_key: modular_key
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                this.$emit('handleFreshThat', this.activeTableRow)
                this.$emit('handleFreshCCFlow')
                // this.closeCurrentPage();
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      })
        // .then(() => {
        //     this.submitCustomeLoading = true;
        //     // SubmitToCustomerAudit({

        // })
        .catch(() => {
          // this.$message({
          // type: "info",
          // message: "已取消操作"
          // });
        })
    },
    /**
     * @description: 客审驳回
     * @param {type}
     * @return {type}
     */

    handleRejectedForCustomerAudit(row) {
      this.dialogRejectToCustomerAuditVisible = true
      this.$nextTick(() => {
        this.rejectToCustomerAuditFormdata = Object.assign({}, { op_type: 1 })
        this.rejectToCustomerAuditFormdata.id = row.id
        this.rejectToCustomerAuditFormdata.trade_no = row.trade_no
      })
    },
    // 订单详情下载
    handleDownLoadDetail(trade_no) {
      ExportForOrderBlank({ trade_no: trade_no }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情内复制订单号
     * @param {type}
     * @return {type}
     */
    handleCopy(e) {
      const text = e.target.innerHTML
      const input = document.createElement('input')
      input.setAttribute('id', 'copyInput')
      input.setAttribute('value', text)
      document.getElementsByTagName('body')[0].appendChild(input)
      document.getElementById('copyInput').select()
      if (document.execCommand('Copy')) {
        this.$message({
          type: 'success',
          message: '复制成功'
        })
      }
      document.getElementById('copyInput').remove()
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
    /**
     * @description: 订单发货记录
     * @param {type}
     * @return {type}
     */
    getproductsSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['actual_num'] = data.map(item => Number(item['actual_num']))
      values['order_price'] = data.map(item => Number(item['order_price']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'actual_num':
          case 'order_price':
            // sums[index] = this.sum(values['num']);
            // sums[index] = this.amountFormat(sums[index]);
            this.sumColData(column.property, index, sums, values)
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    /**
     * @description: 合计当前列数据
     * @param {type}
     * @return {type}
     */
    sumColData(key, index, sums, values) {
      sums[index] = this.sum(values[key])
      if (+index !== 7) return
      sums[index] = this.amountFormat(sums[index])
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
    /**
     * @description: 单页合计金额
     * @param {*} param
     * @return {*}
     */
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item => {
        if (!item.is_gift) return Number(item['amount'])
      })
      values['total_gross_weight'] = data.map(item =>
        Number(item['total_gross_weight'])
      )
      values['origin_amount'] = data.map(item => Number(item['origin_amount']))
      values['num'] = data.map(item => Number(item['num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount': // 小计¥
            sums[index] = this.sum(values['amount'])
            sums[index] = this.formatNumberDot(sums[index])
            break
          case 'origin_amount': // 小计原币
            sums[index] = this.sum(values['origin_amount'])
            sums[index] = this.formatNumberDot(sums[index])
            // this.handlecalcAmount();
            break
          case 'total_gross_weight': //
            sums[index] = this.formatNumberDot(
              this.sum(values['total_gross_weight']),
              4
            )
            break
          case 'num': //
            sums[index] = this.sum(values['num'])
            break

          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'distributionOrderList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'distributionOrderList'
        }
      })
    },
    /**
     * @description: 格式化小数二次封装
     * @param {*} num 数字
     * @param {*} dot 小数位
     * @return {*}
     */
    formatNumberDot(num, dot = 2) {
      return number_format(num || 0, dot, '.', '')
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
.discountContainer {
  padding: 4px 4px;
  box-sizing: border-box;
  background-color: rgba(254, 240, 240, 1);
  .el-row {
    // padding: 4px 0;
    .el-tag {
      margin-right: 8px;
    }
  }
  span:nth-child(2) {
    font-size: 12px;
  }
}

.infoContainer {
  margin-top: 6px;
  .el-row {
    padding: 4px 0;
  }
}

.dialog-footer {
  text-align: right;
}

.flexboxContainer {
  min-height: 66vh;
  display: flex;
  flex-direction: column;
  .rule-form {
    flex: 1;
  }
  /deep/.el-tabs__content {
    font-size: 14px;
    /deep/.el-form-item--mini.el-form-item {
      margin: 0 0 10px;
    }
    .goods_no-pl-22 {
      box-sizing: border-box;
      padding-left: 22px;
    }
  }

  /deep/.el-table__body-wrapper {
    overflow: auto;
  }
}

a {
  color: rgb(66, 185, 131);
  text-decoration: underline;
}

.recombination .recombination_left .dialog-footer {
  position: absolute;
  bottom: 30px;
  right: 240px;
}

.orderDetailHeader {
  margin-bottom: 10px;
  .top-info-style span {
    font-size: 14px;
    margin-right: 40px;
  }
}

.textOverFlow {
  width: 140px;
  white-space: nowrap; /* 使文本不可换行 */
  overflow: hidden; /* 隐藏溢出部分 */
  text-overflow: ellipsis; /* 显示省略符号来代表被隐藏的文本 */
  display: inline-block;
  vertical-align: middle;
}

/deep/ .el-table__body-wrapper table {
  width: 100% !important;
}
/deep/ body .el-table th.gutter {
  display: table-cell !important;
}
.logistics{
  margin-left:10px;
}
.logisticsColor{
  color:#12BC9B;
}
.logisticsMode{
  margin-left:5px;
}
.blue-invoice {
  display: inline-block;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #2E8FF4;
  vertical-align: text-bottom;
}
.red-invoice{
  display: inline-block;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: red;
  vertical-align: text-bottom;
}
</style>

