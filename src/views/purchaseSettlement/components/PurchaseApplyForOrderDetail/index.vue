<!--
 * @Descripttion: 采购申请单详情
 * @Author: etong
 * @Date: 2023-08-11 13:17:46
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-08-05 14:05:11
-->
<!-- eslint-disable -->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag v-if="baseInfo.plannedOrderStatus" :scene="changeType(formdata,baseInfo.plannedOrderStatus,'status',['name','style_label'])[1] ">{{ changeType(formdata,baseInfo.plannedOrderStatus,'status',['name','style_label'])[0] }}</tag>
                <span v-if="flag!=3">
                  <el-button v-waves :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="savePurchaseApplyForOrder(1)">保存</el-button>
                  <el-button v-waves :loading="saveAndPushLoading" size="mini" class="primary-btn" type="primary" @click="savePurchaseApplyForOrder(2)">保存并提交审批</el-button>
                  <el-button type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                </span>
                <span v-if="flag==3">
                  <el-button v-if="formdata.status=='0'" v-waves class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-if="formdata.status=='0'" v-waves :loading="pushLoading" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="onSubmitCheck">提交审批</el-button>
                  <el-button v-if="approvePermissionData.is_revoke && formdata.status=='1'" v-waves :loading="revokeLoading" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="revokeCheck">撤回</el-button>
                  <el-button v-if="[2,6,7].includes(+formdata.status)" v-waves class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="toCreatePurchaseOrder()">去采购</el-button>
                </span>
              </el-col>
              <el-col :span="8" class="el-dropdown-container">
                <div class="flex_center_center">
                  <el-dropdown v-if="flag==3" trigger="click" placement="bottom-start">
                    <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-document-copy" @click.native="getDetailforCopy">复制</el-dropdown-item>
                      <el-dropdown-item v-if="!formdata.gift_from" icon="el-icon-document-copy" @click.native="getDetailforGift">生成配赠单</el-dropdown-item>
                      <el-dropdown-item v-if="formdata.status==0" icon="el-icon-close" @click.native="handleNullify">删除</el-dropdown-item>
                      <el-dropdown-item v-if="[1,2,6,7].includes(+formdata.status)" icon="el-icon-delete" @click.native="handleNullify">作废</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </div>
              </el-col>
              <el-col v-if="flag==3" :span="8">
                <div class="flex_end_center pd0_5">
                  <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                  <ApproveBtnGroup v-if="approvePermissionData.is_reciew" :id="detailId" ref="ApproveBtnGroup" :modular_key="modular_key" :back-btn-disable="true" :is-show-btn="approvePermissionData.is_reciew" parent-component-name="PurchaseApplyForOrderDetail" @spBtnOprFunc="spBtnOprFunc" />
                  <DetailPreNextBtn
                    v-if="flag==3"
                    :btn-prev="btnPrev"
                    :btn-next="btnNext"
                    :cannot-tab-change="loading || jjflowModalIsShow"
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
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="申请号" prop="planned_no">
                        <el-input v-model="formdata.planned_no" :class="formdata.gift_from?'w85':'w100'" disabled clearable />
                        <span v-if="formdata.gift_from" class="goods_icon bgRed">赠</span>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="申请类型" prop="pr_type_code">
                        <el-select v-model="formdata.pr_type_code" :disabled="flag == 3" class="w100" clearable placeholder="请选择申请类型" @change="handleChangePrTypeCode">
                          <el-option v-for="item in prTypeCodeList" :key="item.pr_type_code" :label="item.pr_type_name" :value="item.pr_type_code" />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="公司主体" prop="company_nc_org_no">
                        <el-select v-model="formdata.company_nc_org_no" :disabled="flag == 3" class="w100" clearable filterable placeholder="请选择公司主体" @change="handleChangeOrg($event)">
                          <el-option v-for="(item) in organizationList" :key="item.org_code" :label="item.org_short_name" :value="item.org_code" />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="币种" prop="currency_code">
                        <el-select v-model="formdata.currency_code" :disabled="flag == 3" class="w100" clearable placeholder="请选择币种" @change="changeCurrency">
                          <el-option v-for="item in baseInfo.currency" :key="item.value + item.name" :label="item.name" :value="item.value" />
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="汇率" prop="exchange_rate">
                        <el-input v-model="formdata.exchange_rate" v-trim :disabled="flag == 3||formdata.currency_code=='CNY'" placeholder="请填写汇率" clearable style="width:85%" />
                        <i v-if="flag != 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="部门" prop="department_code">
                        <el-select v-model="formdata.department_code" :disabled="flag == 3" class="w100" clearable placeholder="请选择部门" @change="getSupplyPrice">
                          <el-option v-for="item in baseInfo.purchase_department_code" :key="item.value + item.name" :label="item.name" :value="item.value" />
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="飞书审批" prop="fs_approve_link">
                        <el-input
                          ref="input"
                          v-model="formdata.fs_approve_link"
                          v-trim
                          :readonly="flag == 3"
                          :class="{'span_href':flag == 3}"
                          rows="1"
                          resize="vertical"
                          placeholder="请填写"
                          clearable
                          class="w100 "
                          @focus=" focusHandle"
                        />
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="备注" prop="remark">
                        <el-input v-model="formdata.remark" v-trim :disabled="flag == 3" type="textarea" rows="1" resize="vertical" placeholder="请填写" clearable class="w100" /></el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="18">
                      <el-form-item label="附件" prop="file_list">
                        <UploadFile
                          id="logo2"
                          :version="2"
                          :is-allow="flag !=3"
                          :files="formdata.file_list"
                          :max-files="9999"
                          :disabled="flag == 3"
                          class="uploadClas"
                          @changeFileList="uploadFile"
                        />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row v-if="flag!=3 " class="mg_bom_10">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-row>
                      <el-col :span="14">
                        <el-button v-waves :disabled="multipleSelection.length == 0" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                        <el-button v-waves :disabled="formdata.detail_list.length == 0" class="filter-item hasIcon-btn" round type="default" icon="el-icon-edit" @click="handleOpenDialog(1)">批量编辑</el-button>
                      </el-col>
                      <el-col :span="10" class="text-right">
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(1)">添加商品</el-button>
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(2)">导入商品</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                </el-row>
                <AddGoods ref="addGoods" :filter_query="filter_query" @getGoodsData="getGoodsData" />
                <el-table
                  v-if="formdata.detail_list&&flag!=3"
                  id="goodDetail"
                  ref="table1"
                  :key="999"
                  v-loading="loading"
                  :data="formdata.detail_list"
                  :cell-class-name="cellClassName"
                  :class="flag==3?'tableStyle2':'tableStyle3'"
                  :summary-method="getSummary"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  @selection-change="handleSelectionChange"
                >
                  <el-table-column type="selection" align="center" width="40" />
                  <el-table-column label="行号" type="index" align="left" width="60" fixed="left" />
                  <el-table-column label="商品编码" fixed="left" prop="wdt_spec_no" align="left" width="120">
                    <template slot-scope="scope">
                      <el-popover
                        v-if="dcPopoverList"
                        ref="dcPopover"
                        :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                        placement="bottom-start"
                        width="1200"
                        trigger="click"
                        @show="handleShow(scope.row)"
                      >
                        <OrderDetailList :detail_list="dcPopoverList" :list-loading="listLoading" :field-conf="detailFieldConf" />
                        <span slot="reference" class="cp">{{ scope.row.wdt_spec_no }}</span>
                      </el-popover>
                    </template>
                  </el-table-column>
                  <el-table-column label="商品名称" fixed="left" align="left" width="300">
                    <template slot-scope="scope">
                      <el-popover
                        v-if="dcPopoverList"
                        ref="dcPopover"
                        :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                        placement="bottom-start"
                        width="1200"
                        trigger="click"
                        @show="handleShow(scope.row)"
                      >
                        <OrderDetailList :detail_list="dcPopoverList" :list-loading="listLoading" :field-conf="detailFieldConf" />
                        <span slot="reference" class="cp">
                          <span v-if="scope.row.new_product==0" class="goods_icon bgRed">新</span>
                          <span>{{ scope.row.goods_name }}</span>
                        </span>
                      </el-popover>
                    </template>
                  </el-table-column>
                  <el-table-column label="人民币单价" prop="price_rmb" align="right" width="90">
                    <template slot-scope="scope">
                      <span>{{ formatCurrentRow(scope.row.price_rmb,6) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column prop="num" align="right" width="90">
                    <template slot="header" slot-scope="scope">
                      <span class="addcolor">*</span>
                      <span>申请数量</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item ref="num" :prop="'detail_list.'+scope.$index + '.num'" :rules="[{ required: true, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                        <el-input-number v-model="scope.row.num" v-trim :precision="scope.row.unit_code === 'KGM'?3:0" :min="scope.row.unit_code === 'KGM'?0.001:1" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @blur="getSupplyPrice(scope.row,'currentRow')" />
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column prop="provider_id" align="right" width="110">
                    <template slot="header" slot-scope="scope">
                      <span v-if="isGetSupplyPrice" class="addcolor">*</span>
                      <span>建议供应商</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item ref="num" :prop="'detail_list.'+scope.$index + '.provider_id'" :rules="[{ required: isGetSupplyPrice?true:false, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'" class="provider">
                        <SupplierTemplate :logistics-id-prop.sync="scope.row.provider_id" :logistics-no-prop.sync="scope.row.provider_no" :ten-data-flag="false" :logistics-name-prop.sync="scope.row.provider_name" :distinguish="2" :disabled="flag == 3" @handleChangeLogisticsId="getSupplyPrice(scope.row,'currentRow')" />
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column prop="price" align="right">
                    <template slot="header" slot-scope="scope">
                      <span v-if="isGetSupplyPrice" class="addcolor">*</span>
                      <span>原币单价</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item ref="price" :prop="'detail_list.'+scope.$index + '.price'" :rules="[{ required: isGetSupplyPrice?true:false, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'" class="rateData">
                        <span v-if="formdata.gift_from">
                          {{ formatCurrentRow(scope.row.price,6) }}
                        </span>
                        <div v-else class="flex_start_start">
                          <el-select
                            v-if="scope.row.price_info&&scope.row.price_info.length>1"
                            v-model="scope.row.temporary_price"
                            class="filter-item w100"
                            filterable
                            placeholder="请选择"
                            @change="changeSelectPrice($event,scope.row)"
                          >
                            <el-option
                              v-for="j in scope.row.price_info"
                              :key="j.temporary_price + j.price_snapshot"
                              :label="j.price_snapshot.toString()"
                              :value="j.temporary_price"
                            />
                          </el-select>
                          <el-input-number
                            v-else
                            v-model="scope.row.price"
                            v-trim
                            :precision="6"
                            :min="0"
                            :controls="false"
                            class="text-right"
                            style="width:90%"
                            size="mini"
                            @focus="focus($event)"
                            @change="changePrice($event,scope.row)"
                          />
                          <span v-if="isGetSupplyPrice">
                            <span v-if="scope.row.price_snapshot!== null && scope.row.price_snapshot!== undefined &&scope.row.price_snapshot!== ''" href="javascript:;" class="svgIcon cp" @click="linkToCgSupplyPrice(scope.row)">
                              <svg-icon class="purchaseSearch simpleGreen" icon-class="purchaseSearch" />
                            </span>
                            <i v-else class="el-icon-warning-outline redpre svgIcon cp" @click="showTip"></i>
                          </span>
                        </div>
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="原币总额" prop="amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ formatCurrentRow(scope.row.amount) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="人民币总额" prop="amount_rmb" align="right" width="90">
                    <template slot-scope="scope">
                      <span>{{ formatCurrentRow(scope.row.amount_rmb) }}</span>
                    </template>
                  </el-table-column>

                  <el-table-column prop="warehouse_no" align="right" width="90">
                    <template slot="header" slot-scope="scope">
                      <span v-if="flag !=3 && isGetSupplyPrice" class="addcolor">*</span>
                      <span>入库仓库</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item ref="warehouse_no" :prop="'detail_list.'+scope.$index + '.warehouse_no'" :rules="[{ required: isGetSupplyPrice?true:false, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                        <el-select
                          v-model="scope.row.warehouse_no"
                          class="w100"
                          filterable
                          clearable
                          placeholder="请选择"
                        >
                          <el-option v-for="(item) in warehouseList" :key="item.warehouse_no + item.warehouse_name" :disabled="item.disabled" :label="item.warehouse_name" :value="item.warehouse_no" />
                        </el-select>
                      </el-form-item>
                    </template>

                  </el-table-column>
                  <el-table-column prop="needed_date" align="right" width="90">
                    <template slot="header" slot-scope="scope">
                      <span v-if="flag !=3" class="addcolor">*</span>
                      <span>需求日期</span>
                    </template>
                    <template slot-scope="scope">
                      <el-form-item ref="num" :prop="'detail_list.'+scope.$index + '.needed_date'" :rules="[{ required: true, trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                        <el-date-picker v-model="scope.row.needed_date" type="date" placeholder="请选择" class="datePicker w100" clearable value-format="yyyy-MM-dd" />
                      </el-form-item>
                    </template>
                  </el-table-column>
                  <el-table-column label="累计未引用量" prop="unreferenced_num_sum" width="100" align="right">
                    <template slot-scope="scope">
                      <span>{{ number_format(scope.row.unreferenced_num_sum,0) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="单位" prop="unit_name" align="right" width="60" />
                  <el-table-column label="箱规" prop="quantity" align="right" width="60">
                    <template slot-scope="scope">
                      <span>{{ scope.row.quantity?number_format(scope.row.quantity,0):scope.row.quantity }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="包装数" prop="package_num" align="right" width="60" />
                  <el-table-column label="是否整包" prop="is_integer_package_text" align="right" width="70" />
                  <el-table-column label="备注" prop="remark" align="left">
                    <template slot-scope="scope">
                      <el-input v-model="scope.row.remark" v-trim size="mini" @focus="focus($event)" />
                    </template>
                  </el-table-column>
                </el-table>
                <CommonTable
                  v-if="flag==3"
                  ref="CommonTable"
                  :list="formdata.detail_list"
                  :total="0"
                  :field-conf="fieldConf"
                  :summary-method="getSummary"
                  :is-show-summary="true"
                >
                  <template slot="wdt_spec_no" slot-scope="slotProps">
                    <el-popover
                      v-if="dcPopoverList"
                      ref="dcPopover"
                      :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                      placement="bottom-start"
                      width="1200"
                      trigger="click"
                      @show="handleShow(slotProps.row)"
                    >
                      <OrderDetailList :detail_list="dcPopoverList" :list-loading="listLoading" :field-conf="detailFieldConf" />
                      <span slot="reference" class="cp">{{ slotProps.row.wdt_spec_no }}</span>
                    </el-popover>

                  </template>
                  <template slot="goods_name" slot-scope="slotProps">
                    <el-popover
                      v-if="dcPopoverList"
                      ref="dcPopover"
                      :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                      placement="bottom-start"
                      width="1200"
                      trigger="click"
                      @show="handleShow(slotProps.row)"
                    >
                      <OrderDetailList :detail_list="dcPopoverList" :list-loading="listLoading" :field-conf="detailFieldConf" />
                      <span slot="reference" class="cp">
                        <span v-if="slotProps.row.new_product==0" class="goods_icon bgRed">新</span>
                        {{ slotProps.row.goods_name }}
                      </span>
                    </el-popover>
                  </template>
                  <template slot="price" slot-scope="slotProps">
                    <span v-if="formdata.gift_from">
                      {{ formatCurrentRow(slotProps.row.price,6) }}
                    </span>
                    <span v-else>
                      <el-popover
                        :ref="`popover-${slotProps.row.id}`"
                        v-model="slotProps.row.visible_oversea_price"
                        :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                        :open-delay="500"
                        placement="top-start"
                        width="310"
                        trigger="click"
                      >
                        <div v-loading="poppperLoading">
                          <div v-for="item in priceNumList" :key="item.id">
                            <div v-for="element in priceTypeList" :key="element.value">
                              <el-row v-if="(element.value==='price_snapshot'&&slotProps.row.price_snapshot &&isGetSupplyPrice) || element.value!=='price_snapshot'" :gutter="8" class="price_type">
                                <el-col :span="10" class="flex_end_center">
                                  <span class="mr_20">{{ element.name }}</span>
                                </el-col>
                                <el-col :span="14">
                                  <span>{{ (element.value==='price_snapshot'&& slotProps.row.price_snapshot &&isGetSupplyPrice)?number_format(slotProps.row.price_snapshot,6) :number_format(item[element.value],6) }}</span>
                                  <span v-if="item[element.currency_code_value]">({{ item[element.currency_code_value] }})</span>
                                </el-col>
                              </el-row>
                            </div>
                          </div>
                        </div>
                        <span slot="reference" :class="[isGetSupplyPrice&&slotProps.row.price_snapshot &&slotProps.row.price_snapshot!==slotProps.row.price?'redpre cp':'cp' ]" @click="getHistoryPrice(slotProps.row)">{{ number_format(slotProps.row.price,6) }}</span>
                      </el-popover>
                      <span v-if="isGetSupplyPrice">
                        <span v-if="slotProps.row.price_snapshot!== null && slotProps.row.price_snapshot!== undefined &&slotProps.row.price_snapshot!== ''" @click="linkToCgSupplyPrice(slotProps.row)">
                          <svg-icon class="purchaseSearch simpleGreen ml_05 cp" icon-class="purchaseSearch" />
                        </span>
                        <i v-else class="el-icon-warning-outline redpre ml_05 cp" @click="showTip"></i>
                      </span>
                    </span>
                  </template>
                  <!-- <template slot="purchase_num" slot-scope="slotProps">
                    <el-popover
                      :open-delay="600"
                      placement="top"
                      width="250"
                      trigger="click">
                      <div style="text-align: right;">
                        <span>旺店通采购在途：</span><span>{{ number_format(slotProps.row.purchase_num_wdt,0) }}</span>
                      </div>
                      <div style="text-align: right;">
                        <span>中台采购在途：</span><span>{{ number_format(slotProps.row.purchase_num_oak,0) }}</span>
                      </div>
                      <span slot="reference" class="cp">{{ number_format(slotProps.row.purchase_num,0) }}</span>
                    </el-popover>
                  </template> -->
                </CommonTable>
                <div :class="flag==3?'mt_20 flex_between_start':'mt_20'">
                  <div class="warning_container">
                    <div v-show="flag==3&&formdata.detail_warning_list&&formdata.detail_warning_list.length">
                      <el-alert
                        type="warning"
                      >
                        <slot>
                          <div class="flex_between_start">
                            <i class="el-icon-warning" style="display:inline-block;padding-right:4px;font-size:15px;color: #e6a23c;"></i>
                            <div style="color:#000;font-size: 15px;">
                              <div v-for="(item, i) in formdata.detail_warning_list" :key="i" class="flex_start_start">
                                <span>{{ item.spec_no }}：</span>
                                <div>
                                  <p v-for="(record, j) in item.warning_list" :key="j" style="margin: 0 0 3px 0">
                                    <span v-if="record.warning_value" class="warning_text">{{ record.warning_value }}</span>
                                    <span v-if="record.warning_info">{{ record.warning_info }}</span>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </slot>
                      </el-alert>
                    </div>
                  </div>
                  <div class="amount_footer color7f">
                    <p>
                      <span>原币金额</span>
                      <span :class="[isLongAmount ? 'min_130 orangeColor':'min_90 orangeColor']">{{ number_format(amount_total) || 0 }}</span>
                      <span>{{ formdata.currency_code }}</span>
                      <span v-if="formdata.currency_code !== 'CNY'">
                        <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(amount_total*formdata.exchange_rate) || 0 }}CNY</span>
                      </span>
                    </p>
                  </div>
                </div>
              </el-form>
            </el-col>
            <el-col v-if="flag == 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">
              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.status"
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
    </div>
    <UploadTemplate ref="uploadTemplate" template-code="purchaseApplyOrder_goods_import" @submitFile="submitFile" />
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" class="errorMessageList">
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p>
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">【第{{ temp }}行】</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>
    </el-dialog>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc" />
    <el-dialog :visible.sync="dialogBatchEditVisible" :append-to-body="true" title="批量编辑" width="400px" class="errorMessageList">
      <el-form class="inputNum">
        <el-input-number v-model="batchFormdata.num" v-trim :precision="0" :min="1" :controls="false" placeholder="申请数量" class="inputNum w100 mg_bom_10" size="mini" @focus="focus($event)" />
        <el-select
          v-model="batchFormdata.warehouse_no"
          class="w100 mg_bom_10"
          filterable
          clearable
          placeholder="入库仓库"
        >
          <el-option v-for="(item) in warehouseList" :key="item.warehouse_no + item.warehouse_name" :disabled="item.disabled" :label="item.warehouse_name" :value="item.warehouse_no" />
        </el-select>
        <SupplierTemplate :logistics-id-prop.sync="batchFormdata.provider_id" :logistics-no-prop.sync="batchFormdata.provider_no" :ten-data-flag="false" :logistics-name-prop.sync="batchFormdata.provider_name" :distinguish="2" :disabled="flag == 3" class="mg_bom_10" />
        <el-date-picker v-model="batchFormdata.needed_date" type="date" placeholder="需求日期" class="datePicker mg_bom_10" style="width:100%" clearable value-format="yyyy-MM-dd" />
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogBatchEditVisible = false">取消</el-button>
        <el-button type="primary" @click="submitBatchFormData()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<!-- eslint-disable -->
<script>
import '@/styles/purchaseSettlement/index.scss'
import Api from '@/api/purchaseSettlement/purchaseApplyForOrderList'
import purchaseOrderApi from '@/api/purchaseSettlement/purchaseOrderList'
import { GetUserListField } from '@/api/erpCommon'
import lowCodeApiList from '@/api/commonPage/commonList'
import lowCodeApis from '@/api/commonPage/commonForm'
import AddGoods from '../AddGoods'
import { CheckUserPower, ViewLog, SendBack, GetBaseData } from '@/api/common'
import UploadFile from '@/components/UploadFile'
import { number_format, parseTime, deepClone, changeType, addClac } from '@/utils/index'
import { getCreatePaymentOrgList, getCurrencyRateByCode } from '@/utils/purchaseSettlement'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import waves from '@/directive/waves' // Waves directive
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import importApi from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import UploadTemplate from '@/components/UploadTemplate'
import CommonTable from '@/components/CommonTable'
import { mapGetters } from 'vuex'
import Approvedepartment from '@/components/Approvedepartment'
import OrderDetailList from '../OrderDetailList'

export default {
  name: 'PurchaseApplyForOrderDetail',
  directives: { waves },
  components: { CommonTable, UploadFile, SupplierTemplate, ApproveBtnGroup, DetailPreNextBtn, DetailMultiTabsContainer, AddGoods, UploadTemplate, Approvedepartment, OrderDetailList },
  data() {
    return {
      flag: this.$route.query.flag, // 1 新增 2 修改 3 查看 4 复制
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      flagType: this.$route.query.flagType,
      type: this.$route.query.type || 3, // 5 生成的配置单据
      formdata: {
        detail_list: [],
        warehouse_nos: []
      },
      modular_key: 'planned_order_jjflow',
      logData: {},
      loading: false,
      saveLoading: false,
      saveAndPushLoading: false,
      revokeLoading: false, // 撤销load
      pushLoading: false,
      approveData: {},
      warehouseList: [],
      organizationList: [],
      baseInfo: {},
      baseInfoInt: {},
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      approvePermissionData: {},
      filter_lists: [],
      filter_query: {},
      multipleSelection: [],
      dialogDetailVisible: false,
      failList: [],
      docModel: 'PlannedOrder',
      module: 'erp',
      btnPrev: false,
      btnNext: false,
      preNextData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      flowOperationData: {
        docModel: 'PlannedOrder',
        id: +this.$route.query.id
      }, // 审批回调数据
      detailApiList: {
        '1': Api.GetSupplierGoodsPlannedOrder,
        '2': Api.GetPlannedOrderInitialize,
        '3': Api.GetPlannedOrderDetails,
        '5': Api.GetGiftAllocationCgPlanOrderById
      },
      fieldConf: {
        field_list: []
      },
      detailFieldConf: {},
      showMoreWarning: true,
      amount_total: 0,
      visible_num: false,
      priceTypeList: [
        { value: 'price_rmb', name: '人民币单价', currency_code_value: 'price_rmb_currency' },
        { value: 'last_price', name: '最后采购价', currency_code_value: 'last_price_currency' },
        { value: 'lastsecond_price', name: '上上次采购价', currency_code_value: 'lastsecond_price_currency' },
        { value: 'min_price', name: '最低采购价', currency_code_value: 'min_price_currency' },
        { value: 'price_snapshot', name: '有效供货价' }
      ],
      priceNumList: [],
      poppperLoading: false,
      operateType: 1, // 1提交审批，2保存并提交审批
      FlowForm: {}, // 审批相关的其他参数
      saveType: 1,
      dcPopoverList: [],
      listLoading: false,
      prTypeCodeList: [],
      dialogBatchEditVisible: false,
      batchFormdata: {},
      rules: {
        currency_code: [{ required: true, message: '请选择币种', trigger: 'change' }],
        pr_type_code: [{ required: true, message: '请选择申请类型', trigger: 'change' }],
        exchange_rate: [{ required: true, message: '请选择汇率', trigger: 'change' }],
        department_code: [{ required: true, message: '请选择部门', trigger: 'change' }],
        company_nc_org_no: [{ required: true, message: '请选择公司主体', trigger: 'change' }]
      }
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.amount_total).toString().length > 5
    },
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    // 是否通货类需求
    isGetSupplyPrice() {
      const { pr_type_code } = this.formdata
      return ['PR008', 'PR009','PR006'].includes(pr_type_code)
    },
    ...mapGetters(['jjflowModalIsShow'])
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow
    }
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
      }
    })
  },
  async created() {
    if (this.flag != 1) {
      await this.getFieldList('list', 'PlannedOrderDetailsQueryList')
      await this.getDetail()
    } else {
      const formdata = {
        planned_no: '待生成',
        detail_list: [],
        warehouse_nos: [],
        status: '0',
        currency_code: 'CNY',
        exchange_rate: '1'
      }
      this.$set(this, 'formdata', formdata)
      this.ruleFormClearValidate()
    }
    if (this.flag == 3) {
      this.GetPageTurningId(this.detailId, 0)
    }
    this.getInfo()
    await this.getFieldList('detail', 'PlannedOrderDetailsDetailQueryList')
  },
  methods: {
    number_format,
    changeType,
    parseTime,
    addClac,
    getInfo() {
      getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
        this.organizationList = data
      })
      GetBaseData({
        codetypes:
          'currency,plannedOrderStatus,purchase_department_code,common_bool'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getPrTypeCodeList()
    },

    /**
     * @description: 获取申请类型下拉数据源
     * @param {*}
     * @return {*}
     */
    getPrTypeCodeList() {
      let params = {}
      params = Object.assign({}, {
        docModel: 'PlannedOrder',
        queryName: 'GetPrTypes',
        query: {}
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.prTypeCodeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },

    /**
     * @description: 单据为配置单时，格式化明细列表当前行的数据和保留小数位
     * @param {Object} currentData：当前行数据
     * @param {Number} decimals：格式化小数位
     * @return {Object} 格式化后的当前单元格数据
     */
    formatCurrentRow(currentData, decimals = 2) {
      const { gift_from } = this.formdata
      return gift_from ? number_format(0, decimals) : number_format(currentData, decimals)
    },

    // 获取仓库下拉列表
    getPurchaseWarehouseList(params) {
      purchaseOrderApi.GetPurchaseWarehouseList(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 飞书审批
    focusHandle() {
      // 处理获取焦点事件的逻辑
      if (+this.flag === 3 && this.formdata.fs_approve_link) {
        this.$refs.input.blur()
        window.open(this.formdata.fs_approve_link)
      }
    },

    handleShow(row) {
      const params = {
        company_nc_org_no: this.formdata.company_nc_org_no,
        spec_no: row.spec_no,
        unit_code: row.unit_code
      }
      this.listLoading = true
      purchaseOrderApi.GetProductCost(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.dcPopoverList = response.data.res_content
          this.$refs.dcPopover.updatePopper()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    // 通过方法名获取动态表头列表
    getFieldList(type, function_method) {
      GetUserListField({ function_method }).then(response => {
        if (response.data.res_status_code === '0') {
          const { field_list } = response.data.res_content
          if (type === 'detail') {
            this.$set(this.detailFieldConf, 'field_list', field_list)
          } else {
            this.formatFieldList(field_list)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 格式化动态表头列表
    formatFieldList(fieldList) {
      if (this.formdata.status < 2) {
        fieldList = fieldList.filter(item => {
          if (item.field_code !== 'cancellation_num' && item.field_code !== 'cancellation_time') return Boolean
        })
      }
      this.$set(this.fieldConf, 'field_list', fieldList)
    },
    // 获取详情数据(包含明细列表)
    async getDetail() {
      let listQuery = {}
      if (this.detailId) {
        listQuery.id = this.detailId
      } else if (this.type == '1') { // 由供应商货品列表跳转
        listQuery.ids = this.$route.query.businessId
      } else if (this.type == '2') { // 由预期缺货列表跳转
        listQuery = Object.assign({}, JSON.parse(localStorage.getItem(this.$route.name)))
      }
      this.$set(this, 'loading', true)
      await this.detailApiList[this.type](listQuery).then((response) => {
        if (response.data.res_status_code === '0') {
          const formdata = response.data.res_content
          this.formatData(formdata)
          if (this.flag == 3) {
            this.checkUserPermission()
            this.logData = {
              listQuery: {
                key: formdata.id,
                table: 'cg_planned_order_tbl',
                serviceCode: this.module
              }
            }
          }
          if ((this.flag == 3 || this.flag == 2) && formdata.id) this.addViewLog(formdata.id) // 详情和编辑状态 记录查阅日志
          if (+this.flag !== 3) {
            this.getPurchaseWarehouseList({ nc_org_no: formdata.company_nc_org_no })
          }
          if (this.flag == 2 && this.type != 5 || this.flag == 4) {
            this.getSupplyPrice({}, 'init')
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.$set(this, 'loading', false)
      })
    },

    // 初始化数据
    formatData(formdata) {
      const newFormdata = deepClone(formdata)
      if (!newFormdata.planned_no || this.flag == 4) newFormdata.planned_no = '待生成'
      formdata.detail_list.forEach(el => {
        el.needed_date = parseTime(el.needed_date, '{y}-{m}-{d}')
      })
      // 复制状态：初始化数据
      if (this.flag == 4) {
        newFormdata.id = 0
        newFormdata.status = '0'
      }
      this.$set(this, 'formdata', Object.assign({}, newFormdata))
      this.formatLineNum(formdata.detail_list)
      this.ruleFormClearValidate()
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
      this.GetPageTurningId(this.detailId, -1)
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
      this.GetPageTurningId(this.detailId, 1)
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

    // 翻页
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: +Id,
        offset
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.GetPageTurningId({
        ...paramsData
      }).then((response) => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          if (offset !== 0) {
            this.detailId = res_content.info
            this.getDetail()
            this.editRoute(this.detailId) // 改变地址栏
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 翻页时替换路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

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

    // 添加查阅记录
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

    // 审批回调事件
    spCallBack() {
      this.isShowSpModal = true
      this.$refs['ApproveBtnGroup'].closeModal()
      this.closeCurrentPage()
    },

    // 选中事件
    handleSelectionChange(val) {
      this.multipleSelection = val
    },

    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.operateType === 1 ? this.onSubmitCheck() : this.submitPurchaseApplyForOrder()
    },

    // 提交审批
    onSubmitCheck() {
      this.operateType = 1
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: this.detailId
      })
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.pushLoading = true
      lowCodeApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.pushLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else if (+res.data.res_status_code === 99099) {
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = Object.assign(this.flowOperationData, { remark })
      spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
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
        remark: this.flowOperationData.remark
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonApprove(
        { ...paramsData }
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.spCallBack()
        } else if (+res.data.res_status_code === 50001) {
          this.$alert(res.data.res_message + '，确定后将自动驳回', '黑名单客户', {
            confirmButtonText: '确定',
            callback: action => {
              if (action && action === 'confirm') {
                this.rejectCheck()
              } else if (action && action === 'cancel') {
                this.spCallBack()
              }
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApis.commonReject({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.spCallBack()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 撤回
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: { ...this.flowOperationData }
            }
            lowCodeApis.commonReCall({
              ...params
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(err => {
          console.log('撤回', err)
        })
    },

    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editApplyForPurchaseOrder',
        query: {
          backPath: this.backPath,
          flag: 2,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },

    // 复制
    getDetailforCopy() {
      this.$router.push({
        name: 'editApplyForPurchaseOrder',
        query: {
          backPath: this.backPath,
          flag: 4,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },

    // 生成配赠单
    getDetailforGift() {
      this.$router.push({
        name: 'editApplyForPurchaseOrder',
        query: {
          backPath: this.backPath,
          flag: 2,
          type: 5,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },

    // 作废/删除
    handleNullify() {
      lowCodeApis['SaveDocument'](this.getSaveParams(true)).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },

    // 删除明细行数据
    handleBatchDel() {
      const list = [...this.formdata.detail_list]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.line_num === item.line_num) {
                list.splice(index, 1)
              }
            })
          })
          this.formatLineNum(list)
        })
    },

    // 批量编辑，打开弹框
    handleOpenDialog() {
      this.dialogBatchEditVisible = true
      this.$set(this, 'batchFormdata', {})
    },

    // 批量编辑后更细明细列表相应字段
    submitBatchFormData() {
      const detail_list = this.formdata.detail_list
      const { num, warehouse_no, provider_id, provider_no, provider_name, needed_date } = this.batchFormdata
      if (Object.keys(this.batchFormdata).length > 0) {
        detail_list.forEach(el => {
          this.$set(el, 'num', num || el.num)
          this.$set(el, 'warehouse_no', warehouse_no || el.warehouse_no)
          this.$set(el, 'provider_id', provider_id || el.provider_id)
          this.$set(el, 'provider_no', provider_no || el.provider_no)
          this.$set(el, 'provider_name', provider_name || el.provider_name)
          this.$set(el, 'needed_date', needed_date || el.needed_date)
        })
        this.isPrTypeCode()
      }
      this.dialogBatchEditVisible = false
      this.ruleFormClearValidate()
    },

    // 校验添加商品前置条件，符合条件打开添加商品弹框
    handleAddSpecNo(type) {
      const { company_nc_org_no, currency_code } = this.formdata
      if (type === 1 && !company_nc_org_no) {
        return this.$message({
          type: 'error',
          message: '请填写公司主体！'
        })
      }
      if (type === 2 && this.isGetSupplyPrice && (!company_nc_org_no || !currency_code)) {
        return this.$message({
          type: 'error',
          message: '请填写完整公司主体、币种！'
        })
      }
      this.filter_query = {
        org_code: this.formdata.company_nc_org_no
      }
      if (type == 1) {
        this.$refs.addGoods && this.$refs.addGoods.handleOpen()
      } else {
        this.$refs.uploadTemplate.handleOpen()
      }
    },

    // 添加商品后的回调事件
    getGoodsData(citeList, type) {
      const detail_list = []
      if (citeList && citeList.length > 0) {
        const { gift_from } = this.formdata
        citeList.forEach(element => {
          detail_list.push({
            spec_no: element.goods_no,
            wdt_spec_no: element.wdt_spec_no,
            quantity: element.quantity,
            goods_name: element.goods_name,
            unreferenced_num_sum: element.unreferenced_num_sum,
            new_product: element.new_product,
            // gift_from 配赠单的原币单价为0
            // type为1 添加商品：采购申请类型为通货：重新获取有效供货价，其他类型保持原逻辑
            // type为2 是导入商品：由后端返回有效供货价
            price: gift_from ? 0 : (type === 2 ? element.price_snapshot : element.last_purchase_price), // 导入时为有效供货价，添加商品字段保持原逻辑
            num: element.num ? element.num : 1,
            price_snapshot: element.price_snapshot,
            min_ladder_value: element.min_ladder_value,
            supply_price_terms: element.supply_price_terms,
            price_type: element.price_type,
            unit_code: element.unit,
            unit_name: element.unit_name
          })
        })
        this.formdata.detail_list = [...this.formdata.detail_list, ...detail_list]
        this.formatLineNum(this.formdata.detail_list)
        this.formdata.detail_list.forEach(el => {
          this.getOverseaAmount(el)
        })
      }
    },

    // 为明细列表添加行号作为唯一键
    formatLineNum(detail_list) {
      const list = [...detail_list]
      list.forEach((el, index) => {
        el.line_num = index + 1
      })
      this.$set(this.formdata, 'detail_list', list)
      this.ruleFormClearValidate()
    },

    // 清空表单校验
    ruleFormClearValidate() {
      this.$nextTick(() => {
        this.$refs.ruleForm && this.$refs.ruleForm.clearValidate()
      })
    },

    // 判断是否申请类型是否为通货类需求
    isPrTypeCode() {
      // 采购申请类型为通货类需求：重新获取有效供货价
      if (this.isGetSupplyPrice) {
        this.getSupplyPrice()
      }
      // 否则直接更新金额等联动字段
      else {
        const detail_list = this.formdata.detail_list
        detail_list.forEach(el => {
          this.getOverseaAmount(el)
        })
        this.$set(this.formdata, 'detail_list', detail_list)
      }
    },

    // 导入商品
    submitFile(path) {
      importApi.ImportGoodsSupplyPriceListForPurchase({
        file_path: path
      }).then(response => {
        const { res_content } = response.data
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.getGoodsData(res_content, 2)
          this.$refs.uploadTemplate.handleClose()
        } else if (response.data.res_status_code === '99999') {
          if (res_content) {
            if (Object.prototype.toString.call(res_content) === '[object Array]') {
              this.failList = res_content
              if (this.failList.length > 0) {
                this.dialogDetailVisible = true
              }
            } else {
              this.$message({
                type: 'error',
                message: res_content,
                duration: 0,
                showClose: true
              })
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      }).catch(res => {
        this.$refs.uploadTemplate.handleChangeSubmitLoading()
      })
    },

    // 新建包括(列表创建、复制等)获取同主体最近一次采购单/采购申请单对应的部门。若无则为空
    getDepartmentByOrg() {
      if (this.flag == 3 || (this.flag == 2 && this.type == 3)) return
      const { company_nc_org_no } = this.formdata
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        queryName: 'PlannedOrderDetailsDept',
        query: {
          company_nc_org_no
        }
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content
          this.$set(this.formdata, 'department_code', list[0].department_code)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },

    /**
     * @description: 获取有效供货价
     * @param {Object} row：当前行数据
     * @param {type} operateType：当前行数据还是批量数据
     * @return {}
     */
    getSupplyPrice(row, operateType) {
      if (+this.flag === 3) return false
      const { company_nc_org_no, currency_code, detail_list, gift_from } = this.formdata
      let new_detail_list = []
      // 若采购申请类型为通货且非配置单时，需从有效供货价获取价格
      if (this.isGetSupplyPrice && !gift_from) {
        if (!company_nc_org_no || !currency_code || (detail_list && detail_list.length < 1)) {
          return false
        }
        let newList = []
        if (operateType === 'currentRow') {
          newList = [this.pushPriceList(row, operateType)]
        } else {
          newList = detail_list.map(row => this.pushPriceList(row, operateType))
        }
        Api.QuerySupplyPrice({
          org_code: company_nc_org_no,
          currency: currency_code,
          goods_Info: [...newList]
        }).then(response => {
          if (+response.data.res_status_code === 0) {
            new_detail_list = response.data.res_content
            new_detail_list.forEach(i => {
              detail_list.forEach(j => {
                if (i.line_num === j.line_num) {
                  j['price_info'] = i.price_info || []
                  // 大于一条，下拉选择有效供货价
                  if (i.price_info.length > 1) {
                    const priceElement = i.price_info.find(el => el.temporary_price === 0)
                    j.price = priceElement.price_snapshot // 默认取非临时价格
                    j.price_snapshot = priceElement.price_snapshot
                    j['temporary_price'] = priceElement.temporary_price
                  } else {
                    j['price'] = i.price_info[0] && i.price_info[0].price_snapshot || undefined
                    j['price_snapshot'] = i.price_info[0] && i.price_info[0].price_snapshot || undefined
                    j['min_ladder_value'] = i.price_info[0] && i.price_info[0].min_ladder_value || undefined
                    j['supply_price_terms'] = i.price_info[0] && i.price_info[0].supply_price_terms || undefined
                    j['price_type'] = i.price_info[0] && i.price_info[0].price_type || undefined
                    j['temporary_price'] = i.price_info[0] && i.price_info[0].temporary_price || undefined
                    j['tax_code'] = i.price_info[0] && i.price_info[0].tax_code || undefined
                    j['tax_rate'] = i.price_info[0] && i.price_info[0].tax_rate || undefined
                  }
                  this.getOverseaAmount(j)
                }
              })
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        detail_list.forEach(el => {
          this.getOverseaAmount(el)
        })
      }
      this.$set(this.formdata, 'detail_list', detail_list)
    },

    /**
     * @description: 批量处理price_info列表
     * @param {Object} row：当前行数据
     * @param {type} operateType：是否为复制
     * @return {}
     */
    pushPriceList(row, operateType) {
      const price_info = []
      if (operateType === 'init' && +this.flag === 2) {
        price_info.push({
          'price_snapshot': row.price_snapshot,
          'supply_price_terms': row.supply_price_terms,
          'min_ladder_value': row.min_ladder_value,
          'price_type': row.price_type,
          'temporary_price': row.temporary_price
        })
      }
      return {
        goods_no: row.spec_no,
        provider_id: row.provider_id,
        count: row.num,
        'line_num': row.line_num,
        price_info
      }
    },

    /**
     * @description: 原币单价为下拉列表时的change事件
     * @param {Object} row：当前行数据
     * @param {type} val：当前变更数据
     * @return {}
     */
    changeSelectPrice(val, row) {
      const priceElement = row.price_info.find(el => val === el.temporary_price)
      // 更新价格信息
      this.$set(row, 'price', priceElement.price_snapshot)
      this.$set(row, 'price_snapshot', priceElement.price_snapshot)
      this.$set(row, 'min_ladder_value', priceElement.min_ladder_value)
      this.$set(row, 'supply_price_terms', priceElement.supply_price_terms)
      this.$set(row, 'price_type', priceElement.price_type)
      this.$set(row, 'tax_code', priceElement.tax_code)
      this.$set(row, 'tax_rate', priceElement.tax_rate)
      this.getOverseaAmount(row)
    },

    /**
     * @description: 原币单价为输入框时的change事件
     * @param {Object} row：当前行数据
     * @param {type} val：当前变更数据
     * @return {}
     */
    changePrice(val, row) {
      // 当申请类型为通货时
      // 场景一：阶梯供货价时，若申请数量未达到最小起订量（即阶梯供货价的最小阶梯），则原币单价仅可为0
      // 场景二：若缺少有效供货价时编辑价格，则价格仅可为0
      // 场景三：自动带出供货价后，若需修改价格，修改单价不可大于0
      const msg1 = '申请数量未达到最小起订量，请重新维护供货价！'
      const msg2 = '缺少有效供货价时，不可输入大于0的单价'
      const msg3 = '修改单价不可大于0，若供货价不准确，请重新维护供货价！'
      if (this.isGetSupplyPrice) {
        const list = this.formdata.detail_list.filter(item => item.line_num === row.line_num)
        if (row.supply_price_terms === '1' && row.num < row.min_ladder_value) {
          this.$message.warning(msg1)
          this.$nextTick(() => {
            this.$set(list[0], 'price', 0)
          })
        } else if (!row.price_snapshot && val !== 0) {
          this.$message.warning(msg2)
          this.$nextTick(() => {
            this.$set(list[0], 'price', 0)
          })
        } else if (val !== 0) {
          this.$message.warning(msg3)
          this.$nextTick(() => {
            this.$set(list[0], 'price', row.price_snapshot)
          })
        }
      }
      setTimeout(() => {
        this.getOverseaAmount(row)
      }, 300)
    },

    // 币种变更时：根据币种更新汇率、获取有效供货价
    changeCurrency() {
      const { currency_code } = this.formdata
      if (currency_code) {
        getCurrencyRateByCode({ currency_code }).then((data) => {
          this.$set(this.formdata, 'exchange_rate', data)
        })
        this.isPrTypeCode()
      }
    },

    // 汇率变更
    changeRate() {
      // 更新明细列表的人民币单价、人民币总额
      const detail_list = this.formdata.detail_list
      detail_list.forEach(row => {
        this.$set(row, 'price_rmb', row.price * this.formdata.exchange_rate || 0) // 人民币单价=原币单价*汇率
        this.$set(row, 'amount_rmb', row.price_rmb * row.num || 0) // 人民币总额=原币总额*汇率
      })
      this.$set(this.formdata, 'detail_list', detail_list)
    },

    // 申请类型变更
    handleChangePrTypeCode(val) {
      const detail_list = this.formdata.detail_list
      if (!val) return
      if (this.isGetSupplyPrice) {
        this.getSupplyPrice()
      }
      // 非通货清空有效供货价相关数据
      else {
        detail_list.forEach(el => {
          el.price_info = []
          el.price = undefined
          el['price_snapshot'] = undefined
          el['min_ladder_value'] = undefined
          el['supply_price_terms'] = undefined
          el['price_type'] = undefined
          el['temporary_price'] = undefined
          el['tax_code'] = undefined
          el['tax_rate'] = undefined
          this.getOverseaAmount(el)
        })
        this.$set(this.formdata, 'detail_list', detail_list)
      }
      this.ruleFormClearValidate()
    },

    // 公司主体变更
    handleChangeOrg(currentNo) {
      const detailList = this.formdata.detail_list
      // 清空仓库
      detailList.forEach(el => {
        el.warehouse_no = ''
      })
      this.$set(this.formdata, 'detail_list', detailList)
      if (currentNo) {
        this.getPurchaseWarehouseList({ nc_org_no: currentNo }) // 查询仓库下拉列表
        this.getDepartmentByOrg() // 查询部门
        this.getSupplyPrice() // 查询供货价
      }
    },

    // 获取原币总额
    getOverseaAmount(row) {
      this.$set(row, 'amount', row.price * row.num || 0) // 原币总额=原币单价*申请数量
      this.$set(row, 'price_rmb', row.price * this.formdata.exchange_rate || 0) // 人民币单价=原币单价*汇率
      this.$set(row, 'amount_rmb', row.price_rmb * row.num || 0) // 人民币总额=原币总额*汇率
      this.$set(row, 'package_num', row.quantity ? (Number((row.num / row.quantity).toFixed(2))) : 0) // 包装数 = 申请数量/箱规
      this.$set(row, 'is_integer_package', Number.isInteger(row.package_num) ? 1 : 0) // 基于「包装数」判断，整数则为是，非整数则为否
      this.$set(row, 'is_integer_package_text', row.is_integer_package ? '是' : '否')
    },

    // 获取历史采购单价
    getHistoryPrice(row) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        queryName: 'PlannedOrderDetailsPrice',
        query: {
          spec_no: row.spec_no,
          company_nc_org_no: this.formdata.company_nc_org_no,
          planned_no: this.formdata.planned_no
        }
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      lowCodeApiList.GetList({
        ...paramsData
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.priceNumList = res.data.res_content
          if (this.priceNumList && this.priceNumList.length > 0) {
            this.formdata.detail_list.forEach(item => {
              // 只显示当前行弹框
              if (item.line_num === row.line_num) {
                // 点击原币单价会显示两个pop框
                this.$set(item, 'visible_oversea_price', true)
                const key = 'popover-' + row.id
                this.$nextTick(() => {
                  this.$refs[key].$refs.popper.style.display = 'none'
                })
              } else {
                this.$set(item, 'visible_oversea_price', false)
              }
            })
          }
          this.$nextTick(() => {
            this.$refs.popover && this.$refs.popover.updatePopper()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },

    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },

    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },

    // 单元格样式
    cellClassName({ column }) {
      const { gift_from } = this.formdata
      const validProperties = ['num', 'provider_id', 'warehouse_no', 'needed_date', 'remark']
      if (this.flag != 3 && (validProperties.includes(column.property) || (column.property === 'price' && !gift_from))) {
        return 'inputCell'
      }
    },

    // 合计方法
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

    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['purchase_num'] = data.map(item => Number(item['purchase_num']))
      values['transfer_num'] = data.map(item => Number(item['transfer_num']))
      values['sevendays_sales_num'] = data.map(item => Number(item['sevendays_sales_num']))
      values['forteendays_sales_num_nopromotion'] = data.map(item => Number(item['forteendays_sales_num_nopromotion']))
      values['thirtydays_sales_num'] = data.map(item => Number(item['thirtydays_sales_num']))
      values['unreferenced_num_sum'] = data.map(item => Number(item['unreferenced_num_sum']))
      values['num'] = data.map(item => Number(item['num']))
      values['amount_rmb'] = data.map(item => Number(item['amount_rmb']))
      values['amount'] = data.map(item => Number(item['amount']))
      values['cancellation_num'] = data.map(item => Number(item['cancellation_num']))
      columns.forEach((column, index) => {
        switch (column.property) {
        case 'index':
          sums[index] = '合计'
          break
        case 'num':
          sums[index] = this.sum(values['num'])
          sums[index] = this.number_format(sums[index], +this.flag === 3 ? 4 : 3)
          break
        case 'purchase_num':
          sums[index] = this.sum(values['purchase_num'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'transfer_num':
          sums[index] = this.sum(values['transfer_num'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'sevendays_sales_num':
          sums[index] = this.sum(values['sevendays_sales_num'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'forteendays_sales_num_nopromotion':
          sums[index] = this.sum(values['forteendays_sales_num_nopromotion'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'thirtydays_sales_num':
          sums[index] = this.sum(values['thirtydays_sales_num'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'unreferenced_num_sum':
          sums[index] = this.sum(values['unreferenced_num_sum'])
          sums[index] = this.number_format(sums[index], 0)
          break
        case 'amount_rmb':
          sums[index] = this.sum(values['amount_rmb'])
          sums[index] = this.number_format(sums[index])
          break
        case 'amount':
          this.$set(this, 'amount_total', this.sum(values['amount']))
          sums[index] = this.number_format(this.amount_total)
          break
        case 'cancellation_num':
          sums[index] = this.sum(values['cancellation_num'])
          sums[index] = this.number_format(sums[index], 0)
          break
        default:
          break
        }
      })
      return sums
    },

    // 处理低代码保存参数
    getSaveParams(isNeedCancellation) {
      const formdata = deepClone(this.formdata)
      delete formdata.detail_list

      // 删除和作废，isNeedCancellation传true
      const detail_list = [...this.formdata.detail_list]
      if (isNeedCancellation) {
        formdata.isNeedCancellation = isNeedCancellation
      }
      // 复制时，明细id都传0
      if (this.flag == 4) {
        detail_list.forEach((item) => { item.id = 0 })
        formdata.create_user_id = 0
        formdata.update_user_id = 0
      }
      const formData = {
        docModel: this.docModel,
        'formData': JSON.stringify({ ...formdata,
          ...{ detail_list: detail_list }})
      }
      Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
      const params = {
        module: this.module,
        params: { ...formData }
      }
      return params
    },

    /**
     * @description: 点击保存按钮并校验表单数据
     * @param {Object} type：区分保存还是保存并提交审批
     * @return {Object}
     */
    savePurchaseApplyForOrder(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.operateType = 2
          if (this.formdata.detail_list.length < 1) {
            return this.$message({
              type: 'error',
              message: '请至少选择一条明细数据'
            })
          }
          this.saveType = type
          if (type == 1) {
            this.submitPurchaseApplyForOrder()
          } else {
            this.$refs.approvedepartment.getDepartmentList()
          }
        }
      })
    },

    // 保存方法
    submitPurchaseApplyForOrder() {
      this[`${this.saveType === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
      lowCodeApis[this.saveType === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval'](this.getSaveParams()).then(res => {
        this[`${this.saveType === 1 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: 5000
          })
        }
      })
    },

    // 去采购
    toCreatePurchaseOrder() {
      this.$router.push({
        name: 'createPurchaseOrder',
        query: {
          businessId: this.detailId,
          relationId: 12,
          type: 1,
          backPath: '/purchaseSettlement/PurchaseOrderList',
          parent_t: +new Date(),
          t: +new Date()
        }
      })
    },

    // 关闭当前页
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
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

    // 跳转到采购供货价列表
    linkToCgSupplyPrice(row) {
      const { currency_code, company_nc_org_no, provider_name } = this.formdata
      this.$router.push({
        path: '/erp/commonList/purchaseSettlement/CgSupplyPrice',
        query: {
          price_type: row.price_type,
          wdt_spec_no: row.wdt_spec_no,
          currency: currency_code,
          org_code: company_nc_org_no,
          provider_name: provider_name,
          temporary_price: row.temporary_price,
          status: '0', // 生效中
          isFromOtherDetail: true,
          t: +new Date()
        }
      })
    },

    // 弹框提示信息
    showTip() {
      this.$message.warning('该商品缺少有效供货价，请前往「采购供货价审批」中维护供货价信息！')
    }
  }
}
</script>

<style lang="scss" scoped>
.warning_container {
  width: 500px;
  color: #000;
}
.warning_text {
  color: #e6a23c;
  font-weight: 600;
}
.svgIcon{
  height: 28px;
  line-height: 28px;
  margin-left: 5px;
}
/deep/ .span_href {
 .el-input__inner{
    color:#13c19f !important;
    cursor: pointer;
  }
}
.w85{
  width: 85%;
}
/deep/.provider{
  .el-button--mini{
    padding: 3px 2px !important;
  }
}
</style>
