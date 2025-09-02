<template>
  <el-dialog custom-class="UnapportionedListDialog" :visible.sync="unapportionedListDialog" :modal="false" :show-close="false" :fullscreen="true" :append-to-body="true" :close-on-click-modal="false">
    <div class="unapportioned pd10">
      <div class="flex_between_start">
        <el-drawer custom-class="UnapportionedListdrawer" :visible.sync="drawer" size="80%" :show-close="false" :direction="direction" :modal="true" :wrapperClosable="false" append-to-body :before-close="handleClose" @opened="handleMounted">
          <div class="flex_between_center fz-m" style="width:245px;">
            <p>采购单列表</p>
            <p>
              <el-dropdown>
                <span class="el-dropdown-link">
                  {{listQuery.statusName}}
                  <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item v-for="(item,index) in statusList" :key="index" @click.native="chooseStatus(item)">{{item.name}}</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </p>
          </div>
          <div class="filtrate flex_between_center w100">
            <AdvancedSearch ref="advancedSearch" @clearQuery="clearQuery">
              <div slot="searchHeader">
                <el-input v-trim v-model="listQuery.purchase_no" clearable placeholder="请输入采购单号" style="width:245px;" @keyup.enter.native="handleFilter" @change="handleFilter"></el-input>
              </div>
              <el-button slot="searchButton" type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"></el-button>
              <div slot="searchList" class="filter-container">
                <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
                  <el-row>
                    <el-col :span="12">
                      <el-form-item label="商品名称" prop="goods_name">
                        <el-input type="text" clearable placeholder="请输入商品名称" v-trim v-model="listQuery.goods_name" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="供应商" prop="provider">
                        <SupplierTemplate :distinguish="2" :logisticsIdProp.sync="listQuery.provider" :tenDataFlag="false" />
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="商品编号" prop="goods_no">
                        <el-input type="text" clearable placeholder="请输入商品编号" v-trim v-model="listQuery.goods_no" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="收货仓库" prop="warehouse">
                        <el-select v-trim v-model='listQuery.warehouse' clearable filterable placeholder='选择仓库' @keyup.enter.native="handleFilter" @change="handleFilter">
                          <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                          </el-option>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="商品品牌" prop="goods_brand">
                        <el-input type="text" clearable placeholder="请输入商品品牌" v-trim v-model="listQuery.goods_brand" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="建单日期" prop="time1">
                        <el-date-picker value-format="yyyy-MM-dd" v-trim v-model="listQuery.time1" style="width: 330px;vertical-align: middle;" type="daterange" range-separator="——" start-placeholder="开始日期" end-placeholder="结束日期" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-date-picker>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="商品条形码" prop="goods_code">
                        <el-input type="text" clearable placeholder="请输入商品条形码" v-trim v-model="listQuery.goods_code" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="建单员" prop="create_user">
                        <el-input type="text" placeholder="请输入…" clearable v-trim v-model="listQuery.create_user" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                    <el-col :span="12">
                      <el-form-item label="采购单备注" prop="remark">
                        <el-input type="text" placeholder="请输入…" clearable v-trim v-model="listQuery.remark" @keyup.enter.native="handleFilter" @change="handleFilter">
                        </el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form>
              </div>

            </AdvancedSearch>
            <p class="mg_0">
              <span class="fz-m bold">请先选择采购订单({{multilpeSelection.length}}/{{total}})</span>
              <el-button class="GreenBtn" v-if="multilpeSelection.length" size="mini" icon="el-icon-discount" round @click="handleComplete(1,'batch')">标记为预分摊完成</el-button>
              <el-button class="grayGreenBtn" v-if="multilpeSelection.length" size="mini" icon="el-icon-discount" round @click="handleComplete(2,'batch')">标记为分摊完成</el-button>
              <!-- <el-button class="grayRedBtn" v-if="multilpeSelection.length" size="mini" icon="el-icon-view" round @click="handleComplete(3,'batch')"> 标记为强制完成</el-button> -->
              <el-button class="simpleGreenBtn" size="mini" :disabled="multilpeSelection.length?false:true" round @click="drawer=false">下一步
                <i class="el-icon-arrow-right" />
              </el-button>
              <el-button type="default" size="mini" icon="el-icon-arrow-left" @click="drawer=false"></el-button>
            </p>
          </div>
          <div class="mg_10_0">
            <el-table class="tableStyle2" ref="table" v-loading="listLoading" :data="list" :row-key="getRowKeys" fit stripe highlight-current-row style="width: 100%" :height="height+50" @row-contextmenu="openMenu" @row-click="openMenu" header-cell-class-name="headerstyle2" @select="handleSelect" @select-all="handleSelectAll">
              <el-table-column type="selection" :reserve-selection="true" width="35">
              </el-table-column>
              <el-table-column label='采购单号' width="120" prop='wdt_purchase_no' align="left">
                <template slot-scope="scope">
                  <span v-if="scope.row.tag==1" class="greenpre" title="预分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else-if="scope.row.tag==2" class="bluepre" title="已分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else-if="scope.row.tag==3" class="redpre" title="已强制完成采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else>{{ scope.row.wdt_purchase_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label='已分摊金额(￥)' prop='ori_total_share_amount_rmb' align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.ori_total_share_amount_rmb)}}</span>
                </template>
              </el-table-column>
              <el-table-column label='供应商简称' prop='provider_name' :show-overflow-tooltip="true" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.provider_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label='订单状态' prop='order_status' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.order_status_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label='仓库' prop='warehouse_name' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label='采购总数' prop='purchase_num' align="left">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.purchase_num,0) }}</span>
                </template>
              </el-table-column>
              <el-table-column label='已入库数量' prop='stockin_num' align="left">
                <template slot-scope="scope">
                  <span>{{ number_format(scope.row.stockin_num,0)}}</span>
                </template>
              </el-table-column>
              <el-table-column label='总金额' prop='total_amount' align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.total_amount) }}</span>
                  <span class="grayGreen">{{ scope.row.currency_code}}</span>
                </template>
              </el-table-column>
              <el-table-column label='总金额(￥)' prop='total_amount_rmb' align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.total_amount_rmb) }}</span>
                </template>
              </el-table-column>
              <el-table-column label='采购部门' prop='dept' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.dept }}</span>
                </template>
              </el-table-column>
              <el-table-column label='建单员' prop='user_name' align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.user_name }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <pagination style="background:white" small v-show="total>0" :total="total" :pagerCount="5" layout="prev, pager, next,sizes " :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
          <Contextmenu ref="menu" :offsetY="-80">
            <div slot="menuList">
              <el-dropdown-item size="mini" disabled>
                <span>
                  为"
                  <span v-if="activeTableRow.tag==1" class="greenpre">{{activeTableRow.wdt_purchase_no}}</span>
                  <span v-else-if="activeTableRow.tag==2" class="bluepre">{{activeTableRow.wdt_purchase_no}}</span>
                  <span v-else-if="activeTableRow.tag==3" class="redpre">{{activeTableRow.wdt_purchase_no}}</span>
                  <span v-else>{{activeTableRow.wdt_purchase_no}}</span>"</span>
              </el-dropdown-item>
              <el-dropdown-item size="mini" @click.native="handleComplete(1,'single')">
                <span>
                  标记为预分摊完成</span>
              </el-dropdown-item>
              <el-dropdown-item size="mini" @click.native="handleComplete(2,'single')">
                <span>
                  标记为分摊完成</span>
              </el-dropdown-item>
              <el-dropdown-item size="mini" @click.native="handleComplete(3,'single')">
                <span class="grayRed">
                  强制完成(不可撤销)</span>
              </el-dropdown-item>
              <el-dropdown-item size="mini" @click.native="handleComplete(0,'single')">
                <span>
                  取消标记</span>
              </el-dropdown-item>
            </div>
          </Contextmenu>
        </el-drawer>
        <div style="width:245px;margin:0 10px 0 0">
          <div class="flex_between_center fz-m">
            <p>采购单列表</p>
            <p>
              <el-dropdown>
                <span class="el-dropdown-link">
                  {{listQuery.statusName}}
                  <i class="el-icon-arrow-down el-icon--right"></i>
                </span>
                <el-dropdown-menu slot="dropdown">
                  <el-dropdown-item v-for="(item,index) in statusList" :key="index" @click.native="chooseStatus(item)">{{item.name}}</el-dropdown-item>
                </el-dropdown-menu>
              </el-dropdown>
            </p>
          </div>
          <div class="filtrate">
            <div class="flex_between_start">
              <el-input placeholder="请输入采购单号" clearable v-trim v-model="listQuery.purchase_no" style="width:200px" @keyup.enter.native="handleFilter" @change="handleFilter"></el-input>
              <el-button icon="el-icon-arrow-right" size="mini" @click="handleOpenDrawer"></el-button>
            </div>
          </div>
          <div class="mg_10_0">
            <el-table ref="table1" v-loading="listLoading" :data="list" :row-key="getRowKeys" fit stripe highlight-current-row style="width: 100%" :height="height+50" header-cell-class-name="headerstyle2" @select="handleSelect1" @select-all="handleSelectAll1">
              <el-table-column type="selection" :reserve-selection="true" width="35">
              </el-table-column>
              <el-table-column label='采购单号' width="120" prop='wdt_purchase_no' align="left">
                <template slot-scope="scope">
                  <span v-if="scope.row.tag==1" class="greenpre" title="预分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else-if="scope.row.tag==2" class="bluepre" title="已分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else-if="scope.row.tag==3" class="redpre" title="已强制完成采购单">{{ scope.row.wdt_purchase_no }}</span>
                  <span v-else>{{ scope.row.wdt_purchase_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label='已分摊(￥)' width="70" prop='ori_total_share_amount_rmb' align="left">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.ori_total_share_amount_rmb) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </div>
          <pagination v-show="total>0" small :total="total" layout="prev, pager, next,sizes" :pagerCount="5" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        </div>
        <div style="padding:0 10px;flex-grow:1;width:80%;">
          <div>
            <div class="flex_between_center fz-m">
              <p>
                已选采购单列表
                <span class="bold">
                  (已选{{multilpeSelection.length}}/{{total}})</span>
              </p>
              <p class="mg_0">
                <el-button class="GreenBtn" v-if="multilpeSelection.length" size="mini" icon="el-icon-discount" round @click="handleComplete(1,'batch')">标记为预分摊完成</el-button>
                <el-button class="grayGreenBtn" v-if="multilpeSelection.length" icon="el-icon-edit" size="mini" round @click="handleComplete(2,'batch')">标记为分摊完成</el-button>
                <!-- <el-button class="grayRedBtn" v-if="multilpeSelection.length" icon="el-icon-edit" size="mini" round @click="handleComplete(3,'batch')">标记为强制完成</el-button> -->
                <el-button class="GreenBtn" icon="el-icon-edit" size="mini" round @click="handleAddFee()">新建费用</el-button>
                <i class="el-icon-close cp" style="font-size:16px;margin:0 0 0 20px" @click="handleCloseunapportionedList()"></i>
              </p>
            </div>
            <el-table ref="table2" :data="multilpeSelection" :row-key="getRowKeys2" fit stripe highlight-current-row style="width: 100%;" :row-class-name="tableRowClassName" :height="250" @header-contextmenu="openHeaderMenu" @header-dragend="handleDragent" header-cell-class-name="headerstyle2" @selection-change="handleSelectionChange2" @row-click="handleClickRow">
              <el-table-column type="selection" :reserve-selection="true" width="35">
              </el-table-column>
              <template v-for="(item,index) in field_conf.field_list">
                <el-table-column v-if="item.field_code=='wdt_purchase_no'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span v-if="scope.row.tag==1" class="greenpre" title="预分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                    <span v-else-if="scope.row.tag==2" class="bluepre" title="已分摊采购单">{{ scope.row.wdt_purchase_no }}</span>
                    <span v-else-if="scope.row.tag==3" class="redpre" title="已强制完成采购单">{{ scope.row.wdt_purchase_no }}</span>
                    <span v-else>{{ scope.row.wdt_purchase_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='purchase_num'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.purchase_num,0)}}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='stockin_num'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.stockin_num,0)}}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='total_amount'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.total_amount)}}</span>
                    <span class="grayGreen">{{ scope.row.purchase_currency_code }}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='total_amount_rmb'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.total_amount_rmb)}}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else-if="item.field_code=='ori_total_share_amount_rmb'"  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ amountFormat(scope.row.ori_total_share_amount_rmb)}}</span>
                  </template>
                </el-table-column>
                <el-table-column v-else  :fixed="item.freeze_type==''?false:item.freeze_type"  :label='item.field_name' :key="index" :prop='item.field_code' :align="item.text_align" :min-width="item.field_width?item.field_width:''">
                  <template slot-scope="scope">
                    <span>{{ scope.row[item.field_code]}}</span>
                  </template>
                </el-table-column>
              </template>
            </el-table>
          </div>
          <div class="mg10_0">
            <el-tabs v-trim v-model="activeName">
              <!-- 字段渲染 -->
              <el-tab-pane label="采购费用单" name="first">
                <el-table ref="tablecost" :data="list2" fit stripe highlight-current-row style="width: 100%;" :height="height-250" @row-contextmenu="openMenu1" @row-click="openMenu1" header-cell-class-name="headerstyle2">
                  <el-table-column label='提单号' prop='lading_bill_no' align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.lading_bill_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='供应商简称' prop='logistics_company' :show-overflow-tooltip="true" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.logistics_company }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='订单状态' prop='is_payed' align="center">
                    <template slot-scope="scope">
                      <el-tag type='warning' v-if="scope.row.is_payed=='A'">支付审核中</el-tag>
                      <el-tag type='primary' v-if="scope.row.is_payed=='N'">未申请</el-tag>
                      <el-tag type='primary' v-if="scope.row.is_payed=='P'">部分完成</el-tag>
                      <el-tag type='primary' v-if="scope.row.is_payed=='Y'">已完成</el-tag>
                    </template>
                  </el-table-column>
                  <el-table-column label='费用类型' prop='lading_fee_type' align="center">
                    <template slot-scope="scope">
                      <div class="feeDiv">
                        <span class="feeSpan" :style="{...feeSpan,'backgroundColor':colors[scope.row.lading_fee_type],'padding':'0px 10px'}">{{scope.row.lading_fee_type_name}}</span>
                      </div>
                    </template>
                  </el-table-column>
                  <el-table-column label='毛重(kg)' prop='weight' align="right">
                    <template slot-scope="scope">
                      <span class="bold">{{ amountFormat(scope.row.weight) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='预估金额' prop='rate_total_trans_fee' align="right">
                    <template slot-scope="scope">
                      <span class="bold">{{ amountFormat(scope.row.rate_total_trans_fee) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='实际金额' prop='actual_total_trans_fee' align="right">
                    <template slot-scope="scope">
                      <span class="bold">{{ amountFormat(scope.row.actual_total_trans_fee) }}</span>
                      <span class="grayGreen">{{ scope.row.currency_code}}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='汇率' prop='currency_rate' align="left">
                    <template slot-scope="scope">
                      <span class="bold">{{ scope.row.currency_rate }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='实际金额(￥)' prop='actual_total_trans_fee_rmb' align="right">
                    <template slot-scope="scope">
                      <span class="bold">{{ amountFormat(scope.row.actual_total_trans_fee_rmb) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='制单员' prop='create_user' align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.create_user }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label='制单日期' prop='create_time' align="left">
                    <template slot-scope="scope">
                      <span>{{ parseTime(scope.row.create_time) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-tab-pane>
            </el-tabs>
          </div>
          <HeaderContextmenu ref="headerMenu" :offsetY="-80" :offsetX="-260" :method="field_conf.function_method" @refresh="getHead"></HeaderContextmenu>
        </div>
      </div>
      <Contextmenu ref="menu1" :offsetY="-80">
        <div slot="menuList">

          <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleView(activeTableRow1)">
            <span>
              查看采购费用单</span>
          </el-dropdown-item>

        </div>
      </Contextmenu>
      <!-- 新建费用 -->
      <el-dialog class="unapportion_dialog" title="创建采购费用单" :visible.sync="dialogFormVisibleCreate" top="2vh" :append-to-body="true" width="1300px" :close-on-click-modal="false">
        <CreatePurchaseExpense :flag="1" :multilpeList="multilpeSelection1" @handleAddCencel="handleAddCencel" @updateList="updateList" @handleUseList="handleUseList"></CreatePurchaseExpense>
      </el-dialog>
      <Recombination ref="Recombination" width="1300" top="2vh" :iconFlag="false" :type="'lading_bill_tbl'" :id="objData.id" :isShowLog="true" :title="'查看采购费用单'">
        <div slot="body">
          <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
            <CreatePurchaseExpense :objData="objData" :flag="3" :isShowBtn="false"></CreatePurchaseExpense>
          </transition>
        </div>
      </Recombination>
    </div>
  </el-dialog>
</template>
<script>
import {
  GetPurchaseShareStatusDropDown,
  GetPurcahseList,
  SignPurchaseOrderStatus,
  GetPurcahseListToCostHead,
  GetCostOrderFromPurchaseOrder,
  CheckStatusForManualFinish,
  GetLadingBillById
} from "@/api/stockcontrol";
import { GetWarehouseList } from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, number_format } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import UploadFile from "@/components/UploadFile";
import Contextmenu from "@/components/Contextmenu";
import Log from "@/components/Log";
import HeaderContextmenu from "@/components/HeaderContextmenu";
import AdvancedSearch from "@/components/AdvancedSearch";
import SupplierTemplate from "../components/SupplierTemplate";
import CreatePurchaseExpense from "./CreatePurchaseExpense";
import Recombination from "@/components/Recombination";

export default {
  name: "UnapportionedList",
  components: {
    Pagination,
    Contextmenu,
    UploadFile,
    Log,
    AdvancedSearch,
    SupplierTemplate,
    HeaderContextmenu,
    CreatePurchaseExpense,
    Recombination
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      list: [], //采购单列表
      list2: [], //费用单列表
      total: 0,
      activeName: "first",
      direction: "ltr",
      drawer: false,
      unapportionedListDialog: false,
      multilpeSelection: [], //已选采购单
      multilpeSelection1: [], //todo 选择生成费用单
      field_conf: {},
      listQuery: {
        page_size: 50,
        page_no: 1
      }, //筛选项
      listLoading: false,
      keyIndex: "page_no,page_size,order_by,direction",
      statusList: [],
      warehouseList: [],
      activeTableRow: {},
      colors: [
        "#d08651",
        "#bc5d9d",
        "#6157c1",
        "#7691c9",
        "#a2cbcb",
        "#7e59b9"
      ],
      feeSpan: {
        color: "#fff",
        display: "inline-block",
        height: "20px",
        lineHeight: "20px",
        background: "#ccc",
        borderRadius: "100px"
      },
      activeTableRow1: {},
      objData: {},
      dialogFormVisibleCreate: false // 创建采购费用单
    };
  },
  mounted() {
    this.$refs.table1.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.table.bodyWrapper.scrollTop = this.$refs.table1.bodyWrapper.scrollTop;
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getHead();
  },
  methods: {
    // 获取未分摊费用列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (this.listQuery.time1 && this.listQuery.time1.length > 0) {
        listQuery.create_date_from = this.listQuery.time1[0];
        listQuery.create_date_to = this.listQuery.time1[0];
      } else {
        listQuery.create_date_from = "";
        listQuery.create_date_to = "";
      }
      if (this.listQuery.time2 && this.listQuery.time2.length > 0) {
        listQuery.pre_arrive_time_from = this.listQuery.time2[0];
        listQuery.pre_arrive_time_to = this.listQuery.time2[0];
      } else {
        listQuery.pre_arrive_time_from = "";
        listQuery.pre_arrive_time_to = "";
      }

      //  搜索
      GetPurcahseList(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
          this.listLoading = false;
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0;
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 获取下拉框
    getInfo() {
      // 获取状态下拉列表
      GetPurchaseShareStatusDropDown().then(res => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content;
          this.$set(this.listQuery, "status", res.data.res_content[1].code);
          this.$set(this.listQuery, "statusName", res.data.res_content[1].name);
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetWarehouseList().then(res => {
        if (res.data.res_status_code == 0) {
          this.warehouseList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    getHead() {
      //   获取已选采购单列表表头
      GetPurcahseListToCostHead().then(res => {
        if (res.data.res_status_code == 0) {
          this.field_conf = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    sortChange(data) {
      const { prop, order } = data;
      if (order == "descending") {
        this.listQuery.direction = "desc";
      } else if (order == "ascending") {
        this.listQuery.direction = "asc";
      } else {
        this.listQuery.direction = "";
      }
      this.listQuery.order_by = prop;
      this.getList();
    },
    handleFilter() {
      this.listQuery.page_no = 1;
      this.getList();
    },
    handleMounted() {
      this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
        this.$refs.table1.bodyWrapper.scrollTop = this.$refs.table.bodyWrapper.scrollTop;
        this.$refs.menu.closeMenu();
      });
      this.$refs.table.bodyWrapper.scrollTop = this.$refs.table1.bodyWrapper.scrollTop;
    },
    //  标记分摊完成，强制完成，取消标记，下一步
    handleComplete(i, type) {
      // i : 1 预分摊完成 2 分摊完成 3 强制完成 0 取消标记
      //   type :batch 批量修改 single 单条修改
      let purchase_order_list = [];
      if (type == "batch") {
        this.multilpeSelection.forEach(element => {
          purchase_order_list.push(element.wdt_purchase_no);
        });
      }
      if (type == "single") {
        purchase_order_list.push(this.activeTableRow.wdt_purchase_no);
      }
      if (type == "single" && i == 3) {
        CheckStatusForManualFinish({
          purchase_no: this.activeTableRow.wdt_purchase_no
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$confirm(res.data.res_content, "提示", {
              confirmButtonText: "确定",
              cancelButtonText: "我再想想",
              type: "warning"
            })
              .then(() => {
                this.handleSignStatus(purchase_order_list, i);
              })
              .catch(() => {});
          } else {
            this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      } else {
        this.handleSignStatus(purchase_order_list, i);
      }
    },
    handleSignStatus(purchase_order_list, i) {
      SignPurchaseOrderStatus({
        purchase_order_list: purchase_order_list,
        tag: i
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: "success",
            message: "标记完成"
          });
          this.getList();
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 新建费用单 调用组件方法
    handleAddFee() {
      this.dialogFormVisibleCreate = true;
    },
    // 获取费用单列表
    handleGetCostList(i, item) {
      let purchase_order_list = [];
      if (i == "single") {
        purchase_order_list.push(item.wdt_purchase_no);
      } else {
        this.multilpeSelection.forEach(element => {
          purchase_order_list.push(element.wdt_purchase_no);
        });
      }

      GetCostOrderFromPurchaseOrder({
        purchase_order_list: purchase_order_list
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.list2 = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 采购费用单右键
    handleView(row) {
      this.$refs.Recombination.handleOpenDialog();
      this.getDetail(row.lading_id, 0);
    },
    // 请求详情
    getDetail(id, offset) {
      const loading = this.$loading({
        lock: true,
        text: "加载中...",
        spinner: "el-icon-loading",
        background: "rgba(0, 0, 0, 0.7)"
      });
      GetLadingBillById({
        id,
        offset
      }).then(res => {
        loading.close();
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.objData = data; // 传入子组件
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 抽屉内单选
    handleSelect(val, row) {
      let oldVal = Object.assign([], this.multilpeSelection);
      let newVal = Object.assign([], val);
      if (oldVal.length < newVal.length) {
        this.$refs.table1.toggleRowSelection(row, true);
        this.$refs.table2.toggleRowSelection(row, true);
      } else if (oldVal.length > newVal.length) {
        this.$refs.table1.toggleRowSelection(row, false);
        this.$refs.table2.toggleRowSelection(row, false);
      }
      this.$nextTick(() => {
        this.multilpeSelection = val;
        if (!val.length) {
          if (this.$refs.table) this.$refs.table.clearSelection();
        }
        this.handleSelectionBind(this.multilpeSelection);
        //  选中 之后 展示 右边的列表 加载下面的费用单列表
        this.handleGetCostList();
      });
    },
    // 抽屉内全选
    handleSelectAll(val) {
      this.$nextTick(() => {
        this.multilpeSelection = val;
        this.handleSelectionBind1(this.multilpeSelection);

        if (val.length) {
          this.$refs.table2.toggleAllSelection();
        } else {
          this.$refs.table2.clearSelection();
        }
        //  选中 之后 展示 右边的列表 加载下面的费用单列表
        this.handleGetCostList();
      });
    },
    // 外部单选
    handleSelect1(val, row) {
      let oldVal = Object.assign([], this.multilpeSelection);
      let newVal = Object.assign([], val);
      if (oldVal.length < newVal.length) {
        if (this.$refs.table) {
          this.$refs.table.toggleRowSelection(row, true);
        }
        this.$refs.table2.toggleRowSelection(row, true);
      } else if (oldVal.length > newVal.length) {
        if (this.$refs.table) {
          this.$refs.table.toggleRowSelection(row, false);
        }
        this.$refs.table2.toggleRowSelection(row, false);
      }
      this.$nextTick(() => {
        this.multilpeSelection = val;
        if (!val.length) {
          if (this.$refs.table1) this.$refs.table1.clearSelection();
        }
        this.handleSelectionBind1(this.multilpeSelection);
        //  选中 之后 展示 右边的列表 加载下面的费用单列表
        this.handleGetCostList();
      });
    },
    // 抽屉内全选
    handleSelectAll1(val) {
      this.$nextTick(() => {
        this.multilpeSelection = val;
        this.handleSelectionBind(this.multilpeSelection);
        if (val.length) {
          this.$refs.table2.toggleAllSelection();
        } else {
          this.$refs.table2.clearSelection();
        }
        //  选中 之后 展示 右边的列表 加载下面的费用单列表
        this.handleGetCostList();
      });
    },
    // 绑定 check
    handleSelectionBind(val) {
      this.$refs.table2.doLayout();
      this.$nextTick(() => {
        if (val.length) {
          val.forEach(row => {
            if (this.$refs.table)
              this.$refs.table.toggleRowSelection(row, true);
          });
        } else {
          if (this.$refs.table) this.$refs.table.clearSelection();
        }
      });
    },
    handleSelectionBind1(val) {
      this.$refs.table2.doLayout();
      this.$nextTick(() => {
        if (val.length) {
          val.forEach(row => {
            if (this.$refs.table1)
              this.$refs.table1.toggleRowSelection(row, true);
          });
        } else {
          if (this.$refs.table1) this.$refs.table1.clearSelection();
        }
      });
    },
    // 选中单条
    handleClickRow(i) {
      let multilpeSelection = Object.assign([], this.multilpeSelection);
      if (i.active == 1) {
        // 选中取消
        multilpeSelection.forEach(element => {
          element.active = 0;
        });
        this.handleGetCostList();
      } else {
        // 选中切换
        multilpeSelection.forEach(element => {
          if (i.wdt_purchase_no == element.wdt_purchase_no) {
            element.active = 1;
          } else {
            element.active = 0;
          }
        });
        this.handleGetCostList("single", i);
      }
      this.multilpeSelection = multilpeSelection;
    },
    handleSelectionChange2(val) {
      this.$nextTick(() => {
        this.multilpeSelection1 = val;
        if (val.length) {
          val.forEach(row => {
            if (this.$refs.table2)
              this.$refs.table2.toggleRowSelection(row, true);
          });
        } else {
          if (this.$refs.table2) this.$refs.table2.clearSelection();
        }
      });
    },
    // 右键打开菜单栏
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    openMenu1(row, column, event) {
      this.$refs.menu1.openMenu(row, column, event);
      this.activeTableRow1 = row;
    },
    // 关闭抽屉
    handleClose() {
      this.drawer = false;
      this.handleSelectionBind1(this.multilpeSelection);
    },
    // 打开采购费用单
    handleOpenDialog() {
      this.unapportionedListDialog = true;
    },
    handleCloseunapportionedList() {
      this.unapportionedListDialog = false;
      this.$parent.handleCloseunapportioned();
    },
    handleOpenDrawer() {
      this.drawer = true;
      this.handleSelectionBind(this.multilpeSelection);
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event);
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event);
    },
    chooseStatus(item) {
      this.$set(this.listQuery, "status", item.code);
      this.$set(this.listQuery, "statusName", item.name);
      this.handleFilter();
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.active == 1) {
        return "warning-row";
      }
      return "";
    },
    // 新建取消按钮
    handleAddCencel(val) {
      this.dialogFormVisibleCreate = val;
    },
    //!!!!更新list
    updateList(i) {
      i.list.pop();
      // i.type "delete"/"add"
      let multilpeSelection = [];
      let multilpeSelection1 = [];
      this.multilpeSelection.forEach(element => {
        multilpeSelection.push(element.wdt_purchase_no);
      });
      this.multilpeSelection1.forEach(element => {
        multilpeSelection1.push(element.wdt_purchase_no);
      });
      if (i.type == "add") {
        // 如果是新增的行，要在multilpeSelection新增数据，并且选中
        // 获取list比对multilpeSelection

        this.$nextTick(() => {
          i.list.forEach(element => {
            // 没有选中
            if (multilpeSelection.indexOf(element.wdt_purchase_no) < 0) {
              // 渲染 this.multilpeSelection 和 this.multilpeSelection1

              let listcopy = [];
              this.list.forEach((a, b) => {
                if (element.wdt_purchase_no.indexOf("CG") > -1) {
                  listcopy.push(a.wdt_purchase_no);
                }
              });
              if (listcopy.indexOf(element.wdt_purchase_no) > -1) {
                
                let multilpeSelectioncopy = Object.assign(
                  [],
                  this.multilpeSelection
                );
                multilpeSelectioncopy.push(this.list[listcopy.indexOf(element.wdt_purchase_no)]);
                this.handleSelect1(multilpeSelectioncopy, this.list[listcopy.indexOf(element.wdt_purchase_no)]);
              } else {
                this.$refs.table1.toggleRowSelection(element, true);
              }
            } else if (
              multilpeSelection.indexOf(element.wdt_purchase_no) > -1 &&
              multilpeSelection1.indexOf(element.wdt_purchase_no) < 0
            ) {
              // 已经选择采购单渲染
              this.$refs.table2.toggleRowSelection(
                this.$refs.table2.data[
                  multilpeSelection.indexOf(element.wdt_purchase_no)
                ],
                true
              );
            }
          });
        });
      } else if (i.type == "delete") {
        // 如果是删除的行，要在multilpeSelection1去掉一条
        let multilpeSelection1 = [];
        i.list.forEach(element => {
          multilpeSelection1.push(element);
        });
        this.multilpeSelection1 = multilpeSelection1;
        this.handleEmptyTable2();
        this.handleSelectionChange2(this.multilpeSelection1, true);
      }
    },
    // 保存成功之后回调，更新分摊金额
    handleUseList(item) {
      item.forEach(element => {
        this.multilpeSelection.forEach(a => {
          if (a.wdt_purchase_no == element.wdt_purchase_no) {
            this.$set(
              a,
              "total_share_amount_rmb",
              element.total_share_amount_rmb
            );
          }
        });
        this.list.forEach(a => {
          if (a.wdt_purchase_no == element.wdt_purchase_no) {
            this.$set(
              a,
              "total_share_amount_rmb",
              element.total_share_amount_rmb
            );
          }
        });
      });
      this.handleGetCostList();
      this.$emit("handleUseList");
    },
    handleEmptyTable() {
      if (this.$refs.table) this.$refs.table.clearSelection();
    },
    handleEmptyTable1() {
      if (this.$refs.table1) this.$refs.table1.clearSelection();
    },
    handleEmptyTable2() {
      this.$refs.table2.clearSelection();
    },
    getRowKeys(row) {
      return row.wdt_purchase_no;
    },
    getRowKeys1(row) {
      return row.wdt_purchase_no;
    },
    getRowKeys2(row) {
      return row.wdt_purchase_no;
    },
    clearQuery() {
      this.$refs["searchForm"].resetFields();
    },
    amountFormat,
    number_format,
    parseTime
  },
  watch: {
    listQuery: {
      handler: function(newValue, oldValue) {
        if (newValue.logistics_company_cust_id) {
          this.handleFilter();
        }
      },
      deep: true
    }
  }
};
//{"search":[{"type":"select","placeholder":"公司主体","model":"us_company","dataname":"","func":"GetBaseDataByCodetype","label":"name","value":"value","format":"","data":"us_company_list"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"input","placeholder":"采购单状态","model":"order_status"},{"type":"input","placeholder":"货款发票状态","model":"invoice_status"},{"type":"input","placeholder":"供应商名称","model":"provider_name"},{"type":"select","placeholder":"仓库名称","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"建单人","model":"create_user_name"},{"type":"datepicker","placeholder":"建单时间","model":"create_time_yyyymmdd"}],"button":{"add":true,"delete":false,"edit":true},"table":[{"label":"原始单号","prop":"purchase_no","type":"text","content":"purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"原始单号","placeholder":"原始单号","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"公司主体","prop":"us_company","type":"text","content":"us_company","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"公司主体","placeholder":"公司主体","model":"us_company","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"旺店通采购单号","prop":"purchase_no","type":"text","content":"purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"供应商名称","prop":"provider_name","type":"text","content":"provider_name","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"供应商名称","placeholder":"供应商名称","model":"provider_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单状态","prop":"order_status","type":"tag","content":"order_status","is_edit":false,"enum":[{"status_code":"1","status":"编辑中","type":"primary"},{"type":"info","status_code":"-1","status":"已取消"},{"type":"primary","status_code":"2","status":"审核中"},{"type":"success","status_code":"3","status":"待推送"},{"type":"danger","status_code":"-1","status":"审核驳回"},{"type":"danger","status_code":"-3","status":"推送失败"},{"type":"primary","status_code":"4","status":"待收货"},{"type":"primary","status_code":"5","status":"部分到货"},{"type":"primary","status_code":"6","status":"待结算"},{"type":"primary","status_code":"7","status":"部分到货待结算"},{"type":"primary","status_code":"8","status":"待财审"},{"type":"danger","status_code":"9","status":"付款审核驳回"},{"type":"success","status_code":"10","status":"已完成"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"仓库名称","prop":"warehouse_name","type":"text","content":"warehouse_name","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"仓库名称","placeholder":"仓库名称","model":"warehouse_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"重量(kg)","prop":"weight","type":"text","content":"weight","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"件数（pcs）","prop":"num","type":"text","content":"num","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"币种","prop":"currency_code","type":"text","content":"currency_code","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"币种","placeholder":"币种","model":"currency_code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款金额","prop":"total_amount","type":"text","content":"total_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购总额(RMB)","prop":"total_amount_rmb","type":"text","content":"total_amount_rmb","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"Credit金额","prop":"credit_amount","type":"text","content":"credit_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款未支付金额","prop":"goods_unpayed_amount","type":"text","content":"goods_unpayed_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款应付日期","prop":"expect_goods_pay_date","type":"time","content":"expect_goods_pay_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"invoice日期","prop":"invoice_date","type":"time","content":"invoice_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款支付日期","prop":"goods_payed_date","type":"time","content":"goods_payed_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款单","prop":"payment_no","type":"text","content":"payment_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款单已付","prop":"audit_amount","type":"text","content":"audit_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"提单号","prop":"lading_bill_no","type":"text","content":"lading_bill_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购备注","prop":"remark","type":"text","content":"remark","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单人","prop":"create_user_name","type":"text","content":"create_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单时间","prop":"create_time_yyyymmdd","type":"text","content":"create_time_yyyymmdd","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"修改人\t","prop":"update_user_name","type":"text","content":"update_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"修改时间\t","prop":"update_time_yyyymmdd","type":"text","content":"update_time_yyyymmdd","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"公司主体","placeholder":"公司主体","model":"us_company","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"供应商名称","placeholder":"供应商名称","model":"provider_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"仓库名称","placeholder":"仓库名称","model":"warehouse_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"币种","placeholder":"币种","model":"currency_code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"purchaseList","file":"stockcontrol","pagesize":"50","port":"GetPurchaseOrderList","saveport":"CreatePurchaseOrder","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

<style lang="scss" scoped>
.UnapportionedListDialog {
  .el-dialog__header {
    padding: 0;
  }
  .el-dialog__body {
    padding: 0;
  }
  .el-table .sort-caret.descending {
    border-top-color: #d0d0d0;
  }
  .el-table .sort-caret.ascending {
    border-bottom-color: #d0d0d0;
  }
  .el-table {
    border: 1px solid #e0e0e0;
  }
  .el-table__row--striped {
    background-color: #ffffff;
  }
  .el-table--striped .el-table__body tr.el-table__row--striped td {
    background: #ffffff;
  }
  .el-table tr {
    background-color: #f3f3f3;
  }
  .el-table tr .el-table__body tr.el-table__row--striped td {
    background: #f3f3f3;
  }
  .pagination-container {
    background-color: #f9f9f9;
    padding: 0 !important;
    .el-pagination {
      padding: 0 !important;
    }
    li {
      margin: 0;
    }
    .el-pagination.is-background.el-pagination--small .btn-prev,
    .el-pagination.is-background.el-pagination--small .btn-next,
    .el-pagination.is-background.el-pagination--small .el-pager li {
      margin: 0;
      border: 1px solid #eee;
    }
    .el-pagination .el-select .el-input {
      width: 60px;
      margin: 0;
    }
    .el-pagination .el-select .el-input .el-input__inner {
      padding: 0;
      border-radius: 3px;
      line-height: 20px;
      height: 20px;
    }
    .el-pagination .el-select .el-input__suffix {
      display: none;
    }
  }
  .el-table .warning-row td {
    background-color: #f9deda !important;
  }
}
.UnapportionedListdrawer {
  .el-drawer__header {
    margin: 0;
    padding: 0;
    padding-bottom: 0;
  }
  .el-drawer__body {
    padding: 10px;
  }
}
.selectFee1 >>> .el-input__inner {
  color: #fff;
  background: #d08651;
}
.selectFee2 >>> .el-input__inner {
  color: #fff;
  background: #bc5d9d;
}
.selectFee3 >>> .el-input__inner {
  color: #fff;
  background: #6157c1;
}
.selectFee4 >>> .el-input__inner {
  color: #fff;
  background: #7691c9;
}
.selectFee5 >>> .el-input__inner {
  color: #fff;
  background: #a2cbcb;
}
.selectFee6 >>> .el-input__inner {
  color: #fff;
  background: #7e59b9;
}
.feeSpan {
  padding: 0 10px;
}
.unapportion_dialog .el-dialog__body {
  padding: 0 20px 10px 20px;
}
.unapportion_dialog .el-form-item {
  margin-bottom: 14px;
}
</style>


