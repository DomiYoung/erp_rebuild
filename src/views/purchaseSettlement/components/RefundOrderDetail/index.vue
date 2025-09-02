<!--
 * @Descripttion: 采购退货单详情
 * @Author: etong
 * @Date: 2021-01-18 09:59:26
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-14 13:59:38
-->
<template>
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag
                  v-if="
                    formdata.push_status != 0 &&
                    baseInfo.purchase_refund_push_status &&
                    flag == 3
                  "
                  :scene="
                    changeType(
                      formdata,
                      baseInfo.purchase_refund_push_status,
                      'push_status',
                      ['name', 'style_label']
                    )[1]
                  "
                  >{{
                    changeType(
                      formdata,
                      baseInfo.purchase_refund_push_status,
                      "push_status",
                      ["name", "style_label"]
                    )[0]
                  }}</tag
                >
                <el-button
                  size="mini"
                  class="hasIcon-btn color333"
                  type="default"
                  icon="el-icon-back"
                  @click="closeCurrentPage"
                  >返回</el-button
                >
                <el-button
                  v-waves
                  v-show="flag !== '3'"
                  :loading="saveLoading"
                  :disabled="saveLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="saveRefundOrder('SaveDocument')"
                  >保存</el-button
                >
                <el-button
                  v-waves
                  v-show="flag !== '3'"
                  :loading="saveLoading"
                  :disabled="saveLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="saveRefundOrder('SaveDocumentAndSubmitApproval')"
                  >保存并提交审核</el-button
                >
                <el-button
                  v-waves
                  v-if="flag === '3' && formdata.order_status == 0"
                  :loading="saveLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="handleAudit()"
                  >提交审批</el-button
                >
                <el-button
                  v-waves
                  v-if="
                    formdata.order_status == 10 &&
                    approvePermissionData.is_revoke &&
                    flag == 3
                  "
                  :disabled="isRevocation"
                  class="hasIcon-btn color333"
                  size="mini"
                  @click="handleRevocationFor"
                  >撤回</el-button
                >
                <el-button
                  v-waves
                  v-if="
                    formdata.order_status == 20 &&
                    (formdata.push_status == 10 ||
                      formdata.push_status == 30) &&
                    flag == '3'
                  "
                  :disabled="isPushed"
                  class="primary-btn"
                  size="mini"
                  type="primary"
                  @click="handlePushFor"
                  >推送采购退货单</el-button
                >
                <el-button
                  v-waves
                  v-show="flag == '3' && formdata.order_status == 0"
                  class="hasIcon-btn primary-btn"
                  size="mini"
                  type="primary"
                  icon="el-icon-edit"
                  @click="toEdit"
                  >编辑</el-button
                >
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown
                    v-if="flag == 3"
                    trigger="click"
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link"
                      >操作<i class="el-icon-arrow-down el-icon--right"></i
                    ></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        v-if="formdata.order_status == 0 && flag == '3'"
                        :disabled="isDelete"
                        icon="el-icon-close"
                        @click.native="handleDelete"
                        >删除</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-if="formdata.order_status == 20 && flag == '3'"
                        :disabled="isDelete"
                        icon="el-icon-delete"
                        @click.native="handleNullify"
                        >作废</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </el-col>
              <el-col v-if="flag == '3'" :span="8">
                <div class="flex_end_center pd0_5">
                  <span v-if="approvePermissionData.is_reciew" class="fz-13"
                    >待您审批：</span
                  >
                  <ApproveBtnGroup
                    v-if="approvePermissionData.is_reciew"
                    ref="ApproveBtnGroup"
                    :id="detailId"
                    :modular_key="modular_key"
                    :back-btn-disable="true"
                    :is-show-btn="approvePermissionData.is_reciew"
                    parent-component-name="PurchaseApplyForOrderDetail"
                    @spBtnOprFunc="spBtnOprFunc"
                  />

                  <DetailPreNextBtn
                    v-if="flag == 3"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    :cannot-tab-change="loading"
                    @handleArrowDown="handleArrowDown"
                    @handleArrowUp="handleArrowUp"
                  />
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
              <el-form
                ref="ruleForm"
                :model="formdata"
                :rules="rules"
                class="pd10"
                label-width="120px"
              >
                <el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="退货单号" prop="refund_no">
                        <el-input
                          v-trim
                          v-model="formdata.refund_no"
                          class="border_trans"
                          disabled
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="订单状态" prop="order_status">
                        <el-select
                          ref="shopselect"
                          v-model="formdata.order_status"
                          disabled
                          filterable
                          style="width: 100%"
                          placeholder="请选择订单状态"
                        >
                          <el-option
                            v-for="item in baseInfo.purchase_refund_order_status_new"
                            :key="item.value + item.name"
                            :label="item.name"
                            :value="item.value"
                          />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="公司主体" prop="company_no">
                        <el-select
                          v-model="formdata.company_no"
                          :disabled="isDisable"
                          class="filter-item w100"
                          clearable
                          placeholder="选择公司"
                          @change="handleChangeOrg($event, false)"
                        >
                          <el-option
                            v-for="item in organizationList"
                            :key="item.org_code + item.org_short_name"
                            :label="item.org_short_name"
                            :value="item.org_code"
                          />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="供应商简称" prop="provider_id">
                        <SupplierTemplate
                          :logistics-id-prop.sync="formdata.provider_id"
                          :logistics-no-prop.sync="formdata.provider_no"
                          :ten-data-flag="false"
                          :distinguish="2"
                          :disabled="flag == 3"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="旺店通单号" prop="wdt_refund_no">
                        <el-input
                          v-trim
                          v-model="formdata.wdt_refund_no"
                          class="border_trans w100"
                          disabled
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="类型" prop="purchase_type">
                        <el-select
                          v-model="formdata.purchase_type"
                          :disabled="isDisable"
                          class="filter-item w100"
                          clearable
                          placeholder="请选择"
                          @change="purchaseTypeHandle"
                        >
                          <el-option
                            v-for="item in baseInfoInt.purchase_return_type_using"
                            :key="item.value"
                            :label="item.name"
                            :value="item.value"
                          />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="出货仓库" prop="warehouse_no">
                        <el-select
                          v-model="formdata.warehouse_no"
                          :disabled="isDisable"
                          class="filter-item w100"
                          filterable
                          clearable
                          placeholder="请选择"
                          @change="cleardetailLsit"
                        >
                          <el-option
                            v-for="item in warehouseList"
                            :key="item.warehouse_no + item.warehouse_name"
                            :label="item.warehouse_name"
                            :value="item.warehouse_no"
                          />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="币种" prop="currency_code">
                        <el-select
                          v-model="formdata.currency_code"
                          :disabled="isDisable"
                          class="filter-item w100"
                          clearable
                          placeholder="请选择"
                          @change="changeCurrenyCode"
                        >
                          <el-option
                            v-for="item in baseInfo.currency"
                            :key="item.value + item.name"
                            :label="item.name"
                            :value="item.value"
                          />
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="备注" prop="remark">
                        <el-input
                          v-trim
                          v-model="formdata.remark"
                          :disabled="flag == 3"
                          clearable
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="18">
                      <el-form-item label="附件" prop="file_list">
                        <UploadFile
                          id="logo2"
                          :version="2"
                          :is-allow="flag != 3"
                          :files="formdata.file_list"
                          :max-files="9999"
                          :disabled="flag == 3"
                          class="uploadClas"
                          @changeFileList="uploadFile"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-row>

                <el-row
                  v-if="flag != 3 && formdata.src_type != 0"
                  class="mg_bom_10"
                >
                  <!-- 查看状态 以及 完善状态时不可修改 -->
                  <el-row>
                    <el-col :span="14">
                      <el-button
                        v-waves
                        :disabled="multipleSelection.length == 0"
                        class="filter-item"
                        round
                        type="default"
                        icon="el-icon-close"
                        @click="handleBatchDel"
                        >删除
                        <span v-if="multipleSelection.length"
                          >( {{ multipleSelection.length }} )</span
                        >
                      </el-button>
                      <el-button
                        v-waves
                        :disabled="
                          formdata.detail_list &&
                          formdata.detail_list.length == 0
                        "
                        class="filter-item hasIcon-btn"
                        round
                        type="default"
                        icon="el-icon-edit"
                        @click="handleOpenBatchDialog()"
                        >批量编辑</el-button
                      >
                      <el-button
                        v-if="flag == 4"
                        class="filter-item"
                        round
                        type="default"
                        @click="handleReseatDetailList"
                        >初始化</el-button
                      >
                    </el-col>
                    <el-col :span="10" class="text-right">
                      <el-button
                        class="filter-item hasIcon-btn"
                        round
                        type="default"
                        icon="el-icon-plus"
                        @click="handleAddSpecNo(2)"
                        >引用入库单</el-button
                      >
                    </el-col>
                  </el-row>
                </el-row>
                <el-table
                  v-loading="listLoading"
                  v-if="formdata.detail_list && flag != 3"
                  id="goodDetail"
                  ref="table1"
                  :key="999"
                  :data="formdata.detail_list"
                  :summary-method="getSummary"
                  :class="flag == 3 ? 'tableStyle2' : 'tableStyle3'"
                  :cell-class-name="cellClassName"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  @selection-change="handleSelectionChange"
                >
                  <el-table-column type="selection" align="center" width="40" />
                  <el-table-column
                    label="行号"
                    type="index"
                    align="left"
                    width="50"
                  />
                  <template v-for="(item, index) in headerData">
                    <el-table-column
                      v-if="item.is_show > 0"
                      :fixed="item.freeze_type == '' ? false : item.freeze_type"
                      :label="item.field_name"
                      :key="index"
                      :sortable="item.is_sort > 0"
                      :show-overflow-tooltip="item.show_tooltip > 0"
                      :prop="item.field_code"
                      :align="item.text_align"
                      :width="item.is_fixed_colwidth ? item.field_width : ''"
                      :min-width="item.field_width ? item.field_width : ''"
                    >
                      <!-- 表头处理 -->
                      <template slot="header" slot-scope="scope">
                        <span v-if="['num','refund_reason'].includes(item.field_code) && flag != 3&&formdata.src_type!=0" class="addcolor">*</span>

                        <span v-if="quoteType === 2 && item.field_code === 'is_deduction'" class="addcolor">*</span>

                        <span >{{item.field_name}}</span>
                      </template>
                      <!-- 表格插槽处理 -->
                      <template slot-scope="scope"> 
                        <!-- 自定义内容 -->
                        <span v-if="['avaliable_num','can_return_num','stock_num'].includes(item.field_code)">{{
                          number_format( scope.row[item.field_code],scope.row.unit_code === "KGM" ? 3 : 0)
                        }}</span>

                        <!-- 退货数量 -->
                        <el-form-item
                          v-else-if="item.field_code === 'num'"
                          ref="num"
                          :prop="'detail_list.' + scope.$index + '.num'"
                          :rules="[
                            { required: true, trigger: ['blur', 'change'] },
                          ]"
                          :show-message="false"
                          :label-width="'0'"
                        >
                          <el-input-number
                            v-trim
                            :precision="scope.row.unit_code === 'KGM' ? 3 : 0"
                            :min="scope.row.unit_code === 'KGM' ? 0.001 : 1"
                            :max="scope.row.can_return_num"
                            v-model="scope.row.num"
                            :controls="false"
                            :class="[
                              'text-right',
                              'w100',
                              scope.row.isGreaterNum ? 'is-error' : '',
                            ]"
                            size="mini"
                            @focus="focus($event)"
                            @change="handleChangeNum(scope.row)"
                          />
                        </el-form-item>
                        <!-- 退货原因 -->
                        <el-form-item v-else-if="item.field_code === 'refund_reason'" ref="num" :prop="'detail_list.'+scope.$index + '.refund_reason'" :rules="[{ required: true, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-select v-model="scope.row.refund_reason" class="filter-item w100" clearable placeholder="请选择" >
                            <el-option v-for="item in baseInfoInt.purchase_refund_reason" :key="item.value" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                        <!-- 人民币单价 -->
                        <span v-else-if="item.field_code === 'unit_price_rmb'">{{ number_format(scope.row.unit_price_rmb,6) }}</span>
                        <!-- 人民币总额 -->
                        <span v-else-if="item.field_code === 'amount_rmb'">{{ number_format(scope.row.amount_rmb, 2) }}</span>
                        <!-- 原币总额 -->
                        <span v-else-if="item.field_code === 'amount'">{{ number_format(scope.row.amount, 2) }}</span>
                        
                        <!-- 原币单价 -->
                        <div v-else-if="item.field_code === 'unit_price'">
                          <span
                            v-if="flag == 3 || !scope.row.priceLists || scope.row.priceLists.length <= 1"
                            >{{ number_format(scope.row.unit_price, 6) }}</span
                          >
                          <el-select
                            v-else
                            v-model.trim="scope.row.unit_price"
                            filterable
                            clearable
                            placeholder="原币单价"
                            style="width: 100%"
                            @change="handleChangePrice(scope.row)"
                          >
                            <el-option
                              v-for="item in scope.row.priceLists"
                              :key="item.unit_price"
                              :label="item.unit_price"
                              :value="item.unit_price"
                            />
                          </el-select>
                        </div>
                        <!-- 是否还量 -->
                        <el-form-item
                        v-else-if="item.field_code === 'is_deduction'"
                        ref="num"
                        :prop="'detail_list.' + scope.$index + '.is_deduction'"
                        :rules="[
                          {
                            required: quoteType === 1 ? false : true,
                            trigger: ['blur', 'change'],
                          },
                        ]"
                        :show-message="false"
                        :label-width="'0'"
                      >
                        <el-select
                          v-model="scope.row.is_deduction"
                          :disabled="
                            quoteType === 1 || formdata.purchase_type === 4
                          "
                          class="filter-item w100"
                          clearable
                          placeholder="请选择"
                        >
                          <el-option
                            v-for="item in baseInfoInt.common_bool"
                            :key="item.value"
                            :label="item.name"
                            :value="item.value"
                          />
                        </el-select>
                      </el-form-item>
                      <!-- 备注 -->
                        <el-form-item
                          v-else-if="item.field_code === 'remark'"
                          ref="remark"
                          :prop="'detail_list.' + scope.$index + '.remark'"
                          :show-message="false"
                          :label-width="'0'"
                        >
                          <el-input
                            v-trim
                            v-if="formdata.src_type != 0"
                            v-model="scope.row.remark"
                            placeholder="输入备注"
                            clearable
                            class="w100"
                            size="mini"
                          />
                          <span v-else>{{ scope.row.remark }}</span>
                        </el-form-item>
                        <span v-else-if="item.field_type === 'number'">
                          {{ number_format(scope.row[item.field_code]) }}
                        </span>
                        <span v-else-if="item.field_type === 'int'">
                          {{ number_format(scope.row[item.field_code], 0) }}
                        </span>
                        <!-- 数字(千分符) int(4位) -->
                        <span v-else-if="item.field_type === 'int4'">
                          {{ number_format(scope.row[item.field_code], 4) }}
                        </span>
                        <!-- 数字(千分符) int(6位) -->
                        <span v-else-if="item.field_type === 'int6'">
                          {{ number_format(scope.row[item.field_code], 6) }}
                        </span>
                        <span v-else>{{ scope.row[item.field_code] }}</span>
                      </template>
                    </el-table-column>
                  </template>
                </el-table>
                <CommonTable
                  v-if="flag == 3"
                  ref="CommonTable"
                  :list="formdata.detail_list"
                  :total="0"
                  :field-conf="fieldConf"
                  :summary-method="getSummary"
                  :is-show-summary="true"
                />
                <div class="flex_between_start amount_footer_wrapper color7f">
                  <div></div>
                  <div>
                    <span>
                      <span>订单含税金额</span>
                      <span class="orangeColor fz-ll mg_0_5">{{
                        number_format(amounts) || 0.0
                      }}</span
                      ><span>{{ formdata.currency_code }} </span>
                    </span>
                    <span
                      v-if="formdata.currency_code !== standard_currency"
                      class="mg_0_10"
                    >
                      <span class="mg_0_5">{{
                        number_format(amounts * formdata.exchange_rate) || 0.0
                      }}</span
                      ><span class="fz-s"> {{ standard_currency }}</span>
                    </span>
                  </div>
                </div>
              </el-form>
            </el-col>
            <el-col
              v-if="flag == 3"
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="border-left"
            >
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.order_status"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                parent-component-name="PurchaseApplyForOrderDetail"
                @spBtnOprFunc="spBtnOprFunc"
              >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <!-- 是否库存不足 -->
      <el-dialog
        :visible.sync="dialogVisable"
        :close-on-click-modal="false"
        :append-to-body="true"
        title="库存不足"
        width="1000px"
        top="2vh"
      >
        <p>以下商品可退货数量不足</p>
        <el-table
          v-loading="underStockLoading"
          id="goodDetail"
          ref="table2"
          :key="999"
          :data="underStockList"
          class="tableStyle2"
          border
          fit
          stripe
          highlight-current-row
          header-cell-class-name="headerstyle2"
          height="500"
        >
          <el-table-column
            label="商品编码"
            align="left"
            width="150"
            prop="goods_no"
          />
          <el-table-column label="商品名称" align="left" prop="goods_name" />
          <el-table-column
            label="可发库存"
            align="right"
            width="120"
            prop="avaliable_num"
          >
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.avaliable_num) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="可退数量"
            align="right"
            width="120"
            prop="can_return_num"
          >
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.can_return_num) }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="退货数量"
            align="right"
            width="120"
            prop="num"
          >
            <template slot-scope="scope">
              <span>{{ number_format(scope.row.num) }}</span>
            </template>
          </el-table-column>
        </el-table>

        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisable = false">关闭</el-button>
        </div>
      </el-dialog>
    </div>

    <!-- 引用采购单 -->
    <QuotePurchaseOrder
      ref="QuotePurchaseOrder"
      :record-data="formdata"
      :purchase-type="formdata.purchase_type"
      @addPurchaseOrder="addPurchaseOrder"
    />
    <!-- 引用商品 -->
    <AddGoods
      ref="addGoods"
      :filter_query="filter_query"
      :ref-type="'RefundOrderDetail'"
      @getGoodsData="addPurchaseOrder"
    />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
    <el-dialog
      :visible.sync="dialogBatchEditVisible"
      :append-to-body="true"
      title="批量编辑"
      width="400px"
      class="errorMessageList"
    >
      <el-form class="inputNum">
        <el-input-number
          v-trim
          :precision="0"
          :min="1"
          v-model="batchFormdata.num"
          :controls="false"
          placeholder="退货数量"
          class="inputNum w100 mg_bom_10"
          size="mini"
          @focus="focus($event)"
        />
        <el-select
          v-model="batchFormdata.refund_reason"
          class="w100 mg_bom_10"
          clearable
          placeholder="请选择退货原因"
        >
          <el-option
            v-for="item in baseInfoInt.purchase_refund_reason"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
        </el-select>
        <el-input
          v-trim
          v-model="batchFormdata.remark"
          placeholder="备注"
          clearable
        />
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogBatchEditVisible = false">取消</el-button>
        <el-button type="primary" @click="submitBatchFormData()"
          >确认</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { cloneDeep } from "lodash";
import commonForm from "@/api/commonPage/commonForm";
import commonList from "@/api/commonPage/commonList";
import Api from "@/api/purchaseSettlement/purchaseOrderList";
import returnApi from "@/api/purchaseSettlement/purchaseRefundOrder.js";
import UploadFile from "@/components/UploadFile";
import { number_format, addClac, changeType } from "@/utils/index";
import SupplierTemplate from "@/views/stockcontrol/components/SupplierTemplate";
import {
  CheckUserPower,
  ViewLog,
  SendBack,
  GetBaseDataInt,
  GetBaseData,
} from "@/api/common";
import {
  getCurrencyRateByCode,
  getCreatePaymentOrgList,
  getValueAddedTax,
} from "@/utils/purchaseSettlement";
import waves from "@/directive/waves"; // Waves directive
import "@/styles/purchaseSettlement/index.scss";
import DetailPreNextBtn from "@/components/DetailPreNextBtn";
import DetailMultiTabsContainer from "@/components/DetailMultiTabsContainer";
import CommonTable from "@/components/CommonTable";
import QuotePurchaseOrder from "./components/QuotePurchaseOrder";
import ApproveBtnGroup from "@/components/ApproveBtnGroup";
import Approvedepartment from "@/components/Approvedepartment";
import AddGoods from "../AddGoods";
import { GetUserListField } from "@/api/erpCommon";

export default {
  name: "RefundOrderDetail",
  directives: { waves },
  components: {
    UploadFile,
    SupplierTemplate,
    DetailPreNextBtn,
    DetailMultiTabsContainer,
    CommonTable,
    QuotePurchaseOrder,
    ApproveBtnGroup,
    Approvedepartment,
    AddGoods,
  },
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.provider_id) {
          return callback(new Error("请选择供应商"));
        } else {
          this.$refs.ruleForm.clearValidate("provider_id");
          callback();
        }
      });
    };
    return {
      tableKey2: 1,
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看 4 复制
      detailId: this.$route.query.id,
      refund_no: this.$route.query.refund_no,
      backUrl: this.$route.query.backUrl,
      formdata: {
        wdt_purchase_no: "",
        detail_list: [],
      },
      fieldConf: {},
      loading: false,
      saveLoading: false,
      btnPrev: false,
      btnNext: false,
      listLoading: false,
      baseInfo: {},
      baseInfoInt: {},
      organizationList: [],
      warehouseList: [],
      amounts: 0,
      rules: {
        company_no: [
          { required: true, message: "请选择公司主体", trigger: "change" },
        ],
        provider_id: [
          {
            required: true,
            validator: check_provider_id,
            trigger: ["change", "blur"],
          },
        ],
        warehouse_no: [
          { required: true, message: "请选择供出库仓库", trigger: "change" },
        ],
        currency_code: [
          { required: true, message: "请选择币种", trigger: "change" },
        ],
        refund_reason: [
          { required: true, message: "请填写退货原因", trigger: "blur" },
        ],
      },
      activeName: "refundOrderDetailList",
      standard_currency: "", // 本位币种
      module: "erp",
      docModel: "PurchaseReturn",
      mainQueryName: "PurchaseReturnMainGetSingle",
      detailQueryName: "PurchaseReturnDetailGetList",
      detailCopyQueryName: "PurchaseReturnDetailCopyGetList",
      approvePermissionData: {},
      multipleSelection: [],
      isDelete: false,
      isPushed: false,
      isRevocation: false,
      logData: {},
      modular_key: "pruchase_return_jjflow",
      approveActiveName: "approveAndComment",
      needShowTabName: [
        "approveAndComment",
        "reviewProcess",
        "checkLog",
        "operationLog",
      ],
      flowOperationData: {
        docModel: "PurchaseReturn",
        id: +this.$route.query.id,
      }, // 审批回调数据
      dialogVisable: false,
      underStockLoading: false,
      underStockList: [],
      operateType: 1, // 1提交审批，2保存并提交审批
      FlowForm: {}, // 审批相关的其他参数
      saveApi: "",
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      quoteType: "", // 1：无源单 2：入库
      filter_query: {},
      taxrateList: [],
      dialogBatchEditVisible: false,
      batchFormdata: {},
      headerData: [],
    };
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
    };
  },
  computed: {
    isDisable() {
      if (this.flag === "3") {
        return true;
      }

      if (this.flag === "2" && this.formdata.src_type === 0) {
        // 0 旺店通建单 1中台建单
        // 旺店通只能编辑：结算类型、退货原因、备注、附件
        return true;
      }
    },

    tableClass() {
      return +this.flag === 3 ? "tableStyle2" : "tableStyle3";
    },
  },
  watch: {
    "formdata.provider_id": {
      handler: function (newVal, oldVal) {
        if (!oldVal) return;
        if (newVal !== oldVal) {
          this.$set(this.formdata, "detail_list", []);
        }
      },
      deep: true,
    },
  },
  created() {
    this.getFieldList();
  },
  mounted() {
    this.getInfo();
    if (+this.$route.query.flag !== 1) {
      this.getDetailPageFor(this.detailId, 0);
    } else if (+this.$route.query.flag === 1) {
      const formdata = {
        refund_no: "待生成",
        detail_list: [],
        wdt_purchase_no: "",
        order_status: "0",
        purchase_type: 0,
      };
      this.$set(this, "formdata", formdata);
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate();
      });
    }
    if (+this.$route.query.flag === 4) {
      this.isUnderStock();
    }
  },
  methods: {
    changeType,
    number_format,
    addClac,
    getInfo() {
      this.getPurchaseWarehouseList();
      getCreatePaymentOrgList({ code_type: "paid_account" }).then((data) => {
        this.organizationList = data;
      });
      GetBaseDataInt({
        codetypes:
          "purchase_return_type_using,purchase_refund_settlement_type,purchase_refund_reason,common_bool",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfoInt = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });

      GetBaseData({
        codetypes:
          "purchase_refund_order_status_new,currency,purchase_refund_push_status",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },

    /**
     * @description: 获取表头信息
     * @return {*}
     */
    getFieldList() {
      GetUserListField({
        function_method: "GetPurchaseReturn",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          const list = response.data.res_content.field_list;
          this.$set(this, "headerData", list);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 根据公司id获取税率
    getValueAddedTaxList(currentNo) {
      const org_id = this.organizationList.filter(
        (el) => el.org_code === currentNo
      )[0].id;
      getValueAddedTax({ org_id }).then((data) => {
        this.$set(this, "taxrateList", data);
      });
    },
    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key,
      }).then(async (response) => {
        if (response.data.res_status_code === "0") {
          this.$set(this, "approvePermissionData", response.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 添加查阅记录
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: this.docModel,
      }).then((response) => {
        if (response.data.res_status_code !== "0") {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: "error",
          message: "没有上一条了",
        });
        return;
      }
      this.getDetailPageFor(this.detailId, -1);
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: "error",
          message: "没有下一条了",
        });
        return;
      }
      this.getDetailPageFor(this.detailId, 1);
    },
    async getDetailPageFor(id, offset = 0) {
      const { GetPageTurningId } = commonForm;
      let params = {};
      params = Object.assign(
        {},
        {
          docModel: this.docModel,
          queryName: "PurchaseReturnGetPageList",
          id: +id,
          offset,
        }
      );
      const paramsData = {
        module: this.module,
        params: { ...params },
      };
      this.loading = true;
      GetPageTurningId({
        ...paramsData,
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content;
          this.btnNext = res_content.enable_forward;
          this.btnPrev = res_content.enable_backforward;
          this.detailId = res_content.info;
          this.getDetail();
          this.editRoute(this.detailId); // 改变地址栏
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 主表详情
    async getDetail() {
      this.loading = true;
      const { GetDocumentById } = commonForm;
      let params = {};
      params = Object.assign(
        {},
        {
          docModel: this.docModel,
          queryName: this.mainQueryName,
          id: this.detailId,
        }
      );
      const mainParams = {
        module: this.module,
        params: { ...params },
      };
      await GetDocumentById(mainParams).then(async (res) => {
        if (res.data.res_status_code === "0") {
          const info = res.data.res_content.info;
          this.detailId = info.id;
          this.$set(this, "formdata", info);
          this.getCreatePaymentOrg();
          this.getValueAddedTaxList(this.formdata.company_no);
          if (this.flag === "3") {
            this.checkUserPermission();
            this.logData = {
              listQuery: {
                key: this.formdata.id,
                table: "erp_purchase_refund_order_tbl",
                serviceCode: this.module,
              },
            };
          }
          if ((this.flag === "3" || this.flag === "2") && info.id)
            this.addViewLog();
          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate();
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });

      await this.getDetailList();
    },
    // 子表详情
    async getDetailList() {
      const detailParams = {
        module: this.module,
        params: {
          docModel: this.docModel,
          queryName:
            this.flag == 4 ? this.detailCopyQueryName : this.detailQueryName,
          Query: {
            id: this.detailId,
          },
        },
      };
      this.listLoading = true;
      const { GetDocumentPageList } = commonList;
      await GetDocumentPageList(detailParams).then(async (res) => {
        this.loading = false;
        this.listLoading = false;
        if (res.data.res_status_code === "0") {
          const { data_list, field_conf } = res.data.res_content;
          const list = data_list;
          this.fieldConf = field_conf;
          this.quoteType = list[0].stockin_detail_id ? 2 : 1;
          this.$set(this.formdata, "detail_list", list);
          this.$nextTick(() => {
            if (this.flag !== "3") {
              this.formdata.detail_list.forEach((item) => {
                this.isGreaterThanAvaliableNum(item);
              });
            }

            // 复制时.退货数量可编辑且不可大于初始值
            if (this.flag == "4") {
              this.formdata.detail_list.forEach((item) => {
                this.$set(item, "initNum", item.num);
              });
            }
          });
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select();
    },
    handleChangeNum(row) {
      this.getOverseaAmount(row);
      this.isGreaterThanAvaliableNum(row);
    },
    handleChangePrice(row) {
      const data = row.priceLists.filter(
        (el) => el.unit_price === row.unit_price
      )[0];
      this.$set(row, "tax_group", data.tax_group);
      this.$set(row, "tax_rate", data.tax_rate);
      this.$set(row, "taxrate_name", data.taxrate_name);
      this.handleChangeNum(row);
    },
    // 计算总额
    getOverseaAmount(row) {
      this.$set(row, "amount", row.unit_price * row.num || 0); // 原币总额=原币单价*数量
      this.$set(row, "amount_rmb", row.unit_price_rmb * row.num || 0); // 人民币总额=人民币单价*数量
    },
    handleAddSpecNo(type) {
      if (
        this.quoteType &&
        this.quoteType !== type &&
        this.formdata.detail_list.length > 0
      ) {
        this.$confirm(
          "同一采购退货单仅可通过一种方式添加明细，确定后会清空原明细，是否继续?",
          "提示",
          {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning",
          }
        )
          .then(() => {
            this.$set(this.formdata, "detail_list", []);
            this.handleOpenDialog(type);
          })
          .catch(() => {
            return false;
          });
      } else {
        this.handleOpenDialog(type);
      }
    },
    handleOpenDialog(type) {
      this.$set(this, "quoteType", type);
      const {
        company_no,
        provider_id,
        provider_no,
        warehouse_no,
        currency_code,
      } = this.formdata;
      if (!company_no || !provider_id || !warehouse_no || !currency_code) {
        return this.$message({
          type: "error",
          message: "请先选择公司主体、供应商、出库仓库、币种再选择引用！",
        });
      }

      this.$nextTick(() => {
        if (type === 1) {
          this.filter_query = {
            provider_no,
            currency_code,
            warehouse_no,
          };
          this.$refs.addGoods && this.$refs.addGoods.handleOpen();
        } else {
          this.$refs["QuotePurchaseOrder"].handleOpen();
        }
      });
    },
    // 是否大于可发库存||可退数量
    isGreaterThanAvaliableNum(row) {
      const { wdt_spec_no, can_return_num ,stock_num} = row;
      let nums = 0;
      this.formdata.detail_list.forEach((item) => {
        if (item.wdt_spec_no === wdt_spec_no) {
          nums += item.num || 0;
        }
      });
      if (nums > stock_num) {
        this.formdata.detail_list.forEach((item) => {
          if (item.wdt_spec_no === wdt_spec_no) {
            this.$set(item, "isGreaterNum", true);
          }
        });
      } else if (row.num > can_return_num) {
        this.formdata.detail_list.forEach((item) => {
          if (item.wdt_spec_no === wdt_spec_no) {
            this.$set(item, "isGreaterNum", true);
          }
        });
      } else {
        this.formdata.detail_list.forEach((item) => {
          if (item.wdt_spec_no === wdt_spec_no) {
            this.$set(item, "isGreaterNum", false);
          }
        });
      }
    },
    async getUnderStockList() {
      this.underStockLoading = true;
      const { GetList } = commonList;
      const data = {
        module: this.module,
        params: {
          DocModel: this.docModel,
          queryName: "PurchaseReturnDetailCopyWaringGetList",
          Query: {
            id: this.detailId,
          },
        },
      };
      await GetList(data).then(async (res) => {
        this.underStockLoading = false;
        if (res.data.res_status_code === "0") {
          this.underStockList = res.data.res_content;
          if (this.underStockList.length) {
            this.dialogVisable = true;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    // 复制时是否库存不足
    isUnderStock() {
      this.getUnderStockList();
    },
    // 类型切换后，清空明细数据
    purchaseTypeHandle() {
      this.$set(this.formdata, "detail_list", []);
    },
    // 添加商品
    addPurchaseOrder(val) {
      // 复制时.退货数量可编辑且不可大于初始值
      if (this.flag == "4") {
        val &&
          val.forEach((item) => {
            this.$set(item, "initNum", item.num);
          });
      } else {
        val &&
          val.forEach((el) => {
            this.$set(
              el,
              "stockin_detail_id",
              el.stockin_detail_id ? el.stockin_detail_id : 0
            );
            if (el.num > el.can_return_num) {
              this.$set(el, "num", el.can_return_num);
            }
            // 当「类型」为「生产交付退货」时，则点击『引用入库单』后引用调拨入库单，且「是否还量」默认为否，不可编辑
            if (this.formdata.purchase_type === 4) {
              this.$set(el, "is_deduction", 0);
            }
          });
      }

      this.$set(this.formdata, "detail_list", [
        ...this.formdata.detail_list,
        ...cloneDeep(val),
      ]);
      this.$nextTick(() => {
        this.formdata.detail_list.forEach((item, index) => {
          this.$set(item, "line_num", index + 1);
          this.getOverseaAmount(item);
          this.isGreaterThanAvaliableNum(item);
        });
      });
    },
    handleSelectionChange(val) {
      this.multipleSelection = val;
    },
    // 删除明细行数据
    handleBatchDel() {
      const list = [...this.formdata.detail_list];
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.multipleSelection.forEach((el) => {
          list.forEach((item, index) => {
            if (el.line_num === item.line_num) {
              list.splice(index, 1);
            }
          });
        });
        this.$set(this.formdata, "detail_list", list);
        this.$set(
          this.formdata,
          "purchase_no",
          this.formdata.detail_list.length
            ? this.formdata.detail_list[0].purchase_no
            : ""
        );
        this.$set(
          this.formdata,
          "wdt_purchase_no",
          this.formdata.detail_list.length
            ? this.formdata.detail_list[0].wdt_purchase_no
            : ""
        );
        this.$nextTick(() => {
          this.formdata.detail_list.forEach((item, index) => {
            this.$set(item, "line_num", index + 1);
            this.isGreaterThanAvaliableNum(item);
          });
        });
      });
    },
    handleReseatDetailList() {
      // this.getDetailList()
      this.getDetail();
    },
    // 复制
    /* handleCopy() {
      this.$router.push({
        name: 'createRefundOrder',
        query: {
          backUrl: this.backUrl,
          flag: 4,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    }, */
    // 作废采购单
    handleNullify() {
      this.$confirm("确定作废?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.isDelete = true;
          const data = cloneDeep(this.getSaveParams(true));

          commonForm.SaveDocument(data).then((res) => {
            this.isDelete = false;
            if (res.data.res_status_code === "0") {
              this.$message({
                type: "success",
                message: "操作成功！",
              });
              this.closeCurrentPage();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
            }
          });
        })
        .catch(() => {});
    },
    // 删除采购单
    handleDelete() {
      this.$confirm("确定删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.isDelete = true;
          returnApi
            .DelPurchaseReturnById({ id: this.formdata.id })
            .then((res) => {
              this.isDelete = false;
              if (res.data.res_status_code === "0") {
                this.$message({
                  type: "success",
                  message: "操作成功！",
                });
                this.closeCurrentPage();
              } else {
                this.$message({
                  type: "error",
                  message: res.data.res_message,
                });
              }
            });
        })
        .catch(() => {});
    },
    // 撤回
    handleRevocationFor() {
      this.$confirm("是否撤回?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.isRevocation = true;
          const data = { DocModel: this.docModel, id: this.formdata.id };
          const params = {
            module: "erp",
            params: { ...data },
          };
          commonForm.commonReCall(params).then((response) => {
            this.isRevocation = false;
            if (response.data.res_status_code === "0") {
              this.$message({
                type: "success",
                message: "撤回成功",
              });
              this.getDetailPageFor(this.detailId, 0);
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration: "5000",
              });
            }
          });
        })
        .catch(() => {});
    },
    // 推送
    handlePushFor() {
      this.$confirm("是否推送?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.isPushed = true;
          returnApi.BatchPush([{ id: this.formdata.id }]).then((response) => {
            this.isPushed = false;
            if (response.data.res_status_code === "0") {
              this.$message({
                type: "success",
                message: "推送成功",
              });
              this.getDetailPageFor(this.detailId, 0);
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message,
                duration: "5000",
              });
            }
          });
        })
        .catch(() => {});
    },
    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data;
      const { reason: remark, node_id } = spBtnFormData;
      this.flowOperationData = Object.assign(this.flowOperationData, {
        remark,
      });
      spType === "100"
        ? this.sendBack(node_id)
        : spType === "99"
        ? this.successCheck()
        : this.rejectCheck();
    },
    // 审批回调事件
    spCallBack() {
      this.isShowSpModal = true;
      this.$refs["ApproveBtnGroup"].closeModal();
      this.closeCurrentPage();
    },
    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack(node_id) {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: node_id,
        remark: this.flowOperationData.reason,
      }).then(async (response) => {
        if (response.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: "退回成功！",
          });
          this.spCallBack();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      let params = {};
      params = Object.assign(
        {},
        {
          ...this.flowOperationData,
        }
      );
      const paramsData = {
        module: this.module,
        params: { ...params },
      };
      commonForm.commonApprove({ ...paramsData }).then((res) => {
        if (res.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: "审核成功！",
          });
          this.spCallBack();
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(
            res.data.res_message + "，确定后将自动驳回",
            "黑名单客户",
            {
              confirmButtonText: "确定",
              callback: (action) => {
                if (action && action === "confirm") {
                  this.rejectCheck();
                } else if (action && action === "cancel") {
                  this.spCallBack();
                }
              },
            }
          );
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      let params = {};
      params = Object.assign(
        {},
        {
          ...this.flowOperationData,
        }
      );
      const paramsData = {
        module: this.module,
        params: { ...params },
      };
      commonForm.commonReject({ ...paramsData }).then((res) => {
        if (res.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: "驳回成功！",
          });
          this.spCallBack();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    // 撤回
    revokeCheck() {
      this.$confirm("确认撤回?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
        beforeClose: (action, instance, done) => {
          if (action === "confirm") {
            instance.confirmButtonLoading = true;
            const params = {
              module: this.module,
              params: { ...this.flowOperationData },
            };
            commonForm
              .commonReCall({
                ...params,
              })
              .then((res) => {
                if (res.data.res_status_code === "0") {
                  this.$message({
                    type: "success",
                    message: "撤回成功！",
                  });
                  this.closeCurrentPage();
                } else {
                  this.$message({
                    type: "error",
                    message: res.data.res_message,
                  });
                }
                done();
                instance.confirmButtonLoading = false;
              });
          } else {
            done();
          }
        },
      })
        .then(() => {})
        .catch((err) => {
          console.log("撤回", err);
        });
    },
    // 翻页时替换路由地址
    editRoute(Id) {
      // eslint-disable-next-line one-var
      const route = Object.assign({}, this.$route),
        linkStr = "id=" + route.query.id,
        link = this.$route.fullPath.replace(linkStr, "id=" + Id);

      route.query = {
        backUrl: this.backUrl,
        flag: this.flag,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t,
      };
      window.history.pushState({}, "", "/#" + link);
      route.fullPath = link;
      this.$store.dispatch("editVisitedViews", route);
    },
    // 编辑
    toEdit() {
      this.$router.push({
        name: "editRefundOrder",
        query: {
          backUrl: this.backUrl,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t,
        },
      });
    },
    uploadFile(i) {
      this.$set(this.formdata, "file_list", i);
    },
    // 更新汇率(这里使用引用采购单汇率，不调用此方法)
    changeRate() {
      getCurrencyRateByCode({
        currency_code: this.formdata.currency_code,
      }).then((data) => {
        this.$set(this.formdata, "exchange_rate", data);
      });
    },
    // 公司主体变更
    handleChangeOrg(currentNo) {
      this.getPurchaseWarehouseListByOrg(currentNo); // 获取仓库列表
      this.getCreatePaymentOrg(); // 获取本位币
      this.cleardetailLsit();
      this.getValueAddedTaxList(currentNo);
    },

    // 币种变更
    changeCurrenyCode() {
      this.cleardetailLsit();
      this.changeRate();
    },

    // 根据公司编码获取仓库下拉列表
    async getPurchaseWarehouseListByOrg(currentNo) {
      this.$set(this.formdata, "warehouse_no", "");
      if (currentNo) {
        await this.getPurchaseWarehouseList({ nc_org_no: currentNo });
      }
    },
    // 获取仓库下拉列表
    getPurchaseWarehouseList(params) {
      Api.GetPurchaseWarehouseList({
        ...params,
        is_defective_goods: 1,
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.warehouseList = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.organizationList &&
        this.organizationList.forEach((el) => {
          if (el.org_code == this.formdata.company_no) {
            this.$set(this, "standard_currency", el.standard_currency);
          }
        });
      this.cleardetailLsit();
    },
    // 清空明细
    cleardetailLsit() {
      if (!this.formdata.detail_list) return;
      this.$set(this.formdata, "detail_list", []);
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return this.addClac(prev, curr);
        } else {
          return prev;
        }
      }, 0);
    },
    getSaveParams(IsNeedCancellation = false) {
      const formdata = cloneDeep(this.formdata);
      formdata.IsNeedCancellation = IsNeedCancellation;

      // 复制时，明细id都传0
      if (this.flag == "4") {
        formdata.id = 0;
        formdata.return_no_old = formdata.refund_no;
        formdata.detail_list.forEach((item) => {
          item.id = 0;
        });
        formdata.IsCopy = true;
      }
      const formData = {
        docModel: this.docModel,
        formData: JSON.stringify(formdata),
      };
      Object.keys(this.FlowForm).length > 0 &&
        this.$set(formData, "FlowForm", this.FlowForm);
      const params = {
        module: this.module,
        params: { ...formData },
      };
      return params;
    },
    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, "department_id", data);
      }
      this.operateType === 1 ? this.handleAudit() : this.submitRefundOrder();
    },
    // 提交审批
    handleAudit() {
      this.operateType = 1;
      this.saveLoading = true;
      const data = { DocModel: this.docModel, id: this.formdata.id };
      Object.keys(this.FlowForm).length > 0 &&
        this.$set(data, "FlowForm", this.FlowForm);
      const params = {
        module: "erp",
        params: { ...data },
      };
      commonForm.CreateJJFlow(params).then((response) => {
        this.saveLoading = false;
        if (response.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: "提交成功",
          });
          this.closeCurrentPage();
        } else if (+response.data.res_status_code === 99099) {
          this.$refs.approvedepartment.getDepartmentList();
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    // 保存
    saveRefundOrder(api) {
      this.operateType = 2;
      if (!this.formdata.detail_list.length) {
        return this.$message({
          type: "error",
          message: "请至少选择一条明细数据！",
        });
      }
      const isGreaterNum = this.formdata.detail_list.some(
        (item) => item.isGreaterNum
      );
      if (isGreaterNum) {
        return this.$message({
          type: "error",
          message: "退货数量不可超过可退数量和库存数量！",
        });
      }
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.saveApi = api;
          if (api == "SaveDocumentAndSubmitApproval") {
            this.$refs.approvedepartment.getDepartmentList();
          } else {
            this.submitRefundOrder();
          }
        }
      });
    },
    submitRefundOrder() {
      const data = this.getSaveParams();
      this.saveLoading = true;
      commonForm[this.saveApi](data).then((res) => {
        this.saveLoading = false;
        if (res.data.res_status_code === "0") {
          this.$message({
            type: "success",
            message: "保存成功！",
          });
          this.closeCurrentPage();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message,
          });
        }
      });
    },
    handleOpenBatchDialog() {
      this.dialogBatchEditVisible = true;
      this.$set(this, "batchFormdata", {});
    },
    submitBatchFormData() {
      const detail_list = this.formdata.detail_list;
      const { num, refund_reason, remark } = this.batchFormdata;
      if (Object.keys(this.batchFormdata).length > 0) {
        detail_list.forEach((el) => {
          this.$set(el, "num", num || el.num);
          this.$set(el, "refund_reason", refund_reason || el.refund_reason);
          this.$set(el, "remark", remark || el.remark);
          this.handleChangeNum(el);
        });
      }
      this.dialogBatchEditVisible = false;
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate();
      });
    },
    cellClassName({ row, column }) {
      const propertyList = ["num", "remark", "refund_reason", "is_deduction"];
      if (this.flag !== "3" && this.formdata.src_type != 0) {
        if (
          propertyList.includes(column.property) ||
          (row.priceLists &&
            row.priceLists.length > 1 &&
            column.property === "unit_price") ||
          (column.property === "tax_group" && this.quoteType === 1)
        ) {
          return "inputCell";
        }
      }
    },
    // 总计
    getSummary(param) {
      const { columns, data } = param;
      const sums = [];
      const values = {};
      values["can_return_num"] = data.map((item) =>
        Number(item["can_return_num"])
      );
      values["amount"] = data.map((item) => Number(item["amount"]));
      values["num"] = data.map((item) => Number(item["num"]));
      values["amount_rmb"] = data.map((item) => Number(item["amount_rmb"]));
      values["actual_amount"] = data.map((item) =>
        Number(item["actual_amount"])
      );
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计";
          return;
        }
        switch (column.property) {
          case "can_return_num":
            sums[index] = this.sum(values["can_return_num"]);
            sums[index] = this.number_format(
              sums[index],
              +this.flag === 3 ? 4 : 3
            );
            break;
          case "amount":
            this.$set(this, "amounts", this.sum(values["amount"]));
            sums[index] = this.number_format(this.amounts);
            break;
          case "num":
            sums[index] = this.sum(values["num"]);
            sums[index] = this.number_format(
              sums[index],
              +this.flag === 3 ? 4 : 3
            );
            break;
          case "amount_rmb":
            sums[index] = this.sum(values["amount_rmb"]);
            sums[index] = this.number_format(sums[index]);
            break;
          case "actual_amount":
            sums[index] = this.sum(values["actual_amount"]);
            sums[index] = this.number_format(sums[index]);
            break;
          default:
            break;
        }
      });
      return sums;
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch("delView", this.$route);
      this.$router.push({
        name: "purchaseRefundOrderList",
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        },
      });
    },
  },
};
</script>

<style lang="scss" scoped>
#goodDetail .is-error {
  border: 1px solid transparent;
  border-color: #f56c6c !important;
}
.amount_footer_wrapper {
  margin-top: 20px;
  font-size: 13px;
  text-align: right;

  span {
    display: inline-block;
    font-size: 14px;
  }
  .orangeColor {
    font-size: 18px;
  }

  .fz-s {
    font-size: 12px;
  }

  p {
    margin: 0 0 8px 0;
    height: 18px;
    line-height: 18px;
    clear: both;
  }
}
</style>
