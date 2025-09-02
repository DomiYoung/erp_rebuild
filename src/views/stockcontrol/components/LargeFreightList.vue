<template>
  <div>
    <div class="filter-container">
      <el-input placeholder='承运商' v-trim v-model='listQuery.logistics_company' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model='listQuery.warehouse_no' clearable filterable placeholder='仓库' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
        </el-option>
      </el-select>
      <el-input placeholder='提单号' v-trim v-model='listQuery.lading_bill_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <div class="dateStatus">
          <el-select v-trim v-model='listQuery.request_order_type' style="width:140px;font-size:14px;font-weight:700;" class="filter-item">
            <el-option v-for="item in requestOrderList" :key="item.value" :label="item.label" :value="item.value">
            </el-option>
          </el-select>
      </div> -->
      <div class="dateStatus">
        <el-input placeholder='请输入单号' v-trim v-model='listQuery.purchase_no' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      </div>
      <el-select v-trim v-model='listQuery.is_payed' clearable filterable placeholder='运费支付状态' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_payed" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <el-input placeholder='运费占比超出（10%）' v-trim v-model='listQuery.transport_rate' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='出发地' v-trim v-model='listQuery.start_place' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input placeholder='目的地' v-trim v-model='listQuery.arrival_place' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <div class="dateStatus">
        <span style="vertical-align: super;">应付月份：</span>
        <el-date-picker v-trim v-model="listQuery.payable_month_from" type="monthrange" unlink-panels value-format="yyyy-MM" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="应付月份始" end-placeholder="应付月份止"> </el-date-picker>
      </div>
      <div class="dateStatus">
        <span style="vertical-align: super;">出发日期范围：</span>
        <el-date-picker v-trim v-model="listQuery.start_date_from" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="出发日期始" end-placeholder="出发日期止"> </el-date-picker>
      </div>
      <div class="dateStatus">
        <span style="vertical-align: super;">到达日期范围：</span>
        <el-date-picker v-trim v-model="listQuery.arrival_date_from" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="到达日期始" end-placeholder="到达日期止"> </el-date-picker>
      </div>
      <div class="dateStatus">
        <span style="vertical-align: super;">创建时间：</span>
        <el-date-picker v-trim v-model="listQuery.create_time_start" type="daterange" unlink-panels value-format="yyyy-MM-dd" range-separator="至" style="width: 380px;vertical-align: middle;
        margin-bottom: 10px;" start-placeholder="创建时间始" end-placeholder="创建时间止"> </el-date-picker>
      </div>
      <el-select v-trim v-model='listQuery.create_user_id' clearable filterable placeholder='创建人' style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in create_user_nameList" :key="item.create_user_id" :label="item.create_user_name" :value="item.create_user_id">
        </el-option>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves class="filter-item" :disabled="multipleSelection.length>0?false:true" type="success" icon="el-icon-wallet" @click="handleApply">钉钉/飞书申请付款</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table v-loading="listLoading" :key="tableKey" ref="table" :data="list" border fit stripe highlight-current-row @selection-change="handleSelectionChange" @row-contextmenu="openMenu" @row-click="openMenu" @sort-change="sortChange" style="width: 100%;" :height="height" header-cell-class-name="headerstyle">
      <el-table-column fixed label='选择' type="selection" width="65">
      </el-table-column>
      <el-table-column label='承运商' sortable="custom" prop='logistics_company' width="140" fixed align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.logistics_company}}</span>
        </template>
      </el-table-column>
      <el-table-column label='提单号' sortable="custom" prop='lading_bill_no' width="160" fixed align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.lading_bill_no}}</span><br/>
          <el-popover placement="right" width="900" trigger="click" @show="getPurchaselist(scope.row.id)">
            <div style="max-height:200px;overflow-y:auto">
              <el-table :data="detail_list">
                <el-table-column width="150" property="purchase_no" label="ERP采购单号" />
                <el-table-column width="150" property="wdt_purchase_no" label="旺店通采购单号" />
                <el-table-column width="150" property="stockin_no" label="入库单号" />
                <el-table-column width="150" property="allocate_no" label="调拨单号" />
                <el-table-column width="100" property="share_amount" label="分摊金额" />
                <el-table-column width="100" property="goods_name" label="推送NC状态">
                  <template slot-scope="scope">
                    <el-tag type='primary' v-if="scope.row.nc_push_status==0">待处理</el-tag>
                    <el-tag type='info' v-if="scope.row.nc_push_status==5">已取消</el-tag>
                    <el-tag type='danger' v-if="scope.row.nc_push_status==9">准备数据失败</el-tag>
                    <el-tag type='success' v-if="scope.row.nc_push_status==10">准备数据成功</el-tag>
                    <el-tag type='danger' v-if="scope.row.nc_push_status==19">推送失败</el-tag>
                    <el-tag type='success' v-if="scope.row.nc_push_status==20">推送成功</el-tag>
                  </template>
                </el-table-column>
              </el-table>
            </div>
            <span slot="reference">
              <i class="el-icon-zoom-in" style="color:#42b983;font-size:14px">关联采购入库单</i>
            </span>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label='毛重（kg）' sortable="custom" prop='weight' width="100" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.weight}}</span>
        </template>
      </el-table-column>
      <el-table-column label='仓库' sortable="custom" prop='warehouse_name' width="220" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name}}</span>
        </template>
      </el-table-column>
      <el-table-column label='预估金额（原币）' sortable="custom" prop='rate_total_trans_fee' width="150" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.rate_total_trans_fee)}}</span>
          <el-tag type='primary'>{{scope.row.currency_code}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='实际金额（原币）' sortable="custom" prop='actual_total_trans_fee' width="150" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.actual_total_trans_fee)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='汇率' sortable="custom" prop='currency_rate' width="80" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_rate}}</span>
        </template>
      </el-table-column>
      <el-table-column label='运费RMB' sortable="custom" prop='cost_amount' width="130" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.cost_amount)}}</span>
        </template>
      </el-table-column>
      <el-table-column label='运费占比' sortable="custom" :render-header="renderHeaderRate" prop='transport_rate' width="120" align="right">
        <template slot-scope="scope">
          <span>{{ (scope.row.transport_rate*100).toFixed(2)}}%</span>
        </template>
      </el-table-column>
      <el-table-column label='运费支付状态' sortable="custom" prop='is_payed' width="160" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.payment_no}}</span> <br/>
          <el-tag type='primary' v-if="scope.row.is_payed=='N'">未支付</el-tag>
          <el-tag type='success' v-if="scope.row.is_payed=='Y'">已支付</el-tag>
          <el-tag type='primary' v-if="scope.row.is_payed=='A'">支付审核中</el-tag>
          <el-tag type='primary' v-if="scope.row.is_payed=='R'">审核驳回</el-tag>
        </template>
      </el-table-column>
      <el-table-column label='发票状态' sortable="custom" prop='invoice_status' width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_status}}</span>
        </template>
      </el-table-column>
      <el-table-column label='应付月份' sortable="custom" prop='payable_month' width="100" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.payable_month}}</span>
        </template>
      </el-table-column>
      <el-table-column label='出发地->目的地' sortable="custom" prop='start_place' width="240" align="center">
        <template slot-scope="scope">
          <div class="startPlace">
            <div>
              <span class="startDate">{{scope.row.start_date}}</span><br/>
              <span class="startP">{{scope.row.start_place}}</span>
            </div>
          </div>
          <!-- 图标 -->
          <div class="saImg">
            <div>
              <div>
                <el-tag type='primary' v-if="scope.row.transport_type=='air'">空运</el-tag>
                <el-tag type='primary' v-if="scope.row.transport_type=='ship'">海运</el-tag>
                <el-tag type='primary' v-if="scope.row.transport_type=='land'">快递</el-tag>
                <div>
                  -------
                </div>
              </div>

            </div>
          </div>
          <div class="endPlace">
            <div>
              <span class="startDate">{{scope.row.arrival_date}}</span><br/>
              <span class="startP">{{scope.row.arrival_place}}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label='备注' sortable="custom" prop='remark' min-width="200" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark}}</span>
        </template>
      </el-table-column>
      <el-table-column label='创建人' sortable="custom" prop='create_user_name' width="140" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span><br />
          <span>{{ scope.row.create_time_yyyymmdd}}</span>
        </template>
      </el-table-column>
      <el-table-column label='更新人' sortable="custom" prop='update_user_name' width="140" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name}}</span><br />
          <span>{{ scope.row.update_time_yyyymmdd}}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offsetY="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-close" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log showType="text" type="lading_bill_tbl" :id="activeTableRow.id" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" top="0vh" :append-to-body="true" width="80%" :close-on-click-modal="false">
      <el-form :model="formdata" :rules="rules" ref="ruleForm" label-width="150px" class="demo-ruleForm">
        <el-row>
          <el-divider content-position="left">国际运费基础信息</el-divider>
          <el-row>
            <el-col :span="6">
              <el-form-item label='提单号' prop='lading_bill_no'>
                <el-input placeholder='请输入提单号' v-trim v-model='formdata.lading_bill_no'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='承运商' prop='logistics_company_cust_id'>
                <el-select v-trim v-model='formdata.logistics_company_cust_id' style="width:100%;" clearable filterable placeholder='请选择承运商'>
                  <el-option v-for="item in logistics_company" :key="item.id" :label="item.short_name" :value="item.id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='应付月份' prop='payable_month'>
                <el-date-picker type="month" placeholder='请选择应付月份' v-trim v-model='formdata.payable_month' value-format="yyyy-MM" style="width: 100%;"></el-date-picker>
              </el-form-item>
            </el-col>
            <!-- <el-col :span="6">
                <el-form-item label='仓库' prop='warehouse_no'>
                  <el-select v-trim v-model='formdata.warehouse_no' clearable filterable placeholder='请选择仓库' style="width:100%;">
                    <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                    </el-option>
                  </el-select>
                </el-form-item>
            </el-col> -->
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label='总毛重(kg)' prop='weight'>
                <el-input @keyup.native="handleKeyUp($event)" placeholder='请输入总毛重' v-trim v-model='formdata.weight'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='运输方式' prop='transport_type'>
                <el-select v-trim v-model='formdata.transport_type' style="width:100%;" clearable filterable placeholder='请选择运输方式'>
                  <el-option v-for="item in transport_type" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='出发地' prop='start_place'>
                <el-input placeholder='请输入出发地' v-trim v-model='formdata.start_place'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='目的地' prop='arrival_place'>
                <el-input placeholder='请输入目的地' v-trim v-model='formdata.arrival_place'></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label='出发日期' prop='start_date'>
                <el-date-picker type="date" placeholder='请选择出发日期' v-trim v-model='formdata.start_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='预计到达日期' prop='arrival_date'>
                <el-date-picker type="date" placeholder='请选择预计到达日期' v-trim v-model='formdata.arrival_date' value-format="yyyy-MM-dd" style="width: 100%;"></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='运费占比' prop='transport_rate'>
                <span style="width:9%;">
                  <el-tooltip content="运费占比=运费RMB/（入库单RMB+调拨单RMB）" placement="top" effect="light">
                    <i class="el-icon-info"></i>
                  </el-tooltip>
                </span>
                <el-input placeholder='自动计算运费占比' style="width:91%;" disabled v-trim v-model='formdata.transport_rate'></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-col :span="6">
              <el-form-item label='币种' prop='currency_code'>
                <el-select v-trim v-model='formdata.currency_code' style="width:100%;" clearable filterable placeholder='请选择币种' @change="getCurrencyRate">
                  <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='汇率' prop='currency_rate'>
                <span style="width:9%;">
                  <el-tooltip content="汇率默认为财务汇率，用于推送旺店通使用，可修改" placement="top" effect="light">
                    <i class="el-icon-info"></i>
                  </el-tooltip>
                </span>
                <el-input @blur="handleCalcRateFee" placeholder='请输入运费的汇率' style="width:91%;" v-trim v-model='formdata.currency_rate'></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <!-- <el-row>
            <el-col :span="6">
              <el-form-item label='有无费用项' prop='fee_detail_flag'>
                <el-radio-group v-trim v-model="formdata.fee_detail_flag" :disabled="nc_push_status == 20">
                  <el-radio :label="0">无</el-radio>
                  <el-radio :label="1">有</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col> 
          </el-row> -->
          <el-row>
            <el-col :span="6">
              <el-form-item label='预估金额（原币）' prop='rate_total_trans_fee'>
                <el-input @blur="handleCalcRateFee" placeholder='请输入预估金额' :disabled="nc_push_status == 20" v-trim v-model='formdata.rate_total_trans_fee'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='实际金额（原币）' prop='actual_total_trans_fee'>
                <el-input placeholder='请输入实际金额' :disabled="nc_push_status == 20 && Number(editacFlag) > 0" v-trim v-model='formdata.actual_total_trans_fee'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label='预估金额(RMB)' prop='cost_amount'>
                <el-input placeholder='根据币种、汇率、原币自动计算' disabled v-trim v-model='formdata.cost_amount'></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label='备注' prop='remark'>
                <el-input :rows="3" placeholder='请输入备注' type="textarea" v-trim v-model='formdata.remark'></el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <!-- 文件resource_1  -->
            <el-col :span="24">
              <el-form-item label='上传费用明细' prop='resource_1'>
                <UploadFile :files="formdata.resource_1" :filenames="formdata.resource_1_name" id="logo" :maxFiles="9999" @changeFileName="changeFileNameF" :disabled='true' @changeFile="changeCompact"></UploadFile>
              </el-form-item>
            </el-col>
          </el-row>
        </el-row>
        <!-- <el-row v-if="formdata.fee_detail_flag == 1">
          <el-divider content-position="left">费用项</el-divider>
          <el-row>
              <el-form-item label=''>
                <el-button style="margin-bottom:10px;" type="primary" icon="plus" :disabled="nc_push_status == 20" @click="addExpense">增加费用项</el-button>
                <el-table :key="5" ref="fee_detail_list" :data="formdata.fee_detail_list" border fit stripe highlight-current-row :height="220" style="width:1000px" :header-cell-class-name="must">
                  <el-table-column label='操作' width="120" align="center">
                    <template slot-scope="scope">
                      <el-button v-if="scope.$index != 0" type="danger" size="mini" :disabled="nc_push_status == 20" plain @click="deleteExpense(scope.$index,scope.row)">删除</el-button>
                    </template>
                  </el-table-column>
                  <el-table-column label='费用项' prop='fee_type'  align="center">
                    <template slot-scope="scope">
                      <el-select v-trim v-model='scope.row.fee_type' style="width:100%;" :disabled="nc_push_status == 20" @change="handleChangeFeeType($event,scope.row)" clearable filterable placeholder='请选择费用项'>
                        <el-option v-for="item in fee_typeList" :key="item.value" :label="item.name" :value="item.value">
                        </el-option>
                      </el-select>
                    </template>
                  </el-table-column>
                  <el-table-column label='金额（原币）' prop='rate_amount' align="center">
                    <template slot-scope="scope">
                      <el-input placeholder='请输入金额' :disabled="nc_push_status == 20" v-trim v-model='scope.row.rate_amount' @change="handleRateamount"></el-input>
                    </template>
                  </el-table-column>
                </el-table>
            </el-form-item>
          </el-row> -->
        <!-- </el-row> -->
        <el-divider content-position="left">分摊规则</el-divider>
        <el-row>
          <el-col :span="24">
            <el-form-item label='分摊规则' prop='share_type'>
              <div>
                <el-radio-group v-trim v-model="formdata.share_type" @change="handmleChangeShareType">
                  <el-radio-button :label="1">数量</el-radio-button>
                  <el-radio-button :label="0">毛重</el-radio-button>
                </el-radio-group>

              </div>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label='单号'>
              <el-input v-trim v-model="addPurchaseNo" placeholder="输入采购单号" clearable style="width:200px"></el-input>
              <el-button type="primary" :disabled="addPurchaseNo?false:true" icon="plus" @click="addPurchase">新增</el-button>
              <el-button type="success" style="float:right;margin:0 15px 0 0" size="mini" round @click="calculateAmount">
                <svg-icon style="margin:0 10px 0 0" icon-class="calculate" />计算分摊
                <el-tooltip class="item" effect="dark" content="数据更新时，可点击该按钮查看最新分摊" placement="top-start">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </el-button>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-form-item label=''>
            <el-table :key="2" ref="related_list" :data="formdata.related_list" border show-summary :class="[(type=='create'&&formdata.share_type==1)?'relatedAddClass':'relatedEditClass']" :summary-method="getSummaries" fit stripe highlight-current-row :height="220" :style="{width:formdata.share_type==1 ? '1320px':'1160px'}" header-cell-class-name="headerstyle">
              <el-table-column label='操作' align="center" width="70">
                <template slot-scope="scope">
                  <el-button type="danger" size="mini" plain @click="deletePurchase(scope.$index,scope.row)">删除</el-button>
                </template>
              </el-table-column>
              <el-table-column label='辅助系统采购单号' prop='purchase_no' width="160" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.purchase_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='旺店通采购单号' prop='wdt_purchase_no' width="138" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.wdt_purchase_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='入库单号' prop='stockin_no' width="160" align="center" :render-header="renderHeader">
                <template slot-scope="scope">
                  <el-select :disabled="scope.row.purchase_no == null || scope.row.purchase_no == ''" @change='handleChangeOrderType($event,scope.row)' v-trim v-model='scope.row.stockin_no' style="width:100%;" clearable filterable placeholder='入库单号'>
                    <el-option v-for="item in scope.row.stockin_list" :key="item" :label="item" :value="item">
                    </el-option>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label='调拨单号' prop='allocate_no' width="140" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.allocate_no}}</span>
                </template>
              </el-table-column>
              <el-table-column label='采购单/入库单/调拨单数量' v-if="formdata.share_type==1?true:false" prop='instock_count' width="160" align="center">
                <template slot-scope="scope">
                  <span>{{ scope.row.instock_count}}</span>
                </template>
              </el-table-column>
              <el-table-column v-if="formdata.share_type==0?true:false" label='编辑分摊毛重(kg)' prop='share_weight' width="140" align="center">
                <template slot-scope="scope">
                  <el-input @keyup.native="handleKeyUp($event)" v-trim v-model="scope.row.share_weight"></el-input>
                </template>
              </el-table-column>
              <el-table-column label='编辑分摊数量' v-if="formdata.share_type==1?true:false" prop='share_count' width="140" align="center">
                <template slot-scope="scope">
                  <!-- 如果入库单数量没有禁用 -->
                  <el-input :disabled="!scope.row.instock_count" v-trim v-model="scope.row.share_count"></el-input>
                </template>
              </el-table-column>
              <el-table-column label='最新分摊金额' prop='share_amount' width="120" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.share_amount}}</span>
                </template>
              </el-table-column>
              <el-table-column label='已推送NC金额' :render-header="renderHeaderNC" prop='nc_push_amount' width="120" align="center">
                <template slot-scope="scope">
                  <span>{{scope.row.nc_push_amount}}</span>
                </template>
              </el-table-column>
              <el-table-column label='推送NC状态' prop='nc_push_status' width="110" align="center">
                <template slot-scope="scope">
                  <el-tag type='primary' v-if="scope.row.nc_push_status==0">待处理</el-tag>
                  <el-tag type='info' v-if="scope.row.nc_push_status==5">已取消</el-tag>
                  <el-tag type='danger' v-if="scope.row.nc_push_status==9">准备数据失败</el-tag>
                  <el-tag type='success' v-if="scope.row.nc_push_status==10">准备数据成功</el-tag>
                  <el-tag type='danger' v-if="scope.row.nc_push_status==19">推送失败</el-tag>
                  <el-tag type='success' v-if="scope.row.nc_push_status==20">推送成功</el-tag>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('ruleForm')">分摊并提交</el-button>
      </div>
    </el-dialog>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 付款申请 -->
    <PayApplyLS :openPayApply="openPayApply" @closePayApply="closePayApply" :freightFlag="'large'" :payment_type="'4'" :business_nos='business_nos'></PayApplyLS>
  </div>
</template>
<script>
import {
  GetLadingBillList,
  SaveLadingBill,
  LadingRelatedPurchaseList,
  GetPurchaseInfo,
  ShareLogisticsFee2Purchase,
  LadingBillDetail,
  DeleteLadingBill, // 删除
  GetOrderCountByRequestType, // 如果是调拨单数量请求
  GetLadingBillListExport, // 导出
  GetLadingBillCreateUserList, // 创建人下拉
} from "@/api/stockcontrol";
import {
  GetWarehouseList,
  GetBaseDataByCodetype,
  GetLogisticsCompanyList,
  GetCurrencyFinanceRate,
  GetStockinOrderByPurchaseNo // 根据采购单号获取入库单号
} from "@/api/common";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat } from "@/utils/index";
import Pagination from "@/components/Pagination"; // Secondary package based on el-pagination
import Contextmenu from "@/components/Contextmenu";
import UploadFile from "@/components/UploadFile";
import Log from "@/components/Log";
import PayApplyLS from "./PayApplyLS";
export default {
  name: "purchaseOrderFreightManagement",
  components: { Pagination, Contextmenu, Log, UploadFile, PayApplyLS },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      business_nos: "", // 拼接运费id
      multipleSelection: [], // 多选按钮
      tableKey: 0,
      total: 0,
      listLoading: true, //加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: "",
        direction: "",
        lading_fee_type: 0,
        request_order_type: 0,
        create_user_id:"",
      }, //搜索条件
      list: [],
      activeTableRow: {},
      type: "create",
      dialogFormVisible: false,
      formdata: {
        related_list: [],
        share_type: 0
        // fee_detail_list:[], // 增加费用项
      },
      fee_typeList: [], // 费用项
      rules: {
        warehouse_no: [
          { required: true, message: "请选择仓库", trigger: "change" }
        ],
        department_code: [
          { required: true, message: "请选择所在部门", trigger: "change" }
        ],
        // currency_rate: [
        //   { required: true, message: "请填写运费的汇率", trigger: "change" }
        // ],
        logistics_company_cust_id: [
          { required: true, message: "请填写承运商", trigger: "change" }
        ],
        start_date: [
          { required: true, message: "请填写出发日期", trigger: "change" }
        ],
        start_place: [
          { required: true, message: "请填写出发地", trigger: "change" }
        ],
        transport_type: [
          { required: true, message: "请填写运输方式", trigger: "change" }
        ],
        total_purchase_amount: [
          { required: true, message: "请填写采购单总额", trigger: "change" }
        ],
        transport_rate: [
          { required: true, message: "请填写运费占比", trigger: "change" }
        ],
        cost_amount: [
          {
            required: true,
            message: "根据币种、汇率、原币自动计算",
            trigger: "change"
          }
        ],
        rate_total_trans_fee: [
          { required: true, message: "请填写预估金额", trigger: "change" }
        ],
        arrival_date: [
          { required: true, message: "请填写预计到达日期", trigger: "change" }
        ],
        arrival_place: [
          { required: true, message: "请填写目的地", trigger: "change" }
        ],
        total_purchase_amount_rmb: [
          {
            required: true,
            message: "请填写采购单总额(RMB)",
            trigger: "change"
          }
        ],
        share_type: [
          { required: true, message: "请填写分摊规则", trigger: "change" }
        ],
        currency_code: [
          { required: true, message: "请选择币种", trigger: "change" }
        ]
        // fee_detail_flag:[
        //   { required: true, message: "请选择有无费用项", trigger: "change" }
        // ]
      },
      warehouseList: [], // 仓库
      is_payed: [
        { label: "未支付", value: "N" },
        { label: "已支付", value: "Y" },
        { label: "支付审核中", value: "A" },
        { label: "审核驳回", value: "R" }
      ],
      transport_type: [], // 运输方式
      detail_list: [], // 关联采购单list
      currencyList: [], // 币种
      logistics_company: [], // 承认商
      addPurchaseNo: "", // 新增采购单的单号
      request_order_type: 0, // 选择单号类型
      requestOrderList: [
        {
          label: "ERP采购单号",
          value: 0
        },
        {
          label: "旺店通采购单号",
          value: 1
        },
        {
          label: "调拨单号",
          value: 2
        },
        {
          label: "入库单号",
          value: 3
        }
      ],
      nc_push_status: "",
      openPayApply: false,
      calcFlag: false,
      create_user_nameList:[], // 创建人下拉
      editacFlag:'', // 实际金额的控制
    };
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener("scroll", () => {
      this.$refs.menu.closeMenu();
    });
  },
  created() {
    // 获取信息
    this.getInfo();
    this.getList();
  },
  methods: {
    // 大运费导出
    handleDownload() {
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.start_date_from && listQuery.start_date_from.length > 0) {
        let s = listQuery.start_date_from[0];
        let t = listQuery.start_date_from[1];
        listQuery.start_date_from = s;
        listQuery.start_date_to = t;
      }
      if (
        listQuery.arrival_date_from &&
        listQuery.arrival_date_from.length > 0
      ) {
        let s = listQuery.arrival_date_from[0];
        let t = listQuery.arrival_date_from[1];
        listQuery.arrival_date_from = s;
        listQuery.arrival_date_to = t;
      }
      // 应付月份
      if (
        listQuery.payable_month_from &&
        listQuery.payable_month_from.length > 0
      ) {
        let s = listQuery.payable_month_from[0];
        let t = listQuery.payable_month_from[1];
        listQuery.payable_month_from = s;
        listQuery.payable_month_to = t;
      }
      // 创建时间
      if (
        listQuery.create_time_start &&
        listQuery.create_time_start.length > 0
      ) {
        let s = listQuery.create_time_start[0];
        let t = listQuery.create_time_start[1];
        listQuery.create_time_start = s;
        listQuery.create_time_end = t;
      }
      if (listQuery.transport_rate) {
        listQuery.transport_rate = listQuery.transport_rate + "%";
      }
      if (listQuery.purchase_no) {
        let str = listQuery.purchase_no.slice(0, 2);
        if (str === "YC") {
          listQuery.request_order_type = 0;
        } else if (str === "CG") {
          listQuery.request_order_type = 1;
        } else if (str === "TF") {
          listQuery.request_order_type = 2;
        } else if (str === "RK") {
          listQuery.request_order_type = 3;
        }
      }
      if(listQuery.create_user_id == ""){
        listQuery.create_user_id = 0
      }
      GetLadingBillListExport(listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content.urlPath);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 上传文件
    changeCompact(i) {
      this.formdata.resource_1 = i;
    },
    changeFileNameF(i) {
      this.formdata.resource_1_name = i;
    },
    // 点击申请付款按钮
    handleApply() {
      //check是否能合并申请 判断状态是否不是Y 判断承运商和币种是否一致
      let list = Object.assign(this.multipleSelection, []);
      let logistics_company = [];
      let currency_code = [];
      let flag = false;
      for (let i = 0; i < list.length; i++) {
        logistics_company.push(list[i].logistics_company);
        currency_code.push(list[i].currency_code);
        if (list[i].is_payed == "Y" || list[i].is_payed == "A") {
          flag = true;
        }
      }
      if (flag) {
        return this.$message({
          type: "error",
          message: "勾选的记录钉钉/飞书已提交，不可重复申请，请重新选择"
        });
      }
       // 如果实际金额为0不让钉钉/飞书申请付款
      let actual_total_trans_fee_flag = list.some(item => {
        if(item.actual_total_trans_fee == 0) {
          return true;
        }
      })
      if(actual_total_trans_fee_flag) {
        return this.$message({
          type: "error",
          message: "选项内有未填实际金额的订单，请重新选择！"
        });
      }
      let is_CanPay =
        logistics_company.every(item => item === logistics_company[0]) &&
        currency_code.every(item => item === currency_code[0]);
      if (is_CanPay) {
        this.openPayApply = true;
      } else {
        this.$message({
          type: "error",
          message: "承运商或币种不一致，请重新选择"
        });
      }
    },
    // 关闭申请
    closePayApply(val, flag) {
      if (flag) {
        this.getList();
      }
      this.openPayApply = val;
    },
    // 多选处理
    handleSelectionChange(val) {
      this.multipleSelection = val;
      let arr = [];
      console.log(this.multipleSelection);
      this.multipleSelection.forEach(item => {
        arr.push(item.id);
      });
      this.business_nos = arr.join(",");
    },
    // 更改分摊金额的时候需要去掉最新分摊金额
    handmleChangeShareType() {
      if (this.formdata.related_list.length > 0) {
        this.formdata.related_list.forEach(item => {
          this.$set(item, "share_amount", "");
        });
      }
    },
    renderHeader(h, { column }) {
      // h即为cerateElement的简写，具体可看vue官方文档
      return h("span", [
        h("span", column.label),
        h(
          "el-tooltip",
          {
            props: {
              effect: "dark",
              content: "真正分摊是以入库单为准",
              placement: "top"
            }
          },
          [
            h("i", {
              class: "el-icon-info",
              style: "color:#000;margin-left:5px;cursor:pointer;margin-top:5px;"
            })
          ],
          { content: "真正分摊是以入库单为准" }
        )
      ]);
    },
    renderHeaderRate(h, { column }) {
      // h即为cerateElement的简写，具体可看vue官方文档
      return h("span", [
        h("span", column.label),
        h(
          "el-tooltip",
          {
            props: {
              effect: "dark",
              content: "运费占比=运费RMB/（入库单RMB+调拨单RMB）",
              placement: "top"
            }
          },
          [
            h("i", {
              class: "el-icon-info",
              style: "color:#000;margin-left:5px;cursor:pointer;margin-top:5px;"
            })
          ],
          { content: "运费占比=运费RMB/（入库单RMB+调拨单RMB）" }
        )
      ]);
    },
    renderHeaderNC(h, { column }) {
      // h即为cerateElement的简写，具体可看vue官方文档
      return h("span", [
        h("span", column.label),
        h(
          "el-tooltip",
          {
            props: {
              effect: "dark",
              content: "此值一旦推送成功，就不会变动",
              placement: "top"
            }
          },
          [
            h("i", {
              class: "el-icon-info",
              style: "color:#000;margin-left:5px;cursor:pointer;margin-top:5px;"
            })
          ],
          { content: "此值一旦推送成功，就不会变动" }
        )
      ]);
    },
    // 获取列表
    getList() {
      this.listLoading = true;
      let listQuery = Object.assign({}, this.listQuery);
      if (listQuery.start_date_from && listQuery.start_date_from.length > 0) {
        let s = listQuery.start_date_from[0];
        let t = listQuery.start_date_from[1];
        listQuery.start_date_from = s;
        listQuery.start_date_to = t;
      }
      if (
        listQuery.arrival_date_from &&
        listQuery.arrival_date_from.length > 0
      ) {
        let s = listQuery.arrival_date_from[0];
        let t = listQuery.arrival_date_from[1];
        listQuery.arrival_date_from = s;
        listQuery.arrival_date_to = t;
      }
      // 应付月份
      if (
        listQuery.payable_month_from &&
        listQuery.payable_month_from.length > 0
      ) {
        let s = listQuery.payable_month_from[0];
        let t = listQuery.payable_month_from[1];
        listQuery.payable_month_from = s;
        listQuery.payable_month_to = t;
      }
      // 创建时间
      if (
        listQuery.create_time_start &&
        listQuery.create_time_start.length > 0
      ) {
        let s = listQuery.create_time_start[0];
        let t = listQuery.create_time_start[1];
        listQuery.create_time_start = s;
        listQuery.create_time_end = t;
      }
      if (listQuery.transport_rate) {
        listQuery.transport_rate = listQuery.transport_rate + "%";
      }
      if (listQuery.purchase_no) {
        let str = listQuery.purchase_no.slice(0, 2);
        if (str === "YC") {
          listQuery.request_order_type = 0;
        } else if (str === "CG") {
          listQuery.request_order_type = 1;
        } else if (str === "TF") {
          listQuery.request_order_type = 2;
        } else if (str === "RK") {
          listQuery.request_order_type = 3;
        }
      }
      if(listQuery.create_user_id == ""){
        listQuery.create_user_id = 0
      }
      GetLadingBillList(listQuery).then(res => {
        this.listLoading = false;
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list;
          this.total = res.data.res_content.total_count;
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
    getInfo() {
      // 创建人得下拉
      GetLadingBillCreateUserList({
        lading_fee_type:0
      }).then(res => {
        if(res.data.res_status_code == 0){
          this.create_user_nameList = res.data.res_content;
        }else{
           this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      })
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
      GetBaseDataByCodetype({ codetype: "delivery_type" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.transport_type = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetBaseDataByCodetype({ codetype: "currency" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });

      // 费用项
      GetBaseDataByCodetype({ codetype: "lading_fee_type" }).then(res => {
        if (res.data.res_status_code == 0) {
          this.fee_typeList = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
      GetLogisticsCompanyList().then(res => {
        if (res.data.res_status_code == 0) {
          this.logistics_company = res.data.res_content;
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
    //todos 输入数字和小数点
    handleKeyUp(e) {
      let reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g;
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, "$2$3$4");
      } else {
        e.target.value = "";
      }
    },
    // 添加费用项时已选择过的费用项不可重复添加
    handleChangeFeeType(val, row) {
      if (this.formdata.fee_detail_list.length === 1 || val == "") return;
      let count = 0;
      console.log(this.formdata.fee_detail_list);
      this.formdata.fee_detail_list.forEach(item => {
        if (val === item.fee_type) {
          count++;
        }
      });
      if (count >= 2) {
        this.$message({
          type: "error",
          message: "明细项已存在,不可重复添加"
        });
        this.$set(row, "fee_type", "");
      }
    },
    // 当无费用项失去焦点时候计算运费原币
    handleCalcRateFee() {
      let allcount = (
        this.formdata.rate_total_trans_fee * this.formdata.currency_rate
      ).toFixed(2);
      if (!isNaN(allcount)) {
        // 计算总运费
        this.$set(this.formdata, "cost_amount", allcount);
      }
    },
    //!增加费用项按钮
    addExpense() {
      let obj = {
        fee_type: "", // 费用项
        rate_amount: 0 // 预估金额
        // actual_amount:'' // 实际金额
      };
      this.formdata.fee_detail_list.push(obj);
      this.handleCommonRate();
    },
    //!删除费用项
    deleteExpense(index, item) {
      this.formdata.fee_detail_list.splice(index, 1);
      this.handleCommonRate();
    },
    //计算运费（原币）
    handleRateamount() {
      this.handleCommonRate();
    },
    // 计算运费（原币的公用接口）
    handleCommonRate() {
      let sum = 0;
      this.formdata.fee_detail_list.forEach(item => {
        sum += Number(item.rate_amount);
      });
      // 运费（原币）
      this.$set(this.formdata, "rate_total_trans_fee", sum.toFixed(2));
      // 计算总运费
      this.$set(
        this.formdata,
        "cost_amount",
        (
          this.formdata.rate_total_trans_fee * this.formdata.currency_rate
        ).toFixed(2)
      );
    },
    // 删除
    handleDelete() {
      this.$confirm("确定删除该条记录?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      })
        .then(() => {
          DeleteLadingBill({
            id: this.activeTableRow.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: "删除成功!"
              });
              this.getList();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除"
          });
        });
    },
    // 新增
    handleAdd() {
      this.dialogFormVisible = true;
      this.type = "create";
      this.editacFlag = '';
      this.nc_push_status = "";
      this.$nextTick(() => {
        this.formdata = Object.assign(
          {},
          {
            related_list: [],
            fee_detail_flag: 0,
            share_type: 1,
            resource_1: "",
            resource_1_name: "",
            transport_rate: 0, // 运费占比
            fee_detail_list: [
              {
                fee_type: "", // 费用项
                rate_amount: 0 // 预估金额
              }
            ] // 增加费用项
          }
        );
        this.$refs["ruleForm"].resetFields();
        this.addPurchaseNo = "";
        this.request_order_type = 0; // 默认单号类型为erp
      });
    },
    // 编辑
    handleEdit() {
      LadingBillDetail({ id: this.activeTableRow.id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content;
          this.formdata.fee_detail_list = this.formdata.fee_detail_list
            ? this.formdata.fee_detail_list
            : [{ fee_type: "", rate_amount: 0 }];
          this.dialogFormVisible = true;
          this.type = "edit";
          this.addPurchaseNo = "";
          this.request_order_type = 0; // 默认单号类型为erp
          this.$set(
            this.formdata,
            "transport_rate",
            Number(this.formdata.transport_rate * 100).toFixed(2) + "%"
          );
          this.nc_push_status = this.formdata.nc_push_status; // 看是否等于20 ，20为全部已推送
          this.editacFlag = this.formdata.actual_total_trans_fee;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 提交
    submitApply() {
      this.$refs["ruleForm"].validate(valid => {
        if (valid) {
          this.$confirm("分摊金额已发生变动，确定提交吗？", "提示", {
            confirmButtonText: "确定",
            cancelButtonText: "取消",
            type: "warning"
          })
            .then(async() => {
              await this.calculateAmount();
              if (this.calcFlag) {
                return;
              }
              let formdata = Object.assign({}, this.formdata);
              if (formdata.transport_rate != 0) {
                let transport_rate = (
                  formdata.transport_rate.slice(
                    0,
                    formdata.transport_rate.indexOf("%")
                  ) / 100
                ).toFixed(4);
                formdata.transport_rate = transport_rate;
              }
              formdata.lading_fee_type = 0; // 大运费用0
              SaveLadingBill(formdata).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: "success",
                    message: "保存成功"
                  });
                  this.dialogFormVisible = false;
                  this.getList();
                } else {
                  this.$message({
                    type: "error",
                    message: res.data.res_message
                  });
                }
              });
            })
            .catch(() => {
              this.$message({
                type: "info",
                message: "已取消"
              });
            });
        } else {
          return false;
        }
      });
    },
    // 关联采购单
    getPurchaselist(id) {
      LadingRelatedPurchaseList({ lading_id: id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.detail_list = res.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 获取汇率
    getCurrencyRate() {
      GetCurrencyFinanceRate({
        currency_code: this.formdata.currency_code
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.formdata, "currency_rate", res.data.res_content);
          // 算出折算RMB
          if (this.formdata.rate_total_trans_fee) {
            // 计算总运费
            this.$set(
              this.formdata,
              "cost_amount",
              (
                this.formdata.rate_total_trans_fee * this.formdata.currency_rate
              ).toFixed(2)
            );
          } else {
            this.$set(this.formdata, "cost_amount", "");
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 根据入库单请求出入库单号
    handleChangeOrderType(val, row) {
      let related_purchase_no_list = [];
      this.formdata.related_list.forEach(element => {
        related_purchase_no_list.push(element.stockin_no);
      });
      GetOrderCountByRequestType({
        request_order_type: 3,
        request_order_no: val,
        related_order_no: related_purchase_no_list.join(";")
      }).then(res => {
        if (res.data.res_status_code == 0) {
          let count = res.data.res_content.instock_count;
          this.$set(row, "instock_count", count);
          // 赋值入库单数量编辑数量
          this.$set(row, "share_count", count);
          this.handleTransportRateCalc(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 运费占比的计算
    handleTransportRateCalc(obj) {
      // 采购单总额
      this.$set(
        this.formdata,
        "total_purchase_amount",
        obj.total_purchase_amount
      );
      // 采购单总额RMB
      this.$set(
        this.formdata,
        "total_purchase_amount_rmb",
        obj.total_purchase_amount_rmb
      );
      if (this.formdata.total_purchase_amount_rmb == 0) {
        this.$set(this.formdata, "transport_rate", 0);
      } else {
        // 运费占比
        this.$set(
          this.formdata,
          "transport_rate",
          (
            this.formdata.cost_amount /
            obj.total_purchase_amount_rmb *
            100
          ).toFixed(2) + "%"
        );
      }
    },
    // 添加采购单
    addPurchase() {
      //系统自动判断是否是erp单号，还是旺店通单号还是调拨单号
      let purchase_no = this.addPurchaseNo;
      let str = purchase_no.slice(0, 2);
      if (str === "YC") {
        this.request_order_type = 0;
      } else if (str === "CG") {
        this.request_order_type = 1;
      } else if (str === "TF") {
        this.request_order_type = 2;
      } else {
        return this.$message({
          type: "error",
          message: "订单号输入错误，请重新输入！"
        });
      }
      let related_purchase_no_list = [];
      let stockin_noList = [];
      this.formdata.related_list.forEach(element => {
        related_purchase_no_list.push(element.purchase_no);
        stockin_noList.push(element.stockin_no);
      });
      related_purchase_no_list.push(purchase_no);
      //如果类型是0和1调接口
      if (this.request_order_type == 0 || this.request_order_type == 1) {
        this.handleCommonGetPurchase(purchase_no, related_purchase_no_list);
      } else {
        let flag = this.formdata.related_list.every(item => {
          return purchase_no !== item.allocate_no;
        });
        if (!flag) {
          return this.$message({
            type: "error",
            message: "该调拨已添加，不能重复添加"
          });
        }
        // 如果类型是2请求
        GetOrderCountByRequestType({
          request_order_type: 2,
          request_order_no: purchase_no,
          related_order_no: stockin_noList.join(";")
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.handleTransportRateCalc(res.data.res_content);
            let obj = {};
            obj.purchase_no = ""; // erp单号
            obj.wdt_purchase_no = ""; // 旺店通单号
            obj.nc_push_status = 0; // 是否推送nc
            obj.allocate_no = purchase_no; // 调波单号
            obj.stockin_no = ""; // 入库单号
            obj.instock_count = res.data.res_content.instock_count; // 入库单/调拨单数量
            obj.stockin_list = [];
            obj.share_weight = 0;
            obj.share_count = res.data.res_content.instock_count;
            this.formdata.related_list.push(obj);
          } else {
            return this.$message({
              type: "error",
              message: res.data.res_message
            });
          }
        });
      }
    },
    // 增加采购单和删除采购单公用接口
    async handleCommonGetPurchase(purchase_no, related_purchase_no_list) {
      let params = {};
      if (purchase_no) {
        params = {
          purchase_no: purchase_no,
          related_purchase_no: related_purchase_no_list.join(";"),
          request_order_type: this.request_order_type
        };
      } else {
        params = {
          related_purchase_no: related_purchase_no_list.join(";")
        };
      }
      await GetPurchaseInfo(params).then(res => {
        if (res.data.res_status_code == 0) {
          // 如果币种是null，该采购
          if (purchase_no) {
            if (
              (res.data.res_content.purchase_no == null ||
                res.data.res_content.purchase_no == "") &&
              (res.data.res_content.wdt_purchase_no == null ||
                res.data.res_content.wdt_purchase_no == "")
            ) {
              return this.$message({
                type: "error",
                message: "该采购单不存在，请确认！"
              });
            }
          }
          if (purchase_no) {
            let obj = {};
            if (
              res.data.res_content.wdt_purchase_no != null &&
              res.data.res_content.wdt_purchase_no != ""
            ) {
              // 这里新增
              GetStockinOrderByPurchaseNo({
                wdt_purchase_no: res.data.res_content.wdt_purchase_no
              }).then(response => {
                if (response.data.res_status_code == 0) {
                  obj.stockin_list = response.data.res_content; // 入库单号
                } else {
                  this.$message({
                    type: "error",
                    message: response.data.res_message
                  });
                }
              });
            }else{
                obj.stockin_list = []; // 入库单号
            }
            obj.purchase_no = res.data.res_content.purchase_no; // erp单号
            obj.stockin_no = ""; // 入库单号
            obj.wdt_purchase_no = res.data.res_content.wdt_purchase_no; // 旺店通单号
            obj.nc_push_status = res.data.res_content.nc_push_status; // 是否推送nc
            obj.instock_count = res.data.res_content.instock_count; // 入库单调拨单数量
            obj.allocate_no = ""; // 调波单号
            obj.share_weight = 0;
            obj.share_count = res.data.res_content.instock_count;
            // 新增采购单
            this.formdata.related_list.push(obj);
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 计算分摊
    async calculateAmount() {
      this.calcFlag = false;
      if (this.formdata.related_list.length <= 0) {
        return;
      }
      // 如果是毛重各采购单必须相加等于上面所填入的值；文案：提单总重量必须100%分摊到采购单毛量上
      if (this.formdata.share_type == 0) {
        let flag = this.formdata.related_list.every(element => {
          return Number(element.share_weight) > 0;
        });
        if (!flag) {
          this.calcFlag = true;
          return this.$message({
            type: "error",
            message: "采购单分摊毛重不能是0"
          });
        }
        let sum = 0;
        this.formdata.related_list.forEach(element => {
          sum += Number(element.share_weight);
        });
        if (Number(sum.toFixed(2)) !== Number(this.formdata.weight)) {
          this.calcFlag = true;
          return this.$message({
            type: "error",
            message: "单号分摊重量的总和需与提单总毛重一致，请修改分摊毛重！"
          });
        }
      } else {
        let allshare_count = 0; // 定义总的编辑的数量
        this.formdata.related_list.forEach(item => {
          allshare_count += Number(item.share_count);
        });
        if (Number(allshare_count) <= 0) {
          this.calcFlag = true;
          return this.$message({
            type: "error",
            message: "分摊数量总和必须大于0"
          });
        }
      }
      await ShareLogisticsFee2Purchase(this.formdata).then(res => {
        if (res.data.res_status_code == 0) {
          let data = res.data.res_content;
          this.formdata.related_list = data.related_list;
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
          this.calcFlag = true;
        }
      });
    },
    async handleDeRate(related_order_no) {
      await GetOrderCountByRequestType({
        related_order_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.handleTransportRateCalc(res.data.res_content);
        } else {
          this.$message({
            type: "error",
            message: res.data.res_message
          });
        }
      });
    },
    // 删除采购单async
    async deletePurchase(index, item) {
      //todo 重算采购单
      // 如果是毛重 请求一下 增加采购单接口
      // 如果是数量 需要相应请求一下
      //本地删除单号 0毛重 1数量await
      let related_purchase_no_list = [];
      this.formdata.related_list.splice(index, 1);
      this.formdata.related_list.forEach(element => {
        related_purchase_no_list.push(element.stockin_no);
      });
      if (item.purchase_no) {
        await this.handleDeRate(related_purchase_no_list.join(";"));
      }
    },
    must(obj) {
      if (obj.columnIndex == 1 || obj.columnIndex == 2) {
        return "must headerstyle";
      } else {
        return "headerstyle";
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row;
    },
    parseTime,
    amountFormat,
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr);
        if (!isNaN(value)) {
          return prev + curr;
        } else {
          return prev;
        }
      }, 0);
    }, // 单页合计金额
    getSummaries(param) {
      let { columns, data } = param;
      let sums = [];
      let values = {};
      values["instock_count"] = data.map(item => Number(item["instock_count"]));
      values["share_weight"] = data.map(item => Number(item["share_weight"]));
      values["share_count"] = data.map(item => Number(item["share_count"]));
      values["share_amount"] = data.map(item => Number(item["share_amount"]));
      values["nc_push_amount"] = data.map(item =>
        Number(item["nc_push_amount"])
      );
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = "合计：";
          return;
        }
        switch (column.property) {
          case "instock_count":
            sums[index] = this.sum(values["instock_count"]);
            sums[index] = sums[index];
            break;
          case "share_weight":
            sums[index] = this.sum(values["share_weight"]);
            sums[index] = sums[index].toFixed(2);
            break;
          case "share_count":
            sums[index] = this.sum(values["share_count"]);
            sums[index] = sums[index];
            break;
          case "share_amount":
            sums[index] = this.sum(values["share_amount"]);
            sums[index] = sums[index].toFixed(2);
            break;
          case "nc_push_amount":
            sums[index] = this.sum(values["nc_push_amount"]);
            sums[index] = sums[index].toFixed(2);
            break;
          default:
            sums[index] = "";
            break;
        }
      });
      return sums;
    }
  }
};
//{"search":[{"type":"input","placeholder":"承运商","model":"logistics_company","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"仓库","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"提单号","model":"lading_bill_no"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"datepicker","placeholder":"出发日期","model":"start_date_from"},{"model":"arrival_date_from","placeholder":"到达日期","type":"datepicker"},{"type":"input","placeholder":"提单支付状态","model":"is_payed"},{"type":"input","placeholder":"运费占比超出（10%）","model":"transport_rate"},{"type":"input","placeholder":"出发地","model":"start_place"},{"model":"arrival_place","placeholder":"目的地","type":"input"},{"type":"datepicker","placeholder":"Invoice日期起","model":"invoice_date_from"},{"placeholder":"Invoice日期止","model":"invoice_date_to","type":"datepicker"},{"placeholder":"Invoice No","type":"input","model":"invoice_no"}],"button":{"add":true,"delete":false,"edit":true},"table":[{"label":"承运商","prop":"logistics_company","type":"text","content":"logistics_company","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"提单号","prop":"lading_bill_no","type":"text","content":"lading_bill_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"重量","prop":"weight","type":"text","content":"weight","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运费","prop":"logistics_fee","type":"text","content":"logistics_fee","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出发日期","prop":"start_date","type":"time","content":"start_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"预计到达日期","prop":"arrival_date","type":"time","content":"arrival_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出发地","prop":"start_place","type":"text","content":"start_place","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"目的地","prop":"arrival_place","type":"text","content":"arrival_place","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"关联采购单","prop":"related_purchase_no","type":"text","content":"related_purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运输方式","prop":"transport_type","type":"tag","content":"transport_type","is_edit":false,"enum":[{"status_code":"air","status":"空运","type":"primary"},{"type":"primary","status_code":"ship","status":"海运"},{"status_code":"land","type":"primary","status":"快递"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单总额","prop":"total_purchase_amount","type":"text","content":"total_purchase_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单总额(RMB)","prop":"total_purchase_amount_rmb","type":"text","content":"total_purchase_amount_rmb","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"运费占比","prop":"transport_rate","type":"text","content":"transport_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款状态","prop":"is_payed","type":"tag","content":"is_payed","is_edit":false,"enum":[{"status_code":"N","status":"未支付","type":"primary"},{"status_code":"Y","type":"success","status":"已支付"},{"status_code":"P","type":"primary","status":"部分付款"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款日期","prop":"payed_date","type":"time","content":"payed_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"备注","prop":"remark","type":"text","content":"remark","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"币种","prop":"currency_code","type":"text","content":"currency_code","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"汇率","prop":"currency_rate","type":"text","content":"currency_rate","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"折算RMB","prop":"cost_amount","type":"text","content":"cost_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"发票日期","prop":"invoice_date","type":"time","content":"invoice_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"发票号","prop":"invoice_no","type":"text","content":"invoice_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"创建人","prop":"create_user_name","type":"text","content":"create_user_name ","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"更新人","prop":"update_user_name","type":"text","content":"update_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"purchaseOrderFreightManagement","file":"stockcontrol","pagesize":"50","port":"GetLadingBillList","saveport":"SaveLadingBill","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>

<style scoped>
.dateStatus {
  display: inline-block;
  vertical-align: middle;
}
.relatedAddClass >>> .el-table__footer-wrapper {
  margin-top: -30px;
}
.relatedEditClass >>> .el-table__footer-wrapper {
  margin-top: -1px;
}
.startPlace,
.saImg,
.endPlace {
  display: inline-block;
  vertical-align: bottom;
}
.saImg {
  font-size: 16px;
  font-weight: normal;
}
.startPlace div {
  text-align: right;
}
.endPlace div {
  text-align: left;
}
.startDate {
  font-weight: 700;
  font-size: 14px;
}
.startP {
  font-size: 12px;
}
</style>
