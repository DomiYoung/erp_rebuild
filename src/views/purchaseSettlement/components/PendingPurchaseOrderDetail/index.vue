<!--
 * @Descripttion: 采购单详情
 * @Author: etong
 * @Date: 2021-01-19 16:40:55
 * @LastEditors: WangQi
 * @LastEditTime: 2023-10-19 13:27:02
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
            <el-row type="flex" align="middle">
              <el-col :span="8">
                <tag v-if="!(formdata.push_status==0 && formdata.oak_order_status!=20)&&baseInfo.purchase_order_push_status&&flag==3" :scene="changeType(formdata,baseInfo.purchase_order_push_status,'push_status',['name','style_label'])[1] ">{{ changeType(formdata,baseInfo.purchase_order_push_status,'push_status',['name','style_label'])[0] }}</tag>
                <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                <el-button v-waves v-if="flag<3||flagType" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="savePurchaseOrder(1)">保存</el-button>
                <el-button v-waves v-if="flagType||(flag < 3 && formdata.src_order_type!=0 && formdata.oak_order_status==0)" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="savePurchaseOrder(2)">保存并提交审批</el-button>
                <span v-if="flag==3">
                  <el-button v-waves v-if="formdata.src_order_type!=0 && formdata.oak_order_status==0" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleAudit()">提交审批</el-button>
                  <!-- 可编辑状态：旺店通建单：订单状态非已作废、已完成
                        中台建单/内部交易：订单状态为草稿 -->
                  <el-button
                    v-waves
                    v-show="((formdata.src_order_type!=0) && formdata.oak_order_status==0) || (formdata.src_order_type==0 && (formdata.oak_order_status!=30 && formdata.oak_order_status!=40))"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit">编辑</el-button>
                  <el-button
                    v-waves
                    v-if="formdata.oak_order_status==10&&approvePermissionData.is_revoke"
                    :disabled="isRevocation"
                    class="hasIcon-btn color333"
                    size="mini"
                    @click="handleRevocationFor">撤回</el-button>
                  <el-button
                    v-waves
                    v-if="formdata.oak_order_status==20&&(formdata.push_status==0||formdata.push_status==30)"
                    :disabled="isPushed"
                    class="primary-btn"
                    size="mini"
                    type="primary"
                    @click="handlePushFor">推送采购单</el-button>
                  <el-button v-waves v-if="formdata.goods_pre_pay_amount - formdata.applied_goods_pre_pay_amount > 0 && formdata.oak_order_status !=40" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="toCreatePayOrder('createPurchasePrepayment')">去申请预付</el-button>
                  <el-button v-waves v-if="formdata.un_checked_num > 0 && formdata.oak_order_status !=40" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-s-promotion" @click="toCreatePayOrder('createPurchaseCheckOrder','1')">去对账</el-button>
                </span>
                <el-button v-show="flag<3" type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
              </el-col>
              <el-col v-show="flag>1" :span="2">
                <el-row class="yl--el-dropdown-container">
                  <!-- 不能手动完成订单 -->
                  <!-- <el-col v-if="formdata.wdt_order_status!=9 && formdata.wdt_order_status!=8 && checkPermissionByMeta('ComplatePurchaseOrder',this.$route.meta.page_functions)=='9'" :span="12">
                    <el-dropdown trigger="click" placement="bottom-start">
                      <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                      <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item :disabled="complateOrderFlag" :icon="complateOrderFlag? 'el-icon-loading':'el-icon-circle-check'" @click.native="handleComplateOrder()">完成订单</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </el-col> -->
                  <el-col :span="24">
                    <el-dropdown trigger="click" placement="bottom-start">
                      <span class="el-dropdown-link">操作<i class="el-icon-arrow-down el-icon--right"></i></span>
                      <el-dropdown-menu slot="dropdown" class="yl--el-dropdown">
                        <el-dropdown-item v-if="formdata.oak_order_status==0&&flag==3" :disabled="isDelete" @click.native="handleDelete">删除</el-dropdown-item>
                        <el-dropdown-item v-if="flag==3&&formdata.src_order_type==1" @click.native="handleCopy">复制</el-dropdown-item>
                        <el-dropdown-item v-if="formdata.oak_order_status==20&&(formdata.push_status==0||formdata.push_status==30)&&flag==3" @click.native="handleNullify">作废</el-dropdown-item>
                        <el-dropdown-item v-if="formdata.oak_order_status==20&&formdata.push_status==0&&flag==3" @click.native="handleSplitFor">拆至新采购单</el-dropdown-item>
                        <el-dropdown-item :disabled="exportExcelFlag" :icon="exportExcelFlag? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel('excel')">导出采购订单Excel</el-dropdown-item>
                        <el-dropdown-item :disabled="exportExcelFlag" :icon="exportExcelFlag? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel('pdf')">导出采购订单pdf</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </el-col>
                </el-row>
              </el-col>
              <el-col v-if="flag==3" :span="14" class="flex_end_center">
                <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                <ApproveBtnGroup v-if="approvePermissionData.is_reciew" ref="ApproveBtnGroup" :id="detailId" :modular_key="modular_key" :back-btn-disable="true" :is-show-btn="approvePermissionData.is_reciew" parent-component-name="PurchaseOrderDetail" @spBtnOprFunc="spBtnOprFunc" />
                <span v-if="parseTime(formdata.update_time)" class="fz-s">最后一次同步时间: {{ parseTime(formdata.update_time) }} </span>
                <el-button v-waves v-if="flag>1" :loading="syncDataLoading" class="color333 hasIcon-btn mg_0_5" size="mini" round type="default" icon="el-icon-refresh" @click="syncLastestData">获取最新数据</el-button>
                <DetailPreNextBtn
                  v-if="flag==3"
                  :btn-prev="btnPrev"
                  :btn-next="btnNext"
                  :cannot-tab-change="loading"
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
              <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="120px">
                <div v-if="flag==3" class="flex_end_center bor-bottom color7f" style="height:43px">
                  <div v-for="(item,index) in jump_info_list" :key="index" @click="toLink(item)">
                    <div class="flex_start_center topRightLink cp">
                      <svg-icon :class-name="item.icon" :icon-class="item.icon" />
                      <div class="pl-10">
                        <div v-if="item.documents_no" class="amount">{{ item.documents_no.split(",").length }}</div>
                        <div v-else class="amount">0</div>
                        <div>{{ item.documents_type }}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="pd10">
                  <el-row class="form-main-body-class">
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="采购单号" prop="purchase_no">
                          <el-input v-trim v-model="formdata.purchase_no" class="border_trans" disabled clearable />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item v-if="detailCode == 'id'||flagType==1" label="订单状态" prop="oak_order_status" >
                          <el-select v-trim ref="shopselect" v-model="formdata.oak_order_status" disabled filterable style="width:100%;" placeholder="请选择订单状态">
                            <el-option v-for="(item) in baseInfoInt.oak_purchase_order_status" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                        <el-form-item v-else label="订单状态" prop="order_status" >
                          <el-select v-trim ref="shopselect" v-model="formdata.order_status" disabled filterable style="width:100%;" placeholder="请选择订单状态">
                            <el-option v-for="(item) in baseInfo.purchase_order_status" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <!--  0:旺店通建单; 1:内部交易建单; 2:中台建单 -->
                      <el-col :span="6">
                        <el-form-item label="公司主体" prop="company_nc_org_no">
                          <el-select v-trim v-model="formdata.company_nc_org_no" :disabled="can_edit_company==0||flag==3||((flagType!=1||flag!=0)&&(formdata.src_order_type==0&&flag!=1))" class="filter-item w100" clearable placeholder="选择公司" @change="handleChangeOrg($event,true)">
                            <el-option v-for="item in organizationList" :key="item.org_code + item.org_short_name" :label="item.org_short_name" :value="item.org_code"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="供应商简称" prop="provider_id">
                          <SupplierTemplate :logistics-id-prop.sync="formdata.provider_id" :logistics-no-prop.sync="formdata.provider_no" :distinguish="2" :ten-data-flag="false" :disabled="flag==3||((flagType!=1||flag!=0)&&formdata.src_order_type==0)" />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="旺店通单号" prop="wdt_purchase_no">
                          <el-input v-trim v-model="formdata.wdt_purchase_no" class="border_trans w100" disabled clearable />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="收货仓库" prop="warehouse_no">
                          <el-select v-model="formdata.warehouse_no" :disabled="flag==3||((flagType!=1||flag!=0)&&formdata.src_order_type==0)" class="filter-item w100" clearable filterable placeholder="请选择">
                            <el-option v-for="item in warehouseList" :key="item.warehouse_no + item.warehouse_name" :label="item.warehouse_name" :value="item.warehouse_no"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="采购时间" prop="purchase_time">
                          <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.purchase_time" :picker-options="createTimePickerOptions" type="date" placeholder="请输入" value-format="yyyy-MM-dd" class="filter-item w100"/>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="预计入库时间" prop="expected_arrive_time">
                          <el-date-picker v-trim :disabled="flag == 3" v-model="formdata.expected_arrive_time" type="date" placeholder="请输入" value-format="yyyy-MM-dd" class="filter-item w100" @change="getArriveTime"/>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="币种" prop="currency_code">
                          <el-select v-trim v-model="formdata.currency_code" :disabled="flag == 3" class="filter-item w100" clearable placeholder="请选择" @change="handleChangeCurrency">
                            <el-option v-for="item in baseInfo.currency" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="汇率" prop="exchange_rate">
                          <el-input v-trim v-model="formdata.exchange_rate" :disabled="flag == 3||formdata.currency_code=='CNY'" placeholder="请填写" clearable style="width:85%" />
                          <i v-if="flag != 3" class="el-icon-refresh cp changeRate" @click="changeRate"></i>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="付款类型" prop="pay_after">
                          <el-select v-trim v-model="formdata.pay_after" :disabled="flag == 3" class="filter-item w100" clearable placeholder="请选择" @change="changePayAfter">
                            <el-option v-for="item in baseInfoInt.purchase_pay_type" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="预付金额" prop="goods_pre_pay_amount">
                          <el-input-number v-trim v-model="formdata.goods_pre_pay_amount" :controls="false" :min="0" :disabled="flag==3" placeholder="请填写" clearable class="w100 text-left" />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="12">
                        <el-form-item label="备注" prop="remark">
                          <el-input v-trim v-model="formdata.remark" :disabled="flag==3" clearable type="textarea" rows="1" resize="vertical" />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="采购员" prop="purchase_user_id" >
                          <el-select v-trim v-if="flagType==1 || formdata.flag==2" v-model="formdata.purchase_user_id" :disabled="(flagType!=1||flag!=0)&&formdata.src_order_type==0" class="w100" clearable filterable placeholder="采购员">
                            <el-option v-for="item in userList" :key="item.id" :label="item.user_name" :value="item.id" />
                          </el-select>
                          <el-input v-trim v-else v-model="formdata.purchase_user_name" disabled clearable />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="部门" prop="department_code">
                          <el-select v-trim v-model="formdata.department_code" :disabled="flag==3" class="filter-item w100" clearable placeholder="选择部门">
                            <el-option v-for="item in baseInfoInt.purchase_department_code" :key="item.value + item.name" :label="item.name" :value="item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col v-if="+flag !== 1" :span="6">
                        <el-form-item label="是否活动">
                          <el-select v-trim v-model="formdata.is_activity" :disabled="flag==3" class="filter-item w100" clearable placeholder="请选择">
                            <el-option v-for="item in baseInfo.common_bool" :key="item.value + item.name" :label="item.name" :value="+item.value"/>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="18">
                        <el-form-item label="附件" prop="file_list">
                          <el-button v-waves v-if="formdata.is_change_upload_file" :loading="saveUploadFileBtnLoading" class="hasIcon-btn primary-btn mg_bom_10" size="mini" type="primary" @click="saveUploadFile()">保存</el-button>
                          <UploadFile
                            id="logo2"
                            :version="2"
                            :is-allow="flag != 3"
                            :del-flag="formdata.is_change_upload_file?1:0"
                            :files="formdata.file_list"
                            :max-files="9999"
                            :disabled="flag == 3"
                            class="uploadClas"
                            @changeFileList="uploadFile"/>
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row class="mg_bom_10 flex_between_center">
                      <!-- 查看状态 以及 完善状态时不可修改 -->
                      <el-col :span="14">
                        <el-button v-waves v-if="formdata.src_order_type!=0&&flag!=3" :disabled="!multipleSelection.length" class="filter-item" round type="default" icon="el-icon-close" @click="handleBatchDel">删除
                          <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                        </el-button>
                        <el-button v-waves v-if="!flagType&&flag<2" class="filter-item" round type="default" icon="el-icon-edit" @click="handleGetStrikePrice">执行价格</el-button>
                      </el-col>
                      <el-col v-if="flag!=3" :span="10" class="text-right">
                        <el-button
                          v-waves
                          v-if="formdata.src_order_type==2"
                          class="filter-item hasIcon-btn"
                          round
                          type="default"
                          icon="el-icon-plus"
                          @click="handleAddSpecNo(3)">引用申请单</el-button>
                        <el-button v-waves v-if="formdata.src_order_type==1" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(1)">添加商品</el-button>
                        <el-button v-waves v-if="formdata.src_order_type==1" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleAddSpecNo(2)">导入商品</el-button>
                      </el-col>
                    </el-row>
                  </el-row>
                  <!-- todo -->
                  <!-- src_order_type 源单类型 0:旺店通建单;1:内部交易建单;2:中台建单; -->
                  <!-- 原单类型为1时，显示tab -->
                  <AddGoods ref="addGoods" :filter_lists="filter_lists" :filter_query="filter_query" @getGoodsData="getGoodsData" />
                  <!-- 引用申请单 -->
                  <AddApplyGoodsFor ref="AddApplyGoodsFor" :filter_query="addApplyGoodsQuery" @addApplyGoods="addApplyGoods"/>
                  <div slot="header">
                    <el-tabs v-trim v-if="flag==3 && formdata.src_order_type!==2" v-model="activeName">
                      <el-tab-pane label="采购单详情" name="purchase_order_detail"/>
                      <el-tab-pane label="入库单详情" name="stockIn_order_detail"/>
                      <el-tab-pane label="销售单详情" name="sales_order_detail"/>
                      <el-tab-pane label="出库单详情" name="stockOut_order_detail"/>
                    </el-tabs>
                  </div>
                  <div v-if="activeName!=='purchase_order_detail'" slot="body" class="table-wrapper">
                    <OrderList v-if="formdata.id" :active-name="activeName" :id="formdata.id"/>
                  </div>
                  <!-- 新增/编辑明细table -->
                  <el-table
                    v-loading="listLoading"
                    v-if="formdata.list_purchase_order_detail && activeName=='purchase_order_detail'"
                    id="goodDetail"
                    ref="table1"
                    :key="999"
                    :data="formdata.list_purchase_order_detail"
                    :cell-class-name="cellClassName"
                    :summary-method="getSummary"
                    :header-cell-class-name="headerCellClass"
                    :class="flag==3?'tableStyle2':'tableStyle3'"
                    row-key="index"
                    border
                    fit
                    stripe
                    highlight-current-row
                    show-summary
                    @header-click="handleBatchEdits"
                    @cell-click="handleCellClick"
                    @cell-mouse-enter="cellMouseEnter"
                    @cell-mouse-leave="cellMouseLeave"
                    @selection-change="handleSelectionChange">
                    <el-table-column v-if="flag != 3" type="selection" align="center" width="40"/>
                    <el-table-column :fixed="flag==3" label="  " align="center" width="40" type="index" prop="index"/>
                    <el-table-column :sortable="flag==3" :fixed="flag==3" label="货品编号" prop="wdt_spec_no" align="left" width="100">
                      <template slot-scope="scope">
                        <el-popover
                          v-if="scope.row.ProductCostVMList&&flag==3"
                          ref="dcPopover"
                          :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                          placement="bottom-start"
                          width="900"
                          trigger="click"
                          @show="handleShow(scope)">
                          <el-table :data="scope.row.ProductCostVMList" highlight-current-row fit border class="tableStyle2">
                            <el-table-column width="200" property="warehouse_name" label="仓库"/>
                            <el-table-column property="stock_num" align="right" label="可发库存">
                              <span>{{ number_format(scope.row.stock_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="purchase_num" align="right" label="采购在途">
                              <template slot-scope="scope">
                                <span slot="reference" class="cp">{{ number_format(scope.row.purchase_num,0) }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column property="transfer_num" align="right" label="调拨在途">
                              <span>{{ number_format(scope.row.transfer_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="sevendays_sales_num" align="right" label="7日销量">
                              <span>{{ number_format(scope.row.sevendays_sales_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="forteendays_sales_num_nopromotion" align="right" label="14日销量">
                              <span>{{ number_format(scope.row.forteendays_sales_num_nopromotion,0) }}</span>
                            </el-table-column>
                            <el-table-column property="thirtydays_sales_num" align="right" label="月销量">
                              <span>{{ number_format(scope.row.thirtydays_sales_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="stock_num_depth_new" align="right" label="当前库存深度">
                              <span>{{ number_format(scope.row.stock_num_depth_new,2) }}</span>
                            </el-table-column>
                          </el-table>
                          <span slot="reference" style="cursor:pointer;">{{ scope.row.wdt_spec_no }}</span>
                        </el-popover>
                        <span v-else>{{ scope.row.wdt_spec_no }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column :fixed="flag==3" label="货品名称" prop="goods_name" align="left" width="250">
                      <template slot-scope="scope">
                        <span v-if="scope.row.is_from_wdt" class="goods_icon" style="background:blue;">旺</span>
                        <span v-if="scope.row.new_product==0 && flag!=1" class="goods_icon bgRed">新</span>
                        <el-popover
                          v-if="scope.row.ProductCostVMList&&flag==3"
                          ref="dcPopover"
                          :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                          placement="bottom-start"
                          width="900"
                          trigger="click"
                          @show="handleShow(scope)">
                          <el-table :data="scope.row.ProductCostVMList" highlight-current-row fit border class="tableStyle2">
                            <el-table-column width="200" property="warehouse_name" label="仓库"/>
                            <el-table-column property="stock_num" align="right" label="可发库存">
                              <span>{{ number_format(scope.row.stock_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="purchase_num" align="right" label="采购在途">
                              <template slot-scope="scope">
                                <span>{{ number_format(scope.row.purchase_num,0) }}</span>
                              </template>
                            </el-table-column>
                            <el-table-column property="transfer_num" align="right" label="调拨在途">
                              <span>{{ number_format(scope.row.transfer_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="sevendays_sales_num" align="right" label="7日销量">
                              <span>{{ number_format(scope.row.sevendays_sales_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="forteendays_sales_num_nopromotion" align="right" label="14日销量">
                              <span>{{ number_format(scope.row.forteendays_sales_num_nopromotion,0) }}</span>
                            </el-table-column>
                            <el-table-column property="thirtydays_sales_num" align="right" label="月销量">
                              <span>{{ number_format(scope.row.thirtydays_sales_num,0) }}</span>
                            </el-table-column>
                            <el-table-column property="stock_num_depth_new" align="right" label="当前库存深度">
                              <span>{{ number_format(scope.row.stock_num_depth_new,2) }}</span>
                            </el-table-column>
                          </el-table>
                          <span slot="reference" style="cursor:pointer;">{{ scope.row.goods_name }}</span>
                        </el-popover>
                        <span v-else>{{ scope.row.goods_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="可发库存" prop="stock_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.stock_num,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag!=3 || (flag==3&&formdata.oak_order_status>10)" label="已入库" prop="already_stockin" align="right" width="80">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.already_stockin,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag!=3 || (flag==3&&formdata.oak_order_status>10)" label="已对账" prop="already_reconciliation" align="right" width="80">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.already_reconciliation,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="formdata.warehouse_no!='019'&&formdata.warehouse_no!='158'&&formdata.warehouse_no!='116'&&formdata.warehouse_no!='178'&&formdata.warehouse_no!='140'&&formdata.warehouse_no!='183'" prop="price_rmb" label="人民币单价" align="right" width="95">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.oversea_price * formdata.exchange_rate,6) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="num" align="right" width="85">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-if="formdata.src_order_type!=0" v-model="visible_num" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改采购数</p>
                            <el-form ref="handleBatchEdit5" :model="handleBatchEdit5" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请填写采购数', trigger: 'blur' }]" label="" prop="num">
                                <el-input-number v-trim v-model="handleBatchEdit5.num" :min="1" :controls="false" placeholder="输入采购数" clearable style="width:90%" class="inputNum inputRate"/>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_num = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit5','num')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span v-if="flag!=3" class="addcolor">*</span>
                            <span>采购数</span><i v-if="flag != 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                        <span v-else>采购数</span>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="formdata.src_order_type!=0&&flag!=3">
                          <el-form-item ref="num" :prop="'list_purchase_order_detail.'+scope.$index + '.num'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                            <el-input-number v-trim :precision="0" :min="1" v-model="scope.row.num" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="getOverseaAmount(scope.row)"/>
                          </el-form-item>
                        </span >
                        <span v-else>{{ scope.row.is_from_wdt&&formdata.src_order_type!=0 ? "" : scope.row.num?number_format(scope.row.num,0):scope.row.num }}</span>
                      </template>
                    </el-table-column>

                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="采购在途" prop="purchase_num" align="right" width="100">
                      <template slot-scope="scope">
                        <el-popover
                          :open-delay="600"
                          placement="top"
                          width="200"
                          trigger="click">
                          <div style="text-align: right;">
                            <span>旺店通采购在途：</span><span>{{ number_format(scope.row.purchase_num_wdt,0) }}</span>
                          </div>
                          <div style="text-align: right;">
                            <span>中台采购在途：</span><span>{{ number_format(scope.row.purchase_num_oak,0) }}</span>
                          </div>
                          <span slot="reference" class="cp">{{ number_format(scope.row.purchase_num,0) }}</span>
                        </el-popover>
                        <!-- <span>{{ number_format(scope.row.purchase_num,0) }}</span> -->
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="调拨在途" prop="transfer_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.transfer_num,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type!=0" prop="last_price" align="right" width="95" label="最后采购价">
                      <template slot-scope="scope">
                        <span>{{ scope.row.last_price }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="7日销售" prop="sevendays_sales_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.sevendays_sales_num,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="14日销售" prop="forteendays_sales_num_nopromotion" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.forteendays_sales_num_nopromotion,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="月销量" prop="thirtydays_sales_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.thirtydays_sales_num,0) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type==2" label="库存深度" prop="stock_num_depth" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.stock_num_depth,2) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3&&formdata.src_order_type!=0" prop="actual_price" align="right" width="95" label="实际单价">
                      <template slot-scope="scope">
                        <el-popover
                          v-trim
                          :popper-options="{ boundariesElement: 'viewport', removeOnDestroy: true }"
                          :open-delay="500"
                          v-model="scope.row.visible_oversea_price"
                          :ref="`popover-${scope.row.id}`"
                          placement="top"
                          width="310"
                          trigger="click">
                          <div v-loading="poppperLoading">
                            <!-- <p class="fz-l mg_0">{{ (flag==3||(flag==2&&formdata.src_order_type==1))?'原币单价':'修改执行价格' }}</p> -->
                            <div v-for="item in overseaPriceNumList" :key="item.id">
                              <div v-for="element in overseaPriceTypeList" :key="element.value">
                                <el-row :gutter="8" class="price_type flex_between_center">
                                  <el-col :span="20" class="flex_end_center">
                                    <span class="mr_20">{{ element.name }}</span><span>{{ number_format(item[element.value],6) }}</span>
                                    <span v-if="element.value==='rmb_price'">(CNY)</span>
                                    <span v-else>({{ formdata.currency_code }})</span>
                                  </el-col>
                                  <el-col v-if="flag != 3" :span="4">
                                    <a class="none fz-s price_choose" @click="handleChoose(scope.row,item[element.value])">选择</a>
                                  </el-col>
                                </el-row>
                              </div>
                            </div>
                          </div>
                          <span slot="reference" style="cursor:pointer;">{{ scope.row.actual_price }}</span>
                        </el-popover>
                      </template>
                    </el-table-column>
                    <el-table-column prop="actual_amount" align="right" width="95">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_actual_amount" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改实际金额</p>
                            <el-form ref="handleBatchEdit6" :model="handleBatchEdit6" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请填写实际金额', trigger: 'blur' }]" label="" prop="actual_amount">
                                <el-input-number v-trim v-model="handleBatchEdit6.actual_amount" :min="0" :controls="false" placeholder="输入实际金额" clearable style="width:100%" class="inputNum"/>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_actual_amount = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit6','actual_amount')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span v-if="flag != 3" class="addcolor">*</span>
                            <span>实际金额 </span><i v-if="flag != 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag != 3" ref="actual_amount" :prop="'list_purchase_order_detail.'+scope.$index+'.actual_amount'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.actual_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleRealAmountchange(scope.row)"/>
                        </el-form-item>
                        <span v-else>{{ number_format(scope.row.actual_amount) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column prop="oversea_price" align="right" width="95">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_oversea_price" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改原币单价</p>
                            <el-form ref="handleBatchEdit8" :model="handleBatchEdit8" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请填写原币单价', trigger: 'blur' }]" label="" prop="oversea_price">
                                <el-input-number v-trim v-model="handleBatchEdit8.oversea_price" :min="0" :controls="false" placeholder="输入原币单价" clearable style="width:100%" class="inputNum"/>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_oversea_price = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit8','oversea_price')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span>原币单价 </span><i v-if="flag != 3 && ((formdata.src_order_type==1&&is_allow_edit_price)||formdata.src_order_type!=1)" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag == 3 || (formdata.src_order_type==1&&is_allow_edit_price==0)" slot="reference">{{ scope.row.oversea_price?number_format(scope.row.oversea_price,6):scope.row.oversea_price }}</span>
                        <el-form-item v-else slot="reference" ref="oversea_price" :prop="'list_purchase_order_detail.'+scope.$index + '.oversea_price'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input-number
                            v-trim
                            :precision="6"
                            :min="0"
                            v-model="scope.row.oversea_price"
                            :controls="false"
                            class="text-right w100 no-padding"
                            size="mini"
                            @focus="focusPrice(scope.row,$event)"
                            @mouseleave="blurPrice(scope.row)"
                            @blur="blurPrice(scope.row)"
                            @change="handlePricechange(scope.row)"/>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column prop="oversea_amount" align="right" width="100">
                      <template slot="header" slot-scope="scope">
                        <span v-if="flag < 3" class="addcolor">*</span>
                        <span>原币金额</span>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag == 3||flagType==1|| formdata.src_order_type===1">{{ scope.row.oversea_amount?number_format(scope.row.oversea_amount):scope.row.oversea_amount }}</span>
                        <el-form-item v-else ref="oversea_amount" :prop="'list_purchase_order_detail.'+scope.$index + '.oversea_amount'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input-number v-trim :precision="2" :min="0" v-model="scope.row.oversea_amount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleAmountchange(scope.row)"/>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column prop="amount_rmb" label="人民币总额" align="right" width="95">
                      <template slot-scope="scope">
                        <span>{{ number_format(scope.row.oversea_amount * formdata.exchange_rate,2) }}</span>
                      </template>
                    </el-table-column>

                    <el-table-column v-if="!flagType" label="旺店通单价" prop="wdt_price" align="right" width="100">
                      <template slot-scope="scope">
                        <span :class="[formdata.exchange_rate&&(scope.row.actual_amount / scope.row.num * formdata.exchange_rate).toFixed(2) !== (scope.row.wdt_price).toFixed(2)?'addcolor':'']">
                          {{ scope.row.showChangeWdtPrice? number_format(scope.row.actual_amount / scope.row.num * formdata.exchange_rate,6) : number_format(scope.row.wdt_price,6) }}
                        </span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="!flagType" label="旺店通金额" prop="amount" align="right" width="100">
                      <template slot-scope="scope">
                        <span :class="[formdata.exchange_rate&&(scope.row.actual_amount * formdata.exchange_rate).toFixed(2) !== (scope.row.amount).toFixed(2)?'addcolor':'']">
                          {{ scope.row.showChangeAmount ? number_format(scope.row.actual_amount * formdata.exchange_rate) : number_format(scope.row.amount) }}
                        </span>
                        <span></span>
                      </template>
                    </el-table-column>

                    <el-table-column prop="discount" align="right" width="90">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_discount" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改折扣</p>
                            <el-form ref="handleBatchEdit2" :model="handleBatchEdit2" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请填写折扣', trigger: 'blur' }]" label="" prop="discount">
                                <el-input-number v-trim v-model="handleBatchEdit2.discount" :min="0" :controls="false" placeholder="输入折扣" clearable style="width:100%" class="inputNum" @change="validDiscount(handleBatchEdit2)"/>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_discount = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit2','discount')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span v-if="flag != 3" class="addcolor">*</span>
                            <span>折扣(%) </span><i v-if="flag != 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag != 3" ref="discount" :prop="'list_purchase_order_detail.'+scope.$index+'.discount'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <!-- flagType==1 ||  -->
                          <el-input-number v-trim :disabled="formdata.src_order_type===1" :precision="2" :min="0" v-model="scope.row.discount" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="handleDiscountchange(scope.row)"/>
                        </el-form-item>
                        <span v-else>{{ number_format(scope.row.discount*100) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag==3" label="箱规" prop="quantity" align="right" width="90">
                      <template slot-scope="scope">
                        <span>{{ scope.row.quantity?number_format(scope.row.quantity,0):scope.row.quantity }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag!=3||(flag==3&&formdata.oak_order_status>10)" prop="tax_group" align="right" width="100">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_tax_group" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改税率</p>
                            <el-form ref="handleBatchEdit3" :model="handleBatchEdit3" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请选择税率', trigger: 'change' }]" label="" prop="tax_group">
                                <el-select v-trim v-model="handleBatchEdit3.tax_group" class="filter-item w100" clearable placeholder="请选择" style="width:100%;">
                                  <el-option v-for="item in TaxList" :key="item.tax_group" :label="item.taxrate_name" :value="item.tax_group"/>
                                </el-select>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_tax_group = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit3','tax_group')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span v-if="flag != 3" class="addcolor">*</span>
                            <span>税率 </span><i v-if="flag != 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag == 3">{{ scope.row.taxrate_name }}</span>
                        <el-form-item v-else ref="tax_group" :prop="'list_purchase_order_detail.'+scope.$index+'.tax_group'" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-select v-trim v-model="scope.row.tax_group" class="filter-item w100" clearable placeholder="请选择" style="width:100%;">
                            <el-option v-for="item in TaxList" :key="item.tax_group" :label="item.taxrate_name" :value="item.tax_group"/>
                          </el-select>
                        </el-form-item>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag!=1" label="交期" prop="delivery_time" align="left">
                      <template slot-scope="scope">
                        <span v-if="flag==3">{{ scope.row.delivery_time }}</span>
                        <el-input v-trim v-else v-model="scope.row.delivery_time" size="mini" @focus="focus($event)"/>
                      </template>
                    </el-table-column>
                    <el-table-column :show-overflow-tooltip="true" label="备注" prop="remark" align="left">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_remark" placement="top" width="300" trigger="manual">
                          <div>
                            <p class="bold fz-l">批量修改备注</p>
                            <el-form ref="handleBatchEdit7" :model="handleBatchEdit7" label-width="0px" class="rateData">
                              <el-form-item :rules="[{ required: true, message: '请填写备注', trigger: 'blur' }]" label="" prop="remark">
                                <el-input v-trim v-model="handleBatchEdit7.remark" placeholder="输入备注" clearable style="width:100%"/>
                              </el-form-item>
                            </el-form>
                            <div slot="footer" class="text-right">
                              <el-button @click="visible_remark = false">取消</el-button>
                              <el-button type="primary" @click="batchEditSave('handleBatchEdit7','remark')">确定</el-button>
                            </div>
                          </div>
                          <div slot="reference">
                            <span>备注 </span><i v-if="flag != 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <span v-if="flag==3">{{ scope.row.remark }}</span>
                        <el-input v-trim v-else v-model="scope.row.remark" size="mini" @focus="focus($event)"/>
                      </template>
                    </el-table-column>
                    <el-table-column v-if="flag!=3" width="40" align="center">
                      <template slot-scope="scope">
                        <span class="el-icon-delete" style="color:#f56c6c;cursor:pointer;" @click="deleteDetailList(scope.$index,scope.row)"></span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <!-- 表格底部金额模块 -->
                  <div class="flex_between_center" style="margin-top: 20px;align-items: flex-start;">
                    <div class="warning_container">
                      <div v-show="flag==3&&formdata.detail_warning_list&&formdata.detail_warning_list.length" class="warning_footer">
                        <el-alert
                          type="warning">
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
                    <div v-if="activeName=='purchase_order_detail'" class="amount_footer color7f">
                      <p>
                        <span>原币总金额</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(oversea_amount_total) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                        <span v-if="standard_currency && formdata.currency_code !== standard_currency">
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(oversea_amount_total*formdata.exchange_rate) || 0 }}</span>
                          <span class="fz-s">{{ standard_currency }}</span>
                        </span>
                      </p>
                      <p>
                        <span>优惠金额</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(actual_amount_total - oversea_amount_total) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                        <span v-if="standard_currency && formdata.currency_code !== standard_currency">
                          <span :class="[isLongAmount ? 'min_130':'min_90']"> {{ number_format((actual_amount_total - oversea_amount_total)*formdata.exchange_rate) || 0 }}</span>
                          <span class="fz-s">{{ standard_currency }}</span>
                        </span>
                      </p>
                      <p>
                        <span class="fz-m bold">实际总金额</span>
                        <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(actual_amount_total) || 0 }}</span>
                        <span>{{ formdata.currency_code }}</span>
                        <span v-if="standard_currency && formdata.currency_code !== standard_currency">
                          <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(actual_amount_total*formdata.exchange_rate) || 0 }}</span>
                          <span class="fz-s">{{ standard_currency }}</span>
                        </span>
                      </p>
                      <div v-if="flag == 3">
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
                          <span v-if="standard_currency && formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(item.verification_oversea_amount*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                        <div v-if="procurementFlow && procurementFlow.length>0" class="amount_line"></div>
                        <p>
                          <span class="fz-m bold">未付金额</span>
                          <span :class="[isLongAmount ? 'min_130':'min_90']" class="orangeColor fz-ll">{{ number_format(unpaid_amount_total) || 0 }}</span>
                          <span>{{ formdata.currency_code }}</span>
                          <span v-if="standard_currency && formdata.currency_code !== standard_currency">
                            <span :class="[isLongAmount ? 'min_130':'min_90']">{{ number_format(unpaid_amount_total*formdata.exchange_rate) || 0 }}</span>
                            <span class="fz-s">{{ standard_currency }}</span>
                          </span>
                        </p>
                      </div>
                    </div>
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
                :log-detail-type="'commission_account_detail_tbl'"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                :back-btn-disable="true"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <UploadTemplate ref="uploadTemplate" template-code="purchaseOrder_goods_import" @submitFile="submitFile"/>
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
    <el-dialog :title="'批次修改执行价格（已选'+ multipleSelection.length +'项）'" :visible.sync="overseaPriceVisible" :append-to-body="true" :close-on-click-modal="false" width="400px">
      <el-form ref="handleBatchEdit4" :model="handleBatchEdit4" label-width="0px">
        <el-form-item :rules="[{ required: true, message: '请选择执行价格', trigger: 'change' }]" label="" prop="priceType">
          <el-select v-trim v-model="handleBatchEdit4.priceType" class="filter-item w100" clearable placeholder="请选择" style="width:100%;">
            <el-option v-for="item in overseaPriceTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="text-right">
        <el-button @click="overseaPriceVisible = false">取消</el-button>
        <el-button type="primary" @click="batchEditOverseaPrice()">确定</el-button>
      </div>
    </el-dialog>
    <!-- 拆单 -->
    <PurchaseOrderSplit ref="PurchaseOrderSplit" :form="{detail_list:formdata.list_purchase_order_detail,purchase_no: formdata.purchase_no,provider_name: formdata.provider_name}"/>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>
  </div>
</template>

<script>
import '@/styles/purchaseSettlement/index.scss'
import Api from '@/api/purchaseSettlement/purchaseOrderList'
import commonApis from '@/api/commonPage/commonList.js'
import priceApi from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import importApi from '@/api/purchaseSettlement/cgSupplyPriceApprove'
import saveApi from '@/api/commonPage/commonForm.js'
import UploadFile from '@/components/UploadFile'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import PurchaseOrderSplit from './components/PurchaseOrderSplit'
import { number_format, parseTime, addClac, deepClone, changeType } from '@/utils/index'
import SupplierTemplate from '@/views/stockcontrol/components/SupplierTemplate'
import { getWarehouseList, getCreatePaymentOrgList, getCurrencyRateByCode, getValueAddedTax, getStrikePrice, getBaseData, getBaseDataInt, getJumpInfoList } from '@/utils/purchaseSettlement'
import waves from '@/directive/waves' // Waves directive
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AddGoods from '../AddGoods'
import AddApplyGoodsFor from '../AddApplyGoodsFor'
import UploadTemplate from '@/components/UploadTemplate'
import OrderList from './OrderList'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import { GetUserList, CheckUserPower, ViewLog, SendBack, GetBaseData } from '@/api/common'
import { cloneDeep } from 'lodash'
import { mapGetters } from 'vuex'
import Approvedepartment from '@/components/Approvedepartment'

export default {
  name: 'PurchaseOrderDetail',
  directives: { waves },
  components: { UploadFile, SupplierTemplate, DetailPreNextBtn, AddGoods, UploadTemplate, OrderList, AddApplyGoodsFor, DetailMultiTabsContainer, ApproveBtnGroup, PurchaseOrderSplit, Approvedepartment },
  data() {
    var check_provider_id = (rule, value, callback) => {
      this.$nextTick(() => {
        if (!this.formdata.provider_id) {
          return callback(new Error('请选择供应商'))
        } else {
          this.$refs.ruleForm.clearValidate('provider_id')
          callback()
        }
      })
    }
    return {
      docModel: 'OakPurchaseOrder',
      module: 'erp',
      modular_key: 'purchase_order_jjflow',
      tableKey2: 1,
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      flag: this.$route.query.flag, // 录入 1   编辑2  详情3 复制4
      flagType: this.$route.query.flagType, // 1 新增
      id: this.$route.query.id,
      ref_head_id: this.$route.query.ref_head_id,
      listQuery: {},
      tableQuery: {},
      wdt_purchase_no: this.$route.query.wdt_purchase_no,
      backUrl: this.$route.query.backUrl,
      formdata: {
        list_purchase_order_detail: [],
        file_urls: ''
      },
      loading: false,
      saveLoading: false,
      listLoading: false,
      syncDataLoading: false,
      btnNext: undefined,
      btnPrev: undefined,
      baseInfo: {},
      baseInfoInt: {},
      organizationList: [],
      warehouseList: [],
      refundTypeList: [
        { value: '1', name: '退货' },
        { value: '2', name: '退款不退货' }
      ],
      filter_lists: [],
      filter_query: {},
      dialogDetailVisible: false,
      failList: [],
      rules: {
        purchase_time: [{ required: true, message: '请选择采购时间', trigger: 'change' }],
        expected_arrive_time: [{ required: true, message: '请选择预计到货时间', trigger: 'change' }],
        pay_after: [{ required: true, message: '请选择付款类型', trigger: 'change' }],
        currency_code: [{ required: true, message: '请选择币种', trigger: ['change', 'blur'] }],
        exchange_rate: [{ required: true, message: '请选择汇率', trigger: 'change' }],
        department_code: [{ required: true, message: '请选择部门', trigger: 'change' }],
        company_nc_org_no: [{ required: true, message: '请选择公司', trigger: 'change' }],
        provider_id: [{ required: true, validator: check_provider_id, trigger: ['change', 'blur'] }],
        warehouse_no: [{ required: true, message: '请选择仓库', trigger: 'change' }],
        purchase_user_id: [{ required: true, message: '请输入采购员', trigger: ['change', 'blur'] }]
      },
      apiGetList: [
        'GetPendingPurchaseOrder',
        'GetPurchaseOrderDetail'
      ],
      apiSaveList: [
        Api.TypingPurchaseOrder,
        Api.EditPurchaseOrder,
        saveApi.SaveDocument, // 保存
        saveApi.SaveDocumentAndSubmitApproval // 保存并提交审批
      ],
      detailCode: '',
      oversea_amount_total: 0, // 原币总金额
      actual_amount_total: 0, // 实际总金额
      unpaid_amount_total: 0, // 未付金额
      discounts: 0, // 折扣
      multipleSelection: [],
      handleBatchEdit1: {
        expect_arrive_time: undefined
      },
      handleBatchEdit2: {
        discount: undefined
      },
      handleBatchEdit3: {
        tax_group: undefined
      },
      handleBatchEdit4: {
        oversea_price: undefined
      },
      handleBatchEdit5: {
        num: undefined
      },
      handleBatchEdit6: {
        actual_amount: undefined
      },
      handleBatchEdit7: {
        remark: undefined
      },
      handleBatchEdit8: {
        oversea_price: undefined
      },
      visible_oversea_price: false, // 批量修改原币单价
      visible_remark: false, // 批量修改备注
      visible_actual_amount: false, // 批量修改金额
      visible_num: false, // 批量修改采购数
      visible_discount: false, // 批量修改折扣
      visible_tax_group: false, // 批量修改汇率
      visible_expect_arrive_time: false, // 批量修改预计到货日期
      exportExcelFlag: false,
      complateOrderFlag: false,
      overseaPriceTypeList: [
        { value: 'rmb_actual_price', name: '人民币单价' },
        { value: 'use_apply_price', name: '引用单价' },
        // { value: 'current_price', name: '采购价' },
        { value: 'last_price', name: '最后采购价' },
        { value: 'last_twice_price', name: '上上一次采购价' },
        { value: 'min_price', name: '最低采购价' }
      ],
      overseaPriceNumList: [],
      overseaPriceVisible: false,
      standard_currency: '', // 本位币种
      procurementFlow: [], // 右下角流水列表
      TaxList: [], // 税率列表
      poppperLoading: false,
      jump_info_list: [],
      // jumplistLoading: false,
      activeName: 'purchase_order_detail',
      userList: [],
      internalTransactionList: Object.freeze([]), // 内部交易供应商列表
      createTimePickerOptions: { // 采购日期范围限制,6个月后不可选
        disabledDate: time => {
          const newDate = new Date()
          const sixMonthLater = newDate.setMonth(newDate.getMonth() + 6)
          return (time > sixMonthLater || time.getTime() < Date.now() - 24 * 60 * 60 * 1000)
        }
      },
      addApplyGoodsQuery: {},
      isDelete: false,
      isPushed: false,
      isRevocation: false,
      approvePermissionData: {},
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      flowOperationData: {
        docModel: 'OakPurchaseOrder',
        id: +this.$route.query.id
      }, // 审批回调数据
      isShowSpModal: false,
      isRefreshJJflow: false,
      showMoreWarning: true,
      logData: {},
      is_allow_edit_price: 0, // 内部交易供应商是否可以编辑原币单价
      operateType: 1, // 1提交审批，2保存并提交审批
      FlowForm: {}, // 审批相关的其他参数
      saveType: 1,
      saveUploadFileBtnLoading: false,
      can_edit_company: 1
    }
  },
  computed: {
    isLongAmount() {
      return parseInt(this.oversea_amount_total).toString().length > 5
    },
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    },
    ...mapGetters(['userinfo'])
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow
    }
  },
  watch: {
    'formdata.provider_no': {
      handler: function(newVal, oldVal) {
        if (newVal) {
          if (this.flag != 1 && this.flag != 3 && this.formdata.src_order_type != 0) this.isInternalTransaction() // 判断供应商是否内部
          // 取上一笔采购单付款类型、部门（同主体+同供应商）
          this.getLastPurchaseOrder()
        }
      },
      deep: true,
      immediate: true
    },
    'formdata.src_order_type': {
      handler: function(newVal, oldVal) {
        if (newVal && oldVal && newVal != 0) {
          if (newVal !== oldVal) {
            this.$set(this.formdata, 'list_purchase_order_detail', [])
          } else {
            if (newVal == 1) {
              this.getDetailOverseaPrice()
            }
          }
        } else {
          this.getDetailOverseaPrice()
        }
      },
      deep: true,
      immediate: true
    }
  },
  async created() {
    await this.getInfo()
    // 内部交易、旺店通建单
    // 中台建单
    // type // 1 新增 2 修改 3 查看 4复制
    if (+this.$route.query.type === 1) {
      this.flagType = 1
      this.initDetailFor()
    } else if (!this.flagType || this.flag == 4) { // 内部交易 或 复制
      this.flag == 1 ? this.detailCode = 'wdt_purchase_no' : this.detailCode = 'id'
      this.getDetail(this[this.detailCode], 0)
      if (this.flag == 4) this.flagType = 1
    } else {
      const newDate = new Date()
      const formdata = {
        purchase_no: '待生成',
        wdt_purchase_no: '待生成',
        list_purchase_order_detail: [],
        file_urls: '',
        oak_order_status: 0,
        currency_code: 'CNY',
        exchange_rate: '1',
        push_status: '0',
        is_activity: 0,
        purchase_time: parseTime(new Date()),
        expected_arrive_time: parseTime(newDate.setMonth(newDate.getMonth() + 1))
      }
      this.$set(this, 'formdata', formdata)
      this.setPurchaseUser()
      this.$nextTick(() => {
        this.$refs.ruleForm.clearValidate()
      })
    }
  },
  methods: {
    number_format,
    parseTime,
    addClac,
    deepClone,
    checkPermissionByMeta,
    changeType,
    async getInfo() {
      if (+this.flag === 3 || +this.flag === 1) {
        getWarehouseList().then((data) => {
          this.warehouseList = data
        })
      } else if (+this.flag !== 2) {
        this.getPurchaseWarehouseList()
      }
      await getCreatePaymentOrgList({ code_type: 'paid_account' }).then((data) => {
        this.organizationList = data
      })
      getBaseData().then((data) => {
        this.baseInfo = data
      })
      getBaseDataInt().then((data) => {
        this.baseInfoInt = data
      })
      GetUserList().then(response => {
        if (+response.data.res_status_code === 0) {
          this.userList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取内部交易的供应商(所选供应商在此列表内，就是老的新增)
      await Api.GetCGInternalTransaction().then(response => {
        if (response.data.res_status_code === '0') {
          this.internalTransactionList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseData({
        codetypes: 'common_bool'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'baseInfo', { ...this.baseInfo, ...response.data.res_content })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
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
      this.$set(this, 'jump_info_list', [])
      this.getDetail(this[this.detailCode], -1)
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
      this.$set(this, 'jump_info_list', [])
      this.getDetail(this[this.detailCode], 1)
    },
    handleShow() {
      this.$refs.dcPopover.updatePopper()
    },
    // 删除一条明细
    deleteDetailList(index, item) {
      if (this.formdata.list_purchase_order_detail) this.formdata.list_purchase_order_detail.splice(index, 1)
    },
    // 匹配供应商是否为内部
    isInternalTransaction() {
      for (const item of this.internalTransactionList) {
        if (item.provider_id == this.formdata.provider_id) {
          this.$set(this.formdata, 'src_order_type', 1)
          this.$set(this, 'is_allow_edit_price', item.is_allow_edit_price)
          break
        } else {
          this.$set(this.formdata, 'src_order_type', 2)
        }
      }
    },
    // 获取仓库下拉列表
    getPurchaseWarehouseList(params) {
      Api.GetPurchaseWarehouseList(params).then(response => {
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
    // 获取上一次付款类型，部门
    getLastPurchaseOrder() {
      if (this.flagType != 1) return
      if (this.formdata.company_nc_org_no && this.formdata.provider_no) {
        const data = {
          module: 'erp',
          params: {
            DocModel: 'OakPurchaseOrder',
            QueryName: 'PurchaseOrderDeptAndPaymentType',
            Query: {
              company_nc_org_no: this.formdata.company_nc_org_no,
              provider_no: this.formdata.provider_no
            }
          }
        }
        commonApis.GetList(data).then(res => {
          if (res.data.res_status_code === '0') {
            if (!res.data.res_content.length) return
            const data = res.data.res_content[0]
            this.$set(this.formdata, 'department_code', data.department_code)
            this.$set(this.formdata, 'pay_after', data.pay_after)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 设置采购员
    setPurchaseUser() {
      this.$set(this.formdata, 'purchase_user_id', this.userinfo.id)
    },
    // 采购申请单创建下游采购单据
    async initDetailFor() {
      const { relationId, businessId } = this.$route.query
      const data = {
        module: this.module,
        params: { relationId, businessId }
      }
      this.loading = true
      await commonApis.InitDownstreamDocument(data).then(async res => {
        this.loading = false
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          await this.handleChangeOrg(res_content.company_nc_org_no, false)
          res_content.id = 0
          res_content.purchase_no = '待生成'
          res_content.wdt_purchase_no = '待生成'
          res_content.purchase_user_id = res_content.purchase_user_id || undefined
          res_content['list_purchase_order_detail'] = cloneDeep(res_content.detail_list)
          delete res_content.detail_list
          this.$set(this, 'formdata', res_content)
          // 初始化计算金额
          this.formdata.list_purchase_order_detail.forEach(item => {
            item.discount = Number(this.number_format(item.discount * 100))
            this.getOverseaAmount(item)
          })
          this.setPurchaseUser()
          this.$nextTick(() => {
            this.$refs.ruleForm.clearValidate()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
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
    async getDetail(detailCode, offset = 0) {
      let listQuery = { id: detailCode, offset }
      if (this.flag == 3 && /CG/g.test(this.id)) {
        listQuery = {
          order_no: this.id,
          order_type: 'CG',
          ref_head_id: this.ref_head_id
        }
      }
      // 录入采购单用旺店通单号 采购单详情用id查询
      this.loading = true
      await Api[this.apiGetList[this.flag == 1 ? 0 : 1]](listQuery).then(async res => {
        if (res.data.res_status_code == 0) {
          const content = res.data.res_content
          const info = content.info
          this.btnNext = content.enable_forward
          this.btnPrev = content.enable_backforward
          if ((this.flag == 3 || this.flag == 2) && info.id) this.addViewLog() // 记录审批流查阅日志
          if (this.flag == 3 && this.id != info.id) this.editRoute(info.id)
          if (info) {
            if (this.flag == 1) {
              this.can_edit_company = info.can_edit_company
            }
            this[this.detailCode] = info[this.detailCode]
            this.flag != 3 ? await this.getValueAddedTaxList(info.company_nc_org_id) : ''// 获取税率
            this.flag == 1 ? await this.getLastData(info) : '' // 待录采购单详情默认上次采购单的数据(币种、付款方式、原币单价、税组)
            info.purchase_time = this.parseTime(info.purchase_time, '{y}-{m}-{d}')
            info.expected_arrive_time = this.parseTime(info.expected_arrive_time, '{y}-{m}-{d}')
            !info.purchase_no ? info.purchase_no = '待生成' : ''
            !info.order_status && this.flag == 1 ? info.order_status = '20' : ''
            !info.pay_after && this.flag == 1 ? this.$set(info, 'pay_after', undefined) : ''
            if (info.oak_order_status == -1)info.oak_order_status = undefined

            // 处理明细列表数据
            if (info.list_purchase_order_detail && info.list_purchase_order_detail.length > 0) {
              info.list_purchase_order_detail.forEach(el => {
                if (el.oversea_price == '-999999999.99') { // 原币单价为空时
                  el.oversea_price = undefined
                  el.actual_amount = undefined
                  el.oversea_amount = undefined
                  el.actual_price = undefined
                }
                el.expect_arrive_time = this.parseTime(el.expect_arrive_time, '{y}-{m}-{d}') // 格式化预计到货日期
                /* if (!el.discount) {
                  el.discount = 1 // 无折扣返回时折扣默认为1
                  el.actual_amount = el.discount * el.oversea_amount // 计算实际金额
                } */
                if (!el.expect_arrive_time) {
                  el.expect_arrive_time = info.expected_arrive_time // 无预计到货日期时，为主数据的预计到货时间
                }
                if (el.discount && this.flag != 3) {
                  el.discount = Number(this.number_format(el.discount * 100)) // 编辑时折扣*100
                }
              })
            }
            this.$set(this, 'formdata', info)
            if (this.flag == 2) this.getPurchaseWarehouseList({ nc_org_no: this.formdata.company_nc_org_no })
            if (this.flag == 3) {
              this.getFlowingWater()
              this.checkUserPermission()
              this.logData = {
                listQuery: {
                  key: this.formdata.id,
                  table: 'commission_account_tbl',
                  serviceCode: this.module
                }
              }
              /* setTimeout(() => {
                this.$refs.table1.bodyWrapper.scrollLeft = this.$refs.table1.bodyWrapper.scrollWidth
              }, 500) */
            }
            if (this.flag == 4) {
              this.setPurchaseUser()
              this.$set(this.formdata, 'purchase_no', '待生成')
              this.$set(this.formdata, 'wdt_purchase_no', '待生成')
              this.$set(this.formdata, 'oak_order_status', 0)
              this.$set(this.formdata, 'id', 0)
            }
            this.getCreatePaymentOrg() // 获取本位币
            this.getJumpInfo() // 获取右上角跳转list
            this.$nextTick(() => {
              this.$refs.ruleForm.clearValidate()
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.loading = false
      })
    },
    // 完成订单
    handleComplateOrder() {
      this.complateOrderFlag = true
      Api.ComplatePurchaseOrder({ id: this[this.detailCode] }).then((res) => {
        this.complateOrderFlag = false
        if (res.data.res_status_code === '0') {
          this.getDetail(this[this.detailCode], 0)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 保存格式化formdata
    transfDataFormdata(data = {}) {
      const formdata = deepClone(this.formdata)
      const list = [...formdata.list_purchase_order_detail]
      delete formdata.file_urls
      let params = {}
      let newFormData = null
      delete formdata.list_purchase_order_detail
      newFormData = {
        'DocModel': this.docModel,
        'FormData': JSON.stringify({
          ...formdata,
          ...{ detail_list: list, delete_ids: '' },
          ...data
        })
      }
      params = {
        module: 'erp',
        params: { ...newFormData }
      }
      return params
    },
    // 作废采购单
    handleNullify() {
      this.$confirm('确定作废?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.isDelete = true
          const data = this.transfDataFormdata({ IsNullify: true })
          this.apiSaveList[2](data).then(res => {
            this.isDelete = false
            if (res.data.res_status_code === '0') {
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
        })
        .catch(() => {
        })
    },
    // 删除采购单
    handleDelete() {
      this.$confirm('确定删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.isDelete = true
          const data = this.transfDataFormdata({ IsDelete: true })
          this.apiSaveList[2](data).then(res => {
            this.isDelete = false
            if (res.data.res_status_code === '0') {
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
        })
        .catch(() => {
        })
    },
    // 复制
    handleCopy() {
      this.$router.push({
        name: 'createPurchaseOrder',
        query: {
          backUrl: this.backUrl,
          flag: 4,
          id: this.detailId,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    // 拆单
    handleSplitFor() {
      this.$refs['PurchaseOrderSplit'].handleOpen()
    },
    // 采购单导出
    handleExportExcel(downType) {
      this.exportExcelFlag = true
      Api[downType === 'excel' ? 'ExportPurchaseOrderDetails' : 'ExportPurchaseOrderDetailsToPdf']({ id: this[this.detailCode] }).then((res) => {
        this.exportExcelFlag = false
        if (res.data.res_status_code === '0') {
          const _res_content = res.data.res_content
          setTimeout(window.open(_res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 获取最新数据
    syncLastestData() {
      this.syncDataLoading = true
      const data = {}
      let { funName, param } = data
      if (this.detailCode == 'id') {
        funName = 'GetNewPurchaseOrderDetail'
        param = 'id'
      } else {
        funName = 'PurchaseOrderQuery'
        param = 'purchasenos'
      }
      Api[funName]({ [param]: this[this.detailCode] }).then((res) => {
        this.syncDataLoading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          if (this.detailCode == 'id') {
            this.getDetail(this[this.detailCode], 0)
          } else {
            Api[this.apiGetList[0]]({ id: this[this.detailCode] }).then((response) => {
              if (response.data.res_status_code === '0') {
                const info = response.data.res_content.info // 待录采购单获取最新数据后，只更新部分字段，保留页面编辑的数据
                const formdata = Object.assign({}, this.formdata)
                if (this.flag == 1) {
                  this.can_edit_company = info.can_edit_company
                }
                formdata.order_status = info.order_status // 更新订单状态
                formdata.company_nc_org_no = info.company_nc_org_no // 更新公司主体
                formdata.provider_id = info.provider_id // 更新供应商id
                formdata.wdt_purchase_no = info.wdt_purchase_no // 更新旺店通单号
                formdata.warehouse_no = info.warehouse_no // 更新仓库
                formdata.purchase_user_name = info.purchase_user_name // 更新采购员
                // 明细列表中相同wdt_spec_no，更新旺店通单价，旺店通金额，采购数
                // 不同时，在原页面列表里被删除，在新数据列表里push
                let currentList = []
                let newList = []
                if (info.list_purchase_order_detail && info.list_purchase_order_detail.length > 0) {
                  newList = info.list_purchase_order_detail.map(item => item.wdt_spec_no)
                }
                if (formdata.list_purchase_order_detail && formdata.list_purchase_order_detail.length > 0) {
                  currentList = formdata.list_purchase_order_detail.map(item => item.wdt_spec_no)
                }
                formdata.list_purchase_order_detail.forEach((currentEl, currentIndex) => {
                  if (newList.indexOf(currentEl.wdt_spec_no) > -1) {
                    info.list_purchase_order_detail.forEach((newEl, newIndex) => {
                      if (currentEl.wdt_spec_no === newEl.wdt_spec_no) { // 同时存在新老列表里的wdt_spec_no，并且相同时，更新部分数据
                        this.$set(currentEl, 'num', newEl.num) // 采购数
                        this.$set(currentEl, 'wdt_price', newEl.wdt_price) // 旺店通单价
                        this.$set(currentEl, 'amount', newEl.amount) // 旺店通金额
                        this.handlePricechange(currentEl) // 更新原币金额
                      }
                    })
                  } else {
                    formdata.list_purchase_order_detail.splice(currentIndex, 1)
                  }
                })
                info.list_purchase_order_detail.forEach(newEl => {
                  if (currentList.indexOf(newEl.wdt_spec_no) < 0) {
                    formdata.list_purchase_order_detail.push(newEl)
                    this.$set(newEl, 'expect_arrive_time', parseTime(newEl.expect_arrive_time, '{y}-{m}-{d}')) // 格式化预计到货日期
                    this.$set(newEl, 'amount', newEl.amount) // 旺店通金额
                    /* if (!newEl.discount) {
                      newEl.discount = 1 // 无折扣返回时折扣默认为1
                      newEl.actual_amount = Number(newEl.discount * newEl.oversea_amount).toFixed(2) // 计算实际金额
                    } */
                    newEl.discount ? newEl.discount = Number(this.number_format(newEl.discount * 100)) : ''
                  }
                })
                this.$set(this, 'formdata', formdata)
                this.getCreatePaymentOrg()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 操作：同意/驳回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      const { reason: remark, node_id } = spBtnFormData
      this.flowOperationData = Object.assign(this.flowOperationData, { remark })
      spType === '100' ? this.sendBack(node_id) : spType === '99' ? this.successCheck() : this.rejectCheck()
    },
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
    successCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      saveApi.commonApprove({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审批成功！'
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
    rejectCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      saveApi.commonReject({ ...paramsData }).then(res => {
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
    spCallBack() {
      this.isShowSpModal = true
      this.isRefreshJJflow = true // 是否刷新审批流程
      this.$refs['ApproveBtnGroup'].closeModal()
      this.closeCurrentPage()
    },
    // 添加查阅记录
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: 'OakPurchaseOrder'
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },
    // 审批完成单据保存附件
    saveUploadFile() {
      if (this.formdata.file_list.length < 1) return
      this.saveUploadFileBtnLoading = true
      Api.ApproveEndUploadFile({ id: this.detailId, attaches: this.formdata.file_list }).then(response => {
        this.saveUploadFileBtnLoading = false
        if (response.data.res_status_code === '0') {
          this.getDetail(this.detailId, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getLastData(info) {
      Api.GetNearestPurchaseInfoByCondition({ purchase_no: info.wdt_purchase_no }).then((res) => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          if (data) {
            if (data.currency_code) {
              this.$set(info, 'currency_code', data.currency_code)
              this.changeRate(info.currency_code)
            }
            data.pay_after ? this.$set(info, 'pay_after', data.pay_after) : ''
            if (data.detail_list && data.detail_list.length > 0 && info.list_purchase_order_detail && info.list_purchase_order_detail.length > 0) {
              data.detail_list.forEach(el => {
                info.list_purchase_order_detail.forEach(item => {
                  if (el.wdt_spec_no === item.wdt_spec_no) {
                    el.tax_group ? this.$set(item, 'tax_group', el.tax_group) : '' // 上一个采购单 同商品的税组
                    el.oversea_price ? this.$set(item, 'oversea_price', el.oversea_price) : '' // 上一个采购单 同商品的原币单价
                    this.handlePricechange(item)
                  }
                })
              })
            }
          }
          return info
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 主数据预计到货时间改变时，明细列表日期随之改变
    getArriveTime() {
      const formdata = Object.assign({}, this.formdata)
      if (formdata.list_purchase_order_detail && formdata.list_purchase_order_detail.length > 0) {
        formdata.list_purchase_order_detail.forEach(item => {
          this.$set(item, 'expect_arrive_time', formdata.expected_arrive_time)
        })
      }
      this.$set(this, 'formdata', formdata)
    },
    // 根据币种更新汇率
    changeRate(code) {
      const currency_code = this.formdata.currency_code || code
      if (currency_code) {
        getCurrencyRateByCode({ currency_code: currency_code }).then((data) => {
          this.$set(this.formdata, 'exchange_rate', data)
          // 明细列表旺店通金额随着汇率而改变
          // this.formdata.list_purchase_order_detail.forEach(el=>{
          //   if(el.actual_amount){
          //     this.$set(el,'change_amount',el.actual_amount*this.formdata.exchange_rate)
          //   }
          // })
        })
      }
    },
    // 公司主体变更
    handleChangeOrg(currentNo, clean = false) {
      // 取上一笔采购单付款类型、部门（同主体+同供应商）
      this.getLastPurchaseOrder()
      // 如果是中台建单，清空明细
      if (+this.formdata.src_order_type === 2 && clean) this.$set(this.formdata, 'list_purchase_order_detail', [])
      this.$forceUpdate()
      this.organizationList && this.organizationList.forEach(element => {
        if (element.org_code === currentNo) {
          this.getValueAddedTaxList(element.id)
        }
      })
      if (+this.flagType === 1) {
        this.getPurchaseWarehouseList({ nc_org_no: currentNo }) // 申请单创建采购单，默认第一个仓库
      } else if (+this.flag !== 1) {
        this.getPurchaseWarehouseListByOrg(currentNo) // 获取仓库列表(！待录采购单时不获取)
      }

      this.getCreatePaymentOrg() // 获取本位币
      this.getDetailOverseaPrice() // 获取明细列表实时供货价
      this.clearTaxGroup() // 清空明细列表税率
    },
    clearTaxGroup() {
      const detailList = [...this.formdata.list_purchase_order_detail]
      if (detailList && detailList.length > 0) {
        detailList.forEach(item => {
          this.$set(item, 'tax_group', undefined)
        })
      }
      this.$set(this.formdata, 'list_purchase_order_detail', detailList)
    },
    // 根据公司编码获取仓库下拉列表
    async getPurchaseWarehouseListByOrg(currentNo) {
      this.$set(this.formdata, 'warehouse_no', '')
      if (currentNo) {
        await this.getPurchaseWarehouseList({ nc_org_no: currentNo })
      }
    },
    handleChangeCurrency() {
      // 如果是中台建单，清空明细
      if (+this.formdata.src_order_type === 2) this.$set(this.formdata, 'list_purchase_order_detail', [])
      this.$forceUpdate()
      this.changeRate()
      this.getDetailOverseaPrice()
    },
    // 根据公司id获取税率
    async getValueAddedTaxList(Id) {
      if (Id) {
        await getValueAddedTax({ org_id: Id }).then((data) => {
          this.$set(this, 'TaxList', data)
        })
      }
    },
    // 获取执行价格
    handleGetStrikePrice() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const wdt_spec_nos = this.multipleSelection.map(item => { return item.wdt_spec_no }).join("','")
      getStrikePrice({ provider_no: this.formdata.provider_no, warehouse_no: this.formdata.warehouse_no, goods_no: wdt_spec_nos }).then((data) => {
        this.$set(this, 'overseaPriceNumList', data)
      })
      this.overseaPriceVisible = true
    },
    // 根据公司编码获取本位币
    getCreatePaymentOrg() {
      this.organizationList && this.organizationList.forEach(el => {
        if (el.org_code === this.formdata.company_nc_org_no) {
          this.$set(this, 'standard_currency', el.standard_currency)
        }
      })
    },
    getJumpInfo() {
      // this.jumplistLoading = true
      getJumpInfoList({ order_no: this.formdata.wdt_purchase_no, order_type: 'CG' }).then((data) => {
        // this.jumplistLoading = false
        this.jump_info_list = [...data.jump_info]
      })
    },
    // 公司、供应商、币种改变时，更新明细列表的商品采购供货价(原币单价)
    getDetailOverseaPrice() {
      const detailList = [...this.formdata.list_purchase_order_detail]
      if ((+this.flagType === 1) && +this.formdata.src_order_type === 1 && this.formdata.provider_id &&
      this.formdata.company_nc_org_no && this.formdata.currency_code && detailList.length > 0) {
        const goods_no_list = detailList.map(item => item.spec_no)
        priceApi.GetGoodsRealTimeSupplyPrice({
          provider_id: this.formdata.provider_id,
          org_code: this.formdata.company_nc_org_no,
          currency: this.formdata.currency_code,
          goods_no_list: goods_no_list
        }).then((res) => {
          if (res.data.res_status_code === '0') {
            const goodsList = res.data.res_content && [...res.data.res_content]
            if (goodsList.length > 0) {
              goodsList.forEach(element => {
                detailList.forEach(item => {
                  if (element.goods_no === item.spec_no) {
                    this.$set(item, 'oversea_price', element.supply_price)
                    this.handlePricechange(item)
                  }
                })
              })
            }
            this.$set(this.formdata, 'list_purchase_order_detail', detailList)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    },
    // 付款类型为货到付款和月结时， 预付金额置为0
    changePayAfter() {
      if (this.formdata.pay_after == 1 || this.formdata.pay_after == 3) { this.$set(this.formdata, 'goods_pre_pay_amount', 0) }
    },

    // 删除明细行数据
    handleBatchDel() {
      if (this.multipleSelection.length <= 0) {
        return
      }
      const list = [...this.formdata.list_purchase_order_detail]
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.multipleSelection.forEach((el) => {
            list.forEach((item, index) => {
              if (el.wdt_spec_no === item.wdt_spec_no) {
                list.splice(index, 1)
              }
            })
          })
          this.$set(this.formdata, 'list_purchase_order_detail', list)
        })
        .catch(err => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleAddSpecNo(type) {
      if (!this.formdata.provider_id || !this.formdata.company_nc_org_no || !this.formdata.currency_code) {
        return this.$message({
          type: 'error',
          message: '请填写公司、供应商、币种'
        })
      }
      if (type === 1) {
        this.addSpecNo()
      } else if (type === 2) {
        this.importSpecNo()
      } else if (type === 3) {
        this.addApplyGoodsQuery = {
          currency_code: this.formdata.currency_code,
          company_nc_org_no: this.formdata.company_nc_org_no,
          checkList: this.formdata.list_purchase_order_detail
        }
        this.$nextTick(() => {
          this.$refs['AddApplyGoodsFor'].handleOpen()
        })
      }
    },
    // 添加商品
    addSpecNo() {
      this.filter_query = {
        provider_id: this.formdata.provider_id,
        org_code: this.formdata.company_nc_org_no,
        currency: this.formdata.currency_code
      }
      const detailList = deepClone(this.formdata.list_purchase_order_detail)
      this.filter_lists = detailList && detailList.map(item => item.wdt_spec_no) // 明细表商品编码list
      this.$refs.addGoods && this.$refs.addGoods.handleOpen()
    },
    addApplyGoods(val) {
      // 初始化计算金额
      val.forEach(item => {
        item.discount = Number(this.number_format(item.discount * 100))
        this.getOverseaAmount(item)
      })
      // this.$set(this.formdata, 'list_purchase_order_detail', [...this.formdata.list_purchase_order_detail, ...val])
      this.$set(this.formdata, 'list_purchase_order_detail', cloneDeep(val))
      this.addApplyGoodsQuery = {
        currency_code: this.formdata.currency_code,
        company_nc_org_no: this.formdata.company_nc_org_no,
        checkList: this.formdata.list_purchase_order_detail
      }
      this.$nextTick(() => {
        this.$refs['AddApplyGoodsFor'].getList()
      })
    },
    // 导入商品
    importSpecNo() {
      this.$refs.uploadTemplate.handleOpen()
    },

    getGoodsData(citeList, type) {
      if (citeList && citeList.length > 0) {
        citeList.forEach(element => {
          if (type && type === 2) {
            this.$set(element, 'oversea_price', element.supply_price) // 导入商品时取实时供货价supply_price
          } else {
            this.$set(element, 'oversea_price', element.current_supply_price) // 添加商品时取实时供货价current_supply_price
          }
          this.$set(element, 'oversea_price', element.current_supply_price)
          this.$set(element, 'discount', 100)
          this.$set(element, 'tax_group', 'VAT13')
          this.$set(element, 'spec_no', element.goods_no)
          if (!element.num) this.$set(element, 'num', 1)
          if (element.oversea_price && element.num) {
            this.getOverseaAmount(element) // 原币单价和采购数都有值，更新原币金额等
          }
        })
        this.$nextTick(() => {
          this.$set(this.formdata, 'list_purchase_order_detail', [...this.formdata.list_purchase_order_detail, ...citeList])
          this.$forceUpdate()
        })
        // this.formdata.list_purchase_order_detail = [...this.formdata.list_purchase_order_detail, ...citeList]
      }
    },
    // 导入商品
    submitFile(path) {
      importApi.ImportGoodsSupplyPriceListForPurchase({
        file_path: path,
        filter_list: this.filter_lists,
        provider_id: this.formdata.provider_id,
        org_code: this.formdata.company_nc_org_no,
        currency: this.formdata.currency_code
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
    // 重置
    async resetOpr() {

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
    // 右下角流水
    getFlowingWater() {
      Api.GetPaymentFromRequestByNo({ wdt_purchase_no: this.formdata.wdt_purchase_no }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.procurementFlow = res.data.res_content.info
          let unpaid_amount_total = this.actual_amount_total
          if (this.procurementFlow && this.procurementFlow.length > 0) {
            this.procurementFlow.forEach((element) => {
              unpaid_amount_total += element.verification_oversea_amount
            })
          }
          this.$set(this, 'unpaid_amount_total', unpaid_amount_total)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 更新路由地址
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      if (this.ref_head_id) {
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
    // 撤回
    handleRevocationFor() {
      this.$confirm('是否撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.isRevocation = true
          const data = { DocModel: this.docModel, id: this.formdata.id }
          const params = {
            module: 'erp',
            params: { ...data }
          }
          saveApi.commonReCall(params).then(response => {
            this.isRevocation = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '撤回成功'
              })
              this.getDetail(this.detailId, 0)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: '5000'
              })
            }
          })
        })
        .catch(() => {
        })
    },
    // 推送采购单
    handlePushFor() {
      this.$confirm('是否推送?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.isPushed = true
          Api.BatchPush({ purchaseNos: [this.formdata.purchase_no] }).then(response => {
            this.isPushed = false
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getDetail(this.detailId, 0)
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message,
                duration: '5000'
              })
            }
          })
        })
        .catch(() => {
        })
    },
    // 编辑
    toEdit() {
      this.$router.push({
        name: 'editPurchaseOrder',
        query: {
          backUrl: this.backUrl,
          flag: 2,
          id: this.id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      })
    },
    toCreatePayOrder(name, type) {
      localStorage.setItem(name, JSON.stringify({ ids: this.id }))
      this.$router.push({
        name: name,
        query: {
          flag: 1, // 1 新增 2 修改 3 查看
          type: type
        }
      })
    },
    handleCellClick(row, column) {
    // 之前是 oversea_price
      if ((this.flag == 3 || this.flag == 2 && this.formdata.src_order_type == 1) && column.property == 'actual_price') {
        this.getLastOverseaPrice(row)
      }
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if ((this.flag != 3) && (
        (column.property === 'num' && this.flagType) ||
        (column.property === 'oversea_price' && !this.flagType && (this.formdata.src_order_type != 1 || (this.formdata.src_order_type == 1 && this.is_allow_edit_price == 1))) ||
        column.property === 'discount' ||
        column.property === 'tax_group' ||
        column.property === 'remark' ||
        column.property === 'actual_amount' ||
        (column.property === 'oversea_amount' && !this.flagType && this.formdata.src_order_type != 1) ||
        column.property === 'expect_arrive_time' ||
        column.property === 'delivery_time' && this.formdata.src_order_type != 0
      )) {
        return 'inputCell'
      }
      // 原币单价
      if (this.flag == 3 && column.property == 'oversea_price') {
        if (row.oversea_price > row.last_price) {
          return 'Redbg cp'
        } else if (row.oversea_price < row.last_price) {
          return 'Greenbg cp'
        } else {
          return 'Yellowbg cp'
        }
      }
      // 实际单价
      if (this.flag == 3 && column.property == 'actual_price') {
        return 'cp'
      }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (this.flag != 3 && (
        column.property === 'expect_arrive_time' ||
        column.property === 'discount' ||
        column.property === 'tax_group' ||
        column.property === 'num' ||
        column.property === 'actual_amount' ||
        column.property === 'remark' ||
        column.property === 'oversea_price'
      )) {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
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
    },
    // 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}

      values['num'] = data.map(item => Number(item['num']))
      values['already_stockin'] = data.map(item => Number(item['already_stockin']))
      values['already_reconciliation'] = data.map(item => Number(item['already_reconciliation']))
      values['oversea_amount'] = data.map(item => Number(item['oversea_amount']))
      values['actual_amount'] = data.map(item => Number(item['actual_amount']))
      values['discount'] = data.map(item => Number(item['discount']))
      values['stock_num'] = data.map(item => Number(item['stock_num']))
      values['purchase_num'] = data.map(item => Number(item['purchase_num']))
      values['transfer_num'] = data.map(item => Number(item['transfer_num']))
      values['sevendays_sales_num'] = data.map(item => Number(item['sevendays_sales_num']))
      values['forteendays_sales_num_nopromotion'] = data.map(item => Number(item['forteendays_sales_num_nopromotion']))
      values['thirtydays_sales_num'] = data.map(item => Number(item['thirtydays_sales_num']))
      values['amount'] = data.map(item => Number(item['amount']))
      columns.forEach((column, index) => {
        switch (column.property) {
          case 'index':
            sums[index] = '合计'
            break
          case 'num':
            sums[index] = this.sum(values['num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'already_stockin':
            sums[index] = this.sum(values['already_stockin'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'already_reconciliation':
            sums[index] = this.sum(values['already_reconciliation'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'oversea_amount':
            this.$set(this, 'oversea_amount_total', this.sum(values['oversea_amount']))
            sums[index] = this.number_format(this.oversea_amount_total)
            break
          case 'actual_amount':
            this.$set(this, 'actual_amount_total', this.sum(values['actual_amount']))
            sums[index] = this.number_format(this.actual_amount_total)
            break
          case 'stock_num':
            sums[index] = this.sum(values['stock_num'])
            sums[index] = this.number_format(sums[index], 0)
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
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.number_format(sums[index], 0)
            break
          default:
            break
        }
      })
      return sums
    },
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
      this.operateType === 1 ? this.handleAudit() : this.submitPurchaseOrder()
    },
    // 提交审批
    handleAudit() {
      this.operateType = 1
      this.saveLoading = true
      const data = { DocModel: this.docModel, id: this.formdata.id }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(data, 'FlowForm', this.FlowForm)
      const params = {
        module: 'erp',
        params: { ...data }
      }
      saveApi.CreateJJFlow({ ...params }).then(response => {
        this.saveLoading = false
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '提交成功'
          })
          this.closeCurrentPage()
        } else if (+response.data.res_status_code === 99099) {
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 保存
    savePurchaseOrder(type) {
      this.$refs.ruleForm.validate((valid) => {
        if (valid) {
          this.saveType = type
          this.operateType = 2
          if (type == 2) {
            this.$refs.approvedepartment.getDepartmentList()
          } else {
            this.submitPurchaseOrder()
          }
        } else {
          this.$message({
            type: 'error',
            message: '表单校验不通过'
          })
        }
      })
    },
    submitPurchaseOrder() {
      const formdata = deepClone(this.formdata)
      const list = [...formdata.list_purchase_order_detail]
      let saveApiInd = 0
      let saveFlag = true
      if (formdata.goods_pre_pay_amount > this.actual_amount_total) {
        return this.$message({
          type: 'warning',
          message: '预付金额不得大于实际总金额'
        })
      }
      if (list.length < 1) {
        return this.$message({
          type: 'warning',
          message: '请至少添加一条明细数据'
        })
      } else {
        // 保存时，校验明细列表，折扣除以100
        list.map(item => {
          if (item.oversea_price === '' || item.oversea_price === null || item.oversea_price === undefined) {
            saveFlag = false
          }
          if (this.flag == 4) {
            this.$set(item, 'id', 0)
          }
          item.discount = Number((item.discount / 100).toFixed(2))
          delete item.visible_oversea_price
        })
      }
      if (!saveFlag) {
        return this.$message({
          type: 'error',
          message: '请维护原币单价'
        })
      }
      delete formdata.file_urls
      let params = {}
      if (+formdata.pay_after === 2 || +formdata.pay_after === 4) {
        formdata.goods_pre_pay_amount = formdata.goods_pre_pay_amount ? formdata.goods_pre_pay_amount : this.actual_amount_total
      }
      // 新建采购单保存或编辑保存
      if (this.flagType || formdata.src_order_type === 1 || formdata.src_order_type === 2) {
        let newFormData = null
        delete formdata.list_purchase_order_detail
        newFormData = {
          'DocModel': this.docModel,
          'FormData': JSON.stringify({ ...formdata,
            ...{ detail_list: list, delete_ids: '' }})
        }
        Object.keys(this.FlowForm).length > 0 && this.$set(newFormData, 'FlowForm', this.FlowForm)
        params = {
          module: 'erp',
          params: { ...newFormData }
        }
      } else {
        formdata.list_purchase_order_detail = [...list]
        params = deepClone(formdata)
      }
      this.saveLoading = true
      saveApiInd = (this.flagType || formdata.src_order_type != 0) ? 2 : this.detailCode == 'wdt_purchase_no' ? 0 : 1
      // 保存并提交审批
      if (this.saveType === 2) {
        saveApiInd = 3
      }
      this.apiSaveList[saveApiInd]({ ...params }).then(res => {
        this.saveLoading = false
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          // 内部交易建单新建并且是并且该采购单的入库仓库是这6个特殊仓库时，调用创建分销单前置表的接口
          if (this.flagType == 1 && this.formdata.src_order_type == 1 && (this.formdata.warehouse_no == '019' || this.formdata.warehouse_no == '158' || this.formdata.warehouse_no == '116' ||
              this.formdata.warehouse_no == '178' || this.formdata.warehouse_no == '140' || this.formdata.warehouse_no == '183')) {
            Api.CreateByInternalPurchaseSpecialWarehouse({ id: res.data.res_content }).then(response => {
              if (+response.data.res_status_code !== 0) {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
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
      // 如果是内部建单，原币单价不能改
      if (column.property === 'oversea_price' && (+this.formdata.src_order_type === 1)) return
      if (this.flag != 3 && this.formdata.list_purchase_order_detail.length > 0 && (
        column.property === 'expect_arrive_time' ||
        column.property === 'discount' ||
        column.property === 'tax_group' ||
        column.property === 'num' ||
        column.property === 'actual_amount' ||
        column.property === 'remark' ||
        column.property === 'oversea_price'
      )) {
        column.property !== 'oversea_price' ? this.visible_oversea_price = false : ''
        column.property !== 'remark' ? this.visible_remark = false : ''
        column.property !== 'actual_amount' ? this.visible_actual_amount = false : ''
        column.property !== 'num' ? this.visible_num = false : ''
        column.property !== 'tax_group' ? this.visible_tax_group = false : ''
        column.property !== 'discount' ? this.visible_discount = false : ''
        column.property !== 'expect_arrive_time' ? this.visible_expect_arrive_time = false : ''
        this.$nextTick(() => {
          this['visible_' + column.property] = !this['visible_' + column.property]
          this.$refs['handleBatchEdit1'] && this.$refs['handleBatchEdit1'].resetFields()
          this.$refs['handleBatchEdit2'] && this.$refs['handleBatchEdit2'].resetFields()
          this.$refs['handleBatchEdit3'] && this.$refs['handleBatchEdit3'].resetFields()
          this.$refs['handleBatchEdit5'] && this.$refs['handleBatchEdit5'].resetFields()
          this.$refs['handleBatchEdit6'] && this.$refs['handleBatchEdit6'].resetFields()
          this.$refs['handleBatchEdit7'] && this.$refs['handleBatchEdit7'].resetFields()
          this.$refs['handleBatchEdit8'] && this.$refs['handleBatchEdit8'].resetFields()
        })
      }
    },
    batchEditSave(formName, val) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.formdata.list_purchase_order_detail.forEach(el => {
            this.$set(el, [val], this[formName][val])
          })
          // 折扣修改，实际金额随之变化
          if (val === 'discount') {
            this.formdata.list_purchase_order_detail.forEach((el) => {
              this.$set(el, 'actual_amount', (el.oversea_amount * el.discount) / 100)
            })
          }
          // 批量修改采购数，计算金额
          if (val === 'num') {
            this.formdata.list_purchase_order_detail.forEach(row => this.getOverseaAmount(row))
          }
          // 批量修改金额，计算折扣
          if (val === 'actual_amount') {
            this.formdata.list_purchase_order_detail.forEach(row => this.handleRealAmountchange(row))
          }
          // 批量修改原币单价
          if (val === 'oversea_price') {
            this.formdata.list_purchase_order_detail.forEach(row => this.blurPrice(row))
            this.formdata.list_purchase_order_detail.forEach(row => this.handlePricechange(row))
          }
          this.visible_tax_group = false
          this.visible_discount = false
          this.visible_expect_arrive_time = false
          this.visible_num = false
          this.visible_actual_amount = false
          this.visible_remark = false
          this.visible_oversea_price = false
        }
      })
    },
    handleChoose(item, val) {
      this.$set(item, 'oversea_price', val)
      this.handlePricechange(item)
    },
    // 确认选择执行价格 批量修改原单单价
    batchEditOverseaPrice() {
      this.$refs.handleBatchEdit4.validate((valid) => {
        if (valid) {
          this.formdata.list_purchase_order_detail.forEach(item => {
            this.overseaPriceNumList.forEach(el => {
              if (el.good_no === item.wdt_spec_no) {
                this.$set(item, 'oversea_price', el[this.handleBatchEdit4.priceType])
                this.handlePricechange(item)
              }
            })
          })
          this.overseaPriceVisible = false
        }
      })
    },
    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },
    async focusPrice(row, event) {
      this.focus(event)
      await this.getLastOverseaPrice(row)
    },
    // 获取历史采购单价
    async getLastOverseaPrice(row) {
      if (this.flagType) return // 新建时不获取采购价
      const formdata = Object.assign({}, this.formdata)
      this.poppperLoading = true
      // todo
      await getStrikePrice({ provider_no: this.formdata.provider_no, warehouse_no: this.formdata.warehouse_no, goods_no: row.wdt_spec_no }).then((data) => {
        this.poppperLoading = false
        // 中台建单需求，后端没法反自己插进去的
        data.use_apply_price = row.use_apply_price
        data.rmb_actual_price = row.rmb_actual_price
        this.$set(this, 'overseaPriceNumList', data) // 获取执行价格
      })
      if (this.overseaPriceNumList && this.overseaPriceNumList.length > 0) {
        formdata.list_purchase_order_detail.forEach(item => {
          // 只显示当前行弹框
          if (item.wdt_spec_no === row.wdt_spec_no) {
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
    },
    blurPrice(row) {
      this.formdata.list_purchase_order_detail.map(item => this.$set(item, 'visible_oversea_price', false))
      this.$nextTick(() => {
        this.$refs.popover && this.$refs.popover.updatePopper()
      })
    },
    checkPriceDiff(row) {
      if (row.last_price != 0 && row.oversea_price != 0 && Math.abs(Number((row.oversea_price - row.last_price).toFixed(6))) > Number((row.last_price * 0.3).toFixed(6))) {
        this.$message({
          type: 'warning',
          message: '单价偏差太大(上次采购价的正负30%)'
        })
      }
    },
    // 原币单价变化
    handlePricechange(row) {
      this.checkPriceDiff(row)
      this.getOverseaAmount(row)
    },
    // 获取原币金额
    getOverseaAmount(row) {
      this.$set(row, 'oversea_amount', row.oversea_price * row.num || 0) // 原币金额=单价*采购数
      this.getNoTaxAmount(row)
    },
    // 原币金额变化
    handleAmountchange(row) {
      this.checkPriceDiff(row)
      row.num ? this.$set(row, 'oversea_price', row.oversea_amount / row.num || 0) : ''
      // 单价=原币金额/采购数
      this.getNoTaxAmount(row)
    },
    // 折扣变化
    handleDiscountchange(row) {
      if (row.discount > 200) {
        this.validDiscount(row)
      } else {
        this.getNoTaxAmount(row)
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
    // 实际金额变化
    handleRealAmountchange(row) {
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
    // 通用方法 获取实际金额和旺店通金额
    getNoTaxAmount(row) {
      this.$set(row, 'actual_amount', Number((row.oversea_amount * row.discount / 100).toFixed(2)) || 0) // 实际金额 = 原币金额 * 折扣(%)
      // this.formdata.exchange_rate && row.actual_amount ? this.$set(row,'change_amount',Number((row.actual_amount*this.formdata.exchange_rate).toFixed(2))):''  //旺店通金额 = 实际金额 * 汇率金额
    },
    // 单元格鼠标移入
    cellMouseEnter(row, column, cell, event) {
      // 填写汇率后，实际金额*汇率金额 != amount 显示原金额
      if (column && this.formdata.exchange_rate) {
        if (column.property == 'amount' && (row.actual_amount * this.formdata.exchange_rate).toFixed(2) !== (row.amount).toFixed(2)) {
          this.$set(row, 'showChangeAmount', true)
        } else if (column.property == 'wdt_price' && (row.actual_amount / row.num * this.formdata.exchange_rate).toFixed(2) !== (row.wdt_price).toFixed(2)) {
          this.$set(row, 'showChangeWdtPrice', true)
        }
      }
    },
    // 单元格鼠标移出
    cellMouseLeave(row, column, cell, event) {
      if (column) {
        if (column.property == 'amount') {
          this.$set(row, 'showChangeAmount', false)
        } if (column.property == 'wdt_price') {
          this.$set(row, 'showChangeWdtPrice', false)
        }
      }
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
    }
  }
}
</script>
<style lang="scss" module>
.price_type:hover{
  .price_choose{
    display: block;
    color: #337ab7;
  }
}
.yl--el-dropdown {
  .el-dropdown-menu__item{
    text-align: center;
  }
}
.amount_footer {
  width: 500px;
  min-height: 110px;
}

.warning_container {
  width: 500px;
  color: #000;
}
.warning_text {
  color: #e6a23c;
  font-weight: 600;
}
</style>
