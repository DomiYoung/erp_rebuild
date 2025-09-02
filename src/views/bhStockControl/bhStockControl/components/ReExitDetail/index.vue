<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-04-02 16:52:32
-->
<template>
  <div v-loading="saveLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <!-- <sticky :stickyTop="104" :zIndex="10" width="100%" :position="'fixed'" style="height: 36px;"> -->
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container" >
          <div class="opr-header-container">
            <el-col :span="16">
              <el-row type="flex" align="middle">
                <el-col :span="14">
                  <el-button v-if="(this.detailType=='create'||(this.detailType=='edit'&&this.formdata.push_status=='10'))" size="mini" type="primary" class="primary-btn" @click="submitApply()">保存</el-button>
                  <el-button v-if="this.detailType=='create'||this.detailType=='edit'" :disabled="formdata.push_type == 'offline'" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="submitApplyAndPush()">保存并递交</el-button>
                  <el-button v-if="this.detailType=='create'" size="mini" type="default" icon="el-icon-refresh" class="hasIcon-btn color333" @click="reset()">重置</el-button>
                  <el-button v-if="this.detailType=='view'&&this.formdata.status=='10'" icon="el-icon-edit" class="primary-btn hasIcon-btn" size="mini" type="primary" @click="toEdit()">编辑</el-button>
                  <el-button v-waves v-if="this.detailType=='edit'&&this.formdata.status=='10'" class="filter-item hasIcon-btn color333" type="default" icon="el-icon-close" @click="closeCurrentPage">取消修改</el-button>
                </el-col>
                <el-col v-show="detailType=='view'" :span="10" class="el-dropdown-container">
                  <el-dropdown v-show="formdata.status==='10'" trigger="click" style="" placement="bottom-start">
                    <span class="el-dropdown-link">
                      操作
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item icon="el-icon-close" @click.native="handleDelOpr">取消</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                  <el-dropdown v-show="formdata.status !== '5'" trigger="click" style="" placement="bottom-start">
                    <span class="el-dropdown-link">
                      导出
                      <i class="el-icon-arrow-down el-icon--right"></i>
                    </span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel({type: 1})">导出发票Excel</el-dropdown-item>
                      <el-dropdown-item :disabled="exportFinaceCheckExcelFlag" :icon="exportFinaceCheckExcelFlag? 'el-icon-loading':'el-icon-download'" @click.native="handleExportExcel({type: 2})">导出箱单Excel</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                </el-col>
              </el-row>

            </el-col>
            <el-col :span="8" class="right-align-center">
              <span v-if="formdata.update_time" class="fz-s">最后一次同步时间: {{ parseTime(formdata.update_time) }}</span>
              <el-button v-waves v-if="detailType=='view'&&formdata.push_status!=='1'" class="color333 hasIcon-btn" size="mini" round type="default" icon="el-icon-refresh" @click="syncLastestData">获取旺店通源单数据</el-button>
              <el-button-group v-if="detailType=='view'">
                <el-button :disabled="btnPrev?false:true" size="mini" class="special-mini-button coloraaa" @click="handleArrowUp">
                  <el-tooltip class="item" effect="dark" content="上一个记录" placement="top-start">
                    <i class="el-icon-arrow-left fz-ll"></i>
                  </el-tooltip>
                </el-button>
                <el-button :disabled="btnNext?false:true" size="mini" class="special-mini-button coloraaa" @click="handleArrowDown">
                  <el-tooltip class="item" effect="dark" content="下一个记录" placement="top-start">
                    <i class="el-icon-arrow-right fz-ll"></i>
                  </el-tooltip>
                </el-button>
              </el-button-group>
            </el-col>
          </div>

        </el-row>
      </div>
      <div class="body">
        <!-- </sticky> -->
        <el-card>
          <el-form v-loading="loading" ref="send" :model="formdata" :rules="rules" class="pd10" label-width="100px">
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="申请出库单号">
                  <!-- <el-input class="w100" disabled v-trim v-model="formdata.stock_out_no?formdata.stock_out_no:'待生成'"></el-input> -->
                  <!-- <span class="graybg w100">{{formdata.stock_out_no?formdata.stock_out_no:'待生成'}}</span>  -->
                  <el-input :value="formdata.stock_out_no?formdata.stock_out_no:'待生成'" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="状态" prop="status">
                  <el-select v-trim v-model="formdata.status" class="w100" disabled clearable placeholder="状态" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="仓库" prop="warehouse_no">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.warehouse_no" class="w100" clearable placeholder="仓库" filterable @change="handleChangeWarehouse">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="业务类型" prop="business_type">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.business_type" class="w100" clearable placeholder="业务类型" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_formType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="复出境单号">
                  <el-input :value="formdata.outsource_bonded_no?formdata.outsource_bonded_no:'待生成'" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="库存类型" prop="stock_type">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.stock_type" class="w100" clearable placeholder="状态" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_stockType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="进出口岸" prop="port_no">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.port_no" class="w100" clearable placeholder="进出口岸" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_port" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="目的地" prop="destination">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.destination" class="w100" clearable placeholder="目的地" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_tradeCountryCode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="清单编号">
                  <el-input :value="formdata.listing_no?formdata.listing_no:'待生成'" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="监管方式" prop="regulatory_type">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.regulatory_type" class="w100 " clearable placeholder="监管方式" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_tradeMode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="运输方式" prop="traf_mode">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.traf_mode" class="w100" clearable placeholder="运输方式" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_trafMode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="包装类型" prop="packaging_type">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.packaging_type" class="w100" clearable placeholder="包装类型" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_packagingType" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="成交方式" prop="trans_mode">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.trans_mode" class="w100" clearable placeholder="成交方式" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_transMode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="运输代码" prop="sm_code">
                  <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.sm_code" class="w100" clearable placeholder="运输代码" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_smCode" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="推单类型" prop="push_type">
                  <el-select :disabled="detailType=='view'||pushDisabled?true:false" v-trim v-model="formdata.push_type" class="w100" clearable placeholder="推单类型" filterable @change="handlePushTypeChange">
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_push_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="关联账册号" prop="books_no">
                  <el-input v-trim v-model="formdata.books_no" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="关联清单号" prop="relate_declare_no">
                  <el-input v-trim v-model="formdata.relate_declare_no" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="总件数" prop="total_num">
                  <el-input v-trim v-model="formdata.total_num" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="净重（kg）" prop="total_suttle_weight">
                  <el-input v-trim v-model="formdata.total_suttle_weight" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="毛重（kg）" prop="total_weight">
                  <el-input v-trim v-model="formdata.total_weight" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="车牌号" prop="car_number">
                  <el-input v-trim v-model="formdata.car_number" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="18">
                <el-form-item label="备注" prop="remark">
                  <el-input :rows="1" :disabled="detailType=='view'?true:false" v-trim v-model="formdata.remark" type="textarea" placeholder="请填写备注" clearable />
                </el-form-item>
              </el-col>

            </el-row>
            <el-row v-if="detailType=='create'||detailType=='edit'" class="import-opr-container">
              <el-row>
                <el-col :span="14">
                  <el-button v-waves class="filter-item" round type="default" icon="el-icon-close" @click="handleRemove">删除
                    <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
                  </el-button>
                </el-col>
                <el-col :span="10" class="right-opr-container">
                  <el-button v-waves :disabled="!formdata.warehouse_no" class="filter-item" round type="default" icon="el-icon-plus" @click="referenceDocuments(1)">引用调拨单</el-button>
                  <el-button v-waves :disabled="!formdata.warehouse_no" class="filter-item" round type="default" icon="el-icon-plus" @click="referenceDocuments(3)">引用采退单</el-button>
                  <el-button v-waves :disabled="!formdata.warehouse_no" class="filter-item" round type="default" icon="el-icon-plus" @click="referenceDocuments(4)">引用销售单</el-button>
                  <el-button v-waves :disabled="!formdata.warehouse_no" class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleUpload">导入产品</el-button>
                </el-col>
              </el-row>
            </el-row>
            <!-- :summary-method="getSum" -->
            <el-row v-if="detailType=='create'||detailType=='edit'">
              <el-table
                ref="multipleTable"
                :key="0"
                :data="formdata.skuinfos"
                :summary-method="getSum"
                :row-class-name="tableRowClassName"
                :cell-class-name="cellClassName"
                show-summary
                border
                fit
                stripe
                highlight-current-row
                style="width: 100%;"
                header-cell-class-name="headerstyle2"
                class="tableStyle3"
                @selection-change="handleSelectionChange">
                <el-table-column type="selection" width="30" align="center"/>
                <el-table-column label="序号" align="center" width="50" type="index"/>
                <el-table-column label="源单单号" width="120" sortable prop="source_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.source_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="货品编号" width="100" sortable prop="wdt_spec_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.wdt_spec_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="备案编号" width="120" sortable prop="sku_no" align="left">
                  <template slot-scope="scope">
                    <span v-if="scope.row.other_info.length===0" class="redpre">缺少备案编号</span>
                    <span v-else-if="scope.row.other_info.length===1">{{ scope.row.other_info[0].sku_no }}</span>
                    <el-form-item v-else ref="sku_no" :prop="'skuinfos.'+scope.$index+'.sku_no'" :rules="[{ required: true, message: '请选择', trigger: ['change'] },]" :label-width="'0'" :show-message="false">
                      <el-select v-if="scope.row.other_info.length>1" ref="sku_no" :disabled="detailType=='view'?true:false" v-trim v-model="scope.row.sku_no" filterable style="width:100%;" placeholder="请选择" @focus="focus($event)" @change="selectOneSkuNo($event, scope.row, scope.$index)">
                        <el-option v-for="(item,index) in scope.row.other_info" :key="item.value" :label="item.sku_no" :value="item.sku_no"/>
                      </el-select>
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column label="备案产品条码" sortable prop="barcode" align="left" width="120">
                  <template slot-scope="scope">
                    <span v-if="scope.row.other_info.length == 1">{{ scope.row.other_info[0].barcode ? scope.row.other_info[0].barcode : '' }}</span>
                    <span v-else>
                      {{ scope.row.barcode }}
                    </span>
                  </template>
                </el-table-column>
                <el-table-column label="货品名称" prop="goods_name" width="650" sortable align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.goods_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="库存数" width="90" sortable prop="goods_stock_num" align="right">
                  <template slot-scope="scope">
                    <span>{{ scope.row.goods_stock_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="数量" width="80" sortable prop="goods_num" align="right">
                  <template slot="header" slot-scope="scope">
                    <span class="starSty">*</span>
                    <span>数量</span>
                  </template>
                  <template slot-scope="scope">
                    <el-form-item ref="goods_num" :prop="'skuinfos.'+scope.$index+'.goods_num'" :rules="[{ required: true, message: '请选择', trigger: ['change'] },]" :label-width="'0'" :show-message="false">
                      <el-input-number :disabled="detailType=='view'?true:false" :precision="0" :min="0" :max="scope.row.goods_stock_num" v-trim v-model="scope.row.goods_num" :controls="false" class="text-right w100" size="mini" @focus="focus($event)" @change="changeNum"/>
                    </el-form-item>
                  </template>
                </el-table-column>
                <el-table-column label="批次号" width="180" sortable prop="batch_no" align="left">
                  <template slot-scope="scope">
                    <el-input :disabled="detailType=='view'?true:false" v-trim v-model="scope.row.batch_no" size="mini" @focus="focus($event)"/>
                  </template>
                </el-table-column>
                <el-table-column label="备注" sortable prop="remark" align="left">
                  <template slot-scope="scope">
                    <el-input :disabled="detailType=='view'?true:false" v-trim v-model="scope.row.remark" size="mini" @focus="focus($event)"/>
                  </template>
                </el-table-column>
              </el-table>

            </el-row>
          </el-form>
          <!-- 调拨单 -->
          <Recombination ref="Recombination" :title="titleName" :icon-flag="false" top="2vh" width="1200" height="650">
            <div slot="body">
              <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
                <PurchaseList v-if="dialogVisible" :flag="orderFlag" :obj-data="detailData" :type="1" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat"/>
              </transition>
            </div>
          </Recombination>
          <el-tabs v-if="detailType=='view'" v-trim v-model="activeTab" class="pd10">
            <el-tab-pane label="货品详情" name="GoodsDetailList">
              <keep-alive>
                <GoodsDetailList v-if="activeTab=='GoodsDetailList'" :formdata="formdata" />
              </keep-alive>
            </el-tab-pane>
            <el-tab-pane label="复出境详情" name="ReExitDetailList">
              <ReExitDetailList v-if="activeTab=='ReExitDetailList'" :id="formdata.outsource_bonded_no" />
            </el-tab-pane>
            <el-tab-pane label="复出境日志" name="GetReturnExitOrder">
              <keep-alive>
                <GetReturnExitOrder v-if="activeTab=='GetReturnExitOrder'" :id="formdata.outsource_bonded_no" />
              </keep-alive>
            </el-tab-pane>
            <el-tab-pane label="出库单详情" name="StockOutDetailList">
              <keep-alive>
                <StockOutDetailList v-if="activeTab=='StockOutDetailList'" :id="String($route.query.id)" />
              </keep-alive>
            </el-tab-pane>
            <el-tab-pane label="中台操作日志" name="GetAsnMPSOperationLog">
              <keep-alive>
                <Log v-if="activeTab==='GetAsnMPSOperationLog'" :in-dialog="false" :id="$route.query.id" show-type="text" type="wms_outsource_bonded_stockout_info_tbl" />
              </keep-alive>
            </el-tab-pane>
            <el-tab-pane label="推送日志" name="DetailTrackLog">
              <keep-alive>
                <DetailTrackLog v-if="activeTab==='DetailTrackLog'" :no="formdata.stock_out_no" :source-type="20"/>
              </keep-alive>
            </el-tab-pane>
          </el-tabs>
        </el-card>
      </div>
    </div>
    <UploadTemplate ref="uploadTemplate" :example-file-url="exampleFile" :example-file-name="exampleFileName" :max-files="1" @submitFile="submitFile" />
  </div>
</template>

<script>
import '@/styles/bhStockControl/index.scss'
import { GetBaseData } from '@/api/common'
import Apis from '@/api/bhStockControl/reExitDetail'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone, addClac, number_format } from '@/utils/index'
import GoodsDetailList from './GoodsDetailList'
import PurchaseList from '../PurchaseList'
import Recombination from '@/components/Recombination'
import ReExitDetailList from './ReExitDetailList'
import StockOutDetailList from './StockOutDetailList'
import GetReturnExitOrder from './GetReturnExitOrder'
import Sticky from '@/components/Sticky'
import DetailTrackLog from '../DetailTrackLog' // 推送日志
import Log from '@/components/Log'
import UploadTemplate from '@/components/UploadTemplate'
export default {
  name: 'ReExitDetail',
  components: {
    GoodsDetailList,
    ReExitDetailList,
    StockOutDetailList,
    PurchaseList,
    Recombination,
    Sticky,
    DetailTrackLog,
    Log,
    GetReturnExitOrder,
    UploadTemplate
  },
  directives: {
    waves
  },
  props: {
    detailType: {
      type: String,
      default: 'create'
    }
  },
  data() {
    return {
      disabled: true,
      formdata: {},
      exportExcelFlag: false, //
      exportFinaceCheckExcelFlag: false, //
      rules: {
        warehouse_no: [
          { required: true, message: '请输入仓库', trigger: ['blur', 'change'] }
        ],
        stock_type: [
          { required: true, message: '请选择库存类型', trigger: ['blur', 'change'] }
        ],
        port_no: [
          { required: true, message: '请选择进出口岸', trigger: ['blur', 'change'] }
        ],
        business_type: [
          { required: true, message: '请选择业务类型', trigger: ['blur', 'change'] }
        ],
        destination: [
          { required: true, message: '请选择目的地', trigger: ['blur', 'change'] }
        ],
        regulatory_type: [
          { required: true, message: '请选择监管方式', trigger: ['blur', 'change'] }
        ],
        packaging_type: [
          { required: true, message: '请选择包装类型', trigger: ['blur', 'change'] }
        ],
        push_type: [
          { required: true, message: '请选择推单类型', trigger: ['blur', 'change'] }
        ]
      },
      loading: false,
      activeTab: 'GoodsDetailList',
      baseInfo: {},
      baseCodes: [
        {
          name: 'wms_outsource_bonded_tradeCountryCode',
          value: 'destination'
        },
        {
          name: 'wms_outsource_bonded_smCode',
          value: 'sm_code'
        },
        {
          name: 'wms_outsource_bonded_status',
          value: 'status'
        },
        {
          name: 'wms_outsource_bonded_packagingType',
          value: 'packaging_type'
        },
        {
          name: 'wms_outsource_bonded_trafMode',
          value: 'traf_mode'
        },
        {
          name: 'wms_outsource_bonded_transMode',
          value: 'trans_mode'
        },
        {
          name: 'wms_outsource_bonded_tradeMode',
          value: 'regulatory_type'
        },
        {
          name: 'wms_outsource_bonded_port',
          value: 'port_no'
        },
        {
          name: 'wms_outsource_bonded_stockType',
          value: 'stock_type'
        },
        {
          name: 'wms_outsource_bonded_formType',
          value: 'business_type'
        },
        {
          name: 'wms_outsource_bonded_warehouse',
          value: 'warehouse_no'
        },
        {
          name: 'wms_outsource_bonded_push_type',
          value: 'push_type'
        }
      ],
      titleName: '选择调拨单货品列表',
      dialogVisible: false,
      orderFlag: 1,
      detailData: {},
      skuDetailCodeList: {},
      multipleSelection: [],
      saveLoading: false,
      btnPrev: this.$route.query.btnPrev,
      btnNext: this.$route.query.btnNext,
      detailId: this.$route.query.id,
      isCanSave: false,
      dialogUploadVisible: false, // 导入
      exampleFile:
        process.env.BASE_Download_API + 'Templates/复出境货品导入模板.xls',
      exampleFileName: '复出境货品导入模板', // 模板导入实例文件名称
      uploadFormdata: {
        filePath: ''
      },
      rules2: {
        filePath: [{ required: true, message: '请上传文件', trigger: 'change' }]
      },
      beforeWarehouseValue: '',
      afterWarehouseValue: '',
      delArr: [], // 删除明细id
      pushDisabled: false
    }
  },
  computed: {},
  watch: {
    $route: {
      handler(val, oldVal) {
        if (val.query.type == 'edit') {
          this.loading = false
          this.getDetail(this.detailId, 0)
        }
      },
      deep: true
      // immediate:true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    if (this.detailType == 'view' || this.detailType == 'edit') {
      this.loading = false
      this.getDetail(this.detailId, 0)
    }
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.beforeWarehouseValue = this.formdata.warehouse_no
  },

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    number_format,
    addClac,
    deepClone,
    parseTime,
    amountFormat,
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
          if (this.detailType == 'create') {
            this.reset()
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
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      this.getDetail(this.detailId, 1)
    },
    /**
     * @description:todo 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      Apis.GetDetailByID({
        id: this.$route.query.id
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content
          this.btnNext = response.next
          this.btnPrev = response.prev
          this.detailId = response.id
          this.detailType == 'edit' && this.skuListOpr([]) // 编辑时赋值
          this.pushDisabled = this.formdata.push_type == 'online' && this.formdata.push_status == '20'
          this.$nextTick(() => {
            this.$refs.multipleTable && this.$refs.multipleTable.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: 5000
          })
        }
      })
    },
    /**
     * @description: 保存
     * @param {*}
     * @return {*}
     */
    submitApply() {
      if (this.formdata.skuinfos.length === 0) {
        this.$message({
          type: 'warning',
          message: '请选择商品！'
        })
        return
      }
      this.$refs['send'].validate(valid => {
        if (valid) {
          // if (this.formdata.skuinfos.length > 50) {
          //   return this.$message({
          //     type: "error",
          //     message: "不能超过50条数据"
          //   });
          // }
          this.formdata.skuinfos.forEach((item, index) => {
            this.$set(item, 'orderby', this.formdata.skuinfos.length - index)
          })
          this.saveLoading = true
          Apis.SaveSourceBondedStockOutInfo({
            ...this.formdata
          }).then(response => {
            this.saveLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.closeCurrentPage()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        } else {
          this.saveLoading = false
          return false
        }
      })
    },
    submitApplyAndPush() {
      this.$set(this.formdata, 'is_push', 1)
      this.submitApply()
    },
    /**
     * @description: 取消
     * @param {*}
     * @return {*}
     */
    handleDelOpr() {
      this.$confirm(`确定取消吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Apis.DeleteSourceBondedStockOutInfo({
            ids: this.$route.query.id
          }).then(response => {
            this.listLoading = false
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '取消成功'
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
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    reset() {
      this.setBaseCode()
      this.$set(this.formdata, 'remark', '')
      this.$set(this.formdata, 'skuinfos', [])
      this.detailData = {}
      this.detailData['filterData'] = {}
      this.$refs['send'].clearValidate()
    },

    /**
     * @description: 引用单据
     * @param {*}
     * @return {*}
     */
    referenceDocuments(type) {
      this.orderFlag = type
      let orderName = ''
      orderName = type === 1 ? '调拨单' : type === 3 ? '采购退货单' : '销售单'
      this.titleName = `选择${orderName}货品列表`
      this.detailData = {}
      this.detailData['filterData'] = this.skuDetailCodeList
      this.detailData['warehouse_code'] = this.formdata.warehouse_no
      this.$refs.Recombination.handleOpenDialog()
      this.dialogVisible = true
    },
    /**
     * @description: sku明细
     * @param {*}
     * @return {*}
     */
    skuListOpr(data) {
      let cpData = []
      const cgNoArr = [] // 采购退货单
      const dbNoArr = [] // 调拨单
      const xsNoArr = [] // 销售单
      cpData = [...deepClone(data), ...this.formdata.skuinfos]
      cpData.forEach((item, index) => {
        const _other_info = deepClone(item.other_info)
        if (_other_info.length === 1) {
          item['sku_no'] = _other_info[0].sku_no
          item['weight'] = _other_info[0].weight
          item['wms_goods_id'] = _other_info[0].wms_goods_id
        } else {
          item.recordSkuNoList = _other_info.map(temp => {
            return {
              name: temp.sku_no,
              value: temp.sku_no
            }
          })
        }
        item['idType'] = `${index}${item.sku_source_type}`
        if (item.src_id) {
          const len = item.idType.length
          const flag = item.idType.charAt(len - 1)
          flag == 1 && dbNoArr.push(`${item.src_id}`)
          flag == 3 && cgNoArr.push(`${item.src_id}`)
          flag == 4 && xsNoArr.push(`${item.src_id}`)
        }
      })
      this.typeFilterAssign({ cgNoArr, dbNoArr, xsNoArr })
      this.$set(this.formdata, 'skuinfos', []) // 先清空
      this.$set(this.formdata, 'skuinfos', cpData) // 再赋值
      this.$nextTick(() => {
        this.$refs.multipleTable.doLayout()
      })
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      let cpData = []
      const cgNoArr = [] // 采购退货单
      const dbNoArr = [] // 调拨单
      const xsNoArr = [] // 销售单
      cpData = [...deepClone(data), ...this.formdata.skuinfos]
      cpData.forEach((item, index) => {
        const _other_info = deepClone(item.other_info)
        // item["source_no"] = item.no;
        // item["goods_no"] = item.spec_no;
        // item["goods_num"] = item.quantity;
        // item["goods_stock_num"] = item.num;
        item['weight'] = 0
        if (_other_info.length === 1) {
          item['sku_no'] = _other_info[0].sku_no
          item['weight'] = _other_info[0].weight
          item['wms_goods_id'] = _other_info[0].wms_goods_id
          item['goods_name'] = _other_info[0].product_name || item['goods_name']
        } else {
          item.recordSkuNoList = _other_info.map(temp => {
            return {
              name: temp.sku_no,
              value: temp.sku_no
            }
          })
        }
        item['idType'] = `${index}${item.sku_source_type}`
        if (item.src_id) {
          const len = item.idType.length
          const flag = item.idType.charAt(len - 1)
          flag == 1 && dbNoArr.push(`${item.src_id}`)
          flag == 3 && cgNoArr.push(`${item.src_id}`)
          flag == 4 && xsNoArr.push(`${item.src_id}`)
        }
      })
      this.typeFilterAssign({ cgNoArr, dbNoArr, xsNoArr })
      // this.$set(this.formdata, "skuinfos", []); // 先清空
      this.$set(this.formdata, 'skuinfos', cpData) // 再赋值
      this.$nextTick(() => {
        this.$refs.multipleTable.doLayout()
      })
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    typeFilterAssign(data) {
      const { cgNoArr, dbNoArr, xsNoArr } = data
      this.skuDetailCodeList['1'] = dbNoArr
      this.skuDetailCodeList['3'] = cgNoArr
      this.skuDetailCodeList['4'] = xsNoArr
    },
    /**
     * @description: 选择一个备案编号
     * @param {*}
     * @return {*}
     */
    selectOneSkuNo(event, row, index) {
      const _row = deepClone(row)
      let temp = []
      temp = _row.other_info.filter(item => item.sku_no === event)
      this.$set(this.formdata.skuinfos[index], 'weight', temp[0].weight)
      this.$set(
        this.formdata.skuinfos[index],
        'wms_goods_id',
        temp[0].wms_goods_id
      )
      this.$set(this.formdata.skuinfos[index], 'goods_name', temp[0].product_name || _row.goods_name)
      this.$set(
        this.formdata.skuinfos[index],
        'barcode',
        temp[0].barcode
      )
      row = _row
    },
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (
        (columnIndex == 4 && row.other_info.length > 1) ||
        columnIndex == 7 ||
        columnIndex == 8 ||
        columnIndex == 9 ||
        columnIndex == 10
      ) {
        return 'inputCell'
      }
    },
    focus(event) {
      event.currentTarget.select()
    },
    changeNum() {
      let weightSum = 0
      this.formdata.skuinfos.forEach(element => {
        weightSum = weightSum + element.weight * element.goods_num
      })
      this.$set(this.formdata, 'total_suttle_weight', number_format(weightSum, 4))
    },
    /**
     * @description: 删除引用单据
     * @param {type}
     * @return {type}
     */
    handleRemove() {
      const _multipleSelection = deepClone(this.multipleSelection)
      const indexArr = _multipleSelection.map(item => item.src_id)
      this.listRowDel(indexArr)
    },
    /**
     * @description: delete the row due to the goods_no
     * @param {type}
     * @return:
     */
    listRowDel(indexList) {
      const _asnskuList = deepClone(this.formdata.skuinfos)
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const cgNoArr = [] // 采购退货单
          const dbNoArr = [] // 调拨单
          const xsNoArr = [] // 销售单
          const newList = []
          _asnskuList.forEach(item => {
            if (indexList.indexOf(item.src_id) < 0) {
              newList.push(item)
            } else {
              if (item.id) {
                this.delArr.push(item.id)
              }
            }
          })
          newList.forEach(item => {
            const len = item.idType.length
            const flag = item.idType.charAt(len - 1)
            flag == 1 && dbNoArr.push(`${item.src_id}`)
            flag == 3 && cgNoArr.push(`${item.src_id}`)
            flag == 4 && xsNoArr.push(`${item.src_id}`)
          })
          this.typeFilterAssign({ cgNoArr, dbNoArr, xsNoArr })

          this.$set(this.formdata, 'skuinfos', newList)
          this.$set(this.formdata, 'deleted_id', this.delArr)
          this.$refs.multipleTable.clearSelection()
          this.$refs.send.clearValidate()
        })
        .catch(err => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    /**
     * @description: 设置formdata默认值
     * @param {type}
     * @return {type}
     */
    setBaseCode() {
      for (const i in this.baseInfo) {
        this.baseCodes.forEach(element => {
          if (
            element.name == i &&
            ![
              'regulatory_type',
              'packaging_type',
              'destination',
              'business_type',
              'port_no',
              'stock_type'
            ].includes(element.value)
          ) {
            if (this.baseInfo[i].length) {
              this.$set(
                this.formdata,
                element.value,
                this.baseInfo[i][0].value
              )
              this.$set(
                this.formdata,
                'warehouse_no',
                'SQ'
              )
            } else {
              this.$set(this.formdata, element.value, '')
            }
          }
        })
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    /**
     * @description: 编辑
     * @param {*}
     * @return {*}
     */
    toEdit() {
      this.$router.push({
        path: 'editReExit',
        query: {
          id: this.$route.query.id,
          type: 'edit',
          backUrl: 'reExitList'
        }
      })
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'reExitList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'reExitList'
        }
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
      values['goods_stock_num'] = data.map(item =>
        Number(item['goods_stock_num'])
      )
      values['goods_num'] = data.map(item => Number(item['goods_num']))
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
          case 'goods_num':
            sums[index] = this.sum(values['goods_num'])
            break
          case 'goods_stock_num':
            sums[index] = this.sum(values['goods_stock_num'])
            break
          default:
            break
        }
      })
      return sums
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
     * @description: 导出
     * @param {*} data
     * @return {*}
     */
    handleExportExcel(data) {
      Apis.ExportOutSourceBondedStockOutExcelById({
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
      this.uploadFormdata.warehouse_code = this.formdata.warehouse_no
      Apis.ImportOutSourceBondedStockOutExcel(this.uploadFormdata)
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
            this.$set(this.formdata, 'skuinfos', [])
            this.$set(this.formdata, 'skuinfos', skulist)
            this.skuListOpr([])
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
      if (this.formdata.skuinfos.length > 0) {
        this.$confirm('您确认更换仓库, 系统将清空货品明细?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }).then(() => {
          this.beforeWarehouseValue = this.formdata.warehouse_no
          this.formdata.skuinfos = []
          this.skuDetailCodeList = {}
          this.detailData['filterData'] = {}
          this.$message({
            type: 'success',
            message: '更换成功!'
          })
        }).catch(() => {
          this.formdata.warehouse_no = this.beforeWarehouseValue
          this.$message({
            type: 'info',
            message: '已取消更换'
          })
        })
      }
    },
    syncLastestData() {
      this.saveLoading = true
      Apis.GetWdtSourceOrderData({
        stockout_no: this.formdata.stock_out_no
      }).then(response => {
        this.saveLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getDetail(this.detailId, 0)
          if (this.$refs.GoodsDetailList) {
            this.$refs.GoodsDetailList.getList()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 推单类型
    handlePushTypeChange(val) {
      if (val && val == 'offline') {
        this.$set(this.formdata, '')
      }
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang="scss" scoped>
.padding-10-container.app-container {
  overflow: hidden;
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
</style>
