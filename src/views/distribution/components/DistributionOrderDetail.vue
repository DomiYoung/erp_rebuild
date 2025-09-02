<!-- 分销下单|订单详情 -->
 <!-- eslint-disable -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row>
      <el-col :span="24">
        <el-form
          ref="ruleForm"
          :model="formdata"
          :rules="rules"
          label-width="100px"
        >
          <el-row class="topSelectArea">
            <el-col :span="6">
              <el-form-item label="店铺名称" prop="shop_no">
                <el-select
                  ref="shopselect"
                  v-model="formdata.shop_no"
                  v-trim
                  :disabled="!!formdata.client_order"
                  filterable
                  allow-create
                  default-first-option
                  style="width:100%;"
                  placeholder="请选择店铺"
                  @change="handleChangeShop(0)"
                >
                  <el-option
                    v-for="item in shopNoList"
                    :key="item.shop_no"
                    :label="item.shop_name"
                    :value="item.shop_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="订单类型" prop="trade_type">
                <el-select
                  ref="shopselect"
                  v-model="formdata.trade_type"
                  v-trim
                  filterable
                  default-first-option
                  style="width:100%;"
                  placeholder="请选择订单类型"
                >
                  <el-option
                    v-for="(item, index) in orderTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="发货仓库" prop="warehouse_no">
                <el-select
                  ref="warehouseselect"
                  v-model="formdata.warehouse_no"
                  v-trim
                  :disabled="!!formdata.client_order"
                  filterable
                  allow-create
                  default-first-option
                  placeholder="请选择发货仓库"
                  style="width: 100%"
                  @change="handleChangeWarehouse"
                >
                  <el-option
                    v-for="item in warehouseNoList"
                    :key="item.warehouse_no"
                    :label="item.warehouse_name"
                    :value="item.warehouse_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="客户网名" prop="customer_id">
                <CusNetName
                  :nc-id.sync="formdata.customer_id"
                  :nc-name.sync="formdata.buyer_nick"
                  @handleBackMain="handleBackMainCb"
                />
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.shop_no != '131'" :span="6">
              <!-- company_code 传到后台 -->
              <el-form-item
                label="客户主体"
                prop="company_id"
                style="margin-bottom:0"
              >
                <ChooseMain
                  :is-can-edit="false"
                  :nc-id.sync="formdata.company_id"
                  :nc-name.sync="formdata.company_name"
                  :nc-code.sync="formdata.company_code"
                  :is-check-link="false"
                />
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.shop_no != '131'" :span="6">
              <el-form-item label="结算类型" prop="settlement_type">
                <el-select
                  v-model="formdata.settlement_type"
                  v-trim
                  placeholder="请选择结算条件"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in settlement_type_list"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-if="
                can_use_foreign_currency == '1' && formdata.shop_no != '131'
              "
              :span="6"
            >
              <el-form-item label="币种" prop="currency_code">
                <el-select
                  v-model="formdata.currency_code"
                  v-trim
                  placeholder="请选择币种"
                  style="width: 100%"
                  @change="getCurrencyRate"
                >
                  <el-option
                    v-for="item in currency_code_list"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-if="
                can_use_foreign_currency == '1' && formdata.shop_no != '131'
              "
              :span="6"
            >
              <el-form-item prop="exchange_rate">
                <span slot="label" style="width: 9%;">
                  <el-tooltip
                    content="汇率默认为财务汇率，用于推送旺店通使用，可修改"
                    placement="top"
                    effect="dark"
                  >
                    <i class="el-icon-info"></i>
                  </el-tooltip>
                  汇率
                </span>
                <el-input
                  v-model="formdata.exchange_rate"
                  v-trim
                  style="width: 100%"
                  placeholder="请填写汇率"
                  clearable
                  @blur="
                    formdata.exchange_rate = checkExchangeRate(
                      formdata.exchange_rate
                    )
                  "
                />
              </el-form-item>
            </el-col>
            <el-col v-if="formdata.shop_no != '131'" :span="6">
              <el-form-item label="业务员" prop="salesman_user_id">
                <el-select
                  v-model="formdata.salesman_user_id"
                  v-trim
                  filterable
                  placeholder="请选择业务员"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in salesman_user_id_list"
                    :key="item.id"
                    :label="item.user_name"
                    :value="item.id"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="附件" prop="file_list">
                <UploadFile
                  id="logo"
                  :files="formdata.file_list"
                  :version="2"
                  :accepted-files="'.xlsx,.xls,.pdf,.png,.jpg'"
                  :max-files="3"
                  :is-allow="true"
                  @changeFileList="changeFileList"
                />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <div class="goods-wrapper">
              <div v-if="!formdata.client_order" class="filter-container">
                <el-button
                  :disabled="
                    !formdata.customer_id ||
                      !formdata.warehouse_no ||
                      formdata.warehouse_no === ''
                  "
                  type="default"
                  round
                  icon="el-icon-plus"
                  @click="handleAddProduct"
                >添加单品</el-button>
                <el-button
                  :disabled="
                    !formdata.customer_id ||
                      !formdata.warehouse_no ||
                      formdata.warehouse_no === ''
                  "
                  type="default"
                  round
                  icon="el-icon-plus"
                  @click="handleAddFreebie"
                >添加配货</el-button>
                <el-button
                  v-waves
                  :disabled="
                    !formdata.customer_id ||
                      !formdata.warehouse_no ||
                      formdata.warehouse_no === ''
                  "
                  type="default"
                  round
                  @click="handleImportProduct"
                >
                  <svg-icon
                    class-name="excel"
                    icon-class="excel"
                    style="margin:0 10px 0 0"
                  />导入商品
                </el-button>
              </div>
              <el-table
                id="table3"
                key="unique1"
                ref="table3"
                :data="formdata.goods_list"
                :height="300"
                :summary-method="getSummaries"
                :show-summary="showSum"
                border
                fit
                stripe
                highlight-current-row
                header-cell-class-name="headerstyle2"
                class="tableStyle2"
                style="border-right:none;"
              >
                <el-table-column label="" width="40" align="center">
                  <template slot-scope="scope">
                    <el-button
                      v-if="
                        scope.row.type !== 'create' && !formdata.client_order
                      "
                      type="text"
                      size="medium"
                      icon="el-icon-delete"
                      style="color:red;"
                      @click="handleDeleteProduct(scope.$index, scope.row)"
                    />
                  </template>
                </el-table-column>
                <el-table-column
                  label="商品信息"
                  prop="goods_name"
                  min-width="180"
                >
                  <template slot-scope="scope">
                    <!-- 添加商品 -->
                    <div v-if="scope.row.type === 'create'">
                      <div class="el-input-group el-input-group--append">
                        <el-select
                          v-model="goods_info"
                          v-trim
                          :remote-method="remoteMethod"
                          :loading="selectLoading"
                          filterable
                          remote
                          reserve-keyword
                          clearable
                          placeholder="请输入商品名/商品编码/条形码"
                          value-key="wdt_spec_no"
                          style="width:100%;"
                          @change="handleonSelectedGoods"
                        >
                          <el-option
                            v-for="(item, index) in goods_info_list"
                            :key="item.wdt_spec_no"
                            :label="item.goods_name"
                            :value="item"
                            class="no-wrap"
                          >
                            <span>[{{ item.wdt_spec_no }}]</span>
                            <span>{{ item.goods_name }}</span>
                          </el-option>
                        </el-select>
                        <div class="el-input-group__append">
                          <el-button
                            :disabled="
                              !formdata.warehouse_no ||
                                formdata.warehouse_no === ''
                            "
                            icon="el-icon-more"
                            @click="handleAddProduct"
                          />
                        </div>
                      </div>
                    </div>
                    <!-- 商品信息 -->
                    <div v-else>
                      <span
                        v-if="
                          scope.row.is_gift != 1 && scope.row.is_satisfy == 1
                        "
                        style="padding: 3px;background: rgba(0, 204, 51, 1);color: #fff;border-radius: 5px;"
                      >折</span>
                      <span
                        v-if="scope.row.is_gift == 1"
                        style="padding: 3px;background: red;color: #fff;border-radius: 5px;"
                      >配</span>
                      <span>【{{ scope.row.wdt_spec_no }}】</span>
                      <span>{{ scope.row.goods_name }}</span>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  label="库存"
                  prop="stock_num"
                  align="left"
                  width="120"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <div>实际库存：{{ scope.row.stock_num }}</div>
                    <span>可发库存：{{ scope.row.avaliable_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  label="箱规"
                  prop="quantity"
                  align="right"
                  width="50"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <span>{{ scope.row.quantity }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  label="毛重kg"
                  prop="gross_weight"
                  align="right"
                  width="70"
                >
                  <template slot-scope="scope">
                    <span>{{
                      number_format(scope.row.gross_weight || 0, 4, '.', '')
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  label="数量"
                  prop="num"
                  align="center"
                  width="120"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <div v-if="!formdata.client_order">
                      <el-input-number
                        v-model="scope.row.num"
                        v-trim
                        :class="[
                          {
                            'input-number-change-info':
                              scope.row.is_gift != 1 &&
                              getValueFromObj(scope.row.goods_no, 'goods_no') &&
                              scope.row.num <
                              getValueFromObj(scope.row.goods_no, 'goods_no')
                                .goods_min_num
                          }
                        ]"
                        :min="1"
                        :step="1"
                        size="mini"
                        step-strictly
                        style="width:100%"
                        @change="calcTotalMoney(scope.$index, scope.row)"
                      />
                      <div
                        v-if="
                          scope.row.is_gift != 1 &&
                            getValueFromObj(scope.row.goods_no, 'goods_no') &&
                            scope.row.num <
                            getValueFromObj(scope.row.goods_no, 'goods_no')
                              .goods_min_num
                        "
                        class="bgcolorE6A minpurchaseBox"
                      >
                        <span>起购量
                          {{
                            getValueFromObj(scope.row.goods_no, 'goods_no') &&
                              getValueFromObj(scope.row.goods_no, 'goods_no')
                                .goods_min_num
                          }}</span>
                      </div>
                    </div>
                    <div v-else>
                      {{ scope.row.num }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  :label="
                    can_use_foreign_currency == '0' ? '指导价' : '指导价¥'
                  "
                  prop="wholesale_price"
                  align="right"
                  width="80"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <span>{{
                      amountFormat(scope.row.wholesale_price || 0)
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  v-if="specialShopList.includes(formdata.shop_no)"
                  :label="
                    can_use_foreign_currency == '0' ? '活动价' : '活动价¥'
                  "
                  prop="goods_activity_price"
                  align="right"
                  width="80"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <div>
                      {{
                        amountFormat(
                          scope.row.goods_activity_price ||
                            scope.row.wholesale_price ||
                            0
                        )
                      }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  v-if="!specialShopList.includes(formdata.shop_no)"
                  :label="
                    can_use_foreign_currency == '0' ? '销售价' : '销售价¥'
                  "
                  prop="price"
                  align="right"
                  width="100"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <el-input-number
                      v-if="
                        scope.row.is_gift == 0 &&
                          can_use_foreign_currency === '0' &&
                          !formdata.client_order
                      "
                      v-model="scope.row.price"
                      v-trim
                      :min="
                        scope.row.disable_salesprice_change > 0
                          ? scope.row.uneditactualPrice
                          : 0
                      "
                      :controls="false"
                      size="mini"
                      style="width:100%"
                      @change="calcTotalMoney(scope.$index, scope.row)"
                      @blur="
                        checkNumberFloat(
                          scope.$index,
                          scope.row,
                          scope.row.price,
                          'price'
                        )
                      "
                    />
                    <span v-else>{{
                      number_format(scope.row.price, 2, '.', ',')
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  v-if="
                    can_use_foreign_currency === '1' &&
                      !specialShopList.includes(formdata.shop_no)
                  "
                  :label="
                    can_use_foreign_currency == '0' ? '销售价' : '销售价(原币)'
                  "
                  prop="origin_price"
                  align="right"
                  width="140"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <el-input-number
                      v-if="scope.row.is_gift == 0"
                      v-model="scope.row.origin_price"
                      v-trim
                      :min="0"
                      :controls="false"
                      size="mini"
                      style="width:100%;text-right:right;"
                      @change="calcTotalOriginMoney(scope.$index, scope.row)"
                      @blur="
                        checkNumberFloat(
                          scope.$index,
                          scope.row,
                          scope.row.origin_price,
                          'origin_price'
                        )
                      "
                    />
                    <span v-else>{{
                      noJoinNumberFormat(scope.row.origin_price, 8)
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  label="毛重小计kg"
                  prop="total_gross_weight"
                  align="right"
                  width="100"
                >
                  <template slot-scope="scope">
                    <span>{{
                      formatNumberDot(scope.row.total_gross_weight || 0, 4)
                    }}</span>
                  </template>
                </el-table-column>
                <el-table-column
                  :label="
                    can_use_foreign_currency == '0'
                      ? '金额小计'
                      : '金额小计(¥/原币)'
                  "
                  prop="origin_amount"
                  align="right"
                  width="120"
                >
                  <template
                    v-if="scope.row.type !== 'create'"
                    slot-scope="scope"
                  >
                    <div>{{ amountFormat(scope.row.amount) }}</div>
                    <div v-if="can_use_foreign_currency == '1'">
                      {{ amountFormat(scope.row.origin_amount) }}
                    </div>
                  </template>
                </el-table-column>
                <el-table-column
                  label="备注"
                  prop="remark"
                  align="left"
                  width="120"
                >
                  <template slot-scope="scope">
                    <div class="textOverFlow">
                      <el-popover
                        v-model="scope.row.visibleRemark"
                        v-trim
                        placement="right"
                        width="400"
                        trigger="click"
                        @show="handleShowRemark(scope.row.remark)"
                      >
                        <div style="margin-bottom:10px;">请填写备注</div>
                        <el-form
                          ref="ruleFormRemark"
                          :model="ruleFormRemark"
                          label-width="70px"
                          class="demo-ruleForm"
                        >
                          <el-form-item label="备注" prop="remark">
                            <el-input
                              v-model="ruleFormRemark.remark"
                              v-trim
                              :rows="3"
                              type="textarea"
                            />
                          </el-form-item>
                          <el-form-item>
                            <el-button
                              size="mini"
                              @click="scope.row.visibleRemark = false"
                            >取消</el-button>
                            <el-button
                              type="primary"
                              size="mini"
                              @click="handleSaveRemark(scope.row)"
                            >确定</el-button>
                          </el-form-item>
                        </el-form>
                        <i
                          v-if="flag !== 3 && !formdata.client_order"
                          slot="reference"
                          class="el-icon-edit"
                        ></i>
                      </el-popover>
                      <span v-if="scope.row.remark" :title="scope.row.remark">{{
                        scope.row.remark
                      }}</span>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
              <div
                v-if="activityProgrammeList.length > 0"
                class="discountContainer"
              >
                <el-row
                  v-for="(item, index) in activityProgrammeList"
                  :key="index"
                >
                  <el-col v-if="item.CopywritingStr">
                    <el-tag
                      v-if="item.activity_type === '10'"
                      type="success"
                      effect="dark"
                    >折扣</el-tag>
                    <span>{{ item.CopywritingStr }}</span>
                  </el-col>
                </el-row>
              </div>
            </div>

            <!-- 应收金额 -->
            <el-row
              v-if="formdata.shop_no != '131'"
              class="orderDetail-cost-paid"
            >
              <!-- 外币只做展示 -->
              <el-col :span="18">
                <el-row>
                  <el-col :span="24">
                    <span style="visibility: hidden;">1</span>
                  </el-col>
                </el-row>
              </el-col>
              <el-col :span="6">
                <el-row>
                  <el-col class="text-right ">
                    <el-form-item
                      label="毛重总计kg"
                      prop="total_gross_weight"
                      label-width="160px"
                    >
                      <span style="font-size: 15px;margin-right:5px;">
                        {{
                          number_format(formdata.total_gross_weight, 4, '.', '')
                        }}
                      </span>
                    </el-form-item>
                  </el-col>
                  <el-col>
                    <el-form-item
                      v-if="formdata.shop_no != '131'"
                      label="请选择邮寄类型"
                      prop="freight_type"
                      label-width="160px"
                    >
                      <el-select
                        v-model="formdata.freight_type"
                        v-trim
                        :disabled="!!formdata.client_order"
                        filterable
                        placeholder="邮寄"
                        style="width:80px;"
                        @change="changeFreightType"
                      >
                        <el-option
                          v-for="item in freightTypeList"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                        />
                      </el-select>
                      <el-input-number
                        ref="freight_type"
                        v-model="formdata.origin_post_cost"
                        v-trim
                        :disabled="+formdata.freight_type !== 2"
                        :controls="false"
                        class="input-text-align-right"
                        placeholder="请填写运费"
                        style="width:94px;"
                        controls-position="right"
                        @focus="focusSelect"
                        @change="mailingType"
                        @blur="handlecalcAmount"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col style="display:flex;">
                    <el-checkbox
                      v-model="isDisCountChecked"
                      v-trim
                      style="margin-left: 68px;line-height:26px;"
                      @change="handlecalcAmount"
                    />
                    <el-form-item
                      label="优惠金额"
                      prop="origin_discount"
                      label-width="76px"
                    >
                      <el-input-number
                        v-model="formdata.origin_discount"
                        v-trim
                        :disabled="!isDisCountChecked"
                        :min="0"
                        :max="formdata.origin_goods_amount"
                        :controls="false"
                        class="input-text-align-right"
                        placeholder="请填写优惠金额"
                        style="width:180px;"
                        controls-position="right"
                        @focus="focusSelect"
                        @blur="handlecalcAmount"
                      />
                    </el-form-item>
                  </el-col>
                  <el-col class="text-right">
                    <el-form-item
                      label="配货优惠金额"
                      prop="origin_gift_discount_amount"
                      label-width="160px"
                    >
                      <span style="font-size: 15px;margin-right:5px;">{{
                        formdata.origin_gift_discount_amount
                      }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col class="text-right">
                    <el-form-item
                      label="应收金额"
                      prop="origin_paid"
                      label-width="160px"
                    >
                      <span
                        style="font-size: 15px;color: red;margin-right:5px;"
                      >{{ formdata.origin_paid || '0.00' }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-col>
            </el-row>
            <el-row class="orderDetail_bottom_info">
              <el-form-item
                v-if="formdata.shop_no != '131'"
                label="收货信息"
                prop=""
                style="width:100%;"
              >
                <div style="font-size: 15px;">
                  <i
                    class="el-icon-edit-outline edit-adress"
                    style="vertical-align:sub;"
                    @click="handleEditAdress"
                  ></i>
                  <span
                    v-if="formdata.receiver_name"
                  >收货人:{{ formdata.receiver_name }}</span>
                  <span
                    v-if="formdata.receiver_mobile"
                  >联系方式:{{ formdata.receiver_mobile }}</span>
                  <!-- 省 市 区 详细地址 邮编 -->
                  <span
                    v-if="
                      formdata.receiver_province ||
                        formdata.receiver_city ||
                        formdata.receiver_district ||
                        formdata.receiver_district
                    "
                  >收货地址:{{ formdata.receiver_province }}
                    {{ formdata.receiver_city }}
                    {{ formdata.receiver_district }}
                    {{ formdata.receiver_address }}</span>
                  <span
                    v-if="formdata.receiver_zip"
                  >邮编:{{ formdata.receiver_zip }}</span>
                </div>
              </el-form-item>
              <el-form-item
                v-if="formdata.shop_no != '131'"
                :label-width="statusType ? '170px' : ''"
                :label="statusType ? '预估运费最低的物流' : '物流信息'"
                prop="logistics_code"
              >
                <el-select
                  v-model="formdata.logistics_code"
                  v-trim
                  :disabled="formdata.freight_type == 3"
                  class="freight"
                  filterable
                  default-first-option
                  placeholder="请选择物流信息"
                  @focus="getShopLogistics"
                  @change="changeLogistics"
                >
                  <el-option
                    v-for="(item, index) in logistics_type_list"
                    :key="item.logistics_code + '_' + index"
                    :label="
                      item.freight == null
                        ? item.logistics_name
                        : item.logistics_name + `(${item.freight})`
                    "
                    :value="item.logistics_code"
                  >
                    <span style="float: left">{{ item.logistics_name }}</span>
                    <span
                      :class="[index === 0 ? 'highlight' : 'dark']"
                      style="float: right;  font-size: 13px"
                    >{{ item.freight }}</span>
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                v-if="formdata.shop_no != '131'"
                label="业务备注"
                prop="remark"
              >
                <el-input
                  v-model="formdata.remark"
                  v-trim
                  :rows="1"
                  type="textarea"
                  style="width: 50%;"
                  placeholder="请填写业务备注"
                />
              </el-form-item>
              <el-form-item
                v-if="formdata.shop_no != '131'"
                label="打印备注"
                prop="printing_remark"
              >
                <el-input
                  v-model="formdata.printing_remark"
                  v-trim
                  :rows="1"
                  type="textarea"
                  style="width: 50%;"
                  placeholder="请填写打印备注"
                />
              </el-form-item>
            </el-row>
          </el-row>
          <el-row>
            <el-form-item label="" style="">
              <el-checkbox
                v-model="formdata.isChecked"
                v-trim
                style="margin-top: 10px;margin-left: -68px;"
              >保存后继续创建下一条
              </el-checkbox>
            </el-form-item>
          </el-row>
        </el-form>
        <!-- </el-card> -->
      </el-col>
    </el-row>
    <!-- 模糊搜索dialog -->
    <el-dialog
      :visible.sync="dialogVisibleClient"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择客户"
      top="2vh"
      width="80%"
    >
      <div class="filter-container">
        <el-input
          v-model="clientListQuery.key"
          v-trim
          placeholder="请输入客户网名"
          class="input-with-select"
          style="width: 250px;"
          clearable
          @keyup.enter.native="getTableList"
        >
          <el-button
            slot="append"
            icon="el-icon-search"
            @click="getTableList"
          />
        </el-input>
        点击表格填充客户信息
      </div>
      <el-table
        key="unique3"
        ref="table"
        v-loading="listLoading"
        :data="clientDataList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        class="tableStyle2"
        @sort-change="sortChange"
        @row-click="handleDblclick"
      >
        <el-table-column
          label="客户网名"
          prop="buyer_nick"
          align="left"
          width="120"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.buyer_nick }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="客商信息"
          prop="company_name"
          align="left"
          width="150"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.company_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="姓名"
          prop="receiver_name"
          align="left"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_name }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="手机号"
          prop="receiver_mobile"
          align="center"
          width="120"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_mobile }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="省份"
          prop="receiver_province"
          align="left"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_province }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="城市"
          prop="receiver_city"
          align="left"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_city }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="区/县"
          prop="receiver_district"
          align="left"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_district }}</span>
          </template>
        </el-table-column>
        <el-table-column label="地址" prop="receiver_address" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_address }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="邮编"
          prop="receiver_zip"
          align="left"
          width="110"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.receiver_zip }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total > 0"
        :total="total"
        :page.sync="clientListQuery.page_no"
        :limit.sync="clientListQuery.page_size"
        @pagination="getTableList"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleClient = false">关 闭</el-button>
      </div>
    </el-dialog>
    <!-- 添加单品dialog -->
    <el-dialog
      :visible.sync="dialogVisibleProduct"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="单品选择"
      width="80%"
      top="2vh"
    >
      <div class="filter-container">
        <el-input
          v-model="listQuery2.goods_no"
          v-trim
          placeholder="请输入商品编码"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetGoodsListFilter"
        />
        <el-input
          v-model="listQuery2.goods_name"
          v-trim
          placeholder="请输入商品名称"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetGoodsListFilter"
        />
        <el-input
          v-model="listQuery2.barcode"
          v-trim
          placeholder="请输入商品条形码"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetGoodsListFilter"
        />
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleGetGoodsListFilter"
        >搜索
        </el-button>
        <el-badge :value="formdata.goods_list.length" class="item">
          <el-button
            v-waves
            :disabled="formdata.goods_list.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            icon="el-icon-goods"
            @click="handleCreateNewProduct"
          >已选 | 去下单</el-button>
        </el-badge>
      </div>
      <el-table
        key="unique5"
        ref="table2"
        v-loading="listLoading2"
        :data="productDataList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        class="tableStyle2"
      >
        <el-table-column label="操作" align="center" width="160">
          <template slot-scope="scope">
            <el-button
              :disabled="
                scope.row.isNotAllowChoose || scope.row.is_available == 1
              "
              :type="scope.row.is_available == 1 ? 'info' : 'success'"
              round
              size="mini"
              @click="handleAddPurchase(scope.$index, scope.row)"
            >{{
              scope.row.is_available == 1 ? '禁止加入商品' : '加入商品清单'
            }}
            </el-button>
          </template>
        </el-table-column>
        <el-table-column
          label="商品编码"
          prop="wdt_spec_no"
          align="left"
          width="130"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="条形码" prop="barcode" align="left" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="发货仓库"
          prop="warehouse_name"
          align="left"
          width="150"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="箱规" prop="quantity" align="left" width="40">
          <template slot-scope="scope">
            <span>{{ scope.row.quantity }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="毛重kg"
          prop="gross_weight"
          align="right"
          width="60"
        >
          <template slot-scope="scope">
            <span>{{
              number_format(scope.row.gross_weight || 0, 4, '.', '')
            }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="实际库存"
          prop="stock_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stock_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="可发库存"
          prop="avaliable_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="采购在途"
          prop="purchase_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="批发价(¥)"
          prop="wholesale_price"
          align="right"
          width="120"
        >
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.wholesale_price) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total2 > 0"
        :total="total2"
        :page.sync="listQuery2.page_no"
        :limit.sync="listQuery2.page_size"
        @pagination="getGoodsList"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleProduct = false">关 闭</el-button>
      </div>
    </el-dialog>
    <!-- 添加赠品dialog -->
    <el-dialog
      :visible.sync="dialogVisibleFreebie"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="配货选择"
      width="80%"
      top="2vh"
    >
      <div class="filter-container">
        <el-input
          v-model="listFreebieQuery.goods_no"
          v-trim
          placeholder="请输入商品编码"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetFreebieListFilter"
        />
        <el-input
          v-model="listFreebieQuery.goods_name"
          v-trim
          placeholder="请输入商品名称"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetFreebieListFilter"
        />
        <el-input
          v-model="listFreebieQuery.barcode"
          v-trim
          placeholder="请输入商品条形码"
          clearable
          filterable
          style="width: 200px;"
          class="filter-item"
          @keyup.enter.native="handleGetFreebieListFilter"
        />
        <el-button
          v-waves
          class="filter-item"
          type="primary"
          icon="el-icon-search"
          @click="handleGetFreebieListFilter"
        >
          搜索</el-button>
        <el-badge :value="formdata.goods_list.length" class="item">
          <!-- {{formdata.goods_list.length}} -->
          <el-button
            v-waves
            :disabled="formdata.goods_list.length > 0 ? false : true"
            class="filter-item"
            type="primary"
            icon="el-icon-goods"
            @click="handleCreateNewFreebie"
          >已选 | 去下单</el-button>
        </el-badge>
      </div>
      <el-table
        key="unique4"
        ref="table2"
        v-loading="listFreebieLoading"
        :data="freebieDataList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle2"
        class="tableStyle2"
      >
        <el-table-column label="操作" align="center" width="160">
          <template slot-scope="scope">
            <el-button
              :disabled="
                scope.row.isNotAllowChoose || scope.row.is_available == 1
              "
              :type="scope.row.is_available == 1 ? 'info' : 'success'"
              round
              size="mini"
              @click="handleAddFreebiePurchase(scope.$index, scope.row)"
            >
              {{
                scope.row.is_available == 1 ? '禁止加入商品' : '加入商品清单'
              }}</el-button>
          </template>
        </el-table-column>
        <el-table-column
          label="商品编码"
          prop="wdt_spec_no"
          align="left"
          width="130"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="条形码" prop="barcode" align="left" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="发货仓库"
          prop="warehouse_name"
          align="left"
          width="150"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="箱规" prop="quantity" align="left" width="40">
          <template slot-scope="scope">
            <span>{{ scope.row.quantity }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="毛重kg"
          prop="gross_weight"
          align="right"
          width="60"
        >
          <template slot-scope="scope">
            <span>{{ number_format(scope.row.gross_weight || 0, 4) }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="实际库存"
          prop="stock_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.stock_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="可发库存"
          prop="avaliable_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="采购在途"
          prop="purchase_num"
          align="right"
          width="100"
        >
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_num }}</span>
          </template>
        </el-table-column>
        <el-table-column
          label="批发价(¥)"
          prop="wholesale_price"
          align="right"
          width="120"
        >
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.wholesale_price) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total2 > 0"
        :total="total2"
        :page.sync="listFreebieQuery.page_no"
        :limit.sync="listFreebieQuery.page_size"
        @pagination="getFreebieList"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleFreebie = false">关 闭</el-button>
      </div>
    </el-dialog>
    <!-- 导入商品清单 -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      title="导入商品清单"
    >
      <el-form
        ref="send"
        :model="uploadFormdata"
        :rules="uploadFormRules"
        label-position="left"
        label-width="180px"
      >
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件" prop="file_path">
          <UploadFile
            v-if="dialogUploadVisible"
            id="logo"
            :files="uploadFormdata.file_path"
            :accepted-files="'.xlsx,.xls'"
            :max-files="1"
            :disabled="true"
            @changeFile="changeFile1"
          />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 导入成功后 提示 -->
    <el-dialog
      :visible.sync="dialogDetailVisible"
      :append-to-body="true"
      title="以下商品，系统已自动过滤"
      width="40%"
    >
      <div>
        <div v-show="blackList.length > 0">黑名单商品:</div>
        <span v-for="(item, index) in blackList" :key="index" class="detail">{{
          item.goods_no
        }}</span>
        <div v-show="no_found_list.length > 0" style="margin-top:10px">
          当前仓库无此发货商品:
        </div>
        <span
          v-for="(item, index) in no_found_list"
          :key="index"
          class="detail"
        >{{ item }}</span>
        <div v-show="no_found_list.length > 0" style="margin-top:10px">
          总代/自有品牌商品未设置活动价:
        </div>
        <span
          v-for="(item, index) in not_set_activity_list"
          :key="index"
          class="detail"
        >{{ item }}</span>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button
          type="primary"
          @click="dialogDetailVisible = false"
        >我知道了</el-button>
      </div>
    </el-dialog>
    <!-- 新增收货地址 -->
    <el-dialog
      v-if="dialogVisibleEditAdress"
      :title="receiveAddressTitle"
      :visible.sync="dialogVisibleEditAdress"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="800px"
    >
      <el-form
        ref="editAdressRuleForm"
        :model="editAdressFormdata"
        :rules="editAdressRules"
        label-width="100px"
      >
        <el-row>
          <el-col :span="12">
            <el-form-item label="客户网名" prop="buyer_nick">
              <el-input
                v-model="editAdressFormdata.buyer_nick"
                v-trim
                placeholder="客户网名"
                disabled
                clearable
              />
            </el-form-item>
            <el-form-item label="收件人姓名" prop="receive_person">
              <el-input
                v-model="editAdressFormdata.receive_person"
                v-trim
                placeholder="请输入收件人姓名"
                clearable
              />
            </el-form-item>
            <el-form-item label="收件人电话" prop="phone_number">
              <el-input
                v-model="editAdressFormdata.phone_number"
                v-trim
                placeholder="请输入收件人电话"
                clearable
              />
            </el-form-item>
            <el-form-item label="省" prop="province_id">
              <el-select
                v-model="editAdressFormdata.province_id"
                v-trim
                placeholder="请选择省"
                style="width: 100%"
                @change="changeProvince()"
              >
                <el-option
                  v-for="item in provinceList"
                  :key="item.region_id"
                  :label="item.region_name"
                  :value="item.region_id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="市" prop="city_id">
              <el-select
                v-model="editAdressFormdata.city_id"
                v-trim
                placeholder="请选择市"
                style="width: 100%"
                @change="changeCity()"
              >
                <el-option
                  v-for="item in cityList"
                  :key="item.region_id"
                  :label="item.region_name"
                  :value="item.region_id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="区/县" prop="county_id">
              <el-select
                v-model="editAdressFormdata.county_id"
                v-trim
                placeholder="请选择区/县"
                style="width: 100%"
              >
                <el-option
                  v-for="item in countyList"
                  :key="item.region_id"
                  :label="item.region_name"
                  :value="item.region_id"
                />
              </el-select>
            </el-form-item>
            <el-form-item label="详情地址" prop="detail_address">
              <el-input
                v-model="editAdressFormdata.detail_address"
                v-trim
                placeholder="请输入收件人详情地址"
                clearable
              />
            </el-form-item>
            <el-form-item label="邮编" prop="receiver_zip">
              <el-input
                v-model="editAdressFormdata.receiver_zip"
                v-trim
                placeholder="请输入邮编"
                clearable
              />
            </el-form-item>
            <el-form-item label="设为默认地址" prop="is_default_address">
              <el-switch
                v-model="editAdressFormdata.is_default_address"
                v-trim
                :active-value="1"
                :inactive-value="0"
                active-color="#13ce66"
                inactive-color="#b9b8b8"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item
              label=""
              prop="identification_address"
              label-width="30px"
            >
              <span>智能地址识别</span>
              <el-input
                v-model="editAdressFormdata.identification_address"
                v-trim
                :rows="10"
                type="textarea"
                placeholder="粘贴如“张三，13812345678，上海市浦东新区盛夏路500号”的信息，可智能识别姓名、电话、地址。"
              />
            </el-form-item>
            <div style="width: 100%; height: 29px;text-align: right;  ">
              <el-button
                v-waves
                type="success"
                round
                icon="el-icon-data-analysis"
                @click="handleReceiverBlur"
              >智能识别填写
              </el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="editAdressFormdata.id">
        <el-button
          type="text"
          style="margin-left:100px;"
          @click.native="deleteAddressByAddressId(editAdressFormdata.id)"
        >删除该收货地址</el-button>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleEditAdress = false">取消</el-button>
        <el-button type="primary" @click="submitEditAdress()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 修改收货地址 -->
    <el-dialog
      v-if="dialogVisibleChooseAdress"
      :visible.sync="dialogVisibleChooseAdress"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="选择收货地址"
      width="800px"
    >
      <el-input
        v-model="addressSearchString"
        v-trim
        placeholder="请输入收货人/电话"
        clearable
        filterable
        class="filter-item"
        style="width: 200px;"
        @keyup.enter.native="handleFilter"
        @change="handleFilter"
      />
      <el-button
        type="primary"
        icon="el-icon-search"
        class="filter-item"
        @click="handleFilter"
      />
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="maintainReceiveAddress('')"
      >新建地址
      </el-button>
      <div
        v-if="sellerAddressList.length === 0"
        style="min-height:200px;text-align:center;line-height:200px;"
      >
        <span>暂无收货地址</span>
      </div>
      <el-radio-group
        v-show="sellerAddressList.length > 0"
        v-model="radio"
        v-trim
        class="radioGroup"
        style="min-height:200px;display:block;padding:20px 0;"
      >
        <el-radio
          v-for="item in sellerAddressList"
          :key="item.id"
          :label="item.id"
          @change="changeDefaultAddress(item)"
        >
          <div class="recive-address-main-container">
            <div class="recive-address-left-container">
              <tag
                v-if="defaultRadioId === item.id"
                effect="dark"
                type="warning"
              >默认</tag>
              <span>{{ item.seller_nickname }}</span>
              <span>{{ item.receiver_name }}</span>
              <span>{{ item.receiver_mobile }}</span>
              <span>{{ item.receiver_province }}{{ item.receiver_city
              }}{{ item.receiver_district }}{{ item.receiver_address }}</span>
            </div>
            <div class="recive-address-right-container">
              <span @click="maintainReceiveAddress(item)">
                <i class="el-icon-edit"></i>
              </span>
              <span @click="deleteAddressByAddressId(item.id)">
                <i class="el-icon-delete"></i>
              </span>
            </div>
          </div>
        </el-radio>
      </el-radio-group>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleChooseAdress = false">取消</el-button>
        <el-button type="primary" @click="confirmAdress(radio)">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog
      v-if="addressRepeatTipsVisible"
      :visible.sync="addressRepeatTipsVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="提示"
      width="600px"
    >
      <el-row>
        <el-col>
          <el-alert
            :closable="false"
            title="收货信息确认"
            type="warning"
            description="本次收货信息与上次不一致"
            show-icon
          />
        </el-col>
        <el-col class="mTop-6">
          <span style="color: red;">确定后，将会使用本次地址</span>
        </el-col>
        <el-col class="mTop-20">
          <el-row>
            <el-col :span="6">
              <span>本次使用地址：</span>
            </el-col>
            <el-col :span="18">
              <span>{{ formdata.receiver_province }} {{ formdata.receiver_city }}
                {{ formdata.receiver_district }}
                {{ formdata.receiver_address }}</span>
            </el-col>
          </el-row>
        </el-col>
        <el-col class="mTop-6">
          <el-row>
            <el-col :span="6">
              <span>上次使用地址：</span>
            </el-col>
            <el-col :span="18">
              <span>{{ formdata.last_order_address }}</span>
            </el-col>
          </el-row>
        </el-col>
      </el-row>
      <div slot="footer" class="dialog-footer">
        <el-button @click="addressRepeatTipsVisible = false">取消</el-button>
        <el-button
          :loading="customerAuditLoading"
          type="primary"
          @click="submitCallBack"
        >确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
/* eslint-disable */
import ChooseMain from '@/components/ChooseMain' // 客户主体
import CusNetName from '@/components/CusNetName' // 客户网名
import Back from '@/components/Back'
import UploadFile from '@/components/UploadFile'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import waves from '@/directive/waves' // Waves directive
import {
  parseTime,
  amountFormat,
  deepClone,
  number_format,
  numberFormat
} from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  GetBaseDataByCodetype,
  GetRegionList,
  GetCurrencyFinanceRate,
  GetSalesmanUserList
} from '@/api/common'
import {
  GetFXShopList,
  GetFXWarehouseList,
  GetFXArchiveByBuyerNick,
  GetMiniMallCustomerByBuyerNick,
  CreateOrder,
  GetFXGoodsList,
  GetOrderDetail,
  UpdateOrder,
  ImportGoodsDetail,
  GetMiniMallGoodsList,
  GetSellerAddress, // 获取收获地址
  AddSellerAddress, // 新增收获地址
  UpdateSellerAddress, // 更新收获地址
  DeleteAddressByAddressId, // 删除收获地址
  GetActivityProgramme, // 根据商品及数量 匹配活动优惠方案
  SubmitFXOrderApproval, // 分销订单提交申请
  GetAllLogisticsFreight, // 获取物流
  khOrderGetAllLogisticsFreight // 客户订单获取物流
} from '@/api/order'
import elDialogMarginTop from '@/directive/el-dialogMarginTop'
import numberPrecision from 'number-precision'
import _ from 'lodash'
export default {
  name: 'DistributionOrderDetail',
  components: {
    UploadFile,
    Back,
    Pagination,
    ChooseMain,
    CusNetName
  },
  directives: {
    waves,
    elDialogMarginTop
  },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    },
    objData: {
      type: Object,
      default: () => {}
    },
    flag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    function isvalidPhone(str) {
      const reg = /^(((\\+\\d{2}-)?0\\d{2,3}-\\d{7,8})|((\\+\\d{2}-)?(\\d{2,3}-)?([1][3,4,5,7,8][0-9]\\d{8})))$/
      return reg.test(str)
    }
    var checkMobile = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入收件人电话'))
      } else if (!isvalidPhone(value)) {
        callback(new Error('请输入正确手机号码'))
      } else {
        callback()
      }
    }
    return {
      statusType: false, // 合计大于5000禁用状态
      totalAmount: '', // 金额
      no_found_list: [], // 导入时，不在当前仓库的商品
      blackList: [], // 黑名单列表
      not_set_activity_list: [], // 导入商品的 未设置活动价的商品
      dialogDetailVisible: false, // 黑名单弹窗
      title: '添加新订单',
      trade_no: '',
      isNumberReg: /^[0-9]+.?[0-9]*$/,
      // loading: false, // 手工建单loading
      listLoading: false, // 客商信息列表loading
      listLoading2: true, // 商品清单列表loading
      listFreebieLoading: true, // 赠品loading
      dialogVisibleClient: false, // 模糊搜索客户信息dialog
      dialogVisibleCreateClient: false, // 添加客商dialog
      dialogVisibleProduct: false, // 添加商品清单选择商品dialog
      dialogVisibleFreebie: false, // 添加赠品
      dialogUploadVisible: false, // 导入商品清单
      dialogVisibleEditAdress: false, // 收货人地址
      dialogVisibleChooseAdress: false, // 选择收货人地址
      showSum: false, // 商品清单合计显示flag
      parent_t: this.$route.query.parent_t, // 不用this.$route.query.parent_t，使列表中的更新人下拉刷新
      exampleFile:
        process.env.BASE_Download_API + 'Templates/FxOfflineOrderTemplate.xlsx',
      total: 0,
      total1: 0,
      total2: 0,
      clientListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        is_giftGoods: 0
      }, // 商品清单搜索条件
      listFreebieQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        is_giftGoods: 1
      }, // 赠品搜索条件
      tableKey: 1,
      tableKey1: 1,
      tableKey2: 3,
      tableKey3: 2,
      clientDataList: [], // 客商table信息
      file_path: '',
      formdata: {
        receiver_province: '',
        receiver_city: '',
        receiver_district: '',
        warehouse_no: '',
        exchange_rate: 1, // 汇率
        customer_id: '', // 客户网名id
        buyer_nick: '', // 客户网名
        company_name: '', // 客商
        receiver_name: '', // 收件人姓名
        receiver_zip: '', // 邮编
        goods_list: [], // 商品清单
        pay_type: '1', // 打款类型默认支付宝
        settlement_type: '0', // 结算类型 默认先款后货
        post_cost: 0, // 运费
        logistics_code: '', // 物流
        origin_post_cost: 0, // 运费(原币)
        total_gross_weight: 0 //
      },
      rules: {
        shop_no: [
          {
            required: true,
            message: '请选择店铺',
            trigger: 'change'
          }
        ],
        warehouse_no: [
          {
            required: true,
            message: '请选择发货仓库',
            trigger: 'change'
          }
        ],
        customer_id: [
          {
            required: true,
            message: '请选择客户网名',
            trigger: 'change'
          }
        ],
        company_id: [
          {
            required: true,
            message: '请选择客户主体',
            trigger: 'change'
          }
        ],
        currency_code: [
          {
            required: true,
            message: '请选择币种',
            trigger: 'change'
          }
        ],
        exchange_rate: [
          {
            required: true,
            message: '请输入汇率',
            trigger: 'blur'
          }
        ],
        settlement_type: [
          {
            required: true,
            message: '请选择结算类型',
            trigger: 'change'
          }
        ],
        salesman_user_id: [
          {
            required: true,
            message: '请选择业务员',
            trigger: 'change'
          }
        ],
        logistics_code: [
          {
            required: true,
            message: '请选择邮寄类型',
            trigger: 'change'
          }
        ],
        freight_type: [
          {
            required: true,
            message: '请选择物流信息',
            trigger: 'change'
          }
        ],
        file_list: []
        // discount: [
        //   { trigger: "change", validator: validateMax, }
        // ]
        // post_cost: [
        //   { required: true, message: "请输入运费", trigger: "blur" }
        // ]
      },
      rejectToCustomerAuditFormRules: {
        reason: [
          {
            required: true,
            message: '请输入驳回原因',
            trigger: 'blur'
          }
        ],
        op_type: [
          {
            required: true,
            message: '请选择审核状态',
            trigger: 'change'
          }
        ]
      },
      customer_audit_type_list: [
        {
          label: '通过',
          value: 1
        },
        {
          label: '驳回',
          value: 0
        }
      ],
      goodsNoList: [], // 记录已选的shop_no
      logistics_type_list: [],
      freebieNoList: [], // 记录已选的赠品shop_no
      createClientFormdata: {}, // 添加客商form
      createClienRules: {
        company_name: [
          {
            required: true,
            message: '请输入客户主体',
            trigger: 'blur'
          }
        ]
      }, // 添加客商rule
      uploadFormdata: {
        file_path: ''
      }, // 导入form
      uploadFormRules: {
        file_path: [
          {
            required: true,
            message: '请上传文件',
            trigger: 'change'
          }
        ]
      }, // 导入formrules
      shopNoList: [],
      orderTypeList: [], // 订单类型
      warehouseNoList: [],
      provinceList: [],
      cityList: [],
      countyList: [],
      logisticsNameList: [],
      salesman_user_id_list: [],
      multipleSelection: [], // 选中的商品列表
      multipleFreebieSelection: [], // 选中的赠品
      productDataList: [], // 商品清单list
      freebieDataList: [], // 赠品list
      name_type_list: [
        {
          label: '公司',
          value: 0
        },
        {
          label: '个人',
          value: 1
        }
      ], // 客户类型下拉
      enterprises_type_list: [
        {
          label: '境内',
          value: 0
        },
        {
          label: '境外',
          value: 1
        }
      ], // 企业类型下拉
      settlement_type_list: [
        {
          label: '先款后货',
          value: '0'
        },
        {
          label: '先货后款',
          value: '1'
        }
      ], // 结算类型下拉
      pay_type_list: [
        {
          label: '支付宝',
          value: '1'
        },
        {
          label: '银行账户',
          value: '2'
        }
      ], // 打款类型下拉
      payee_name_list: ['上海晋嘉', '香港芳星'], // 收款方下拉
      currency_code_list: [], // 币种下拉
      editAdressFormdata: {}, // 收货人地址
      editAdressRules: {
        receive_person: [
          {
            required: true,
            message: '请输入收件人姓名',
            trigger: 'blur'
          }, // receiver_name
          { pattern: /^[\u4e00-\u9fa5a-zA-Z0-9\n]+$/, message: '收件人姓名只能输入中文、英文和数字', trigger: ['blur'] }
        ],
        phone_number: [
          {
            required: true,
            message: '请输入收件人电话'
          }
          // {required: true, message: '请填写正确的手机号或者电话',pattern:  /^(([04]\d{2,5}-\d{7,10})|(1[3567849]\d{9})|(\d{5,8}))$/, }
          // validator: checkMobile receiver_mobile
        ],
        detail_address: [
          {
            required: true,
            message: '请输入收件人详情地址',
            trigger: 'blur'
          }
        ],
        province_id: [
          {
            required: true,
            message: '请选择省',
            trigger: 'change'
          } // receiver_province
        ],
        city_id: [
          {
            required: true,
            message: '请选择市',
            trigger: 'change'
          } // receiver_city
        ],
        county_id: [
          {
            required: true,
            message: '请选择区/县',
            trigger: 'change'
          } // receiver_district
        ]
      },
      goods_info: {}, // 商品信息
      goods_info_list: [],
      timer: null,
      selectLoading: false,
      userId: null,
      can_use_foreign_currency: '', // 标识这个店铺是否可以使用外币建单，1为可以使用外币，0为不可以
      oldWarehouse: null,
      oldShop: null,
      sellerAddressList: [],
      radio: 1,
      freightTypeList: [], // 邮寄类型
      defaultAddress: {}, // 默认收货地址选择
      receiveAddressTitle: '新建收货地址',
      activityProgrammeList: [], // 活动列表
      discountInfoList: [], // 消息提示列表
      ruleFormRemark: {
        remark: '' // 备注
      }, // 添加备注
      sumGoodsListData: [
        {
          orderNum: 0,
          sum: 0,
          originSum: 0
        }
      ],
      isDisCountChecked: false, // 是否使用优惠金额
      customerAuditLoading: false,
      submitReviewLoading: false,
      reviewLoading: false,
      addressSearchString: '',
      goods_amount: 0,
      addressRepeatTipsVisible: false,
      isSaveSubmit: 0,
      submitData: {},
      origin_post_cost: 0, // 记录选择的物流对应的运费
      mustHasFilesShopList: [], // 必选附件店铺
      specialShopList: [] // 特殊处理店铺
    }
  },
  computed: {
    _goodsList: function() {
      return this.formdata.goods_list.length
    },
    // 是否是批量导单
    isMultipleOrderImport: function(ctx) {
      //
      return true
    }
  },
  watch: {
    'formdata.exchange_rate': {
      handler(newRate, oldRate) {
        this.formdata.goods_list.forEach((item, i) => {
          // 改变币种，重新计算原币小计
          if (!item.type) {
            // 有type是指最后一行的添加select
            // 汇率改变重新计算原币小计
            const origin_amount = this.formatNumberDot(
              (Number(item.price) * Number(item.num)) /
                this.formdata.exchange_rate
            )
            this.$set(
              this.formdata.goods_list[i],
              'origin_amount',
              origin_amount
            )
            // 汇率改变重新计算折后价
            this.$set(
              this.formdata.goods_list[i],
              'origin_price',
              this.formatNumberDot(
                Number(item.price) / this.formdata.exchange_rate,
                8
              )
            )
            // 计算成交价
            this.$set(
              item,
              'actual_origin_price',
              this.formatNumberDot(
                (Number(item.origin_price) * Number(item.num)) /
                  (Number(item.num) + Number(item.free_num)) /
                  this.formdata.exchange_rate,
                8
              )
            )
          }
        })
        // 汇率改变重新计算应收金额原币
        this.$set(
          this.formdata,
          'origin_paid',
          this.formatNumberDot(
            Number(this.formdata.paid) / this.formdata.exchange_rate
          )
        )
        this.showSum = false
        this.$nextTick(() => {
          // 汇率改变 重新给goods_list赋值来重绘table
          const goodsListArray = []
          this.formdata.goods_list.forEach((goods) => {
            const obj = goods
            goodsListArray.push(obj)
          })
          this.$set(this.formdata, 'goods_list', [])
          this.$set(this.formdata, 'goods_list', goodsListArray)
          // this.formdata.goods_list = goodsListArray;
          this.$nextTick(() => {
            this.$refs.table3.doLayout()
          })
          this.showSum = true
        })
      },
      immediate: true,
      deep: true
    },
    'formdata.warehouse_no': {
      handler(newWarehouse, oldWarehouse) {
        this.oldWarehouse = oldWarehouse
        if (this.formdata.goods_list.length > 0) {
          // this.$confirm('更换仓库会清空所有商品，确定吗?', '提示', {
          //   confirmButtonText: '确定',
          //   cancelButtonText: '取消',
          //   type: 'warning'
          // }).then(() => {
          //   // this.$set(this.formdata, 'warehouse_no', newWarehouse);
          // }).catch(() => {
          //   this.$set(this.formdata, 'warehouse_no', oldWarehouse);
          // });
        }
      }
    },
    'formdata.shop_no': {
      handler(newShop, oldShop) {
        this.oldShop = oldShop
        this.canRequireFiles()
      }
    },
    // 当店铺为fx|线下转账时候  合计金额大于5000  邮寄类型为包邮并且禁用后面金额输入框
    // 小于5000  右击类型为寄付 后面输入框可以更改 logistics_code
    totalAmount: {
      async handler(newShop, oldShop) {
        if (this.specialShopList.includes(this.formdata.shop_no)) {
          await this.getShopLogistics()
          if (this.totalAmount >= 5000) {
            this.formdata.freight_type = '3'
            this.statusType = true
            if (this.logistics_type_list.length >= 0) {
              this.$set(
                this.formdata,
                'logistics_code',
                this.logistics_type_list[0].logistics_code
              )
              this.$set(this.formdata, 'origin_post_cost', 0)
            }
          } else if (this.totalAmount < 5000) {
            this.formdata.freight_type = '2'
            this.$set(
              this.formdata,
              'origin_post_cost',
              this.logistics_type_list[0].freight
            )
            this.$set(
              this.formdata,
              'logistics_code',
              this.logistics_type_list[0].logistics_code
            )
            this.statusType = false
          }
        }
      }
    }
  },
  async created() {
    const { id, type } = this.$route.query
    await this.getInfo()
    id &&
      type > 1 &&
      (await this.getDetail({
        id,
        offset: 0
      }))
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    number_format,
    numberFormat,
    async getInfo() {
      // 获取业务员
      await GetSalesmanUserList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.salesman_user_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询店铺
      await GetFXShopList().then((response) => {
        if (response.data.res_status_code == 0) {
          this.shopNoList = response.data.res_content
          if (this.shopNoList.length > 0) {
            this.$set(this.formdata, 'shop_no', this.shopNoList[0].shop_no) // 默认线下转账
            this.handleChangeShop(0) // 获取对应仓库
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 订单类型
      await GetBaseDataByCodetype({
        codetype: 'manual_trade_type'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          const res_content = res.data.res_content
          this.orderTypeList = res_content
          this.$nextTick(() => {
            res_content.length > 0 &&
              this.$set(
                this.formdata,
                'trade_type',
                this.orderTypeList[0].value
              ) // 默认线下转账
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 查询省
      await GetRegionList({
        parent_id: '1'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 币种
      await GetBaseDataByCodetype({
        codetype: 'currency'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.currency_code_list = res.data.res_content
          this.$set(
            this.formdata,
            'currency_code',
            this.currency_code_list[0].value
          ) // 默认选人民币
          this.$set(this.formdata, 'exchange_rate', 1) // 默认汇率1
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 邮寄类型
      await GetBaseDataByCodetype({
        codetype: 'freight_type'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.freightTypeList = res.data.res_content
          // if(this.totalAmount){

          // }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }),
      // 必选附件的店铺
      await GetBaseDataByCodetype({
        codetype: 'FxOrderFileCheckShop'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.mustHasFilesShopList = res.data.res_content
          this.canRequireFiles()
          // if(this.totalAmount){

          // }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }),
      // 获取类似709前端处理店铺
      await GetBaseDataByCodetype({
        codetype: 'fx_special_shop'
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.specialShopList = res.data.res_content.map(
            (item) => item.value
          )
          // console.log(11, this.specialShopList)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取详情
     * @param {type}
     * @return {type}
     */
    async getDetail(el) {
      // await this.getInfo();
      await GetOrderDetail({
        id: el.id,
        offset: 0
      }).then(async(response) => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content

          this.formdata = response.data.res_content
          ;+this.flag === 4 && this.$set(this.formdata, 'file_list', []) // 如果是复制 清空文件
          // this.formdata.trade_no = el.trade_no;
          await this.handleChangeShop(1) // 获取对应仓库
          this.$set(this.formdata, 'trade_type', res_content.trade_type + '')
          this.$set(
            this.formdata,
            'freight_type',
            res_content.freight_type + ''
          )
          this.$set(
            this.formdata,
            'logistics_code',
            res_content.logistics_code + ''
          )
          this.$emit('childByValue', this.formdata)

          // this.formdata.goods_list.push({type: 'create'}); // 最后一条数据是增加商品select
          // 获取店铺是否有汇率
          const machine = this.machinetypes() || {}
          this.can_use_foreign_currency =
            machine.can_use_foreign_currency || '0'
          // 初始化商品数据 商品和赠品分别放入array
          this.goodsNoList = []
          this.activityProgrammeList = []
          this.freebieNoList = []
          this.formdata.goods_list.forEach((item) => {
            item.is_gift > 0
              ? this.freebieNoList.push(item.goods_no)
              : this.goodsNoList.push(item.goods_no)
            if (!item.type) {
              item.amount = this.formatNumberDot(
                Number(item.price) * Number(item.num)
              ) // 小计RMB
              // item.amount = (Number(item.actual_price)*Number(item.num)).toFixed(2); // 小计RMB
              this.$set(
                item,
                'origin_price',
                this.noJoinNumberFormat(
                  item.price / this.formdata.exchange_rate
                )
              )
              if (this.formdata.exchange_rate) {
                item.origin_amount = this.formatNumberDot(
                  Number(item.origin_price) * Number(item.num)
                )
              } // 小计原币
              // if(this.formdata.exchange_rate) item.origin_amount = ((Number(item.actual_price)*Number(item.num))/this.formdata.exchange_rate).toFixed(2); // 小计原币
            }
            // if(item.is_gift>0) {
            //   // item.amount = (Number(item.price)*Number(item.num)).toFixed(2);
            //   item.actual_price = 0;
            //   item.origin_amount = 0;
            // }
          })
          this.getActivityProgramme()
          if (this.formdata.exchange_rate) {
            this.$set(
              this.formdata,
              'origin_post_cost',
              this.formdata.origin_post_cost
            )
            this.formdata.origin_discount && (this.isDisCountChecked = true)
            this.$set(
              this.formdata,
              'origin_discount',
              this.formdata.origin_discount
            )
          }
          this.$set(this.formdata, 'origin_paid', this.formdata.origin_paid)
          this.formdata.total_gross_weight > 0 &&
            this.$set(
              this.formdata,
              'total_gross_weight',
              this.formatNumberDot(this.formdata.total_gross_weight, 4)
            )
          this.showSum = true

          await this.getShopLogistics()
          if (this.formdata.client_order) {
            this.$set(
              this.formdata,
              'logistics_code',
              this.logistics_type_list[0].logistics_code
            )
            this.$set(
              this.formdata,
              'origin_post_cost',
              this.logistics_type_list[0].freight
            )
          }
          this.$emit('closeLoading', true) // 关闭详情loading
          this.$nextTick(() => {
            this.$refs.table3.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取快递信息
    async getShopLogistics() {
      const query = {}
      console.log('this.formdata', this.formdata)
      const formdata = Object.assign({}, this.formdata)
      this.$set(query, 'shop_no', this.formdata.shop_no)
      this.$set(query, 'warehouse_no', this.formdata.warehouse_no)
      this.$set(query, 'province', this.formdata.receiver_province)
      this.$set(query, 'city', this.formdata.receiver_city)
      !this.formdata.client_order &&
        this.$set(query, 'freight_type', this.formdata.freight_type)
      this.$set(
        query,
        'client_order',
        this.formdata.client_order ? this.formdata.client_order : ''
      )
      this.$set(
        query,
        'order_id',
        this.formdata.client_order ? this.formdata.order_id : ''
      )
      this.$set(
        query,
        'erpa_manual_trade_goodlist_tbl',
        this.formdata.goods_list
      )

      const fnMethod = this.formdata.client_order
        ? khOrderGetAllLogisticsFreight
        : GetAllLogisticsFreight
      await fnMethod(query).then((res) => {
        if (res.data.res_status_code == 0) {
          this.logistics_type_list = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取汇率
    getCurrencyRate() {
      GetCurrencyFinanceRate({
        currency_code: this.formdata.currency_code
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          const exchange_rate = res.data.res_content
          if (exchange_rate == 0) {
            this.$set(this.formdata, 'exchange_rate', 1)
          } else {
            this.$set(this.formdata, 'exchange_rate', res.data.res_content)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 模糊搜索调用接口
    getTableList() {
      this.listLoading = true
      // 如果是小程序，模糊搜索的接口不一样
      if (this.formdata.shop_no == 131) {
        GetMiniMallCustomerByBuyerNick({
          ...this.clientListQuery,
          shop_no: this.formdata.shop_no
        }).then((response) => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.clientDataList = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        // 不是小程序
        GetFXArchiveByBuyerNick({
          ...this.clientListQuery,
          shop_no: this.formdata.shop_no
        }).then((response) => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            this.clientDataList = response.data.res_content.data_list
            this.total = response.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.clientListQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.clientListQuery.direction = 'asc'
      } else {
        this.clientListQuery.direction = ''
      }
      this.clientListQuery.order_by = prop
      this.getTableList()
    },
    // 模糊搜索
    handleGetTableList() {
      this.$set(this.clientListQuery, 'key', this.formdata.buyer_nick)
      if (!this.formdata.shop_no) {
        return this.$message({
          type: 'error',
          message: '请先选择店铺再进行搜索'
        })
      }
      this.dialogVisibleClient = true
      this.getTableList()
    },
    // 双击客商信息表格填充信息
    async handleDblclick(row, event, column) {
      this.$refs['ruleForm'].clearValidate()
      const content = row
      // 如果没有客户信息，提示跳转页面
      if (!content.company_name && this.formdata.shop_no != 131) {
        return this.$confirm(
          '此客户没有完善客户主体，请至分销平台一览内补充客户主体信息！',
          '提示',
          {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          }
        )
          .then(() => {
            this.dialogVisibleClient = false
            this.$router.push({
              name: 'sellerList',
              query: {
                t: +new Date()
              }
            })
          })
          .catch(() => {})
      }
      // 如果是小程序，多传一个userid
      if (this.formdata.shop_no == 131) {
        this.formdata.minimall_user_id = content.minimall_user_id
      }
      this.$set(
        this.formdata,
        'buyer_nick',
        content.buyer_nick == null ? '' : content.buyer_nick
      ) // 网名
      this.$set(
        this.formdata,
        'company_name',
        content.company_name == null ? '' : content.company_name
      ) // 客商
      this.$set(
        this.formdata,
        'company_code',
        content.company_code == null ? '' : content.company_code
      ) // 客商code
      this.$set(
        this.formdata,
        'customer_id',
        content.customer_id == null ? '' : content.customer_id
      ) // 客户id
      // this.$set(this.formdata, 'receiver_address', content.receiver_address == null ? "" : content.receiver_address);// 收件人信息
      this.$set(
        this.formdata,
        'receiver_name',
        content.receiver_name == null ? '' : content.receiver_name
      ) // 收件人姓名
      this.$set(
        this.formdata,
        'receiver_mobile',
        content.receiver_mobile == null ? '' : content.receiver_mobile
      ) // 收件人电话
      this.$set(
        this.formdata,
        'receiver_province',
        content.receiver_province == null ? '' : content.receiver_province
      ) // 收件人地址 省
      // 获取市
      await this.changeProvince()
      this.$set(
        this.formdata,
        'receiver_city',
        content.receiver_city == null ? '' : content.receiver_city
      ) // 收件人地址 市
      // 获取县
      await this.changeCity()
      this.$set(
        this.formdata,
        'receiver_district',
        content.receiver_district == null ? '' : content.receiver_district
      ) // 收件人地址 区
      this.$set(this.formdata, 'receiver_address', content.receiver_address) // 详细地址
      this.$set(
        this.formdata,
        'receiver_zip',
        content.receiver_zip == null ? '' : content.receiver_zip
      ) // 邮编
      this.dialogVisibleClient = false
    },
    // 自动解析按钮
    async handleReceiverBlur() {
      const content = this.smartParse(
        this.editAdressFormdata.identification_address
      )
      let province = content.province
      switch (province) {
      case '上海市':
        province = '上海'
        break
      case '北京市':
        province = '北京'
        break
      case '天津市':
        province = '天津'
        break
      case '重庆市':
        province = '重庆'
        break
      default:
        break
      }
      if (!province) {
        return
      }
      const province_id = this.provinceList.filter(
        (item) => item.region_name === province
      )[0].region_id
      // 获取市
      let city_id = null
      await GetRegionList({
        parent_id: province_id
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.cityList = response.data.res_content
          const city = content.city
          city_id = city
            ? this.cityList.filter((item) => item.region_name === city)[0]
              .region_id
            : this.cityList[0].region_id
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetRegionList({
        parent_id: city_id
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content
          const county = content.county
          const county_id = county
            ? this.countyList.filter((item) => item.region_name === county)[0]
              .region_id
            : this.countyList[0].region_id
          this.$set(this.editAdressFormdata, 'receive_person', content.name)
          this.$set(this.editAdressFormdata, 'phone_number', content.phone)
          this.$set(this.editAdressFormdata, 'province_id', province_id)
          this.$set(this.editAdressFormdata, 'city_id', city_id)
          this.$set(this.editAdressFormdata, 'county_id', county_id)
          this.$set(this.editAdressFormdata, 'detail_address', content.address)
          this.$set(this.editAdressFormdata, 'receiver_zip', content.zipCode)
          this.$refs['editAdressRuleForm'].clearValidate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取省列表
     * @param {type}
     * @return {type}
     */
    getProvinceList() {
      // 查询省
      GetRegionList({
        parent_id: '1'
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 选择省
    changeProvince() {
      this.getProvinceCity()
      this.$set(this.editAdressFormdata, 'city_id', '')
      this.$set(this.editAdressFormdata, 'county_id', '')
      this.$nextTick(() => {
        this.$refs['editAdressRuleForm'].clearValidate()
      })
    },
    /**
     * @description: 省改后 获取市等操作
     * @param {*}
     * @return {*}
     */
    getProvinceCity() {
      this.editAdressFormdata.receiver_city = ''
      this.editAdressFormdata.receiver_district = ''
      if (!this.editAdressFormdata.province_id) return

      GetRegionList({
        parent_id: this.editAdressFormdata.province_id
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.cityList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 选择市
    changeCity() {
      this.getCityCountry()
      this.$set(this.editAdressFormdata, 'county_id', '')
      this.$nextTick(() => {
        this.$refs['editAdressRuleForm'].clearValidate()
      })
    },
    /**
     * @description: 获取市 区县相关
     * @param {*}
     * @return {*}
     */
    getCityCountry() {
      this.editAdressFormdata.receiver_district = ''
      if (!this.editAdressFormdata.city_id) return

      GetRegionList({
        parent_id: this.editAdressFormdata.city_id
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          this.countyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取收货人地址
    handleEditAdress() {
      if (!this.formdata.customer_id) {
        this.$message({
          message: '请先选择客户网名',
          type: 'warning'
        })
        return
      }
      this.dialogVisibleChooseAdress = true
      //   this.$nextTick(() => {
      //   this.editAdressFormdata = Object.assign({}, {});
      //   this.$set(this.editAdressFormdata, 'receiver_name', this.formdata.receiver_name);
      //   this.$set(this.editAdressFormdata, 'receiver_mobile', this.formdata.receiver_mobile);
      //   this.$set(this.editAdressFormdata, 'receiver_province', this.formdata.receiver_province);
      //   this.$set(this.editAdressFormdata, 'receiver_city', this.formdata.receiver_city);
      //   this.$set(this.editAdressFormdata, 'receiver_district', this.formdata.receiver_district);
      //   this.$set(this.editAdressFormdata, 'receiver_address', this.formdata.receiver_address);
      //   this.$set(this.editAdressFormdata, 'receiver_zip', this.formdata.receiver_zip);
      //   this.$refs["editAdressRuleForm"].resetFields();
      // })
      this.handleFilter()
    },
    /**
     * @description: 修改收货人地址提交
     * @param id {type} 地址id
     * @return {type}
     */
    submitEditAdress() {
      this.$refs['editAdressRuleForm'].validate((valid) => {
        if (valid) {
          // this.$set(this.formdata, 'receiver_name', this.editAdressFormdata.receiver_name);
          // this.$set(this.formdata, 'receiver_mobile', this.editAdressFormdata.receiver_mobile);
          // this.$set(this.formdata, 'receiver_province', this.editAdressFormdata.receiver_province);
          // this.$set(this.formdata, 'receiver_city', this.editAdressFormdata.receiver_city);
          // this.$set(this.formdata, 'receiver_district', this.editAdressFormdata.receiver_district);
          // this.$set(this.formdata, 'receiver_address', this.editAdressFormdata.receiver_address);
          // this.$set(this.formdata, 'receiver_zip', this.editAdressFormdata.receiver_zip);
          if (this.editAdressFormdata['id']) {
            this.updateSellerAddress(this.editAdressFormdata['id']) // 编辑
          } else {
            this.addSellerAddress() // 新增
          }
        } else {
          return false
        }
      })
    },
    machinetypes() {
      return this.shopNoList.find((mach) => {
        return mach.shop_no == this.formdata.shop_no
      })
    },
    getWarehouse(shop_no) {
      this.warehouseNoList = []
      GetFXWarehouseList({
        shop_no: shop_no
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          // 仓库
          this.warehouseNoList = content
          this.$set(
            this.formdata,
            'warehouse_no',
            this.formdata.warehouse_no || this.warehouseNoList[0].warehouse_no
          ) // 默认选中仓库第一项
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 选择店铺查询仓库/配送方式/发货条件
    handleChangeShop(type) {
      // this.canRequireFiles()
      // 如果已经选了商品切换仓库给提示 点击确定清空商品
      if (this.shopNoList.length > 1 && type <= 0) {
        // 有商品提示 没商品直接切换
        if (this.formdata.goods_list.length > 0) {
          this.$confirm('更换仓库会清空所有商品，确定吗?', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              // 判断店铺是否有外币
              this.changeShopCb()
            })
            .catch(() => {
              this.$set(this.formdata, 'shop_no', this.oldShop)
              this.$refs['shopselect'].blur()
            })
        } else {
          this.changeShopCb()
        }
        this.$set(this.formdata, 'file_list', []) // 切换店铺清空文件
      } else {
        // 判断店铺是否有外币
        const machine = this.machinetypes() || {}
        this.can_use_foreign_currency = machine.can_use_foreign_currency || '0'
        this.$nextTick(() => {
          this.$refs.table3.doLayout()
          this.$refs['ruleForm'].clearValidate()
        })

        this.$set(this.formdata, 'logistics_type', '')
        this.$set(this.formdata, 'logistics_code', '')
        // 根据店铺查询仓库
        this.getWarehouse(this.formdata.shop_no)
        // 选择FX|香港芳星（一级代理）店铺时币种默认为【港币】
      }
      // this.$set(this.formdata, 'file_list', []) // 切换店铺清空文件
    },
    /**
     * @description: 是否需要上传附件 根据店铺确定附件是否是必传的
     * @param {*}
     * @return {*}
     */
    canRequireFiles() {
      console.log('mustHasFilesShopList', this.mustHasFilesShopList)
      const mustHasFilesShopNoList = this.mustHasFilesShopList.map(
        (item) => item.value
      )
      console.log('mustHasFilesShopNoList', mustHasFilesShopNoList)
      console.log('this.formdata.shop_no', this.formdata.shop_no)
      console.log(
        'this.mustHasFilesShopList.includes(this.formdata.shop_no)',
        mustHasFilesShopNoList.includes(this.formdata.shop_no)
      )
      if (mustHasFilesShopNoList.includes(this.formdata.shop_no)) {
        this.$set(this.rules, 'file_list', [
          {
            required: true,
            message: '请上传文件',
            trigger: 'change'
          }
        ])
        console.log('this.rules', this.rules)
      } else {
        this.$set(this.rules, 'file_list', [])
      }
    },
    /**
     * @description: 店铺修改后的更新数据操作
     * @param {*}
     * @return {*}
     */
    changeShopCb() {
      // 判断店铺是否有外币
      const machine = this.machinetypes()
      this.can_use_foreign_currency = machine.can_use_foreign_currency
      this.$set(this.formdata, 'warehouse_no', '')
      this.$set(this.formdata, 'logistics_type', '')
      this.$set(this.formdata, 'logistics_code', '')
      // 根据店铺查询仓库
      this.getWarehouse(this.formdata.shop_no)
      // 选择FX|香港芳星（一级代理）店铺时币种默认为【港币】
      if (this.formdata.shop_no == '028') {
        this.$set(this.formdata, 'currency_code', 'HKD')
      }
      this.$set(this.formdata, 'goods_list', [])
      this.goodsNoList = []
      this.freebieNoList = []
      this.activityProgrammeList = []
      this.isDisCountChecked = false
      this.$set(this.formdata, 'discount', 0)
      this.$set(this.formdata, 'paid', '')
      this.$set(this.formdata, 'origin_paid', '')
      this.$nextTick(() => {
        this.$refs.table3.doLayout()
        this.$refs['shopselect'].blur()
        this.$refs['ruleForm'].clearValidate()
      })
    },
    handleChangeWarehouse() {
      if (
        this.formdata.goods_list.length > 0 &&
        this.warehouseNoList.length > 1
      ) {
        this.$confirm('更换仓库会清空所有商品，确定吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.$set(this.formdata, 'goods_list', [])
            this.goodsNoList = []
            this.activityProgrammeList = []
            this.freebieNoList = []
            this.$refs['warehouseselect'].blur()
            this.isDisCountChecked = false
            this.$set(this.formdata, 'discount', 0)
            this.$set(this.formdata, 'paid', '')
            this.$set(this.formdata, 'origin_paid', '')
          })
          .catch(() => {
            this.$set(this.formdata, 'warehouse_no', this.oldWarehouse)
            this.$refs['warehouseselect'].blur()
          })
      }
    },
    // select获取商品
    remoteMethod(query) {
      if (query !== '') {
        const formdata = {
          page_size: 200,
          page_no: 1,
          search_key: query,
          warehouse_no: this.formdata.warehouse_no,
          shop_no: this.formdata.shop_no,
          seller_id: this.formdata.customer_id
        }
        if (!this.formdata.warehouse_no) {
          this.goods_info_list = []
          return this.$message({
            type: 'error',
            message: '请先选择仓库'
          })
        }
        this.selectLoading = true
        if (this.timer) clearTimeout(this.timer)
        this.timer = setTimeout(() => {
          if (this.formdata.shop_no == 131) {
            // 小程序商品
            GetMiniMallGoodsList(formdata).then((response) => {
              if (response.data.res_status_code == 0) {
                this.selectLoading = false
                this.goods_info_list = response.data.res_content.data_list
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            // 其他渠道商品
            GetFXGoodsList(formdata).then((response) => {
              if (response.data.res_status_code == 0) {
                this.selectLoading = false
                this.goods_info_list = response.data.res_content.data_list
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        }, 600)
      } else {
        this.goods_info_list = []
      }
    },
    // select选择商品
    handleonSelectedGoods(item) {
      const HasShopList = this.formdata.goods_list
      const shopList = this.goodsNoList
      if (item == '') return
      this.$set(item, 'num', 1) // 默认商品数量
      this.$set(item, 'free_num', 0) // 默认商品数量
      this.$set(item, 'price', this.formatNumberDot(item.wholesale_price, 8)) // 默认折后价==批发价
      this.$set(
        item,
        'origin_price',
        this.noJoinNumberFormat(
          item.wholesale_price / this.formdata.exchange_rate,
          8
        )
      ) // 折后价原币
      this.$set(
        item,
        'amount',
        this.formatNumberDot(Number(item.price) * Number(item.num))
      ) // 默认计算合计
      if (this.formdata.exchange_rate) {
        item.origin_amount = this.formatNumberDot(
          (Number(item.price) * Number(item.num)) / this.formdata.exchange_rate
        )
      } else {
        item.origin_amount = 0
      }

      if (shopList.indexOf(item.goods_no) < 0) {
        HasShopList.splice(this.formdata.goods_list.length - 1, 0, item)
        shopList.push(item.goods_no)
        this.$set(this.formdata, 'goods_list', HasShopList)
        this.goodsNoList = shopList
        this.onScrollTopToBottom(this)
        this.goods_info = {}
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入订单'
        })
      }
    },
    // 获取商品清单
    getGoodsList() {
      this.listLoading2 = true
      this.listQuery2.warehouse_no = this.formdata.warehouse_no
      if (this.formdata.shop_no == 131) {
        // 小程序商品
        GetMiniMallGoodsList(this.listQuery2).then((response) => {
          this.listLoading2 = false
          if (response.data.res_status_code == 0) {
            const data_list = response.data.res_content.data_list
            this.productDataList = data_list.map((item) => {
              if (this.goodsNoList.indexOf(item.goods_no) < 0) {
                item['isNotAllowChoose'] = false
              } else {
                item['isNotAllowChoose'] = true
              }
              return item
            })

            this.total2 = response.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        // 其他渠道商品
        GetFXGoodsList(this.listQuery2).then((response) => {
          this.listLoading2 = false
          if (response.data.res_status_code == 0) {
            const data_list = response.data.res_content.data_list
            this.productDataList = data_list.map((item) => {
              if (this.goodsNoList.indexOf(item.goods_no) < 0) {
                item['isNotAllowChoose'] = false
              } else {
                item['isNotAllowChoose'] = true
              }
              return item
            })
            this.total2 = response.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    // 获取赠品清单
    getFreebieList() {
      this.listFreebieLoading = true
      this.listFreebieQuery.warehouse_no = this.formdata.warehouse_no
      GetFXGoodsList(this.listFreebieQuery).then((response) => {
        this.listFreebieLoading = false
        if (response.data.res_status_code == 0) {
          // this.freebieDataList = response.data.res_content.data_list;
          const data_list = response.data.res_content.data_list
          this.freebieDataList = data_list.map((item) => {
            if (this.freebieNoList.indexOf(item.goods_no) < 0) {
              item['isNotAllowChoose'] = false
            } else {
              item['isNotAllowChoose'] = true
            }

            return item
          })

          this.total2 = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 添加单品
    handleAddProduct() {
      this.dialogVisibleProduct = true
      this.multipleSelection = []
      this.listQuery2 = {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        shop_no: this.formdata.shop_no,
        seller_id: this.formdata.customer_id,
        warehouse_no: this.formdata.warehouse_no,
        is_giftGoods: 0
      }
      this.getGoodsList()
    },
    // 添加赠品
    handleAddFreebie() {
      this.dialogVisibleFreebie = true
      this.multipleFreebieSelection = []
      this.listFreebieQuery = {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        shop_no: this.formdata.shop_no,
        seller_id: this.formdata.customer_id,
        warehouse_no: this.formdata.warehouse_no,
        is_giftGoods: 1
      }
      this.getFreebieList()
    },
    // 导入商品清单
    handleImportProduct() {
      this.uploadFormdata.file_path = ''
      this.dialogUploadVisible = true
    },
    // 导入商品清单
    changeFile1(i) {
      this.uploadFormdata.file_path = i
    },
    // 上传打款截图
    changeFile(i) {
      this.formdata.pay_image_url = i
    },
    /**
     * @description: 上传文件附件
     * @param {*} arr
     * @return {*}
     */
    changeFileList(arr) {
      this.$set(this.formdata, 'file_list', arr)
    },
    onScrollTopToBottom(self) {
      const ele = self.$refs.table3.bodyWrapper
      this.$nextTick(() => {
        // ele.scrollIntoView({alignToTop: false});
        ele.scrollTop = ele.scrollHeight
      })
    },
    // 选择商品清单 多选单品
    // 多选单品
    handleAddPurchase(index, item) {
      const HasShopList = this.formdata.goods_list // 已选择商品清单list
      const shopList = this.goodsNoList // 选择商品清单list的goods_no
      this.$set(item, 'num', 1) // 默认商品数量
      this.$set(item, 'free_num', 0)
      this.$set(item, 'price', this.formatNumberDot(item.wholesale_price, 8)) // 默认折后价==批发价
      this.$set(item, 'total_gross_weight', item.gross_weight) //
      this.$set(
        item,
        'origin_price',
        this.noJoinNumberFormat(
          item.wholesale_price / this.formdata.exchange_rate,
          8
        )
      )
      this.$set(item, 'is_gift', 0)
      item.isNotAllowChoose = false
      if (shopList.indexOf(item.goods_no) < 0) {
        item.isNotAllowChoose = true
        HasShopList.splice(this.formdata.goods_list.length, 0, item)
        shopList.push(item.goods_no)
        this.$set(this.formdata, 'goods_list', HasShopList)
        this.$set(
          item,
          'amount',
          this.formatNumberDot(Number(item.price) * Number(item.num))
        ) // 默认计算RMB合计
        // 成交价= 销售价
        this.$set(item, 'actual_price', item.wholesale_price)
        this.$set(
          item,
          'actual_origin_price',
          this.formatNumberDot(
            Number(item.wholesale_price) / this.formdata.exchange_rate
          )
        )

        if (this.formdata.exchange_rate) {
          item.origin_amount = this.formatNumberDot(
            (Number(item.price) * Number(item.num)) /
              this.formdata.exchange_rate
          )
        } else {
          item.origin_amount = 0
        } // 默认计算 外币合计

        this.getActivityProgramme()
        // this.$set(item, "amount", (Number(item.price)*Number(item.num)).toFixed(2)); // 默认计算RMB合计

        // // 成交价= 销售价
        // this.$set(item, "actual_price", item.wholesale_price);
        // this.$set(item, "actual_origin_price", ((Number(item.wholesale_price))/this.formdata.exchange_rate).toFixed(2));

        // if(this.formdata.exchange_rate){
        //   item.origin_amount = ((Number(item.price)*Number(item.num))/this.formdata.exchange_rate).toFixed(2);
        // }else {
        //   item.origin_amount = 0;
        // }// 默认计算 外币合计
        this.goodsNoList = shopList
        this.onScrollTopToBottom(this)
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入订单'
        })
      }
    },
    // 赠品加入购物车
    handleAddFreebiePurchase(index, item) {
      const HasShopList = this.formdata.goods_list
      const freebieList = this.freebieNoList
      item.isNotAllowChoose = false
      if (freebieList.indexOf(item.goods_no) < 0) {
        item.isNotAllowChoose = true
        this.$set(item, 'num', 1) // 默认商品数量
        // this.$set(item, "price", 0);
        item['price'] = this.formatNumberDot(item['wholesale_price'], 8) // 赠品销售价赋值给活动价
        item['origin_price'] = this.noJoinNumberFormat(
          item['wholesale_price'] / this.formdata.exchange_rate,
          8
        ) // 赠品销售价赋值给活动价
        this.$set(item, 'total_gross_weight', item.gross_weight) //
        this.$set(item, 'is_gift', 1)

        HasShopList.splice(this.formdata.goods_list.length, 0, item)
        this.$set(
          item,
          'amount',
          this.formatNumberDot(Number(item.price) * Number(item.num))
        ) // 默认计算RMB合计 配货逻辑更改
        this.$set(
          item,
          'origin_amount',
          this.formatNumberDot(Number(item.origin_price) * Number(item.num))
        ) // 默认计算RMB合计 配货逻辑更改(原币)
        freebieList.push(item.goods_no)
        this.$set(this.formdata, 'goods_list', HasShopList)
        // this.$set(item, "amount", 0); // 默认计算RMB合计

        this.freebieNoList = freebieList
        this.onScrollTopToBottom(this)
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入订单'
        })
      }
    },
    // 去下单
    handleCreateNewProduct() {
      // let sum = 0;
      this.formdata.goods_list.forEach((item) => {
        // item['total_gross_weight'] = item['gross_weight'];
        // sum+= (+item['total_gross_weight']);
        this.$nextTick(() => {
          this.showSum = true
        })
      })
      // this.$set(this.formdata, 'total_gross_weight', number_format(sum, 4, '.', ''));
      this.$set(this.formdata, 'goods_list', this.formdata.goods_list)
      this.clearLogisticsCode()
      this.getActivityProgramme()
      this.dialogVisibleProduct = false
      this.$nextTick(() => {
        this.$refs.table3.doLayout()
      })
    },
    // 赠品去下单
    handleCreateNewFreebie() {
      const sum = 0
      this.formdata.goods_list.forEach((item) => {
        if (item['is_gift'] > 0) {
          item['price'] = this.formatNumberDot(item['wholesale_price'], 8)
          item['goods_activity_price'] = item['wholesale_price']
        }

        this.$nextTick(() => {
          this.showSum = true
        })
      })
      // this.$set(this.formdata, 'total_gross_weight', number_format(sum, 4, '.', ''));
      this.$set(this.formdata, 'goods_list', this.formdata.goods_list)
      this.clearLogisticsCode()
      this.dialogVisibleFreebie = false
      this.$nextTick(() => {
        this.$refs.table3.doLayout()
      })
    },
    // 提交导入商品清单
    submitFile() {
      this.$refs['send'].validate((valid) => {
        if (valid) {
          this.uploadFormdata.warehouse_no = this.formdata.warehouse_no
          this.uploadFormdata.shop_no = this.formdata.shop_no
          this.uploadFormdata.seller_id = this.formdata.customer_id
          ImportGoodsDetail(this.uploadFormdata).then((response) => {
            if (response.data.res_status_code == '0') {
              this.blackList = Object.assign({}, {})
              this.formdata.goods_list =
                response.data.res_content.response_data_list
              this.no_found_list = response.data.res_content.no_found_list
              this.not_set_activity_list =
                response.data.res_content.not_set_activity_list
              this.importData()
            } else if (response.data.res_status_code == '-10010') {
              this.blackList = response.data.res_content.blackList
              this.formdata.goods_list =
                response.data.res_content.response_data_list
              this.no_found_list = response.data.res_content.no_found_list
              this.not_set_activity_list =
                response.data.res_content.not_set_activity_list
              this.importData()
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
    // 导入商品为0与-10010时，数据处理 并打开提示弹窗
    importData() {
      this.$message({
        type: 'success',
        message: '导入成功'
      })
      this.goodsNoList = [] // 商品no
      this.activityProgrammeList = []
      this.freebieNoList = [] // 赠品no
      // 导入的商品。默认小计/小计原币/成交价/赠品
      this.formdata.goods_list.forEach((item, index) => {
        item.amount = null
        item.origin_amount = null
        item.actual_price = 0
        item.free_num = 0
        if (item.is_gift == 1) {
          this.freebieNoList.push(item.goods_no)
        } else {
          item.uneditactualPrice = item.price
          this.$set(
            item,
            'origin_price',
            this.noJoinNumberFormat(item.price / this.formdata.exchange_rate, 8)
          )
          this.$set(
            item,
            'amount',
            this.formatNumberDot(Number(item.price) * Number(item.num))
          ) // 默认计算RMB合计
          this.$set(item, 'is_gift', 0)
          // 成交价= 销售价
          this.$set(item, 'actual_price', item.price)
          if (this.formdata.exchange_rate) {
            item.origin_amount = this.formatNumberDot(
              (Number(item.price) * Number(item.num)) /
                this.formdata.exchange_rate
            )
          } else {
            item.origin_amount = 0
          } // 默认计算 外币合计
          this.calcTotalMoney(index, item) // 触发计算合计
          this.goodsNoList.push(item.goods_no)
        }
      })
      this.clearLogisticsCode()
      this.dialogUploadVisible = false
      this.onScrollTopToBottom(this)
      if (
        this.blackList.length > 0 ||
        this.no_found_list.length > 0 ||
        this.not_set_activity_list.length > 0
      ) {
        this.dialogDetailVisible = true
      }
    },

    // 删除商品清单
    handleDeleteProduct(index, item) {
      const HasShopList = this.formdata.goods_list
      const shopList = this.goodsNoList
      const freebieList = this.freebieNoList
      if (item.is_gift == 1) {
        const _index = freebieList.indexOf(item.goods_no)
        freebieList.splice(_index, 1)
      } else {
        const _index = shopList.indexOf(item.goods_no)
        shopList.splice(_index, 1)
      }
      HasShopList.splice(index, 1)
      this.$set(this.formdata, 'goods_list', HasShopList)
      this.goodsNoList = shopList
      this.freebieList = freebieList
      this.goods_info = {}
      this.getActivityProgramme()
    },
    // 手动搜索单品
    handleGetGoodsListFilter() {
      this.listQuery2.page_no = 1
      this.getGoodsList()
    },
    // 手动搜索赠品
    handleGetFreebieListFilter() {
      this.listFreebieQuery.page_no = 1
      this.getFreebieList()
    },
    checkNumberFloat(index, row, value, key) {
      if (!value) {
        value = 0
      }
      value = value.toString()
      // 去掉数字和.以外的内容
      value = value.replace(/[^\d.]/g, '')
      // 不允许.开头
      value = value.replace(/^\./g, '')
      // 去掉连续的.
      value = value.replace(/\.{2,}/g, '.')
      // 只允许一个点，第一个会匹配到第一个点，第二个会匹配到剩余的点
      // 因为是输入框，最多会呈现到‘1.23.’这种方式
      // 注意第一个点是字符串方式匹配，第二个是正则匹配
      value = value
        .replace('.', '$#$')
        .replace(/\./g, '')
        .replace('$#$', '.')
      // 两位小数，‘\.(\d\d)’匹配到两位数
      value = value.replace(/^(\-)*(\d+)\.(\d\d\d\d\d\d\d\d).*$/, '$1$2.$3')
      this.$nextTick(() => {
        this.$set(this.formdata.goods_list[index], key, parseFloat(value))
      })
      // return parseFloat(value);
    },
    checkExchangeRate(value) {
      if (!value) {
        value = '1'
      }
      if (value <= 0) {
        value = '1'
      }
      value += ''
      value = value.replace(/[^\d.]/g, '')
      value = value.replace(/^\./g, '')
      value = value.replace(/\.{2,}/g, '.')
      value = value
        .replace('.', '$#$')
        .replace(/\./g, '')
        .replace('$#$', '.')
      return parseFloat(value)
    },
    // 修改商品数量
    calcTotalMoney(index, row) {
      this.showSum = false
      this.$nextTick(() => {
        const formdata = Object.assign({}, this.formdata)
        if (!row.price) {
          this.$set(formdata.goods_list[index], 'price', 0)
        }
        if (!row.num) {
          this.$set(formdata.goods_list[index], 'num', 1)
        }
        if (!row.free_num) {
          this.$set(formdata.goods_list[index], 'free_num', 0)
        }
        // this.calcActualPrice(index, row);
        this.showSum = true
        // 毛重 毛重小计
        const grossTotalWeight = Number(row.num) * Number(row.weight)
        this.$set(
          formdata.goods_list[index],
          'total_gross_weight',
          grossTotalWeight
        )
        this.$set(formdata, 'total_gross_weight', grossTotalWeight)
        // 每次数量变动的时候 请求后台获取最新的优惠
        if (this.specialShopList.includes(formdata.shop_no)) {
          const amount = this.formatNumberDot(
            Number(row.num) *
              Number(row.is_satisfy > 0 ? row.goods_activity_price : row.price)
          )
          this.$set(formdata.goods_list[index], 'amount', amount)
          if (formdata.exchange_rate) {
            // 折后价原币
            const curGoods = formdata.goods_list[index]
            const _price =
              curGoods.is_satisfy > 0
                ? curGoods.goods_activity_price
                : curGoods.price
            this.$set(
              formdata.goods_list[index],
              'origin_price',
              this.noJoinNumberFormat(_price / formdata.exchange_rate, 8)
            )
            // 小计原币
            this.$set(
              formdata.goods_list[index],
              'origin_amount',
              this.formatNumberDot(amount / formdata.exchange_rate)
            )
          } else {
            this.$set(formdata.goods_list[index], 'origin_amount', 0)
          }
          this.$set(this.formdata, 'goods_list', formdata['goods_list'])
          this.getActivityProgramme()
        } else {
          const amount = this.formatNumberDot(
            Number(row.num) * Number(row.price)
          )
          this.$set(formdata.goods_list[index], 'amount', amount)
          if (formdata.exchange_rate) {
            // 销售价
            // this.$set(this.formdata.goods_list[index], "price", (this.formdata.goods_list[index].origin_price*this.formdata.exchange_rate).toFixed(2));

            this.$set(
              formdata.goods_list[index],
              'origin_price',
              this.noJoinNumberFormat(
                formdata.goods_list[index].price / formdata.exchange_rate,
                8
              )
            )
            // 小计原币
            this.$set(
              formdata.goods_list[index],
              'origin_amount',
              this.formatNumberDot(amount / formdata.exchange_rate)
            )
          } else {
            this.$set(formdata.goods_list[index], 'origin_amount', 0)
          }
          this.formdata = formdata
          this.handlecalcAmount()
        }
        // debounce(this.getActivityProgramme(),1000);
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    calcTotalOriginMoney(index, row) {
      row['price'] = this.noJoinNumberFormat(
        row['origin_price'] * this.formdata.exchange_rate,
        8
      )
      this.calcTotalMoney(index, row)
    },
    // 计算成交价 成交价=（销售价*数量）/（数量+赠品数量）
    calcActualPrice(index, row) {
      // 成交价=（销售价*数量）/（数量+赠品数量）
      this.$set(
        this.formdata.goods_list[index],
        'actual_price',
        this.formatNumberDot(
          (Number(this.formdata.goods_list[index].price) *
            Number(this.formdata.goods_list[index].num)) /
            (Number(this.formdata.goods_list[index].num) +
              Number(this.formdata.goods_list[index].free_num)),
          8
        )
      )
      if (this.formdata.exchange_rate) {
        this.$set(
          this.formdata.goods_list[index],
          'actual_origin_price',
          this.formatNumberDot(
            (Number(this.formdata.goods_list[index].origin_price) *
              Number(this.formdata.goods_list[index].num)) /
              (Number(this.formdata.goods_list[index].num) +
                Number(this.formdata.goods_list[index].free_num)) /
              this.formdata.exchange_rate,
            8
          )
        )
      }
    },
    // 优惠金额根据比例加到成交价
    handleCalcActualPrice() {
      const cost =
        Number(this.formdata.goods_cost) + Number(this.formdata.post_cost)
      // if(+this.formdata.discount<=0) {
      //   return;
      // }
      const goods_list = this.formdata.goods_list.slice(0)
      // 计算所有总价和所占比例,根据占比分摊成交价
      // let price_total = goods_list.reduce((prev,next) => (prev+next.price),0); // 所有商品价格
      const amount_total = goods_list.reduce(
        (prev, next) => prev + +next.amount,
        0
      ) // 所有商品小计综合
      this.formdata.goods_list.forEach((item) => {
        // if(item.type !== 'create' && price_total) {
        if (item.type !== 'create' && amount_total) {
          // let $ratio = item.price/price_total; // 当前价格占所有价格的比例
          const $ratio = item.amount / amount_total // 当前价格占所有价格的比例
          const discount_price =
            parseFloat(this.formdata.discount) &&
            +this.formdata.discount <= cost
              ? this.formdata.discount
              : 0
          const $discounts = this.formatNumberDot(
            parseFloat(parseFloat($ratio) * parseFloat(discount_price)),
            8
          ) // 每个商品应该分到的优惠金额
          const actual_amount = this.formatNumberDot(
            item.amount - parseFloat($discounts),
            8
          )
          const actual_price =
            item.is_satisfy > 0
              ? item.actual_price > 0 &&
                this.formatNumberDot(
                  item.goods_activity_price -
                    parseFloat($discounts) / Number(item.num),
                  8
                )
              : this.formatNumberDot(actual_amount / Number(item.num), 8) // 每个商品对应的成交价
          // let actual_price = (parseFloat(((Number(item.price)*Number(item.num)) / (Number(item.num)+Number(item.free_num)))) - parseFloat($discounts)).toFixed(8);// 每个商品对应的成交价
          this.$set(
            item,
            'actual_price',
            this.isDisCountChecked
              ? actual_price > 0
                ? actual_price
                : 0
              : item.is_satisfy > 0
                ? item.goods_activity_price
                : item.wholesale_price
          )
          if (this.formdata.exchange_rate) {
            this.$set(
              item,
              'actual_origin_price',
              this.isDisCountChecked
                ? this.formatNumberDot(
                  parseFloat(actual_price) /
                      parseFloat(this.formdata.exchange_rate),
                  8
                )
                : this.formatNumberDot(
                  parseFloat(item.uneditactualPrice) /
                      parseFloat(this.formdata.exchange_rate),
                  8
                )
            )
          }
        }
      })
    },
    // 改变运费 计算应收
    handlecalcAmount() {
      const goods_list = this.formdata.goods_list.slice(0)
      const amount_total = goods_list
        .filter((item) => item.is_gift <= 0)
        .reduce((prev, next) => prev + Number(next.amount || 0), 0) // 所有商品小计综合
      const origin_amount_total = goods_list
        .filter((item) => item.is_gift <= 0)
        .reduce((prev, next) => prev + Number(next.origin_amount || 0), 0) // 所有商品原币小计综合
      this.$set(this.formdata, 'goods_cost', amount_total)
      this.$set(this.formdata, 'origin_goods_cost', origin_amount_total)
      if (
        this.isNumberReg.test(this.formdata.goods_cost) &&
        this.isNumberReg.test(this.formdata.post_cost) &&
        this.isNumberReg.test(this.formdata.discount)
      ) {
        // 如果运费优惠都填了
        const cost = Number(amount_total) + Number(this.formdata.post_cost)
        let amount

        var origin_amount
        var post_cost = this.formatNumberDot(
          Number(this.formdata.origin_post_cost) *
            Number(this.formdata.exchange_rate)
        )
        var discount = this.formatNumberDot(
          Number(this.formdata.origin_discount) *
            Number(this.formdata.exchange_rate)
        )

        this.$set(this.formdata, 'post_cost', post_cost) // 运费
        if (this.isDisCountChecked) {
          this.$set(this.formdata, 'discount', discount)
          if (+this.formdata.discount <= +cost) {
            amount = this.formatNumberDot(cost - Number(this.formdata.discount))
          } else {
            amount = +this.formdata.discount > +cost ? 0 : cost
          }
        } else {
          amount = cost
          this.$set(this.formdata, 'discount', 0)
        }
        // 如果运费优惠都填了
        const origin_cost =
          Number(origin_amount_total) +
          Number(this.formdata.origin_post_cost || 0)
        // origin_amount = this.isDisCountChecked&&((+this.formdata.origin_discount)<=(+origin_cost))?this.formatNumberDot(origin_cost - Number(this.formdata.origin_discount)):0;
        if (this.isDisCountChecked) {
          if (+this.formdata.origin_discount <= +origin_cost) {
            origin_amount = this.formatNumberDot(
              origin_cost - Number(this.formdata.origin_discount)
            )
          } else {
            origin_amount =
              +this.formdata.origin_discount > +origin_cost ? 0 : origin_cost
          }
        } else {
          origin_amount = origin_cost
        }
        this.handleCalcActualPrice() // 计算成交价
        this.$set(this.formdata, 'paid', this.formatNumberDot(+amount))
        this.$set(
          this.formdata,
          'origin_paid',
          this.formatNumberDot(origin_amount)
        )
      } else if (
        this.isNumberReg.test(this.formdata.goods_cost) &&
        this.isNumberReg.test(this.formdata.discount)
      ) {
        // 如果只填了优惠
        var discount = this.formatNumberDot(
          Number(this.formdata.origin_discount) *
            Number(this.formdata.exchange_rate)
        )
        const cost =
          Number(this.formdata.goods_cost) +
          Number(this.formdata.post_cost || 0)
        let amount

        if (this.formdata.exchange_rate) {
          if (this.isDisCountChecked) {
            this.$set(this.formdata, 'discount', discount)
            if (+this.formdata.discount <= +cost) {
              amount = this.formatNumberDot(
                cost - Number(this.formdata.discount)
              )
            } else {
              amount = +this.formdata.discount > +cost ? 0 : cost
            }
          } else {
            amount = cost
            this.$set(this.formdata, 'discount', 0)
          }
          this.$set(this.formdata, 'post_cost', 0)
        }
        this.$set(this.formdata, 'paid', this.formatNumberDot(+amount))
        this.$set(
          this.formdata,
          'origin_paid',
          this.formatNumberDot(+amount / Number(this.formdata.exchange_rate))
        )
        this.handleCalcActualPrice() // 计算成交价
      } else if (
        this.isNumberReg.test(this.formdata.goods_cost) &&
        this.isNumberReg.test(this.formdata.post_cost)
      ) {
        // 如果只填了运费
        var post_cost = this.formatNumberDot(
          Number(this.formdata.origin_post_cost) *
            Number(this.formdata.exchange_rate)
        )
        const amount = this.formatNumberDot(
          Number(this.formdata.goods_cost) +
            Number(this.formdata.post_cost || 0)
        )
        const origin_amount = this.formatNumberDot(
          Number(this.formdata.origin_goods_cost) +
            Number(this.formdata.origin_post_cost)
        )

        this.$set(this.formdata, 'post_cost', post_cost)
        this.$set(this.formdata, 'discount', 0)

        this.$set(this.formdata, 'paid', this.formatNumberDot(amount))
        this.$set(
          this.formdata,
          'origin_paid',
          this.formatNumberDot(origin_amount)
        )
        this.handleCalcActualPrice() // 计算成交价
      } else {
      }
    },
    // 手工建单保存
    submitForm(type) {
      this.isSaveSubmit = type
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          if (this.formdata.goods_list.length === 0) {
            return this.$message({
              type: 'error',
              message: '请选择商品'
            })
          }
          if (
            this.formdata.shop_no != 131 &&
            (!this.formdata.receiver_name ||
              !this.formdata.receiver_mobile ||
              !this.formdata.receiver_province ||
              !this.formdata.receiver_city ||
              !this.formdata.receiver_district ||
              !this.formdata.receiver_address)
          ) {
            return this.$message({
              type: 'error',
              message: '请完善收货信息'
            })
          }
          // 判断逻辑 todo
          // 金额小计>5000才能选择包邮
          // 选择到付时，物流信息也必须是到付类型
          // 选择寄付时，寄付金额必须>选择的物流信息
          if (this.totalAmount < 5000 && this.formdata.freight_type == '3') {
            return this.$message({
              type: 'error',
              message: '商品金额未满5000，不可包邮'
            })
          }
          let freight = 0
          let freight_type = ''
          this.logistics_type_list.forEach((element) => {
            if (element.logistics_code == this.formdata.logistics_code) {
              freight = element.freight
              freight_type = element.freight_type
            }
          })
          if (freight_type == '1' && this.formdata.freight_type !== '1') {
            return this.$message({
              type: 'error',
              message: '物流信息与邮寄类型不一致'
            })
          }

          if (
            this.formdata.origin_post_cost < freight &&
            this.formdata.freight_type == '2'
          ) {
            return this.$message({
              type: 'error',
              message: '运费需高于当前物流预估运费'
            })
          }
          let flag_weight = true
          this.formdata.goods_list.forEach((element) => {
            if (element.weight == '0') {
              flag_weight = false
            }
          })
          if (!flag_weight) {
            return this.$message({
              type: 'error',
              message: '选择商品毛重不能为0'
            })
          }

          +type === 1
            ? (this.formdata['IsSubmitApply'] = 1)
            : (this.formdata['IsSubmitApply'] = 0)
          if (this.can_use_foreign_currency == '0') {
            // 如果没有外币，默认币种/汇率
            this.formdata.exchange_rate = 1
            this.formdata.currency_code = 'CNY'
          }
          const data = _.cloneDeep(this.formdata)
          this.logistics_type_list.forEach((item) => {
            if (item.logistics_type == this.formdata.logistics_type) {
              data.logistics_code = item.logistics_code
            }
          })

          if (!this.isDisCountChecked) {
            data.discount = 0
          }

          // 如果是复制清空id 同时清空trade_no
          +this.flag === 4 ? (this.formdata.id = '') : ''
          ;+this.flag === 4 ? (this.formdata.trade_no = '') : ''
          ;+this.flag === 4 ? (data.id = '') : ''
          ;+this.flag === 4 ? (data.trade_no = '') : ''

          this.submitData = data
          const address =
            this.formdata.receiver_province +
            this.formdata.receiver_city +
            this.formdata.receiver_district +
            this.formdata.receiver_address
          if (this.formdata.last_order_address) {
            // 店铺为750 并且是批量导单进来的情况下不校验
            if (
              this.formdata.last_order_address !== address &&
              this.formdata.shop_no != '750' &&
              !this.formdata.client_order
            ) {
              this.addressRepeatTipsVisible = true
              return
            }
          }

          // data.goods_list.pop();
          this.submitCallBack()
        } else {
          return this.$message({
            type: 'error',
            message: '请填写完整信息'
          })
          return false
        }
      })
    },
    submitCallBack() {
      const type = this.isSaveSubmit
      const data = this.submitData
      this.$confirm('确认提交?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const that = this
          that.$emit('openSubmitLoading', true)
          type && that.$emit('openSubmitReviewLoading', true)
          if (Number(this.formdata.paid) < 0) {
            return this.$message({
              type: 'error',
              message: '应收金额不能小于0'
            })
          }
          if (this.formdata.trade_no) {
            // 编辑
            UpdateOrder(data).then((response) => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })

                if (data.isChecked) {
                  // 保存后继续创建下一条
                  this.goodsNoList = [] // 清空商品的编码列表
                  this.activityProgrammeList = []
                  this.freebieNoList = [] // 清空赠品no
                  this.formdata = Object.assign(
                    {},
                    {
                      goods_list: []
                    }
                  )
                  this.addressRepeatTipsVisible = false
                  this.$nextTick(() => {
                    this.$refs['ruleForm'].resetFields()
                    window.scrollTo(0, 0)
                  })
                } else {
                  this.closeModal(2)
                  // this.$store.dispatch("delView", this.$route);
                  // this.$router.push({
                  //   name: "distributionOrderList",
                  //   query: {
                  //     t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  //   }
                  // });
                }
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
              that.$emit('closeSubmitLoading', true)
              type && that.$emit('closeSubmitReviewLoading', true)
            })
          } else {
            // 新增
            CreateOrder(data).then((response) => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                if (data.isChecked) {
                  // 保存后继续创建下一条
                  this.formdata = Object.assign(
                    {},
                    {
                      goods_list: []
                    }
                  )
                  this.addressRepeatTipsVisible = false
                  this.$nextTick(() => {
                    this.$refs['ruleForm'].resetFields()
                    window.scrollTo(0, 0)
                  })
                  // this.$refs["ruleForm"].clearValidate();
                } else {
                  // this.$store.dispatch("delView", this.$route);
                  // this.$router.push({
                  //   name: "distributionOrderList",
                  //   query: {
                  //     t: +new Date() //保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  //   }
                  // });
                  this.closeModal(2)
                }
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }

              that.$emit('closeSubmitLoading', true)
              type && that.$emit('closeSubmitReviewLoading', true)
              that.submitReviewLoading = false
            })
          }
        })
        .catch((err) => {
          console.log(err)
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
    /**
     * @description: 配货优惠金额合计计算
     * @param {*}
     * @return {*}
     */
    giftPriceTotal(val) {
      const { goods_list } = this.formdata
      let totalPrice = 0
      if (goods_list.length > 0) {
        totalPrice = goods_list
          .filter((item) => item.is_gift > 0)
          .reduce((pre, next) => {
            return pre + +next.origin_amount
          }, 0)
        this.$set(
          this.formdata,
          'origin_gift_discount_amount',
          this.formatNumberDot(totalPrice)
        )
        this.$set(
          this.formdata,
          'gift_discount_amount',
          this.formatNumberDot(totalPrice * this.formdata.exchange_rate)
        )
      }
    },
    // 单页合计金额
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      // values['amount'] = data.map(item => {if(!item.is_gift) return Number(item['amount'])});
      values['amount'] = data.map((item) => Number(item['amount'])) // 配货修改逻辑：赠品新增活动价=指导价 金额小计计入表格合计中
      values['total_gross_weight'] = data.map((item) =>
        Number(item['total_gross_weight'])
      )
      values['origin_amount'] = data.map((item) =>
        Number(item['origin_amount'])
      )
      values['origin_gift_discount_amount'] = data
        .filter((item) => item.is_gift > 0)
        .map((item) => Number(item['origin_amount']))
      values['origin_goods_amount'] = data
        .filter((item) => item.is_gift < 1)
        .map((item) => Number(item['origin_amount']))
      values['num'] = data.map((item) => Number(item['num']))
      this.$set(this, 'goods_amount', this.sum(values['amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
        case 'amount': // 小计¥
          const { paid } = this.formdata
          const gift_discount_amount = this.sum(
            values['origin_gift_discount_amount']
          )
          sums[index] = this.sum(values['amount'])
          this.$set(
            this.formdata,
            'goods_cost',
            this.formatNumberDot(sums[index])
          ) // 写入商品金额
          sums[index] = this.amountFormat(sums[index])
          this.$set(
            this.formdata,
            'gift_discount_amount',
            this.formatNumberDot(
              gift_discount_amount * this.formdata.exchange_rate
            )
          )
          this.$set(
            this.formdata,
            'origin_gift_discount_amount',
            this.formatNumberDot(gift_discount_amount)
          )
          this.$set(
            this.formdata,
            'origin_goods_cost',
            this.formatNumberDot(this.sum(values['origin_goods_amount']))
          ) // 写入原币商品金额
          break
        case 'origin_amount': // 小计原币
          sums[index] = this.formatNumberDot(
            this.sum(values['origin_amount'])
          )
          const origin_goods_amount = this.sum(values['origin_goods_amount'])
          const _gift_discount_amount = this.sum(
            values['origin_gift_discount_amount']
          )
          // 如果运费优惠都填了

          const origin_cost =
                Number(sums[index]) -
                +_gift_discount_amount +
                Number(this.formdata.origin_post_cost || 0)
          let origin_amount
          if (this.isDisCountChecked) {
            if (+this.formdata.origin_discount <= +origin_cost) {
              origin_amount = this.formatNumberDot(
                origin_cost - Number(this.formdata.origin_discount)
              )
            } else {
              origin_amount =
                  +this.formdata.origin_discount > +origin_cost
                    ? 0
                    : origin_cost
            }
          } else {
            origin_amount = origin_cost
          }

          this.$set(
            this.formdata,
            'origin_goods_cost',
            this.formatNumberDot(sums[index])
          ) // 写入原币商品金额
          this.$set(
            this.formdata,
            'gift_discount_amount',
            this.formatNumberDot(
              _gift_discount_amount * this.formdata.exchange_rate
            )
          )
          this.$set(
            this.formdata,
            'origin_gift_discount_amount',
            this.formatNumberDot(_gift_discount_amount)
          )
          this.$set(
            this.formdata,
            'origin_goods_amount',
            +this.formatNumberDot(
              Number(origin_goods_amount) +
                  Number(this.formdata.origin_post_cost || 0)
            )
          ) // 写入原币商品金额
          this.$set(
            this.formdata,
            'origin_paid',
            this.formatNumberDot(origin_amount)
          ) // 应收金额

          break
        case 'total_gross_weight': //
          sums[index] = this.formatNumberDot(
            this.sum(values['total_gross_weight']),
            4
          )
          this.$set(
            this.formdata,
            'total_gross_weight',
            this.formatNumberDot(sums[index], 4)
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
      this.totalAmount = this.getGoodsPrice()
      return sums
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    getGoodsPrice() {
      let amount = 0
      console.log('this.formdata', this.formdata)
      if (this.formdata.goods_list.length <= 0) {
        return amount
      }
      this.formdata.goods_list.forEach((element) => {
        if (element.is_gift !== 1) {
          amount = numberPrecision.plus(amount, element.amount || 0)
        }
      })
      return amount
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.getReciveAddress()
    },
    /**
     * @description: 获取收获地址
     * @param {type}
     * @return {type}
     */
    getReciveAddress() {
      GetSellerAddress({
        seller_id: this.formdata.customer_id,
        searchString: this.addressSearchString
      }).then((response) => {
        if (response.data.res_status_code == 0) {
          const res_content = JSON.parse(
            JSON.stringify(response.data.res_content)
          )
          this.sellerAddressList = res_content
          ;[{ ...this.defaultAddress }] = res_content.filter(
            (item) => +item.is_default_address === 1
          )
          this.radio = this.defaultAddress.id
          this.defaultRadioId = this.defaultAddress.id // 存储默认选中的id值
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 新增收获地址
     * @param {type}
     * @return {type}
     */
    addSellerAddress() {
      this.$set(this.editAdressFormdata, 'seller_id', this.formdata.customer_id)
      AddSellerAddress(this.editAdressFormdata).then((response) => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogVisibleEditAdress = false
          this.getReciveAddress()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 更新收获地址
     * @param {type}
     * @return {type}
     */
    updateSellerAddress() {
      const formData = Object.assign({}, this.editAdressFormdata, {
        seller_id: this.formdata.customer_id
      })
      UpdateSellerAddress(formData).then((response) => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }

        this.getReciveAddress()
        this.dialogVisibleEditAdress = false
      })
    },
    /**
     * @description: 删除收获地址
     * @param {type}
     * @return {type}
     */
    deleteAddressByAddressId(id) {
      this.$confirm('此操作将删除该地址, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteAddressByAddressId({
            address_id: id
          }).then((response) => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
            this.getReciveAddress() // 刷新收货地址列表
            this.dialogVisibleEditAdress = false
          })
        })
        .catch(() => {})
    },
    /**
     * @description: 清空表单包括商品列表请求数据
     * @param {type}
     * @return {type}
     */
    clearFormData() {
      this.goodsNoList = [] // 清空商品的编码列表
      this.activityProgrammeList = []
      this.freebieNoList = [] // 清空赠品no
      this.formdata = Object.assign(
        {},
        {
          goods_list: []
        }
      )
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        window.scrollTo(0, 0)
      })
    },
    /**
     * @description: 客户网名 子组件数据返还，（客户主体 地址等）
     * @param {type}
     * @return {type}
     */
    handleBackMainCb(cbData) {
      const cbDataAddress = cbData.receiver_address
      this.$set(this.formdata, 'receiver_name', '')
      this.$set(this.formdata, 'receiver_mobile', '')
      this.$set(this.formdata, 'receiver_province', '')
      this.$set(this.formdata, 'receiver_city', '')
      this.$set(this.formdata, 'receiver_district', '')
      this.$set(this.formdata, 'receiver_address', '')
      this.$set(this.formdata, 'company_id', '')
      this.$set(this.formdata, 'company_name', '')
      this.$set(this.formdata, 'last_order_address', '')

      this.$set(
        this.formdata,
        'receiver_name',
        cbDataAddress.receive_person || cbDataAddress.receiver_name
      )
      this.$set(this.formdata, 'receiver_mobile', cbDataAddress.receiver_mobile)
      this.$set(
        this.formdata,
        'receiver_province',
        cbDataAddress.receiver_province
      )
      this.$set(this.formdata, 'receiver_city', cbDataAddress.receiver_city)
      this.$set(
        this.formdata,
        'receiver_district',
        cbDataAddress.receiver_district
      )
      this.$set(
        this.formdata,
        'receiver_address',
        cbDataAddress.receiver_address
      )
      this.$set(this.formdata, 'company_id', +cbDataAddress.company_id)
      this.$set(this.formdata, 'company_name', cbDataAddress.company_name)
      // 当前这个人下单后最新一个地址
      this.$set(
        this.formdata,
        'last_order_address',
        cbDataAddress.last_order_address
      )
      this.$set(this.formdata, 'goods_list', [])
      this.goodsNoList = []
      this.isDisCountChecked = false
      this.freebieNoList = []
      this.$set(this.formdata, 'discount', 0)
      this.$set(this.formdata, 'paid', '')
      this.$set(this.formdata, 'origin_paid', '')
      this.getActivityProgramme()
    },
    /**
     * @description: 维护收货地址
     * @param id {type} 地址id
     * @return {type}
     */
    async maintainReceiveAddress(el) {
      const id = el.id
      if (id) {
        this.receiveAddressTitle = '编辑收货地址'
      } else {
        this.editAdressFormdata = {} // 清空
      }
      await this.getProvinceList()
      this.$set(
        this.editAdressFormdata,
        'buyer_nick',
        this.formdata['buyer_nick']
      )
      this.formdata['customer_id'] &&
        this.$set(
          this.editAdressFormdata,
          'customer_id',
          this.formdata['customer_id']
        )
      this.$set(this.editAdressFormdata, 'id', id)
      this.dialogVisibleEditAdress = true
      this.$set(this.editAdressFormdata, 'identification_address', '')
      this.$set(this.editAdressFormdata, 'is_default_address', 0)

      if (!id) return
      this.$nextTick(() => {
        this.$set(this.editAdressFormdata, 'receive_person', el.receiver_name)
        this.$set(this.editAdressFormdata, 'phone_number', el.receiver_mobile)
        this.$set(
          this.editAdressFormdata,
          'province_id',
          el.receiver_province_id
        )
        this.$set(this.editAdressFormdata, 'city_id', el.receiver_city_id)
        this.$set(this.editAdressFormdata, 'county_id', el.receiver_district_id)
        this.$set(
          this.editAdressFormdata,
          'detail_address',
          el.receiver_address
        )
        this.$set(this.editAdressFormdata, 'receiver_zip', el.receiver_zip)
        this.$set(
          this.editAdressFormdata,
          'is_default_address',
          el.is_default_address
        )

        // 如果省份id 存在则去获取 市
        if (this.editAdressFormdata.province_id) {
          this.getProvinceCity()
        }
        // 如果市id 存在则去获取 区
        if (this.editAdressFormdata.city_id) {
          this.getCityCountry()
        }

        this.$nextTick(() => {
          this.$refs['editAdressRuleForm'].clearValidate()
        })
      })
    },
    /**
     * @description: 收货地址修改更改事件
     * @param {type}
     * @return {type}
     */
    changeDefaultAddress(data) {
      this.defaultAddress = data
    },
    /**
     * @description: 确认选择收货地址
     * @param {type}
     * @return {type}
     */
    confirmAdress() {
      this.dialogVisibleChooseAdress = false
      this.$set(
        this.formdata,
        'receiver_name',
        this.defaultAddress.receiver_name
      )
      this.$set(
        this.formdata,
        'receiver_mobile',
        this.defaultAddress.receiver_mobile
      )
      this.$set(
        this.formdata,
        'receiver_province',
        this.defaultAddress.receiver_province
      )
      this.$set(
        this.formdata,
        'receiver_city',
        this.defaultAddress.receiver_city
      )
      this.$set(
        this.formdata,
        'receiver_district',
        this.defaultAddress.receiver_district
      )
      this.$set(
        this.formdata,
        'receiver_address',
        this.defaultAddress.receiver_address
      )
      this.$set(this.formdata, 'receiver_zip', this.defaultAddress.receiver_zip)
      this.changeFreightType(this.formdata.freight_type)
    },
    /**
     * @description: 关闭创建订单的弹框
     * @param {type}
     * @return {type}
     */
    closeModal(type) {
      this.$emit('successCallback', {
        type,
        isclose: false
      })
      this.addressRepeatTipsVisible = false
      // this.$emit('handleCloseOrderDetail',{type, isclose: false})
    },
    /**
     * @description: 修改邮寄类型
     * @param {type}
     * @return {type}
     */
    mailingType() {
      // 当邮寄类型金额输入框发生变动时  如输入框输入金额小于物流金额那么金额不变
      this.getShopLogistics()
      const origin_post_cost = this.getminPostCost()
      if (this.formdata.origin_post_cost < origin_post_cost) {
        this.$nextTick(() => {
          this.$set(this.formdata, 'origin_post_cost', origin_post_cost)
        })
      }
    },
    getminPostCost() {
      const amount = this.logistics_type_list.find(
        (item, index) => this.formdata.logistics_code === item.logistics_code
      )
      return amount.freight
    },
    async changeFreightType(val) {
      if (val === '1') {
        this.$set(this.formdata, 'origin_post_cost', 0)
        this.clearLogisticsCode()
      }
      if (val === '2') {
        await this.getShopLogistics()
        this.$set(
          this.formdata,
          'logistics_code',
          this.logistics_type_list[0].logistics_code
        )
        this.$set(
          this.formdata,
          'origin_post_cost',
          this.logistics_type_list[0].freight
        )
        this.$nextTick(() => {
          this.$refs['freight_type'].focus()
        })

        return
      } else if (val === '3') {
        await this.getShopLogistics()
        this.$set(
          this.formdata,
          'logistics_code',
          this.logistics_type_list[0].logistics_code
        )
        this.$set(this.formdata, 'origin_post_cost', 0)
      }
      this.handlecalcAmount()
    },
    /**
     * @description: 根据商品及数量 匹配活动优惠方案
     * @param {type}
     * @return {type}
     */
    getActivityProgramme() {
      this.$nextTick(() => {
        const { goods_list } = this.formdata
        const goodsList = goods_list.slice(0)
        const amount_total = goods_list.reduce(
          (prev, next) => prev + +next.wholesale_price * +next.num,
          0
        ) // 所有商品小计综合
        const buy_goods = goods_list
          .filter((item) => +item.is_gift !== 1)
          .map((item) => {
            return {
              goods_num: item.num,
              goods_no: item.goods_no
            }
          })
        if (buy_goods.length <= 0) {
          return
        }
        const params = {
          buy_goods: buy_goods, // 商品集合
          warehouse_no: this.formdata.warehouse_no, // 仓库编码
          shop_no: this.formdata.shop_no, // 店铺编码
          seller_id: this.formdata.customer_id, // 客户id
          order_amount: amount_total // 混批金额
        }
        GetActivityProgramme(params).then((response) => {
          if (response.data.res_status_code == 0) {
            const _activityIdMap = new Map()
            const res_content = response.data.res_content.slice(0)

            let arr = []

            arr = this.formdata.goods_list.slice(0).reduce((pre, cur) => {
              cur['uniquecode'] = cur['is_gift'] + cur['goods_no']
              if (res_content.length <= 0) {
                cur['is_satisfy'] = 0
                cur['goods_activity_price'] = cur.price
                cur['actual_price'] = cur.price
                cur['actual_origin_price'] = this.formatNumberDot(
                  Number(cur.price) / this.formdata.exchange_rate
                )
                cur['uneditactualPrice'] = cur.price
                cur['amount'] = this.formatNumberDot(
                  Number(cur.price) * Number(cur.num)
                ) // 默认计算RMB合计
                if (this.formdata.exchange_rate) {
                  cur.origin_amount = this.formatNumberDot(
                    Number(cur.origin_price) * Number(cur.num)
                  )
                } else {
                  cur.origin_amount = 0
                } // 默认计算 外币合计
                if (cur['activity_id']) {
                  cur['activity_id'] = 0
                }
                pre.push(cur)
                return pre
              }
              res_content.slice(0).forEach((item) => {
                if (cur.goods_no === item.goods_no) {
                  cur['goods_activity_price'] = item.goods_activity_price
                  cur['is_satisfy'] = item.is_satisfy
                  cur['uneditactualPrice'] =
                    item.is_satisfy > 0 && cur.is_gift < 1
                      ? item.goods_activity_price
                      : cur.wholesale_price
                  cur['price'] =
                    item.is_satisfy > 0 && cur.is_gift < 1
                      ? item.goods_activity_price
                      : cur.wholesale_price
                  cur['actual_price'] =
                    item.is_satisfy > 0 && cur.is_gift < 1
                      ? item.goods_activity_price
                      : cur.wholesale_price
                  cur['actual_origin_price'] = this.formatNumberDot(
                    Number(
                      item.is_satisfy > 0 && cur.is_gift < 1
                        ? item.goods_activity_price
                        : cur.wholesale_price
                    ) / this.formdata.exchange_rate
                  )
                  cur['amount'] = this.formatNumberDot(
                    Number(
                      item.is_satisfy > 0 && cur.is_gift < 1
                        ? item.goods_activity_price
                        : cur.wholesale_price
                    ) * Number(cur.num)
                  ) // 默认计算RMB合计
                  if (this.formdata.exchange_rate) {
                    cur.origin_amount = this.formatNumberDot(
                      (Number(
                        item.is_satisfy > 0 && cur.is_gift < 1
                          ? item.goods_activity_price
                          : cur.wholesale_price
                      ) *
                        Number(cur.num)) /
                        this.formdata.exchange_rate
                    )
                  } else {
                    cur.origin_amount = 0
                  } // 默认计算 外币合计
                  if (+item.is_satisfy !== 0) {
                    cur['activity_id'] = item.activity_id
                  } else {
                    if (cur['activity_id']) {
                      cur['activity_id'] = 0
                    }
                  }
                } else {
                  if (!cur['is_satisfy'] || cur['is_satisfy'] <= 0) {
                    cur['uneditactualPrice'] = cur.price
                    cur['amount'] = this.formatNumberDot(
                      Number(cur.price) * Number(cur.num)
                    ) // 默认计算RMB合计
                    if (this.formdata.exchange_rate) {
                      cur.origin_amount = this.formatNumberDot(
                        (Number(cur.price) * Number(cur.num)) /
                          this.formdata.exchange_rate
                      )
                    } else {
                      cur.origin_amount = 0
                    } // 默认计算 外币合计
                  }
                }
                pre.push(cur)
              })
              return pre
            }, [])
            // map去重
            const _map = new Map()
            const newArr = arr
              .slice(0)
              .filter(
                (item) =>
                  !_map.has(item.uniquecode) && _map.set(item.uniquecode, 1)
              )
            this.$set(this.formdata, 'goods_list', newArr)
            const newActivityId = []
            if (res_content.length > 0) {
              const activityObj = res_content.slice(0).reduce((pre, cur) => {
                if (!pre[cur.activity_id]) {
                  pre[cur.activity_id] = [cur]
                } else {
                  pre[cur.activity_id].push(cur)
                }
                return pre
              }, {})
              Object.keys(activityObj).forEach(function(key) {
                const _temp = activityObj[key]
                if (!_activityIdMap.has(key)) {
                  const isHasSatisfy = _temp.some((el) => el.is_satisfy > 0)
                  _activityIdMap.set(key, 1)
                  newActivityId.push(
                    isHasSatisfy
                      ? _temp.filter((item) => item.is_satisfy > 0)[0]
                      : _temp[0]
                  )
                }
              })
            }
            this.activityProgrammeList = newActivityId
            this.discountInfoList = JSON.parse(JSON.stringify(res_content))
            this.handlecalcAmount()
            // this.activityProgrammeList = res_content.slice(0).forEach(item=>!_activityIdMap.has(item.activity_id)&&_activityIdMap.set(item.activity_id,1));
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
     * @description: 更新remark
     * @param {type}
     * @return:
     */
    handleSaveRemark(row) {
      this.$set(row, 'remark', this.ruleFormRemark.remark)
      row.visibleRemark = false
    },
    /**
     * @description: 显示触发
     * @param {type}
     * @return:
     */
    handleShowRemark(note) {
      this.ruleFormRemark.remark = note
    },
    // 提交客审
    handleSubmitCustomerCheck(row) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.submitReviewLoading = true
          // SubmitToCustomerAudit({
          SubmitFXOrderApproval({
            id: row.id,
            trade_no: row.trade_no
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '提交成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.submitReviewLoading = false
          })
        })
        .catch(() => {})
    },
    getValueFromObj(id, key) {
      if (this.discountInfoList.length <= 0) {
        return
      }
      const obj = this.discountInfoList
        .slice(0)
        .filter((item) => item[key] === id)[0]
      return obj
    },
    /**
     * @description: 聚焦选中事件
     * @param {type}
     * @return {type}
     */
    focusSelect(event) {
      event.currentTarget.select()
    },
    /**
     * @description: 格式化小数二次封装
     * @param {*} num 数字
     * @param {*} dot 小数位
     * @return {*}
     */
    formatNumberDot(num, dot = 2) {
      return number_format(num || 0, dot, '.', '')
    },
    /**
     * @description: 格式化小数 对象参数
     * @param {*}
     * @return {*}
     */
    noJoinNumberFormat(num, dot) {
      return numberFormat({
        number: num,
        decimals: dot,
        thousands_sep: '',
        nojoin: false
      })
    },
    /**
     * @description:清空物流
     * @param {type}
     * @return {type}
     */
    clearLogisticsCode() {
      this.logistics_type_list = []
      this.$set(this.formdata, 'logistics_code', '')
    },
    changeLogistics(val) {
      this.logistics_type_list.forEach((item, index) => {
        if (val == item.logistics_code) {
          this.$set(this.formdata, 'origin_post_cost', item.freight)
        }
      })

      this.$set(
        this.formdata,
        'origin_minpost_cost',
        this.logistics_type_list[0].freight
      )
      this.$set(
        this.formdata,
        'min_logistics_code',
        this.logistics_type_list[0].logistics_code
      )
    }
  }
}
</script>

<style lang="scss" scoped>
.fx-orderlist-wrapper {
  // padding-bottom: 100px;
  .msg-alert {
    margin-bottom: 20px;
  }
}

.bgcolorE6A {
  background-color: rgba(255, 240, 231, 1);
}

.minpurchaseBox {
  color: #e6a23c;
  border: 1px solid #e6a23c;
  border-top: none;
}

.ffFont {
  color: #fff;
}

.rightMargin {
  margin: 0 0 0 30px;
}

.el-table {
  overflow: visible !important;
}

.edit-adress {
  width: 25px;
  height: 25px;
  font-size: 25px;
  display: inline-block;
  vertical-align: top;
  cursor: pointer;
}

.no-wrap {
  width: 650px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.el-table__body-wrapper {
  width: 100%;
  display: flex;
  flex-flow: column-reverse;
  align-items: baseline;
}

.radioGroup {
  min-height: 300px;
  display: block;
}

.el-radio {
  padding: 20px;
}

.recive-address-main-container,
.el-radio {
  display: flex;
}

.el-radio /deep/ .el-radio__label {
  flex: 1;
}

.el-radio-group .el-radio {
  padding: 0 4px;

  &:hover {
    background: #fff0e8;

    & .recive-address-right-container {
      display: inline-block;
    }

    & .recive-address-left-container {
      span:nth-child(n + 2) {
        color: #6a6a66;
      }
    }

    /deep/ .el-radio__input.is-checked .el-radio__inner {
      border-color: #e6a23c;
      background: #e6a23c;
    }
  }
}

.recive-address-left-container {
  flex: 1;
  padding: 0 8px;

  span {
    margin-right: 8px;
  }
}

.recive-address-right-container {
  display: none;

  /deep/ span {
    margin: 0 6px;

    i {
      font-size: 16px;
    }
  }
}

.el-radio-group.radioGroup {
  & /deep/ [role] {
    width: 100%;
    padding: 6px 6px;
    align-items: center;
  }
}

.discountContainer {
  box-sizing: border-box;
  margin-top: 20px;
  background-color: rgba(254, 240, 240, 1);

  .el-row {
    padding: 4px;

    .el-tag {
      margin-right: 8px;
    }
  }

  span:nth-child(2) {
    font-size: 12px;
  }
}

.textOverFlow {
  width: 140px;
  white-space: nowrap;
  /* 使文本不可换行 */
  overflow: hidden;
  /* 隐藏溢出部分 */
  text-overflow: ellipsis;
  /* 显示省略符号来代表被隐藏的文本 */
  display: inline-block;
  vertical-align: middle;
}

.topSelectArea {
  padding-bottom: 10px;
  box-sizing: border-box;

  .el-form-item--mini.el-form-item {
    margin-bottom: 20px;
  }
}

.input-text-align-right {
  /deep/ .el-input__inner {
    text-align: right;
  }
}

.input-number-change-info {
  /deep/ .el-input-number__decrease,
  /deep/ .el-input-number__increase {
    background-color: rgba(255, 240, 231, 1);
    // color: #f7f7f7;
    border-radius: 0;
  }

  /deep/ .el-input-number__decrease {
    border-right-color: #e6a23c;
  }

  /deep/ .el-input-number__increase {
    border-left-color: #e6a23c;
  }

  /deep/ .el-input__inner {
    border-radius: 0;
    border-color: #e6a23c;
  }
}

/deep/ .detail {
  display: inline-block;
  color: var(--common_color);
  margin: 10px 20px 5px 20px;
  margin-left: 30px;
  vertical-align: top;
}

.orderDetail-cost-paid {
  margin-bottom: 6px;
  border: 1px solid #ebeef5;
  border-top: none;
  padding: 6px 12px;
  box-sizing: border-box;

  .el-col-18 {
    .el-col {
    }
  }
}

.fx-orderlist-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 10px;
  }
  /deep/ .orderDetail_bottom_info,
  .orderDetail-cost-paid {
    .el-form-item--mini.el-form-item {
      margin-bottom: 14px;
    }
  }
}

/deep/ .el-form-item--mini .el-form-item__label,
/deep/ .el-form-item--mini .el-form-item__content {
  line-height: 28px;
}

.flex-justify-end {
  text-align: right;
}

/deep/ .dialogContainer {
  .el-dialog__body {
    padding: 0;
  }
}

.highlight {
  color: rgb(61, 204, 166);
}

.dark {
  color: #8492a6;
}

/deep/ .freight {
  width: 200px;
}

.mTop-6 {
  margin-top: 6px;
}

.mTop-20 {
  margin-top: 20px;
}
</style>
