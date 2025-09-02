<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-04-06 14:34:33
-->
<template>
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <!-- <sticky :stickyTop="104" :zIndex="10" :position="'fixed'" style="height: 36px; width:100%"> -->
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :span="16">
              <el-row type="flex" align="middle">
                <el-col :span="14">
                  <el-button
                    v-waves
                    v-show="
                      flag < 3 &&
                        (!formdata.push_status || formdata.push_status < 10)
                    "
                    :loading="saveLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="createOrUpdateAsn(0)"
                  >保存</el-button
                  >
                  <el-button
                    v-waves
                    v-show="flag < 3"
                    :loading="saveAndPushLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    icon="el-icon-s-promotion"
                    @click="createOrUpdateAsn(1)"
                  >保存并递交</el-button
                  >
                  <el-button
                    v-waves
                    v-show="flag == 3 && formdata.status === '10'"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit"
                  >编辑</el-button
                  >
                  <el-button
                    v-waves
                    v-show="
                      flag == 3 &&
                        formdata.status === '10' &&
                        formdata.push_status === '1'
                    "
                    :loading="pushLoading"
                    size="mini"
                    class="hasIcon-btn colord9"
                    type="default"
                    icon="el-icon-s-promotion"
                    @click="syncAsnToBhById"
                  >递交仓库</el-button
                  >
                  <el-button
                    v-waves
                    v-show="flag == 2"
                    size="mini"
                    type="default"
                    class="hasIcon-btn color333"
                    icon="el-icon-close"
                    @click="closeCurrentPage"
                  >取消修改</el-button
                  >
                  <el-button
                    v-waves
                    v-show="flag == 1"
                    size="mini"
                    type="default"
                    class="hasIcon-btn color333"
                    icon="el-icon-refresh"
                    @click="resetOpr"
                  >重置</el-button
                  >
                  <tag
                    v-show="flag == 3 && formdata.status !== '10'"
                    :is-text="true"
                    :scene="changeType(formdata)[1]"
                  >{{ changeType(formdata)[0] }}</tag
                  >
                </el-col>
                <el-col
                  v-show="flag > 1"
                  :span="10"
                  class="el-dropdown-container"
                >
                  <el-dropdown
                    v-show="formdata.status === '10' ||(formdata.push_status>10&&formdata.push_status!=40)"
                    trigger="click"
                    style=""
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link">
                      操作
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        v-show="formdata.status === '10'"
                        icon="el-icon-close"
                        @click.native="handleDelOpr"
                      >删除</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-show="formdata.push_status === '20'||formdata.push_status === '30'||formdata.push_status === '50'"
                        icon="el-icon-position"
                        @click.native="handlePushWdt"
                      >推送旺店通</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                  <el-dropdown
                    v-show="formdata.status !== '5'"
                    trigger="click"
                    style=""
                    placement="bottom-start"
                  >
                    <span class="el-dropdown-link">
                      导出
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item
                        :disabled="exportExcelFlag"
                        :icon="
                          exportExcelFlag
                            ? 'el-icon-loading'
                            : 'el-icon-download'
                        "
                        @click.native="handleExportExcel({ type: 1 })"
                      >导出发票Excel</el-dropdown-item
                      >
                      <el-dropdown-item
                        :disabled="exportFinaceCheckExcelFlag"
                        :icon="
                          exportFinaceCheckExcelFlag
                            ? 'el-icon-loading'
                            : 'el-icon-download'
                        "
                        @click.native="handleExportExcel({ type: 2 })"
                      >导出箱单Excel</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
              </el-row>
            </el-col>
            <el-col v-if="flag > 1" :span="8" class="right-align-center">
              <span
                v-if="formdata.update_time"
                class="fz-s"
              >最后一次同步时间: {{ parseTime(formdata.update_time) }}
              </span>
              <el-button
                v-waves
                v-if="flag == 3 && formdata.push_status !== '1'"
                class="color333 hasIcon-btn"
                size="mini"
                round
                type="default"
                icon="el-icon-refresh"
                @click="syncLastestData"
              >获取最新数据</el-button
              >
              <el-button-group v-if="flag == 3">
                <el-button
                  :disabled="btnPrev ? false : true"
                  :class="[
                    btnPrev ? 'coloraaa' : 'colorda',
                    'special-mini-button'
                  ]"
                  size="mini"
                  @click="handleArrowUp"
                >
                  <el-tooltip
                    :content="btnPrev ? '[快捷键 ←] 上一个' : '没有了'"
                    class="item"
                    effect="dark"
                    placement="top-start"
                  >
                    <i
                      :class="[
                        'el-icon-arrow-left',
                        'fz-ll',
                        btnPrev ? 'coloraaa' : 'colorda'
                      ]"
                    ></i>
                  </el-tooltip>
                </el-button>
                <el-button
                  :disabled="btnNext ? false : true"
                  :class="[
                    btnNext ? 'coloraaa' : 'colorda',
                    'special-mini-button'
                  ]"
                  size="mini"
                  @click="handleArrowDown"
                >
                  <el-tooltip
                    :content="btnNext ? '下一个 [快捷键→]' : '没有了'"
                    class="item"
                    effect="dark"
                    placement="top-start"
                  >
                    <i
                      :class="[
                        'el-icon-arrow-right',
                        'fz-ll',
                        btnNext ? 'coloraaa' : 'colorda'
                      ]"
                    ></i>
                  </el-tooltip>
                </el-button>
              </el-button-group>
            </el-col>
          </div>
        </el-row>
        <!-- </sticky> -->
      </div>
      <div class="body">
        <el-card class="">
          <el-form
            ref="ruleForm"
            :model="formdata"
            :rules="rules"
            class="pd10"
            label-width="120px"
          >
            <el-row class="form-main-body-class">
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="申请入库单号" prop="asn_stockin_no">
                    <el-input
                      v-trim v-model="formdata.asn_stockin_no"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="状态" prop="status">
                    <el-select
                      ref="shopselect"
                      :disabled="true"
                      v-trim v-model="formdata.status"
                      filterable
                      style="width:100%;"
                      placeholder="请选择订单类型"
                    >
                      <el-option
                        v-for="(item, index) in baseInfo.wms_asn_order_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="交货仓库" prop="receipt_warehouse_code">
                    <el-select
                      ref="shopselect"
                      :disabled="flag == 3"
                      v-trim v-model="formdata.receipt_warehouse_code"
                      filterable
                      allow-create
                      default-first-option
                      style="width:100%;"
                      placeholder="请选择订单类型"
                      @change="handleChangeWarehouse"
                    >
                      <el-option
                        v-for="(item,
                                index) in baseInfo.wms_outsource_bonded_warehouse"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="业务类型" prop="entry_type">
                    <el-select
                      ref="shopselect"
                      :disabled="flag == 3"
                      v-trim v-model="formdata.entry_type"
                      filterable
                      allow-create
                      default-first-option
                      style="width:100%;"
                      placeholder="请选择订单类型"
                    >
                      <el-option
                        v-for="(item, index) in baseInfo.wms_asn_business_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="收货单号" prop="asn_bh_no">
                    <el-input
                      v-trim v-model="formdata.asn_bh_no"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="销售类型" prop="sales_type">
                    <el-select
                      ref="shopselect"
                      :disabled="true"
                      v-trim v-model="formdata.sales_type"
                      filterable
                      allow-create
                      default-first-option
                      style="width:100%;"
                      placeholder="请选择订单类型"
                    >
                      <el-option
                        v-for="(item, index) in baseInfo.wms_asn_sell_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="客户参考号" prop="reference_nos">
                    <el-input
                      v-trim v-model="formdata.reference_nos"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="物流渠道" prop="logistics_channel_code">
                    <el-select
                      ref="shopselect"
                      :disabled="flag == 3"
                      v-trim v-model="formdata.logistics_channel_code"
                      filterable
                      allow-create
                      default-first-option
                      style="width:100%;"
                      placeholder="请选择订单类型"
                    >
                      <el-option
                        v-for="(item, index) in baseInfo.wms_asn_logistics_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="境外发货人" prop="consignor">
                    <el-input
                      v-trim v-model="formdata.consignor"
                      :disabled="flag == 3"
                      placeholder="请填写"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="发货人地址" prop="consignee_address">
                    <el-input
                      v-trim v-model="formdata.consignee_address"
                      :disabled="flag == 3"
                      placeholder="请填写"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="提单号" prop="bill_of_lading">
                    <el-input
                      v-trim v-model="formdata.bill_of_lading"
                      :disabled="flag == 3"
                      placeholder="请填写"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="采购员" prop="purchase_user_name">
                    <el-input
                      v-trim v-model="formdata.purchase_user_name"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="总件数" prop="count">
                    <el-input-number
                      :disabled="flag == 3"
                      v-trim v-model="formdata.count"
                      :controls="false"
                      class="text-align-left w100"
                      clearable
                      controls-position="right"
                      @change="changeCount"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="毛重(KG)" prop="rough_weight">
                    <el-input
                      v-trim v-model="formdata.rough_weight"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="体积重(CBM)" prop="volume_weight">
                    <el-input
                      v-trim v-model="formdata.volume_weight"
                      :disabled="flag == 3"
                      style=""
                      placeholder="请填写"
                      clearable
                      @keyup.native="
                        formdata.volume_weight = moneyLimitRule(
                          formdata.volume_weight,
                          2
                        )
                      "
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="包装种类" prop="wrap_type">
                    <el-select
                      ref="shopselect"
                      :disabled="flag == 3"
                      v-trim v-model="formdata.wrap_type"
                      filterable
                      allow-create
                      default-first-option
                      style="width:100%;"
                      placeholder="请选择包装种类"
                      @change="changeNum"
                    >
                      <el-option
                        v-for="(item, index) in baseInfo.wms_asn_wrap_type"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="12">
                  <el-form-item label="备注" prop="memo">
                    <el-input
                      v-trim v-model="formdata.memo"
                      :disabled="flag == 3"
                      placeholder="请填写"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="运输单号" prop="transport_no">
                    <el-input
                      v-trim v-model="formdata.transport_no"
                      :disabled="flag == 3"
                      placeholder="请填写"
                      clearable
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="进出口口岸" prop="import_export_port">
                    <el-input
                      v-trim v-model="formdata.import_export_port"
                      class="border_trans"
                      disabled
                      clearable
                    />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row v-if="flag < 3" class="import-opr-container">
                <!-- 查看状态 以及 完善状态时不可修改 -->
                <el-row>
                  <el-col :span="14">
                    <el-button
                      v-waves
                      class="filter-item"
                      round
                      type="default"
                      icon="el-icon-close"
                      @click="handleRemove"
                    >删除
                      <span
                        v-if="multipleSelection.length"
                      >( {{ multipleSelection.length }} )</span
                      >
                    </el-button>
                  </el-col>
                  <el-col :span="10" class="right-opr-container">
                    <!-- <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="referenceDocuments(2)">入库单</el-button> -->
                    <el-button
                      v-waves
                      :disabled="!formdata.receipt_warehouse_code"
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="referenceDocuments(0)"
                    >引用采购单</el-button
                    >
                    <el-button
                      v-waves
                      :disabled="!formdata.receipt_warehouse_code"
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="referenceDocuments(1)"
                    >引用调拨单</el-button
                    >
                    <el-button
                      v-waves
                      :disabled="!formdata.receipt_warehouse_code"
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="addProduct"
                    >添加货品</el-button
                    >
                    <el-button
                      v-waves
                      :disabled="!formdata.receipt_warehouse_code"
                      class="filter-item hasIcon-btn"
                      round
                      type="default"
                      icon="el-icon-plus"
                      @click="handleUpload"
                    >导入产品</el-button
                    >
                  </el-col>
                </el-row>
              </el-row>
            </el-row>
            <el-table
              v-loading="listLoading"
              v-if="flag < 3"
              id="goodDetail"
              ref="multipleTable"
              :key="tableKey2"
              :data="formdata.AsnSKUList"
              :summary-method="getSum"
              :row-class-name="tableRowClassName"
              :cell-class-name="cellClassName"
              border
              fit
              stripe
              highlight-current-row
              show-summary
              style="width: 100%;max-height:400px;"
              header-cell-class-name="headerstyle2"
              class="tableStyle3"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" align="center" width="30"/>
              <el-table-column
                label="序号"
                align="center"
                width="40"
                type="index"
              />
              <!-- <el-table-column label="操作" align="center" width="40" v-if="+flag !== 3">
                            <template slot-scope="scope">
                                <i
                                class="el-icon-delete cp"
                                @click.prevent="listRowDel([scope.row.idType])"
                                ></i>
                            </template>
                        </el-table-column> -->
              <el-table-column
                label="源单单号"
                prop="src_order_no"
                align="left"
                width="120"
              >
                <template slot-scope="scope">
                  <!-- v-if="scope.row.sku_source_type<100" -->
                  <span>{{ scope.row.no }}</span>
                  <!-- <el-form-item :prop="'AsnSKUList.'+scope.$index+'.no'"
                                ref="no"
                                :rules="[{
                                        validator: (rule, value, callback)=>{ checkSrcNo(rule, value, callback, scope.row) }, //后面的这几个是传的自定义参数
                                            trigger: 'blur'
                                        },]"
                                :label-width="'0'"
                                >
                                    <el-input size="mini" :disabled="flag==3" @focus="focus($event)" v-trim v-model="scope.row.no"></el-input>
                                </el-form-item> -->
                </template>
              </el-table-column>
              <el-table-column
                label="货品编号"
                prop="wdt_spec_no"
                align="left"
                width="120"
              >
                <template slot-scope="scope">
                  <span>{{ scope.row.wdt_spec_no }}</span>
                </template>
              </el-table-column>
              <el-table-column
                label="备案编号"
                prop="sku_no"
                align="left"
                width="120"
              >
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.other_info.length === 0"
                    class="colord9"
                  >缺少备案编号</span
                  >
                  <span v-if="scope.row.other_info.length === 1">{{
                    scope.row.sku_no
                  }}</span>
                  <el-form-item
                    v-else
                    ref="sku_no"
                    :prop="'AsnSKUList.' + scope.$index + '.sku_no'"
                    :label-width="'0'"
                  >
                    <el-select
                      v-if="scope.row.other_info.length > 1"
                      ref="sku_no"
                      :disabled="flag == 3"
                      v-trim v-model="scope.row.sku_no"
                      filterable
                      style="width:100%;"
                      placeholder="请选择"
                      @change="selectOneSkuNo($event, scope.row, scope.$index)"
                    >
                      <el-option
                        v-for="(item, index) in scope.row.recordSkuNoList"
                        :key="item.value"
                        :label="item.name"
                        :value="item.value + ''"
                      />
                    </el-select>
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                label="备案产品条码"
                prop="barcode"
                align="left"
                width="120"
              >
                <template slot-scope="scope">
                  <span v-if="scope.row.other_info.length == 1">{{
                    scope.row.other_info[0].barcode
                      ? scope.row.other_info[0].barcode
                      : ""
                  }}</span>
                  <span v-else>
                    {{ scope.row.barcode }}
                  </span>
                </template>
              </el-table-column>
              <el-table-column label="货品名称" prop="goods_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_name }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="quantity" align="right" width="80">
                <template slot="header" slot-scope="scope">
                  <span class="starSty">*</span>
                  <span>数量</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    ref="quantity"
                    :prop="'AsnSKUList.' + scope.$index + '.quantity'"
                    :rules="[
                      {
                        required: true,
                        message: '请输入',
                        trigger: ['blur', 'change']
                      }
                    ]"
                    :show-message="false"
                    :label-width="'0'"
                  >
                    <el-input-number
                      :disabled="flag == 3"
                      :precision="0"
                      :min="0"
                      :max="
                        scope.row.sku_source_type > 99
                          ? 100000000
                          : scope.row.num
                      "
                      v-trim v-model="scope.row.quantity"
                      :controls="false"
                      class="text-right w100"
                      size="mini"
                      @focus="focus($event)"
                      @change="calcTotalTotal(scope.$index, scope.row)"
                    />
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                label="货品单价"
                prop="good_price"
                align="right"
                width="90"
              >
                <template slot-scope="scope">
                  <!-- <span v-if="scope.row.other_info.length"> -->
                  <span>{{ number_format(scope.row.good_price || 0, 4) }}</span>
                  <!-- </span>
                  <span v-else>0.0000</span> -->
                </template>
              </el-table-column>
              <el-table-column prop="box_num" align="right" width="80">
                <template slot="header" slot-scope="scope">
                  <span class="starSty">*</span>
                  <span>箱数</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    ref="box_num"
                    :prop="'AsnSKUList.' + scope.$index + '.box_num'"
                    :rules="[
                      {
                        required: true,
                        message: '请输入',
                        trigger: ['blur', 'change']
                      }
                    ]"
                    :show-message="false"
                    :label-width="'0'"
                  >
                    <el-input-number
                      :disabled="flag == 3"
                      :precision="0"
                      :min="0"
                      v-trim v-model="scope.row.box_num"
                      :controls="false"
                      class="text-right w100"
                      size="mini"
                      placeholder="请输入"
                      @focus="focus($event)"
                      @change="changeNum"
                    />
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                label="重量"
                prop="total_weight"
                align="right"
                width="100"
              >
                <template slot-scope="scope">
                  <span>{{
                    number_format(scope.row.total_weight || 0, 4)
                  }}</span>
                </template>
              </el-table-column>
              <el-table-column prop="gross_weight" align="right" width="80">
                <template slot="header" slot-scope="scope">
                  <span class="starSty">*</span>
                  <span>毛重</span>
                </template>
                <template slot-scope="scope">
                  <el-form-item
                    ref="gross_weight"
                    :prop="'AsnSKUList.' + scope.$index + '.gross_weight'"
                    :rules="[
                      { required: true, message: '请输入', trigger: ['blur'] },
                      {
                        validator: (rule, value, callback) => {
                          checkQuantity(rule, value, callback, scope.row);
                        }, //后面的这几个是传的自定义参数
                        trigger: 'blur'
                      }
                    ]"
                    :label-width="'0'"
                  >
                    <el-input-number
                      :disabled="flag == 3"
                      :precision="2"
                      :step="0.01"
                      v-model="scope.row.gross_weight"
                      :controls="false"
                      size="mini"
                      class="text-right w100"
                      placeholder="请输入"
                      @focus="focus($event)"
                    />
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                label="批次号"
                prop="batch_no"
                align="left"
                width="80"
              >
                <template slot-scope="scope">
                  <el-form-item
                    ref="batch_no"
                    :prop="'AsnSKUList.' + scope.$index + '.batch_no'"
                    :label-width="'0'"
                  >
                    <el-input
                      :disabled="flag == 3"
                      v-model="scope.row.batch_no"
                      size="mini"
                      class="input-text-align-right"
                      placeholder="请输入"
                      @focus="focus($event)"
                    />
                  </el-form-item>
                </template>
              </el-table-column>
              <el-table-column
                label="备注"
                prop="detail_memo"
                align="left"
                width="120"
              >
                <template slot-scope="scope">
                  <el-input
                    :disabled="flag == 3"
                    v-trim v-model="scope.row.detail_memo"
                    size="mini"
                    @focus="focus($event)"
                  />
                </template>
              </el-table-column>
            </el-table>
            <el-tabs v-if="flag > 2" v-model="activeTab">
              <el-tab-pane name="goodsDetailInfo">
                <span slot="label">货品详情</span>
                <el-table
                  v-loading="listLoading"
                  id="goodDetail"
                  ref="tableStyle3"
                  :key="tableKey2"
                  :data="formdata.AsnSKUList"
                  :summary-method="getSum"
                  border
                  fit
                  stripe
                  highlight-current-row
                  show-summary
                  style="width: 100%"
                  header-cell-class-name="headerstyle2"
                  class="tableStyle2"
                >
                  <el-table-column
                    label="序号"
                    align="center"
                    width="50"
                    type="index"
                  />
                  <el-table-column
                    sortable
                    label="源单单号"
                    prop="no"
                    align="left"
                    width="120"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="货品编号"
                    prop="wdt_spec_no"
                    align="left"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.wdt_spec_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="备案编号"
                    prop="sku_no"
                    align="left"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <span v-if="scope.row.sku_no">{{
                        scope.row.sku_no
                      }}</span>
                      <span v-else class="colord9">缺少备案编号</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="备案产品条码"
                    prop="barcode"
                    align="left"
                    width="120"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.barcode }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="货品名称"
                    prop="goods_name"
                    align="left"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    prop="quantity"
                    label="数量"
                    align="right"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.quantity }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    label="货品单价"
                    prop="good_price"
                    align="right"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <!-- <span v-if="scope.row.other_info.length">
                      <span v-if="scope.row.other_info.length===1">{{ amountFormat(scope.row.other_info[0].price, 2) }}</span>
                      <span v-else>{{ amountFormat(scope.row.sku_no && scope.row.other_info.filter(item=>item.sku_no===scope.row.sku_no)[0].price, 2)}}</span>
                    </span>
                    <span v-else>0</span> -->
                      <span>{{
                        number_format(scope.row.good_price || 0, 4)
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    label="箱数"
                    prop="box_num"
                    align="right"
                    width="80"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.box_num }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    label="重量"
                    prop="total_weight"
                    align="right"
                    width="80"
                  >
                    <template slot-scope="scope">
                      <span>{{
                        number_format(scope.row.total_weight || 0, 4)
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    label="毛重"
                    prop="gross_weight"
                    align="right"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <span>{{
                        number_format(scope.row.gross_weight, 2)
                      }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    sortable
                    label="批次号"
                    prop="batch_no"
                    align="left"
                    width="100"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.batch_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column
                    label="备注"
                    prop="detail_memo"
                    align="left"
                    width="120"
                  >
                    <template slot-scope="scope">
                      <span>{{ scope.row.detail_memo || "" }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-tab-pane>
              <el-tab-pane label="收货单详情" name="GetAsnStockInDetailByAsnId">
                <keep-alive>
                  <GetAsnStockInDetailByAsnId
                    v-if="activeTab == 'GetAsnStockInDetailByAsnId'"
                    ref="GetAsnStockInDetailByAsnId"
                    :id="formdata.id"
                  />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="收货批次" name="GetAsnStockInBatchByAsnId">
                <keep-alive>
                  <GetAsnStockInBatchByAsnId
                    v-if="activeTab == 'GetAsnStockInBatchByAsnId'"
                    :id="formdata.id"
                  />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane
                label="收货单日志"
                name="GetAsnStockInOperationLogByAsnId"
              >
                <keep-alive>
                  <GetAsnStockInOperationLogByAsnId
                    v-if="activeTab == 'GetAsnStockInOperationLogByAsnId'"
                    :id="formdata.id"
                  />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane
                label="入库单详情"
                name="GetAsnErpStockInInfoByAsnId"
              >
                <keep-alive>
                  <GetAsnErpStockInInfoByAsnId
                    v-if="activeTab === 'GetAsnErpStockInInfoByAsnId'"
                    :id="formdata.id"
                  />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="中台操作日志" name="GetAsnMPSOperationLog">
                <keep-alive>
                  <Log
                    v-if="activeTab === 'GetAsnMPSOperationLog'"
                    :in-dialog="false"
                    :id="formdata.id"
                    show-type="text"
                    type="wms_outsource_asn_tbl"
                    detail-type="wms_outsource_asn_sku_tbl"
                  />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="推送日志" name="DetailTrackLog">
                <keep-alive>
                  <DetailTrackLog
                    v-if="activeTab === 'DetailTrackLog'"
                    :no="formdata.asn_stockin_no"
                    :source-type="10"
                  />
                </keep-alive>
              </el-tab-pane>
            </el-tabs>
          </el-form>
        </el-card>
      </div>
    </div>
    <!-- 采购单 -->
    <Recombination
      ref="Recombination"
      :title="titleName"
      :icon-flag="false"
      top="2vh"
      width="1200"
      height="620"
    >
      <div slot="body">
        <transition
          name="animated"
          enter-active-class="animated fadeInLeft"
          leave-active-class="animated fadeOutRight"
        >
          <PurchaseList
            v-if="dialogVisible"
            :flag="orderFlag"
            :obj-data="detailData"
            :type="0"
            @getGoodsData="getGoodsData"
            @handleCloseThat="handleCloseThat"
          />
        </transition>
      </div>
    </Recombination>

    <el-dialog
      v-if="dialogAddGoodsVisible"
      :visible.sync="dialogAddGoodsVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="添加商品"
      top="2vh"
      width="500px"
    >
      <el-form
        ref="goodsFormData"
        :model="goodsFormData"
        :rules="goodsFormDataRules"
        label-width="100px"
        class="demo-ruleForm"
      >
        <el-form-item label="货品编号" prop="name">
          <el-input
            v-trim v-model="goodsFormData.wdt_spec_no"
            placeholder="请输入"
            style="width:60%"
            clearable
            @input="handleChangeGoodsInfoBySpecNo"
            @keyup.enter.native="handleChangeGoodsInfoBySpecNo"
          />
        </el-form-item>
        <el-form-item label="货品名称">
          <span v-if="goodsFormData.goods_name && goodsFormData.wdt_spec_no">{{
            goodsFormData.goods_name
          }}</span>
        </el-form-item>
        <el-form-item label="数量" prop="name">
          <el-input
            v-trim v-model="goodsFormData.quantity"
            placeholder="请输入"
            style="width:60%"
            onkeyup="this.value=this.value.replace(/\D|^0/g,'')"
            clearable
            @keyup.enter.native="saveProduct"
          />
          PCS
        </el-form-item>
      </el-form>
      <el-row slot="footer" class="dialog-footer" type="flex" align="middle">
        <el-col :span="12" class="text-align-left">
          <el-checkbox v-model="isContinueAdd">确定后继续添加</el-checkbox>
        </el-col>
        <el-col :span="12" class="text-align-right">
          <el-button @click="dialogAddGoodsVisible = false">关 闭</el-button>
          <el-button
            :loading="addSkuLoading"
            icon="el-icon-edit"
            type="primary"
            @click="saveProduct"
          >保 存</el-button
          >
        </el-col>
      </el-row>
    </el-dialog>
    <UploadTemplate
      ref="uploadTemplate"
      :example-file-url="exampleFile"
      :example-file-name="exampleFileName"
      :max-files="1"
      @submitFile="submitFile"
    />
    <!-- 推送入库列表 -->
    <Recombination ref="RecombinationPush" :title="'确认推送入库'" :icon-flag="false" top="5vh" width="1000" height="480" @handleBeforeClose="handleBeforeClosePush">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <PushWarehouse v-if="dialogVisiblePush" ref="PushWarehouse" :asn-id="formdata.id" @handleClosePushThat="handleClosePushThat" @handlerSuccess="handlerSuccess" />
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import numberPrecision from 'number-precision'
import UploadTemplate from '@/components/UploadTemplate'
import {
  CreateOrUpdateAsn,
  GetPurchaseList,
  GetLatestAsn
} from '@/api/bhStockControl/createASN'
import {
  DeleteAsns,
  GetAsnWithPageTurning,
  GetGoodsInfoBySpecNo,
  SyncAsnToBhById,
  ExportAsnExcelById,
  SyncStockInDetailByAsnCode,
  ImportAsnExcel
} from '@/api/bhStockControl/editASN'
import {
  GetBaseDataByCondition,
  GetWarehouseList,
  GetBaoHongWarehouseList,
  GetBaseData
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import {
  parseTime,
  amountFormat,
  deepClone,
  addClac,
  debounce,
  number_format
} from '@/utils/index'
import Recombination from '@/components/Recombination'
import PurchaseList from '../PurchaseList'
import GetAsnStockInDetailByAsnId from './GetAsnStockInDetailByAsnId' // 收货单详情
import GetAsnStockInBatchByAsnId from './GetAsnStockInBatchByAsnId' // 收货批次
import GetAsnStockInOperationLogByAsnId from './GetAsnStockInOperationLogByAsnId' // 收货单日志
import GetAsnErpStockInInfoByAsnId from './GetAsnErpStockInInfoByAsnId' // 旺店通入库详情
import DetailTrackLog from '../DetailTrackLog' // 推送日志
import Log from '@/components/Log'
import Sticky from '@/components/Sticky'
import '@/styles/bhStockControl/index.scss'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import PushWarehouse from './PushWarehouse'
export default {
  name: 'ASNDetail',
  components: {
    Recombination,
    PurchaseList,
    GetAsnStockInDetailByAsnId,
    GetAsnStockInBatchByAsnId,
    GetAsnErpStockInInfoByAsnId,
    GetAsnStockInOperationLogByAsnId,
    Log,
    Sticky,
    DetailTrackLog,
    UploadTemplate,
    DetailPreNextBtn,
    PushWarehouse
  },
  directives: {
    waves
  },
  props: {},
  data() {
    var checkCount = (rule, value, callback) => {
      setTimeout(() => {
        if (value < 1) {
          return callback(new Error('总件数不能小于1'))
        } else {
          callback()
        }
      }, 100)
    }
    return {
      activeTab: 'goodsDetailInfo',
      disabled: false,
      formdata: {
        status: '10', // 状态
        receipt_warehouse_code: 'SQ', //
        sales_type: '0', // 销售类型
        entry_type: '', // 业务类型
        logistics_channel_code: '', // 物流渠道
        wrap_type: '', // 包装种类
        AsnSKUList: [],
        bill_of_lading: '', // 提单号
        consignee_address: '', // 发货人地址
        consignor: '', // 境外发货人
        memo: '', // 备注
        volume_weight: '', // 体积重
        transport_no: '',
        deleted_id: []
      },
      rules: {
        receipt_warehouse_code: [
          { required: true, message: '请选择仓库', trigger: 'change' }
        ],
        entry_type: [
          { required: true, message: '请选择业务类型', trigger: 'change' }
        ],
        logistics_channel_code: [
          { required: true, message: '请选择物流渠道', trigger: 'change' }
        ],
        wrap_type: [
          { required: true, message: '请选择包装种类', trigger: 'change' }
        ],
        consignor: [
          { required: true, message: '请输入境外发货人', trigger: 'blur' }
        ],
        consignee_address: [
          { required: true, message: '请输入发货人地址', trigger: 'blur' }
        ],
        volume_weight: [
          { required: true, message: '请输入体积重', trigger: 'blur' }
        ],
        count: [
          { required: true, message: '请输入总件数', trigger: 'blur' },
          {
            trigger: 'change',
            validator: checkCount
          }
        ]
      },
      goodsFormData: {
        wdt_spec_no: '',
        goods_name: '',
        quantity: ''
      },
      goodsFormDataRules: {
        sku_no: [
          { required: true, message: '请输入货品编码', trigger: 'blur' }
        ],
        quantity: [{ required: true, message: '请输入数量', trigger: 'blur' }]
      },
      loading: true,
      wms_asn_order_typeList: [], // 订单状态
      logistics_channel_codeList: [], // 物流渠道
      entry_typeList: [], // 业务类型
      sales_typeList: [], // 销售类型
      receipt_warehouseList: [], // 仓库
      wms_asn_wrap_typeList: [], // 包装种类
      exportExcelFlag: false, //
      exportFinaceCheckExcelFlag: false, //
      listLoading: false, //
      ruleFormRemark: {
        // 备注
        detail_memo: ''
      },
      tableKey2: 1,
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看
      orderFlag: 0, // 0 采购单 1 调拨单 2 入库单
      titleName: '', //
      detailData: {},
      dialogVisible: false,
      dialogAddGoodsVisible: false, //
      recordSkuNoList: [], // 备案编号
      multipleSelection: [], //
      skuDetailCodeList: {},
      formItemTotalNum: 0, // 表单项目——总件数
      formItemTotalGrossWeight: 0, // 表单项目——毛重
      isContinueAdd: true, //
      addSkuLoading: false, // 添加商品的Loading
      saveLoading: false, // 保存
      saveAndPushLoading: false, // 保存并递交
      pushLoading: false, // 递交保宏
      btnPrev: false,
      btnNext: false,
      detailId: this.$route.query.id,
      isCanSave: false,
      dialogUploadVisible: false, // 导入
      exampleFile:
        process.env.BASE_Download_API + 'Templates/Asn货品导入模板.xls',
      exampleFileName: 'ASN货品导入模板', // 模板导入实例文件名称
      uploadFormdata: {
        filePath: ''
      },
      rules2: {
        filePath: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      baseInfo: {},
      baseCodes: [
        {
          name: 'wms_outsource_bonded_warehouse', // 仓库列表
          value: 'receipt_warehouse_code'
        },
        {
          name: 'wms_asn_order_type', // 订单状态
          value: 'status'
        },
        {
          name: 'wms_asn_business_type', // 业务类型
          value: 'entry_type'
        },
        {
          name: 'wms_asn_logistics_type', // 物流渠道
          value: 'logistics_channel_code'
        },
        {
          name: 'wms_asn_sell_type', // 销售类型
          value: 'sales_type'
        },
        {
          name: 'wms_asn_wrap_type', // 包装种类
          value: 'wrap_type'
        },
        {
          name: 'wms_asn_push_type'
        },
        {
          name: 'wms_push_wdt_status'
        }
      ],
      beforeWarehouseValue: '',
      afterWarehouseValue: '',
      delArr: [], // 删除明细id
      dialogVisiblePush: false
    }
  },
  computed: {
    ...mapGetters(['userinfo', 'name'])
  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.flag > 1 && (this.loading = true)
    this.getInfo()
    console.log(12 - 11.98)
    console.log(numberPrecision.minus(12, 11.98))
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.beforeWarehouseValue = this.formdata.receipt_warehouse_code
  },
  methods: {
    deepClone,
    amountFormat,
    parseTime,
    addClac,
    number_format,
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      const codes = []
      this.baseCodes.forEach(element => {
        codes.push(element.name)
      })
      await GetBaseData({
        codetypes: codes.join(',')
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
          //   新增赋初始值
          this.resetOpr()
          this.$route.query.id && this.getDetail(this.detailId, 0)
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
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      this.loading = true
      GetAsnWithPageTurning({
        id: this.detailId,
        offset
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          if (this.detailId !== response.data.res_content.info.id) {
            this.editRoute(response.data.res_content.info.id)
          }
          this.formdata = response.data.res_content.info
          this.btnNext = response.data.res_content.enable_forward
          this.btnPrev = response.data.res_content.enable_backforward
          this.detailId = response.data.res_content.info.id;
          +this.flag === 2 && this.skuListOpr()
          !this.formdata.asn_bh_no &&
            this.$set(this.formdata, 'asn_bh_no', '待生成')
          this.$nextTick(() => {
            this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
            this.$refs.table2 && this.$refs.table2.doLayout()
            this.$refs.tableStyle3 && this.$refs.tableStyle3.doLayout()
          })
          this.$forceUpdate()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: sku明细
     * @param {*}
     * @return {*}
     */
    skuListOpr() {
      let cpData = []
      const cgNoArr = [] // 采购单
      const dbNoArr = [] // 调拨单
      const rkNoArr = [] // 入库单
      const AsnSKUList = deepClone(this.formdata).AsnSKUList
      AsnSKUList.forEach((item, index) => {
        const _other_info = deepClone(item.other_info)
        if (_other_info.length === 1) {
          item['sku_no'] = _other_info[0].sku_no
          item['good_price'] = _other_info[0].price
          item['wms_goods_id'] = _other_info[0].wms_goods_id
          item['total_weight'] =
            item['quantity'] > 1
              ? numberPrecision.times(+item['quantity'], _other_info[0].weight)
              : _other_info[0].weight
          item['goods_name'] =
            _other_info[0].product_name || item['goods_name']
        } else {
          item.recordSkuNoList = _other_info.map(temp => {
            return {
              name: temp.sku_no,
              value: temp.sku_no
            }
          })
        }
        item['idType'] = `${index}${item.sku_source_type}`
      })
      cpData = [...cpData, ...AsnSKUList]
      cpData.forEach((item, index) => {
        if (item.src_id) {
          const len = item.idType.length
          const flag = item.idType.charAt(len - 1)
          flag < 1 && cgNoArr.push(`${item.src_id}`)
          flag == 1 && dbNoArr.push(`${item.src_id}`)
          flag > 1 && rkNoArr.push(`${item.src_id}`)
        }
      })
      this.typeFilterAssign({ cgNoArr, dbNoArr, rkNoArr })
      this.$set(this.formdata, 'AsnSKUList', [])
      this.$set(this.formdata, 'AsnSKUList', AsnSKUList)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    syncLastestData() {
      SyncStockInDetailByAsnCode({
        code: this.formdata.asn_bh_no,
        warehouse_code: this.formdata.receipt_warehouse_code
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getDetail()
          if (this.$refs.GetAsnStockInDetailByAsnId) {
            this.$refs.GetAsnStockInDetailByAsnId.getList()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 递交保宏
     * @param {*}
     * @return {*}
     */
    syncAsnToBhById() {
      this.pushLoading = true
      SyncAsnToBhById({
        id: this.formdata.id
      })
        .then(response => {
          if (response.data.res_status_code == 0) {
            this.pushLoading = false
            this.$message({
              type: 'success',
              message: '操作成功'
            })
            this.getDetail()
          } else {
            this.pushLoading = false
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
    /**
     * @description: 删除ASN操作
     * @param {*}
     * @return {*}
     */
    handleDelOpr() {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteAsns({
            id: this.formdata.id
          }).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    createOrUpdateAsn(type) {
      const formdata = deepClone(this.formdata)
      if (formdata.AsnSKUList.length === 0) {
        this.$message({
          type: 'warning',
          message: '请选择商品！'
        })
        return
      }
      formdata['is_push'] = type // 0:只保存或更新 1:保存并推送
      formdata['asn_stockin_no'] === '待生成' &&
        (formdata['asn_stockin_no'] = '')
      formdata['asn_bh_no'] === '待生成' && (formdata['asn_bh_no'] = '')
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 通过
          this[`${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
          if (type <= 0) {
            this.saveDraft(formdata, type)
            return
          }
          this.$confirm(`确定保存并递交吗?`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.saveDraft(formdata, type)
            })
            .catch(() => {
              // this.$message({
              //     type: 'info',
              //     message: `已取消操作`
              // });
              this[
                `${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`
              ] = false
            })
        }
      })
    },
    /**
     * @description: 保存操作
     * @param {*} formdata
     * @return {*}
     */
    saveDraft(formdata, type) {
      formdata.AsnSKUList.forEach((item, index) => {
        this.$set(item, 'orderby', formdata.AsnSKUList.length - index)
        this.$set(
          item,
          'spec_no',
          item.wdt_spec_no ? item.wdt_spec_no : item.spec_no
        )
      })
      CreateOrUpdateAsn(formdata)
        .then(res => {
          this[`${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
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
        .catch(() => {
          this.saveLoading = false
          this.saveAndPushLoading = false
        })
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    /**
     * @description: 引用单据
     * @param {*}
     * @return {*}
     */
    referenceDocuments(type) {
      if (type > 1) {
        return
      }
      this.orderFlag = type
      this.detailData = {}
      this.titleName = type == 0 ? '选择采购单货品列表' : '选择调拨单货品列表'
      this.detailData['filterData'] = this.skuDetailCodeList
      this.detailData['warehouse_code'] = this.formdata.receipt_warehouse_code
      this.$refs.Recombination.handleOpenDialog()
      this.dialogVisible = true
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.detailData = {}
      this.orderFlag = ''
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'ASNList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'ASNList'
        }
      })
    },
    /**
     * @description: 添加商品
     * @param {*}
     * @return {*}
     */
    addProduct() {
      this.isContinueAdd = true // 默认选中
      this.dialogAddGoodsVisible = true
      this.goodsFormData = {}
      // this.goodsFormData["warehouse_code"] = this.formdata.receipt_warehouse_code;
    },
    /**
     * @description: 保存商品
     * @param {*}
     * @return {*}
     */
    saveProduct() {
      if (!this.goodsFormData.wdt_spec_no) return
      const newArr = []
      let tempSKUList =
        (this.formdata.AsnSKUList.length > 0 &&
          deepClone(this.formdata.AsnSKUList)) ||
        []
      const _other_info = this.goodsFormData.other_info

      if (_other_info.length === 1) {
        this.goodsFormData['sku_no'] = _other_info[0].sku_no
        this.goodsFormData['good_price'] = _other_info[0].price
        this.goodsFormData['total_weight'] =
          this.goodsFormData['quantity'] > 1
            ? numberPrecision.times(
              +this.goodsFormData['quantity'],
              _other_info[0].weight
            )
            : _other_info[0].weight
        this.goodsFormData['src_order_no'] = this.goodsFormData.no
        this.goodsFormData['spec_no'] = this.goodsFormData.wdt_spec_no
        this.goodsFormData['wms_goods_id'] = _other_info[0].wms_goods_id
        this.goodsFormData['goods_name'] =
          _other_info[0].product_name || this.goodsFormData['goods_name']
      } else {
        this.goodsFormData.recordSkuNoList = _other_info.map(temp => {
          return {
            name: temp.sku_no,
            value: temp.sku_no
          }
        })
      }
      const _goodsData = deepClone(this.goodsFormData)
      const _goodsList = []
      _goodsList.push(_goodsData)
      tempSKUList = [..._goodsList, ...tempSKUList]
      tempSKUList.map((item, index) => (item['idType'] = `${index}100`))
      this.$set(this.formdata, 'AsnSKUList', []) // 先清空
      this.$set(this.formdata, 'AsnSKUList', tempSKUList) // 再赋值
      this.$message({
        type: 'success',
        message: '添加成功！',
        duration: '800'
      })
      this.$set(this.goodsFormData, 'spec_no', '')
      this.$set(this.goodsFormData, 'quantity', '')
      if (!this.isContinueAdd) {
        this.dialogAddGoodsVisible = false
        this.goodsFormData = {}
      }
    },
    /**
     * @description: 金额正则限制 只能输入整数 或者小数点后两位
     * @param {type}
     * @return {type}
     */
    moneyLimitRule(num, limitNum = 2) {
      var str = num
      var len1 = str.substr(0, 1)
      var len2 = str.substr(1, 1)
      const reg = new RegExp(
        '^(\\-)*(\\d+)\\.(\\d{0,' + limitNum + '}).*$',
        'g'
      )

      // 如果第一位是0，第二位不是点，就用数字把点替换掉
      if (str.length > 1 && len1 == 0 && len2 != '.') {
        str = str.substr(1, 1)
      }
      // 第一位不能是.
      if (len1 == '.') {
        str = ''
      }
      // 限制只能输入一个小数点
      if (str.indexOf('.') != -1) {
        var str_ = str.substr(str.indexOf('.') + 1)
        if (str_.indexOf('.') != -1) {
          str = str.substr(0, str.indexOf('.') + str_.indexOf('.') + 1)
        }
      }
      // 正则替换
      str = str.replace(/[^\d^\.]+/g, '') // 保留数字和小数点
      str = str.replace(reg, '$1$2.$3') // 小数点后只能输两位
      return str
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      let cpData = []
      const cgNoArr = [] // 采购单
      const dbNoArr = [] // 调拨单
      const rkNoArr = [] // 入库单
      cpData = [...deepClone(data)]
      cpData.forEach((item, index) => {
        const _other_info = deepClone(item.other_info)
        item['src_order_no'] = item.no
        item['spec_no'] = item.wdt_spec_no
        if (_other_info.length === 1) {
          item['sku_no'] = _other_info[0].sku_no
          item['good_price'] = _other_info[0].price
          item['wms_goods_id'] = _other_info[0].wms_goods_id
          item['goods_name'] =
            _other_info[0].product_name || item['goods_name']
          item['total_weight'] =
            item['quantity'] > 1
              ? numberPrecision.times(+item['quantity'], _other_info[0].weight)
              : _other_info[0].weight
        } else {
          item.recordSkuNoList = _other_info.map(temp => {
            return {
              name: temp.sku_no,
              value: temp.sku_no
            }
          })
        }
        item['idType'] = `${index}${item.sku_source_type}`
      })
      cpData = [...cpData, ...this.formdata.AsnSKUList]
      cpData.forEach((item, index) => {
        if (item.src_id) {
          const len = item.idType.length
          const flag = item.idType.charAt(len - 1)
          flag < 1 && cgNoArr.push(`${item.src_id}`)
          flag == 1 && dbNoArr.push(`${item.src_id}`)
          flag > 1 && rkNoArr.push(`${item.src_id}`)
        }
      })
      this.typeFilterAssign({ cgNoArr, dbNoArr, rkNoArr })
      this.$set(this.formdata, 'AsnSKUList', []) // 先清空
      this.$set(this.formdata, 'AsnSKUList', cpData) // 再赋值
      // this.getSum();
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate()
        this.$refs['multipleTable'].doLayout()
      })
    },
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex
      row.row.onlyId = row.rowIndex
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    typeFilterAssign(data) {
      const { cgNoArr, dbNoArr, rkNoArr } = data
      this.skuDetailCodeList['0'] = cgNoArr
      this.skuDetailCodeList['1'] = dbNoArr
      this.skuDetailCodeList['2'] = rkNoArr
    },
    /**
     * @description: delete the row due to the goods_no
     * @param {type}
     * @return:
     */
    listRowDel(indexList) {
      const _asnskuList = deepClone(this.formdata.AsnSKUList)
      if (_asnskuList.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const cgNoArr = [] // 采购单
          const dbNoArr = [] // 调拨单
          const rkNoArr = [] // 入库单
          const newArr = []
          console.log(_asnskuList, indexList)
          _asnskuList.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.delArr.push(item.id)
              }
            }
          })
          console.log('newArr', newArr)
          newArr.forEach(item => {
            const len = item.idType.length
            const flag = item.idType.charAt(len - 1)
            flag < 1 && cgNoArr.push(`${item.src_id}`)
            flag == 1 && dbNoArr.push(`${item.src_id}`)
            flag > 1 && rkNoArr.push(`${item.src_id}`)
          })
          console.log({ cgNoArr, dbNoArr, rkNoArr })
          this.typeFilterAssign({ cgNoArr, dbNoArr, rkNoArr })
          this.$set(this.formdata, 'AsnSKUList', [])
          this.$set(this.formdata, 'AsnSKUList', newArr)
          this.$set(this.formdata, 'deleted_id', [])
          this.$set(this.formdata, 'deleted_id', this.delArr)
          this.$refs.multipleTable.clearSelection()
          this.$refs.ruleForm.clearValidate()
          this.changeNum()
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    getSum(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['quantity'] = data.map(item => Number(item['quantity']))
      values['total_weight'] = data.map(item => Number(item['total_weight']))
      values['gross_weight'] = data.map(item => Number(item['gross_weight']))
      values['box_num'] = data.map(item => Number(item['box_num']))
      values['sku_no'] = data.map(item => item['sku_no'])

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'sku_no':
            sums[index] = this.sumType(values['sku_no'])
            break
          case 'quantity':
            sums[index] = this.sum(values['quantity'])
            break
          case 'total_weight':
            sums[index] = number_format(this.sum(values['total_weight']), 4)
            this.$set(
              this.formdata,
              'total_weight',
              number_format(this.sum(values['total_weight']), 4)
            )
            break
          case 'gross_weight':
            sums[index] = number_format(this.sum(values['gross_weight']), 2)
            this.$set(
              this.formdata,
              'formItemTotalGrossWeight',
              this.sum(values['gross_weight'])
            )
            this.$set(
              this.formdata,
              'rough_weight',
              number_format(this.sum(values['gross_weight']), 2)
            )
            break
          case 'box_num':
            sums[index] = this.sum(values['box_num'])
            this.$set(
              this.formdata,
              'formItemTotalNum',
              this.sum(values['box_num'])
            )

            break
          default:
            break
        }
      })
      return sums
    },
    changeNum() {
      this.$nextTick(() => {
        if (this.formdata.wrap_type == '2') {
          this.$set(this.formdata, 'count', this.formdata.formItemTotalNum)
          this.$forceUpdate()
        }
      })
    },
    changeCount() {
      this.$forceUpdate()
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
    /**
     * @description: 区分货品种类
     * @param {*}
     * @return {*}
     */
    sumType(val) {
      var setData = new Set()
      if (val.length > 0) {
        let i = 0
        while (i < val.length) {
          val[i] && setData.add(val[i])
          i++
        }
        return setData.size + '种'
      } else {
        return 0 + '种'
      }
    },
    /**
     * @description: 选中输入框内容
     * @param {*} event
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    /**
     * @description: 选择一个sku_no
     * @param {*}
     * @return {*}
     */
    selectOneSkuNo(event, row, index) {
      const _row = deepClone(row)
      let temp = []
      temp = _row.other_info.filter(item => item.sku_no === event)
      if (_row.quantity) {
        this.$set(
          this.formdata.AsnSKUList[index],
          'total_weight',
          numberPrecision.times(_row.quantity, temp[0].weight)
        )
        this.$set(this.formdata.AsnSKUList[index], 'barcode', temp[0].barcode)
      } else {
        this.$set(
          this.formdata.AsnSKUList[index],
          'total_weight',
          temp[0].weight
        )
      }
      this.$set(
        this.formdata.AsnSKUList[index],
        'goods_name',
        temp[0].product_name || _row.goods_name
      )
      this.$set(this.formdata.AsnSKUList[index], 'good_price', temp[0].price)
      this.$set(
        this.formdata.AsnSKUList[index],
        'wms_goods_id',
        temp[0].wms_goods_id
      )
      this.calcTotalTotal(index, row)
    },
    /**
     * @description: 更新remark
     * @param {type}
     * @return:
     */
    handleSaveRemark(row) {
      this.$set(row, 'detail_memo', this.ruleFormRemark.detail_memo)
      row.visibleRemark = false
    },
    /**
     * @description: 显示触发
     * @param {type}
     * @return:
     */
    handleShowRemark(note) {
      this.ruleFormRemark.detail_memo = note
    },
    /**
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    async resetOpr() {
      this.$refs.ruleForm.resetFields()
      this.$set(this.formdata, 'asn_stockin_no', '待生成')
      this.$set(this.formdata, 'asn_bh_no', '待生成')
      this.$set(this.formdata, 'memo', '')
      this.$set(this.formdata, 'AsnSKUList', [])
      this.detailData = {}
      this.detailData['filterData'] = {}
      this.$set(this.formdata, 'purchase_user_id', this.userinfo['id'])
      this.$set(
        this.formdata,
        'purchase_user_name',
        this.userinfo['user_name']
      );
      (await this.flag) < 2 && this.getLatestAsn()
    },
    /**
     * @description: 获取上一次信息
     * @param {*}
     * @return {*}
     */
    getLatestAsn() {
      this.flag < 2 && (this.loading = true)
      GetLatestAsn({
        warehouse_code: this.formdata.receipt_warehouse_code
      }).then(response => {
        this.flag < 2 && (this.loading = false)
        if (response.data.res_status_code == 0) {
          const _res_content = response.data.res_content
          this.$set(this.formdata, 'consignor', _res_content.consignor)
          this.$set(
            this.formdata,
            'consignee_address',
            _res_content.consignee_address
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 修改商品数量
     * @param {*} index
     * @param {*} row
     * @return {*}
     */
    calcTotalTotal(index, row) {
      const weight =
        row.sku_no &&
        row.other_info.filter(item => item.sku_no == row.sku_no)[0].weight // 商品单个重量
      console.log('weight', weight)
      this.$nextTick(() => {
        if (row.quantity) {
          if (weight) {
            this.$set(
              this.formdata.AsnSKUList[index],
              'total_weight',
              numberPrecision.times(row.quantity, weight)
            )
            this.$set(
              this.formdata.AsnSKUList[index],
              'gross_weight',
              numberPrecision.times(row.quantity, row.unit_gross_weight)
            )
          }
        } else {
          this.$set(this.formdata.AsnSKUList[index], 'total_weight', weight)
          this.$set(this.formdata.AsnSKUList[index], 'gross_weight', '0.00')
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    toEdit() {
      this.$router.push({
        path: 'editASN',
        query: {
          id: this.formdata.id,
          type: '2',
          backUrl: 'ASNList',
          t: +new Date()
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getMaterialSku: debounce(async function(query) {
      const that = this
      // 调用后台接口方法
      await GetGoodsInfoBySpecNo({
        wdt_spec_no: this.goodsFormData.wdt_spec_no,
        warehouse_code: this.formdata.receipt_warehouse_code
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.addSkuLoading = false
          if (response.data.res_content) {
            this.goodsFormData = deepClone(response.data.res_content)
            this.$set(this.goodsFormData, 'quantity', '')
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        } else {
          this.addSkuLoading = false
          this.$set(this.goodsFormData, 'goods_name', '')
          this.$set(this.goodsFormData, 'quantity', '')
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }, 700),
    /**
     * @description: 查询是否存在该商品编码
     * @param {*}
     * @return {*}
     */
    handleChangeGoodsInfoBySpecNo() {
      if (!this.goodsFormData.wdt_spec_no) return
      this.addSkuLoading = true
      this.getMaterialSku(this.goodsFormData.wdt_spec_no)
    },
    /**
     * @description: 校验源单单号和货品编码
     * @param {*}
     * @return {*}
     */
    checkSrcNo(rule, values, callback, row) {
      console.log(row)
      // 生成已存在的货品编码+源单单号
      const newMap = new Map()
      const skuNoArr = this.formdata.AsnSKUList.map(item => {
        if (!item.no) return
        if (!newMap.has(`${item.no}${item.spec_no}`)) {
          newMap.set(`${item.no}${item.spec_no}`, 1)
          return `${item.no}${item.spec_no}`
        }
      }).filter(el => el)
      console.log(skuNoArr)
      console.log(`${values}${row.spec_no}`)
      console.log(skuNoArr.includes(`${values}${row.spec_no}`))
      if (skuNoArr.includes(`${values}${row.spec_no}`)) {
        this.$message({
          type: 'error',
          message: '不允许源单单号相同的相同的货品编码'
        })
        return callback(new Error(''))
      } else {
        return callback()
      }
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        (columnIndex == 4 && row.other_info.length > 1) ||
        columnIndex == 7 ||
        columnIndex == 9 ||
        columnIndex == 11 ||
        columnIndex == 12 ||
        columnIndex == 13
      ) {
        return 'inputCell'
      }
    },
    /**
     * @description: 动态循环校验
     * @param {type}
     * @return {type}
     */
    checkQuantity(rule, values, callback, row) {
      if (!values) {
        return callback(new Error('请输入毛重'))
      }
      if (Number(values) <= Number(row.total_weight)) {
        return callback(new Error('毛重必须大于重量'))
      } else {
        return callback()
      }
    },
    /**
     * @description:
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_asn_push_type &&
        this.baseInfo.wms_asn_push_type.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    handleExportExcel(data) {
      ExportAsnExcelById({
        ...data,
        id: this.formdata.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const _res_content = response.data.res_content
          setTimeout(window.open(_res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 导入弹框
     * @param {*}
     * @return {*}
     */
    handleUpload() {
      this.uploadFormdata.filePath = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    /**
     * @description: 导入模板
     * @param {*} i
     * @return {*}
     */
    changeFile(i) {
      this.uploadFormdata.filePath = i
    },
    /**
     * @description: 确认导入
     * @param {*}
     * @return {*}
     */
    submitFile(path) {
      this.uploadFormdata.filePath = path
      this.uploadFormdata.id = this.detailId
      this.uploadFormdata.warehouse_code = this.formdata.receipt_warehouse_code
      ImportAsnExcel(this.uploadFormdata)
        .then(res => {
          if (res.data.res_status_code == 0) {
            if (res.data.res_message) {
              this.$message({
                type: 'warning',
                message: res.data.res_message
              })
            } else {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
            }
            this.$refs.uploadTemplate.handleClose()
            const skulist = res.data.res_content
            this.$set(this.formdata, 'AsnSKUList', [])
            this.$set(this.formdata, 'AsnSKUList', skulist)
            this.skuListOpr()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
    // 切换仓库
    handleChangeWarehouse(val) {
      if (this.formdata.AsnSKUList.length > 0) {
        this.$confirm('您确认更换仓库, 系统将清空货品明细?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.getLatestAsn()
            this.beforeWarehouseValue = this.formdata.receipt_warehouse_code
            this.formdata.AsnSKUList = []
            this.skuDetailCodeList = {}
            this.detailData['filterData'] = {}
            this.$message({
              type: 'success',
              message: '更换成功!'
            })
          })
          .catch(() => {
            this.formdata.receipt_warehouse_code = this.beforeWarehouseValue
            this.$message({
              type: 'info',
              message: '已取消更换'
            })
          })
      } else {
        this.getLatestAsn()
      }
    },
    handleClosePushThat() {
      this.dialogVisiblePush = false
      this.$refs.RecombinationPush.handleClose()
    },
    handleBeforeClosePush() {
      this.dialogVisiblePush = false
    },
    // 推送旺店通
    handlePushWdt() {
      this.$refs.RecombinationPush.handleOpenDialog()
      this.dialogVisiblePush = true
    },
    handlerSuccess() {
      this.handleClosePushThat()
      this.getDetail()
    }
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {} // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>

<style lang="scss" scoped>
/deep/ .el-table__body-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
  /deep/ .el-form-item__error {
    display: none;
  }
}

.padding-10-container.app-container {
  overflow: hidden;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
/deep/ .text-align-left .el-input__inner {
  text-align: left;
}
</style>
