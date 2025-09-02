
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <el-button
                  v-waves
                  v-if="flag<3"
                  :loading="saveLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="savePurchaseCheckOrder(1)">保存</el-button>
                <el-button
                  v-waves
                  v-if="flag<3"
                  :loading="saveAuditLoading"
                  size="mini"
                  class="primary-btn"
                  type="primary"
                  @click="savePurchaseCheckOrder(2)">保存并提交审批</el-button>
                <el-button
                  v-if="flag<3"
                  type="default"
                  class="hasIcon-btn color333"
                  icon="el-icon-close"
                  @click="closeCurrentPage">取消</el-button>
                <span v-if="flag==3">
                  <el-button
                    v-waves
                    v-if="formdata.order_status=='05'"
                    class="hasIcon-btn color333"
                    size="mini"
                    type="default"
                    icon="el-icon-edit"
                    @click="toEdit">编辑</el-button>
                  <el-button
                    v-waves
                    v-if="formdata.order_status=='05'"
                    :loading="pushLoading"
                    class="primary-btn hasIcon-btn"
                    size="mini"
                    type="primary"
                    @click="handleAuditChooseDep">提交审批</el-button>
                  <el-button
                    v-waves
                    v-if="approvePermissionData.is_revoke && formdata.order_status==10"
                    :loading="revokeLoading"
                    class="hasIcon-btn color333"
                    size="mini"
                    type="default"
                    @click="handleRevoke">撤销审批</el-button>
                  <el-button v-waves v-if="formdata.order_status == '30' || formdata.order_status == '35'" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="toCreatePayOrder()">去付款</el-button>
                  <tag v-if="formdata.order_status!=='05'" :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag>
                </span>

              </el-col>
              <el-col :span="8" class="el-dropdown-container flex_center_center">
                <el-dropdown v-if="flag>1" trigger="click" placement="bottom-start">
                  <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                  <el-dropdown-menu slot="dropdown">
                    <el-dropdown-item v-if="formdata.order_status=='05' || formdata.order_status=='30'" icon="el-icon-close" @click.native="handleNullify">作废</el-dropdown-item>
                    <el-dropdown-item :icon="downFlag?'el-icon-loading':'el-icon-download'" :disabled="downFlag" @click.native="handleDownload">导出</el-dropdown-item>
                  </el-dropdown-menu>
                </el-dropdown>
              </el-col>
              <el-col v-if="flag==3" :span="8" class="flex_end_center pd0_5">
                <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                <ApproveBtnGroup
                  v-if="approvePermissionData.is_reciew"
                  :is-show-btn="approvePermissionData.is_reciew"
                  :id="detailId"
                  :modular_key="modular_key"
                  :back-btn-disable="true"
                  @spBtnOprFunc="spBtnOprFunc" />
                <DetailPreNextBtn
                  v-if="flag==3"
                  :btn-prev="btnPrev"
                  :btn-next="btnNext"
                  :cannot-tab-change="loading || jjflowModalIsShow"
                  @handleArrowDown="handleArrowDown"
                  @handleArrowUp="handleArrowUp" />
              </el-col>
            </el-row>
          </el-col>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="120px" class="common-height" >
                <div v-if="flag==3 && formdata.jump_infos" class="flex_end_center bor-bottom color7f">
                  <div v-for="(item,index) in formdata.jump_infos" :key="index" class="flex_start_center topRightLink cp" @click="toLink(item)">
                    <svg-icon :class-name="item.icon" :icon-class="item.icon" />
                    <div class="pl-10">
                      <div v-if="item.documents_no" class="amount">{{ item.documents_no.split(",").length }}</div>
                      <div v-else class="amount">0</div>
                      <div>{{ item.documents_type }}</div>
                    </div>
                  </div>
                </div>
                <div class="pd10">
                  <el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="对账单号" prop="check_no">
                          <el-input v-trim v-model="formdata.check_no" disabled clearable placeholder="请输入对账单号" />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="订单状态" prop="order_status">
                          <el-select
                            v-trim
                            ref="shopselect"
                            v-model="formdata.order_status"
                            disabled
                            filterable
                            style="width:100%;"
                            placeholder="请选择订单状态">
                            <el-option
                              v-for="(item) in baseInfo.check_order_status"
                              :key="item.value + item.name"
                              :label="item.name"
                              :value="item.value"/>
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
                        <el-form-item label="单据类型" prop="receipts_type">
                          <el-select
                            v-trim
                            v-model="formdata.receipts_type"
                            disabled
                            class="filter-item w100"
                            clearable
                            placeholder="选择单据类型">
                            <el-option
                              v-for="item in baseInfo.check_receipts_type"
                              :key="item.value + item.name"
                              :label="item.name"
                              :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="付款公司" prop="prepay_nc_org_no">
                          <el-select
                            v-trim
                            v-model="formdata.prepay_nc_org_no"
                            class="filter-item w100"
                            clearable
                            disabled
                            placeholder="选择公司">
                            <el-option
                              v-for="item in organizationList"
                              :key="item.org_code + item.org_short_name"
                              :label="item.org_short_name"
                              :value="item.org_code"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="对账/发票日期" prop="check_time">
                          <el-date-picker
                            v-trim
                            v-model="formdata.check_time"
                            disabled
                            type="date"
                            placeholder="请选择"
                            class="filter-item w100"
                            clearable
                            value-format="yyyy-MM-dd"/>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="供应商参考号" prop="supplier_reference_no">
                          <el-input v-trim :disabled="flag==3" v-model="formdata.supplier_reference_no" clearable />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="币种" prop="currency_code">
                          <el-select
                            v-trim
                            v-model="formdata.currency_code"
                            class="filter-item w100"
                            clearable
                            disabled
                            placeholder="请选择">
                            <el-option
                              v-for="item in baseInfo.currency"
                              :key="item.value + item.name"
                              :label="item.name"
                              :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="汇率" prop="exchange_rate">
                          <el-input
                            v-trim
                            v-model="formdata.exchange_rate"
                            :disabled="flag==3"
                            placeholder="请填写"
                            clearable
                            style="width:85%" />
                          <i v-if="flag < 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="付款方式" prop="payment_type">
                          <el-select
                            v-trim
                            v-model="formdata.payment_type"
                            :disabled="flag==3"
                            class="w100"
                            clearable
                            placeholder="请选择">
                            <el-option
                              v-for="item in baseInfo.purchase_check_payment_type "
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="最晚付款日期" prop="expected_prepayment_time">
                          <el-date-picker
                            v-trim
                            :disabled="flag == 3"
                            v-model="formdata.expected_prepayment_time"
                            :picker-options="pickerOptions"
                            type="date"
                            placeholder="请选择"
                            class="filter-item w100"
                            clearable
                            value-format="yyyy-MM-dd"/>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="18">
                        <el-form-item label="备注" prop="remark">
                          <el-input
                            v-trim
                            v-model="formdata.remark"
                            :disabled="flag==3"
                            placeholder="请填写"
                            clearable
                            type="textarea"
                            class="filter-item w100" />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="标记" prop="mark">
                          <el-input v-trim v-model="formdata.mark" :disabled="flag==3" clearable />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="18">
                        <el-form-item label="附件" prop="file_list">
                          <UploadFile
                            id="logo2"
                            :version="2"
                            :is-allow="flag < 3"
                            :files="formdata.file_list"
                            :max-files="9999"
                            :disabled="flag==3"
                            class="uploadClas"
                            @changeFileList="uploadFile"/>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-tabs v-model="activeName" @tab-click="handleClickTab">
                      <el-tab-pane label="源单详情" name="originalOrderDetails"/>
                      <el-tab-pane label="出入库汇总" name="summaryList"/>
                    </el-tabs>
                    <el-row v-if="flag<3 && activeName==='originalOrderDetails'" class="mg_bom_10">
                      <el-col :span="14">
                        <el-button
                          v-waves
                          :disabled="multipleSelection.length == 0"
                          class="filter-item"
                          round
                          type="default"
                          icon="el-icon-close"
                          @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                      </el-col>
                      <el-col :span="10" class="text-right">
                        <el-button
                          v-waves
                          class="filter-item hasIcon-btn"
                          round
                          type="default"
                          icon="el-icon-plus"
                          @click="referenceDocuments()">引用采购单</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                  <template v-if="activeName==='originalOrderDetails'">
                    <ux-grid
                      v-if="formdata.detail_list"
                      ref="plxTable"
                      :data="formdata.detail_list"
                      :cell-class-name="cellClassName"
                      :class="flag==3?'tableStyle2':'tableStyle3'"
                      :edit-config="flag<3?{trigger: 'click', mode: 'cell'}:false"
                      :summary-method="getSummary"
                      :rules="tableRules"
                      :show-overflow="false"
                      :header-cell-class-name="headerCellClass"
                      border
                      max-height="400"
                      fit
                      stripe
                      keep-source
                      show-summary
                      @header-click="handleBatchEdits"
                      @selection-change="handleSelectionChange"
                      @cell-click="handleCellClick"
                    >
                      <ux-table-column v-if="flag < 3" type="checkbox" width="30"/>
                      <ux-table-column type="index" title=" " field="index" width="50" align="center"/>
                      <ux-table-column title="源单单号" field="wdt_purchase_no" width="130"/>
                      <ux-table-column :sortable="flag==3" title="货品编号" field="wdt_spec_no" width="100"/>
                      <ux-table-column title="货品名称" field="goods_name" width="250"/>
                      <ux-table-column :sortable="flag==3" :edit-render="{autofocus: '.el-input__inner'}" field="check_num" title="对账数" align="right" width="100">
                        <template slot-scope="{column}" slot="header">
                          <div slot="reference" class="cp">
                            <span v-if="flag < 3" class="addcolor">*</span>
                            <span>{{ column.title }} </span>
                          </div>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-input-number
                            v-trim
                            :min="0"
                            v-model="scope.row.check_num"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @input="$refs.plxTable.updateStatus(scope)"
                            @change="handlePricechange(scope.row)"/>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ scope.row.check_num?number_format(scope.row.check_num,0):scope.row.check_num }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="原币单价" field="oversea_price" width="80" align="right">
                        <template slot-scope="{column}" slot="header">
                          <div slot="reference" class="cp">
                            <span v-if="flag < 3" class="addcolor">*</span>
                            <span>{{ column.title }} </span>
                          </div>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-input-number
                            v-trim
                            :precision="6"
                            :min="0"
                            v-model="scope.row.oversea_price"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @input="$refs.plxTable.updateStatus(scope)"
                            @change="handlePricechange(scope.row)"/>
                        </template>
                        <template slot-scope="scope">
                          <span >{{ scope.row.oversea_price?number_format(scope.row.oversea_price,6):scope.row.oversea_price }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="原币金额" field="oversea_amount" align="right">
                        <template slot-scope="{column}" slot="header">
                          <div slot="reference" class="cp">
                            <span v-if="flag < 3" class="addcolor">*</span>
                            <span>{{ column.title }} </span>
                          </div>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-input-number
                            v-trim
                            :precision="2"
                            :min="0"
                            v-model="scope.row.oversea_amount"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @input="$refs.plxTable.updateStatus(scope)"
                            @change="handleAmountChange(scope.row)"/>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ scope.row.oversea_amount?number_format(scope.row.oversea_amount):scope.row.oversea_amount }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="折扣" field="discount" align="right">
                        <template slot="header" slot-scope="scope">
                          <el-popover v-trim v-model="visible_discount" placement="top" width="300" trigger="manual">
                            <div>
                              <p class="bold fz-l">批量修改折扣</p>
                              <el-form ref="handleBatchEdit2" :model="handleBatchEdit2" label-width="0px" class="rateData">
                                <el-form-item :rules="[{ required: true, message:'请输入折扣', trigger: ['blur','change']}]" prop="discount" >
                                  <el-input-number
                                    v-trim
                                    v-model="handleBatchEdit2.discount"
                                    :min="0"
                                    :controls="false"
                                    placeholder="输入折扣"
                                    clearable
                                    style="width:90%"
                                    class="inputNum inputRate"
                                    @change="validDiscount(handleBatchEdit2)"/>
                                  <span class="rateAppend">%</span>
                                </el-form-item>
                              </el-form>
                              <div slot="footer" class="text-right">
                                <el-button @click="visible_discount = false">取消</el-button>
                                <el-button type="primary" @click="batchEditSave('handleBatchEdit2','discount')">确定</el-button>
                              </div>
                            </div>
                            <div slot="reference">
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>折扣(%) </span><i v-if="flag < 3" class="el-icon-edit"></i>
                            </div>
                          </el-popover>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-input-number
                            v-trim
                            :precision="2"
                            :min="0"
                            v-model="scope.row.discount"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @input="$refs.plxTable.updateStatus(scope)"
                            @change="handleDiscountchange(scope.row)"/>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ scope.row.discount?number_format(scope.row.discount):scope.row.discount }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="实际金额" field="actual_amount" align="right">
                        <template slot="header" slot-scope="scope">
                          <span v-if="flag < 3" class="addcolor">*</span>
                          <span>实际金额</span>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-input-number
                            v-trim
                            :precision="2"
                            :min="0"
                            v-model="scope.row.actual_amount"
                            :controls="false"
                            class="text-right w100"
                            size="mini"
                            @focus="focus($event)"
                            @input="$refs.plxTable.updateStatus(scope)"
                            @change="changeActualAmount(scope.row)"/>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ number_format(scope.row.actual_amount) }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input'}" title="税率" field="tax_group" align="right">
                        <template slot="header" slot-scope="scope">
                          <el-popover v-trim v-model="visible_tax_group" placement="top" width="300" trigger="manual">
                            <div>
                              <p class="bold fz-l">批量修改税率</p>
                              <el-form ref="handleBatchEdit3" :model="handleBatchEdit3" label-width="0px" class="rateData">
                                <el-form-item :rules="[{ required: true, message: '请选择税率', trigger: 'change' }]" label="">
                                  <el-select
                                    v-trim
                                    v-model="handleBatchEdit3.tax_group"
                                    class="filter-item w100"
                                    clearable
                                    placeholder="请选择"
                                    style="width:100%;">
                                    <el-option
                                      v-for="item in baseInfo.PurchaseTaxRate"
                                      :key="item.tax_group"
                                      :label="item.taxrate_name"
                                      :value="item.tax_group"/>
                                  </el-select>
                                </el-form-item>
                              </el-form>
                              <div slot="footer" class="text-right">
                                <el-button @click="visible_tax_group = false">取消</el-button>
                                <el-button type="primary" @click="batchEditSave('handleBatchEdit3','tax_group')">确定</el-button>
                              </div>
                            </div>
                            <div slot="reference" class="cp">
                              <span v-if="flag<3" class="addcolor">*</span>
                              <span>税率</span>
                              <i v-if="flag<3" class="el-icon-edit"></i>
                            </div>
                          </el-popover>
                        </template>
                        <template slot="edit" slot-scope="scope">
                          <el-select
                            v-trim
                            :ref="'tax_group'+scope.row.commission_account_no+scope.row.wdt_spec_no"
                            v-model="scope.row.tax_group"
                            class="filter-item w100"
                            clearable
                            placeholder="请选择"
                            style="width:100%;"
                            @change="$refs.plxTable.updateStatus(scope)"
                          >
                            <el-option
                              v-for="item in baseInfo.PurchaseTaxRate"
                              :key="item.tax_group"
                              :label="item.taxrate_name"
                              :value="item.tax_group"/>
                          </el-select>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ getCurrentTaxrateName(scope.row) }}</span>
                        </template>
                      </ux-table-column>
                      <ux-table-column :edit-render="{autofocus: '.el-input__inner'}" title="备注" field="remark" align="right">
                        <template slot="edit" slot-scope="scope">
                          <el-input
                            v-trim
                            v-model="scope.row.remark"
                            :rows="2"
                            class="text-right w100"
                            type="textarea"
                            @focus="focus($event)"/>
                        </template>
                        <template slot-scope="scope">
                          <span>{{ scope.row.remark }}</span>
                        </template>
                      </ux-table-column>
                    </ux-grid>
                    <div class="flex_between_start mt_20">
                      <div>
                        <div
                          v-for="(item,index) in formdata.provider_prepay_info"
                          v-show="formdata.provider_prepay_info && formdata.provider_prepay_info.length>0 && item.visibleViews"
                          :key="index"
                          class="flex_between_center left_footer tipsContainer">
                          <p class="mg_0">
                            <i class="el-icon-warning inline-block fz-m"></i><span class="inline-block ml_05">预付未核销金额：</span>
                            <span class="bold">{{ number_format(item.amount) }} </span><span>{{ item.currency_code }}</span>
                          </p>
                          <i class="el-icon-close block coloraaa fz-m bold cp ml_10" @click="closeCurrentViews(item)"></i>
                        </div>
                      </div>
                      <!-- 表格底部金额模块 -->
                      <div class="amount_footer color7f">
                        <p>
                          <span>对账总金额</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(overseaAmountTotal) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(overseaAmountTotal*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                        <p>
                          <span>优惠金额</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(actualAmountTotal - overseaAmountTotal) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']"> {{ number_format((actualAmountTotal - overseaAmountTotal)*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                        <p>
                          <span class="fz-m bold">实际总金额</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(actualAmountTotal) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(actualAmountTotal*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                        <div class="amount_line"></div>
                        <p v-for="(item,index) in procurementFlow" v-show="procurementFlow" :key="index">
                          <el-popover placement="left-end" title="付款核销信息" width="300" trigger="hover">
                            <div class="tips-content">
                              <el-row>
                                <el-col :span="6" class="text-right">金额:</el-col>
                                <el-col :span="12" class="pl-10">{{ item.verification_oversea_amount }} {{ formdata.currency_code }}</el-col>
                              </el-row>
                              <el-row>
                                <el-col :span="6" class="text-right">付款单号:</el-col>
                                <el-col :span="16" class="pl-10">{{ item.payment_no }}</el-col>
                              </el-row>
                              <el-row>
                                <el-col :span="6" class="text-right">付款日期:</el-col>
                                <el-col :span="16" class="pl-10">{{ parseTime(item.payment_date,"{y}-{m}-{d}") }}</el-col>
                              </el-row>
                              <el-row>
                                <el-col :span="6" class="text-right">付款备注:</el-col>
                                <el-col :span="16" class="pl-10">{{ item.remark ? item.remark:"无" }}</el-col>
                              </el-row>
                            </div>
                            <i slot="reference" class="el-icon-info cp"></i>
                          </el-popover>
                          <span>{{ item.receipts_type_name }}</span>
                          <span>已付于{{ parseTime(item.payment_date,"{y}-{m}-{d}") }}</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(item.verification_oversea_amount) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(item.verification_oversea_amount*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                        <div v-if="procurementFlow && procurementFlow.length>0" class="amount_line"></div>
                        <p>
                          <span class="fz-m bold">未付金额</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(unpaidAmountTotal) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(unpaidAmountTotal*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                      </div>
                    </div>
                  </template>
                  <!-- 出入库汇总 -->
                  <template v-if="activeName==='summaryList'">
                    <CommonTable
                      ref="commonTable"
                      :list="summaryObj.list"
                      :total="summaryObj.total"
                      :field-conf="summaryObj.fieldConf"
                      :list-query="summaryObj.listQuery"
                      :list-loading="summaryObj.listLoading"
                      :summary-method="summaryMethod"
                      max-height="400"
                      @refresh="getList"/>
                  </template>
                </div>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left common-height">
              <DetailMultiTabsContainer
                v-if="detailId && !(/PK/g.test(detailId))"
                :id="detailId"
                :active_status="formdata.order_status"
                :log-type="'erp_purchase_check_order_tbl'"
                :modular_key="modular_key"
                :log-detail-type="'erp_purchase_check_order_detial_tbl'"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                :doc-model="docModel"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <!-- 引用采购单 -->
    <Recombination ref="Recombination" :icon-flag="false" top="2vh" width="1200" height="620" title="选择采购单明细">
      <div slot="body">
        <QuotePurchaseList
          ref="purchaseListchild"
          :purchase-detail-list="PurchaseDetailList"
          :deleted-purchase-detail-list="delDetailList"
          :query="query"
          company-field="company_no"
          ref-type="refPurchaseOrderForCheckOrder"
          @getGoodsData="getGoodsData"
          @handleCloseThat="handleCloseThat" />
      </div>
    </Recombination>
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />

  </div>
</template>

<script>
import '@/styles/purchaseSettlement/index.scss'
import Api from '@/api/purchaseSettlement/purchaseCheckOrderList'
import { CheckUserPower, ViewLog, SendBack } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import { number_format, parseTime, addClac } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import {
  getWarehouseList,
  getCurrencyRateByCode,
  getBaseData,
  getValueAddedTax,
  getCreatePaymentOrgList
} from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import QuotePurchaseList from '../QuotePurchaseList'
import Recombination from '@/components/Recombination'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Approvedepartment from '@/components/Approvedepartment'
import { mapGetters } from 'vuex'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'

export default {
  name: 'EditPurchaseCheckOrder',
  directives: { waves },
  components: {
    UploadFile,
    SupplierTemplate,
    QuotePurchaseList,
    Recombination,
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    Approvedepartment,
    DetailPreNextBtn,
    CommonTable
  },
  data() {
    return {
      pushLoading: false,
      revokeLoading: false,
      visible_discount: false, // 批量修改折扣
      visible_tax_group: false, // 批量修改汇率
      handleBatchEdit2: {
        discount: undefined
      },
      handleBatchEdit3: {
        tax_group: undefined
      },
      handleBatchEdit4: {
        oversea_price: undefined
      },
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看
      detailId: this.$route.query.id,
      ref_head_id: this.$route.query.ref_head_id,
      formdata: {
        detail_list: []
      },
      originDetailList: [],
      loading: false,
      saveLoading: false,
      saveAuditLoading: false,
      btnPrev: false,
      btnNext: false,
      listLoading: false,
      baseInfo: {},
      organizationList: [], // 公司列表
      warehouseList: [],
      rules: {
        expected_prepayment_time: [
          { required: true, message: '请选择最晚付款日期', trigger: 'change' }
        ],
        exchange_rate: [
          { required: true, message: '请填写汇率', trigger: 'blur' }
        ],
        payment_type: [
          { required: true, message: '请选择付款方式', trigger: 'blur' }
        ],
        check_time: [
          { required: true, message: '请选择发票日期', trigger: 'blur' }
        ]
      },
      tableRules: {
        check_num: [{ required: true, message: '请填写对账数' }],
        oversea_price: [{ required: true, message: '请填写原币单价' }],
        oversea_amount: [{ required: true, message: '请填写原币金额' }],
        discount: [{ required: true, message: '请填写折扣' }],
        actual_amount: [{ required: true, message: '请填写实际金额' }],
        tax_group: [{ required: true, message: '请填写税率' }]
      },
      multipleSelection: [],
      dialogVisible: false,
      apiGetList: [
        'GetPurchaseCheckInfoByIdForCreateCheck',
        'GetPurchaseCheckOrderById'
      ],
      backUrl: this.$route.query.backUrl,
      documentType: [], // 单据类型
      overseaAmountTotal: 0, // 对账总金额
      actualAmountTotal: 0, // 实际总金额
      unpaidAmountTotal: 0, // 未付金额
      discounts: 0, // 折扣
      delDetailList: [], // 存储删除list
      PurchaseDetailList: [], // 列表数组
      approveData: {},
      approveList: ['ApprovalPurchaseCheck', 'OverrulePurchaseCheck'],
      procurementFlow: [], // 采购流水
      isShowSpModal: false,
      modular_key: 'purchase_check_apply',
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      docModel: 'PurchaseCheck',
      standard_currency: '', // 本位币种
      approvePermissionData: {},
      isSaveAndAduit: false,
      query: {},
      downFlag: false,
      activeName: 'originalOrderDetails',
      pickerOptions: {
        disabledDate(time) {
          return time.getTime() < Date.now() - 8.64e7
        }
      },
      summaryObj: {
        list: [],
        total: 0,
        fieldConf: {},
        listQuery: {},
        listLoading: false
      }
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.overseaAmountTotal).toString().length > 5
    },
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters([
      'jjflowModalIsShow'
    ])
  },
  created() {
    this.getInfo()
    this.getDetail(this.detailId, 0)
    this.getList()
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    // 出入库汇总处理
    getList(data = {}) {
      Api.GetPurchaseCheckStockDetail({ id: this.detailId }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.summaryObj.list = res.data.res_content.data_list
          this.summaryObj.total = res.data.res_content.total_count
          this.summaryObj.fieldConf = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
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
    handleClickTab(tab, event) {
      console.log(tab, event)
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
    // 查询详情
    async getDetail(id, offset = 0) {
      let listQuery = { id, offset }
      if (this.flag == 1) {
        const ids = JSON.parse(localStorage.getItem(this.$route.name))
        listQuery = { ...ids, type: this.$route.query.type }
      } else if (this.flag == 3 && /PK/g.test(this.detailId)) {
        listQuery = {
          order_no: this.detailId,
          order_type: 'PK',
          ref_head_id: this.ref_head_id
        }
      }
      this.loading = true
      Api[this.apiGetList[this.flag == 1 ? 0 : 1]](listQuery).then(
        async(res) => {
          if (res.data.res_status_code == 0) {
            const info = res.data.res_content.info
            if (this.flag == 3) this.editRoute(info.id)
            if (info) {
              this.detailId = info.id
              !info.file_list ? info.file_list = [] : ''
              info.request_no == '' || !info.request_no ? (info.request_no = '待生成') : ''
              info.expected_prepayment_time = this.parseTime(info.expected_prepayment_time, '{y}-{m}-{d}') // 最晚付款日期格式化
              if (this.flag == 1) info.check_time = new Date()
              info.check_time = this.parseTime(info.check_time, '{y}-{m}-{d}') // 对账日期格式化
              if (!info.payment_type) info.payment_type = '00'
              // 处理明细列表数据
              info.detail_list && info.detail_list.length > 0 && info.detail_list.forEach((el) => {
                if (el.discount) {
                  el.discount = Number(this.number_format(el.discount * 100)) // 编辑时折扣*100
                }
              })
              this.flag == 2 ? this.originDetailList = [...info.detail_list] : ''
              await this.getValueAddedTaxList(info.prepay_nc_org_id) // 获取税率
              this.$set(this, 'formdata', info)
              this.getCreatePaymentOrg()
              this.$nextTick(() => {
                this.$refs.ruleForm.clearValidate()
              })
            }
            this.btnNext = res.data.res_content.enable_forward
            this.btnPrev = res.data.res_content.enable_backforward
            if (this.flag == 3) {
              if (this.formdata.provider_prepay_info.length > 0) {
                this.formdata.provider_prepay_info.forEach(item => {
                  this.$set(item, 'visibleViews', true)
                })
              }
              this.getFlowingWater()
              this.checkUserPermission()
            }
            if (this.flag != 1) this.addViewLog() // 记录查阅日志
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.loading = false
        }
      )
    },
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: this.docModel
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 未核销金额关闭当前行
    closeCurrentViews(item) {
      this.$set(item, 'visibleViews', false)
    },
    // 获取右下角流水
    getFlowingWater() {
      Api.GetVerificationRecordFromRequestByDetial({ check_no: this.formdata.check_no }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.procurementFlow = res.data.res_content.info
          let unpaidAmountTotal = this.actualAmountTotal
          if (this.procurementFlow && this.procurementFlow.length > 0) {
            this.procurementFlow.forEach((element) => {
              unpaidAmountTotal += element.verification_oversea_amount
            })
          }
          this.$set(this, 'unpaidAmountTotal', unpaidAmountTotal)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 右上角跳转
    toLink(item) {
      if (item.documents_no) {
        const sessionData = {
          query: {
            page_size: 50,
            page_no: 1,
            documents_no: item.documents_no
          }
        }
        sessionStorage.setItem(item.route, JSON.stringify(sessionData))
        this.$router.push({
          name: item.route,
          query: {
            t: +new Date()
          }
        })
      }
    },
    // 导出
    handleDownload() {
      this.downFlag = true
      Api.ExportCheckDetail({ id: this.detailId }).then((res) => {
        this.downFlag = false
        if (res.data.res_status_code === '0') {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 作废
    handleNullify() {
      Api.NullifyPurchaseCheck({
        id: this.detailId,
        order_status: this.formdata.order_status
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '作废成功'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击表头显示弹框
    handleBatchEdits(column) {
      if (
        this.flag < 3 &&
        (column.property === 'discount' || column.property === 'tax_group')
      ) {
        column.property !== 'tax_group' ? (this.visible_tax_group = false) : ''
        column.property !== 'discount' ? (this.visible_discount = false) : ''
        this.$nextTick(() => {
          this['visible_' + column.property] = !this[
            'visible_' + column.property
          ]
          this.$refs['handleBatchEdit2'].resetFields() // 批量修改折扣
          this.$refs['handleBatchEdit3'].resetFields() // 税率
        })
      }
    },
    batchEditSave(formName, val) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formdata.detail_list.forEach((el) => {
            this.$set(el, [val], this[formName][val])
          })
          // 折扣修改，实际金额随之变化
          if (val === 'discount') {
            this.formdata.detail_list.forEach((el) => {
              this.$set(el, 'actual_amount', (el.oversea_amount * el.discount) / 100)
            })
          }
          this.visible_tax_group = false
          this.visible_discount = false
          this.visible_expect_arrive_time = false
        }
      })
    },
    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 审批操作 (同意/驳回/驳回)
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      spType === '100' ? this.sendBack() : this.approveOpr(spType === '99' ? '审核' : '驳回')
    },
    approveOpr(typeName) {
      Api[this.approveList[typeName === '审核' ? 0 : 1]]({
        id: this.detailId,
        order_status: this.formdata.order_status,
        approval_remarks: this.approveData.reason || '', // 驳回原因
        modular_key: this.modular_key
      })
        .then((res) => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: typeName + '成功！'
            })
            this.isShowSpModal = true
            this.closeCurrentPage()
          } else {
            this.isShowSpModal = true
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
    },
    // 退回
    sendBack() {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: this.approveData.node_id,
        remark: this.approveData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.isShowSpModal = true
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 提交审批
    handleAudit() {
      this.pushLoading = true
      Api.SubmitPurchaseCheck({
        id: this.formdata.id,
        order_status: this.formdata.order_status,
        modular_key: this.modular_key,
        department_id: this.formdata.department_id
      })
        .then((response) => {
          this.pushLoading = false
          if (response.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.closeCurrentPage()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
        .catch(() => {
          this.pushLoading = false
        })
    },

    // 撤销审批
    handleRevoke() {
      this.revokeLoading = true
      Api.RevokePurchaseCheck({
        id: this.detailId,
        order_status: this.formdata.order_status,
        modular_key: this.modular_key
      }).then((res) => {
        this.revokeLoading = false
        if (res.data.res_status_code === '0') {
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 原币金额 = 原币单价*对账数
    handlePricechange(row) {
      this.$set(row, 'oversea_amount', row.oversea_price * row.check_num || 0)
      this.getActualAmount(row)
    },
    // 原币金额变化
    handleAmountChange(row) {
      row.check_num ? this.$set(row, 'oversea_price', row.oversea_amount / row.check_num || 0) : row.oversea_price = undefined
      this.getActualAmount(row)
    },
    // 折扣变化
    handleDiscountchange(row) {
      if (row.discount > 200) {
        this.validDiscount(row)
      } else {
        this.getActualAmount(row)
      }
    },
    validDiscount(element) {
      if (element.discount > 200) {
        this.$nextTick(() => {
          this.$set(element, 'discount', undefined)
          this.$set(element, 'actual_amount', undefined)
        })
      }
    },
    // 实际金额变化，折扣=实际金额/原币金额
    changeActualAmount(row) {
      if (row.oversea_amount) { var _discount = Number(row.actual_amount / row.oversea_amount * 100) }
      if (_discount && _discount > 200) {
        this.$nextTick(() => {
          this.$set(row, 'actual_amount', undefined)
          this.$set(row, 'discount', 0)
        })
      } else {
        this.$set(row, 'discount', _discount)
      }
    },

    // 通用方法，实际金额 = 原币金额*折扣
    getActualAmount(row) {
      this.$set(row, 'actual_amount', (row.oversea_amount * row.discount) / 100 || 0)
    },
    getCurrentTaxrateName(row) {
      const item = this.baseInfo.PurchaseTaxRate && this.baseInfo.PurchaseTaxRate.filter(item => item['tax_group'] === row.tax_group)[0]
      return item ? item.taxrate_name : ''
    },
    changeType(row) {
      const returnVal = []
      this.baseInfo.check_order_status &&
        this.baseInfo.check_order_status.forEach((element) => {
          if (element.value === row.order_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    // 根据公司id获取税率
    async getValueAddedTaxList(Id) {
      if (Id) {
        await getValueAddedTax({ org_id: Id }).then((data) => {
          this.$set(this.baseInfo, 'PurchaseTaxRate', data)
        })
      }
    },
    /**
     * @description: 引用采购单
     * @param {*}
     * @return {*}
     */
    referenceDocuments() {
      this.query.provider_name = this.formdata.provider_name // 供应商名称
      this.query.company_no = this.formdata.prepay_nc_org_no // 公司编号
      this.query.currency_code = this.formdata.currency_code // 币种
      this.query.check_no = this.formdata.check_no // 对账单号
      const PurchaseDetailList = []
      this.formdata.detail_list.forEach((item) => {
        PurchaseDetailList.push({
          purchase_no: item.commission_account_no,
          wdt_spec_no: item.wdt_spec_no
        })
      })
      this.$set(this, 'PurchaseDetailList', PurchaseDetailList)
      // 去重 正常
      for (var i = 0; i < this.PurchaseDetailList.length; i++) {
        for (var j = i + 1; j < this.PurchaseDetailList.length; j++) {
          if (
            this.PurchaseDetailList[i].commission_account_no ==
              this.PurchaseDetailList[j].commission_account_no &&
            this.PurchaseDetailList[i].wdt_spec_no == this.PurchaseDetailList[j].wdt_spec_no
          ) {
            this.PurchaseDetailList.splice(j, 1)
            j--
          }
        }
      }

      // 调用子组件方法
      this.$refs.Recombination.handleOpenDialog()
      this.$nextTick(() => {
        this.$refs.purchaseListchild.getInfo()
        this.$refs.purchaseListchild.getList()
      })
    },
    // 引用子组件传过来的值
    getGoodsData(citeList) {
      // 引用采购单后需要转换字段
      if (citeList && citeList.length > 0) {
        citeList.forEach((Element) => {
          // if (Element.discount == 0 || Element.discount > 1) Element.discount = 1 // 无折扣时默认为1
          Element['commission_account_no'] = Element.purchase_no // 源单单号
          Element['oversea_amount'] = Element.un_checked_amount // 原币金额
          Element['actual_amount'] = Element.un_checked_actual_amount // 实际金额
          Element['check_num'] = Element.un_checked_num // 对账数量
          Element['discount'] = Element.discount * 100 // 折扣
          Element.id = 0 // 默认id为0，代表新增
        })
      }
      const cpData = [...this.formdata.detail_list, ...citeList]
      this.$set(this.formdata, 'detail_list', cpData)
    },
    // 关闭弹框
    handleCloseThat() {
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
    },
    // 更新路由地址
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      if (this.ref_head_id) { // 由付款单详情跳转过来的翻页时删除ref_head_id
        const headIdStr = '&ref_head_id=' + this.ref_head_id
        link = link.replace(headIdStr, '')
      }
      if (this.backUrl) {
        route.query = {
          backUrl: this.backUrl,
          flag: this.flag,
          id: Id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      } else {
        route.query = {
          flag: this.flag,
          id: Id,
          t: this.$route.query.t
        }
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },

    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editPurchaseCheckOrder',
        query: {
          backUrl: this.backUrl,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    toCreatePayOrder() {
      localStorage.setItem('createPaymentOrder', JSON.stringify({ ids: this.detailId, payment_type: 1 }))
      this.$router.push({
        name: 'createPaymentOrder',
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          isClearStorage: 'true' // 清空localStorage
        }
      })
    },
    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (
                el.commission_account_no + el.wdt_spec_no ==
                item.commission_account_no + item.wdt_spec_no
              ) {
                this.delDetailList.push({
                  purchase_no: item.commission_account_no,
                  wdt_spec_no: item.wdt_spec_no
                })
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'detail_list', list)
        })
        .catch((err) => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    formValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['ruleForm'].validate(valid => {
          if (valid) {
            resolve()
          } else {
            reject()
          }
        })
      })
    },
    tableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs.plxTable.validate(true).then(tableValid => {
          if (tableValid) {
            reject()
          } else {
            resolve()
          }
        })
      })
    },
    savePurchaseCheckOrder(type) {
      Promise.all([this.formValidate(), this.tableValidate()]).then((res) => {
        if (type == 2) {
          this.isSaveAndAduit = true
          this.handleAuditChooseDep()
        } else {
          this.saveSumbit(1)
        }
      }).catch(err => {
        return err
      })
    },

    handleAuditChooseDep() {
      this.$refs.approvedepartment.getDepartmentList()
    },
    DepIdFunc(data) {
      this.$set(this.formdata, 'department_id', data)
      this.isSaveAndAduit ? this.saveSumbit(2) : this.handleAudit()
    },
    //  保存
    saveSumbit(type) {
      const formdata = Object.assign({}, this.formdata)
      if (formdata.detail_list.length < 1) {
        return this.$message({
          type: 'warning',
          message: '请至少选择保存一条明细数据'
        })
      }
      const delete_detail_list = []
      // 编辑时如果删除明细数据，传删除id列表
      if (this.flag == 2) {
        const idList = formdata.detail_list.map((item) => {
          return item.id
        })
        // 当前id存在在原有list里，但不在现在list里,即是被删除的数据
        this.originDetailList.forEach(element => {
          if (idList.indexOf(element.id) < 0) {
            delete_detail_list.push(element.id)
          }
        })
        formdata.deleted_id = delete_detail_list
      }
      if (type == 2) {
        formdata.is_submit_approval = 1
        this.saveAuditLoading = true
      } else {
        formdata.is_submit_approval = 0
        this.saveLoading = true
      }
      const data = JSON.parse(JSON.stringify(formdata))
      data.detail_list.forEach((item, idnex) => {
        item.discount = item.discount / 100
      })
      Api.SavePurchaseCheckOrder(data).then((res) => {
        this.saveLoading = false
        this.saveAuditLoading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    cellClassName({ column }) {
      if (
        this.flag < 3 &&
        (column.property == 'check_num' ||
          column.property == 'oversea_price' ||
          column.property == 'oversea_amount' ||
          column.property == 'actual_amount' ||
          column.property == 'discount' ||
          column.property == 'remark' ||
          column.property == 'tax_group')
      ) {
        return 'inputCell'
      }
    },
    headerCellClass({ column }) {
      if (this.flag < 3 && (
        column.property == 'discount' ||
        column.property == 'tax_group'
      )) {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    handleCellClick(row, column) {
      if (this.flag < 3 && column.property == 'tax_group') {
        setTimeout(() => {
          this.$refs[column.property + row.commission_account_no + row.wdt_spec_no].toggleMenu()
        }, 200)
      }
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },
    // 更新汇率
    changeRate() {
      getCurrencyRateByCode({
        currency_code: this.formdata.currency_code
      }).then((data) => {
        this.$set(this.formdata, 'exchange_rate', data)
      })
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.organizationList && this.organizationList.forEach(el => {
        if (el.org_code == this.formdata.prepay_nc_org_no) {
          this.$set(this, 'standard_currency', el.standard_currency)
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
      values['check_num'] = data.map((item) => Number(item['check_num']))
      values['oversea_amount'] = data.map((item) =>
        Number(item['oversea_amount'])
      )
      values['actual_amount'] = data.map((item) =>
        Number(item['actual_amount'])
      )
      values['apply_amount'] = data.map((item) => Number(item['apply_amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'check_num':
            sums[index] = this.sum(values['check_num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'oversea_amount':
            sums[index] = this.sum(values['oversea_amount'])
            sums[index] = this.number_format(sums[index])
            this.$set(this, 'overseaAmountTotal', this.sum(values['oversea_amount']))
            break
          case 'actual_amount':
            sums[index] = this.sum(values['actual_amount'])
            sums[index] = this.number_format(sums[index])
            this.$set(this, 'actualAmountTotal', this.sum(values['actual_amount']))
            if (this.flag != 3) this.$set(this, 'unpaidAmountTotal', this.actualAmountTotal)
            break
          default:
            break
        }
      })
      return [sums]
    },

    handleSelectionChange(val, row) {
      this.multipleSelection = val
    },
    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backUrl) {
        this.$router.push({
          name: this.backUrl,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    // 合计
    summaryMethod(param) {
      console.log('合计', param)
      const { columns, data } = param
      const sums = []
      const values = {}
      values['check_num'] = data.map(item => Number(item['check_num']))
      values['share_check_amount'] = data.map(item => Number(item['share_check_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'check_num':
            sums[index] = this.sum(values['check_num'])
            sums[index] = this.number_format(sums[index])
            break
          case 'share_check_amount':
            sums[index] = this.sum(values['share_check_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal
    }
  }
}
</script>
<style lang="scss" scoped>
