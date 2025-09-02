<template>
  <div class="app-container">
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.us_company" clearable filterable placeholder="公司主体" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in us_company_list" :key="item.value" :label="item.name" :value="item.name"/>
      </el-select>
      <el-input v-trim v-model="listQuery.purchase_orderNo" placeholder="采购单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.order_status" clearable filterable placeholder="采购单状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in order_status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.invoice_status" clearable filterable placeholder="货款发票状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in invoice_status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.provider_no"
        :remote-method="remoteMethod"
        :loading="loading"
        clearable
        filterable
        remote
        reserve-keyword
        placeholder="供应商名称"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in providerList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库名称" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.create_user_id" clearable filterable placeholder="建单人" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in userList" :key="item.id" :label="item.user_name" :value="item.id"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.time" style="width: 330px;vertical-align: middle;" value-format="yyyy-MM-dd" type="daterange" range-separator="——" start-placeholder="建单开始日期" end-placeholder="建单结束日期"/>
      <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves type="primary" icon="el-icon-plus" @click="handleAdd">新增</el-button>
      <el-button v-waves type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <el-button v-waves :disabled="multipleSelection.length <= 0" type="success" icon="el-icon-position" @click="handleApplyPay(1)">批量申请付款</el-button>
      <el-button v-waves type="primary" icon="el-icon-plus" @click="handleAddFee()">新建采购费用</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-class-name="tableRowClassName"
      :height="height-50"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="55"/>
      <el-table-column label="原始单号" sortable="custom" prop="purchase_no" width="140" align="left" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通采购单号" sortable="custom" prop="wdt_purchase_no" width="120" align="left" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_purchase_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="供应商名称" sortable="custom" prop="provider_name" width="140" align="left" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.provider_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购单状态" sortable="custom" prop="order_status" width="100" align="center" fixed>
        <template slot-scope="scope">
          <el-tag v-if="scope.row.order_status=='1'" type="primary">编辑中</el-tag>
          <el-tag v-if="scope.row.order_status=='-1'" type="info">已取消</el-tag>
          <el-tag v-if="scope.row.order_status=='2'" type="primary">审核中{{ scope.row.is_first_apply==1?'':"_2" }}</el-tag>
          <el-tag v-if="scope.row.order_status=='3'" type="success">待推送</el-tag>
          <el-tag v-if="scope.row.order_status=='-2'" type="danger">审核驳回{{ scope.row.is_first_apply==1?'':"_2" }}</el-tag>
          <el-tag v-if="scope.row.order_status=='-3'" type="danger">推送失败</el-tag>
          <el-tag v-if="scope.row.order_status=='4'" type="primary">待收货</el-tag>
          <el-tag v-if="scope.row.order_status=='5'" type="primary">部分到货</el-tag>
          <el-tag v-if="scope.row.order_status=='6'" type="primary">待结算</el-tag>
          <el-tag v-if="scope.row.order_status=='7'" type="primary">部分到货待结算</el-tag>
          <el-tag v-if="scope.row.order_status=='8'" type="primary">待财审</el-tag>
          <el-tag v-if="scope.row.order_status=='9'" type="danger">付款审核驳回</el-tag>
          <el-tag v-if="scope.row.order_status=='10'" type="success">已完成</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="公司主体" sortable="custom" prop="us_company" width="90" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.us_company }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购单类型" sortable="custom" prop="pay_after" width="100" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.pay_after==1">先货后款</span>
          <span v-if="scope.row.pay_after==2">先款后货</span>
        </template>
      </el-table-column>

      <el-table-column label="采购部门" sortable="custom" prop="department_code" width="90" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.department_code==1">采购部</span>
          <span v-if="scope.row.department_code==2">品牌部</span>
          <span v-if="scope.row.department_code==3">战略品牌部</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='重量(kg)' sortable="custom" prop='weight' width="90" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.weight}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="采购量" sortable="custom" prop="num" width="100" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总货款(原币)" sortable="custom" prop="total_amount" width="130" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.total_amount) }}</span>
          <el-tag type="primary">{{ scope.row.currency_code }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="总货款(RMB)" sortable="custom" prop="total_amount_rmb" width="120" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.total_amount_rmb) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="已支付金额" sortable="custom" prop="goods_payed_amount" width="120" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_payed_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="未支付金额" sortable="custom" prop="goods_unpayed_amount" width="120" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_unpayed_amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="Credit金额" sortable="custom" prop="credit_amount" width="100" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.credit_amount) }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label='货款应付日期' sortable="custom" prop='expect_goods_pay_date' width="110" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.expect_goods_pay_date}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label='invoice日期' sortable="custom" prop='invoice_date' width="110" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.invoice_date}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label='货款支付日期' sortable="custom" prop='goods_payed_date' width="130" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_payed_date}}</span>
        </template>
      </el-table-column>
      <el-table-column label='付款单' sortable="custom" prop='payment_no' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.payment_no}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label='提单号' sortable="custom" prop='lading_bill_no' width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.lading_bill_no}}</span>
        </template>
      </el-table-column> -->
      <!-- <el-table-column label='采购类型' sortable="custom" prop='cg_type' width="100" align="left">
        <template slot-scope="scope">
          <span>{{scope.row.cg_type}}</span>
        </template>
      </el-table-column> -->
      <el-table-column label="采购备注" sortable="custom" prop="remark" width="120" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="建单人/建单时间" sortable="custom" prop="create_user_name" width="130" align="center">
        <template slot-scope="scope">
          <span style="display:block">{{ scope.row.create_user_name }}</span>
          <span style="display:block">{{ scope.row.create_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
      <el-table-column label="修改人/修改时间" sortable="custom" prop="update_user_name" width="130" align="center">
        <template slot-scope="scope">
          <span style="display:block">{{ scope.row.update_user_name }}</span>
          <span style="display:block">{{ scope.row.update_time_yyyymmdd }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2||((activeTableRow.order_status==3||activeTableRow.order_status==-3||activeTableRow.order_status==4)&&activeTableRow.pay_after==1)||((activeTableRow.order_status==6)&&activeTableRow.pay_after==2)?false:true" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_status==1||activeTableRow.order_status==2||activeTableRow.order_status==-2||activeTableRow.order_status==3||activeTableRow.order_status==-3||activeTableRow.order_status==4||((activeTableRow.order_status==6||activeTableRow.order_status==8||activeTableRow.order_status==9)&&activeTableRow.pay_after==2)?false:true" size="mini" icon="el-icon-circle-close" @click.native="handleCancel(activeTableRow)">
          <span>取消采购单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="(activeTableRow.order_status==1&&activeTableRow.is_first_apply==1)||(activeTableRow.order_status==-2&&activeTableRow.is_first_apply==1)?false:true" size="mini" icon="el-icon-position" @click.native="handleDingCheck(activeTableRow)">
          <span>提交钉钉/飞书审核采购单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="(activeTableRow.order_status==1&&activeTableRow.is_first_apply==0)||(activeTableRow.order_status==-2&&activeTableRow.is_first_apply==0)?false:true" size="mini" icon="el-icon-position" @click.native="handleDingCheck(activeTableRow)">
          <span>提交钉钉/飞书maggie审核采购单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_status==3||activeTableRow.order_status==-3?false:true" size="mini" icon="el-icon-upload2" @click.native="handlePushWdt(activeTableRow)">
          <span>推送旺店通</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2||((activeTableRow.order_status==3)&&activeTableRow.pay_after==1)||((activeTableRow.order_status==6||activeTableRow.order_status==9)&&activeTableRow.pay_after==2)?false:true" size="mini" icon="el-icon-s-order" @click.native="handleSplitOrder(activeTableRow)">
          <span>拆分采购单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_status==5?false:true" size="mini" icon="el-icon-video-pause" @click.native="handleStopWait(activeTableRow)">
          <span>停止等待</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.order_status==6||activeTableRow.order_status==9||((activeTableRow.order_status==5)&&activeTableRow.pay_after==1)?false:true" size="mini" icon="el-icon-position" @click.native="handleApplyPay(2)">
          <span>提交钉钉/飞书申请付款</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>采购单详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleOpenRemark(activeTableRow)">
          <span>采购备注</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.purchase_no" title="操作日志" show-type="text" type="pre_pruchase_order_edit" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增/编辑 -->
    <el-dialog :title="type=='create'?'新增':'编辑'" :visible.sync="dialogFormVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="98%">
      <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="180px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="供应商名称" prop="provider_no">
              <el-select
                v-trim
                v-model="formdata.provider_no"
                :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true"
                :remote-method="remoteMethod"
                :loading="loading"
                clearable
                style="width:100%;"
                filterable
                remote
                reserve-keyword
                placeholder="请填写供应商名称"
                @change="getContactAndMobile">
                <el-option v-for="item in providerList" :key="item.provider_id" :label="item.provider_name" :value="item.provider_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" clearable style="width:100%;" filterable placeholder="请选择仓库名称" @change="getWareHouseNo">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购部门" prop="department_code">
              <el-select v-trim v-model="formdata.department_code" :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" clearable style="width:100%;" filterable placeholder="请选择采购部门">
                <el-option v-for="item in department_code" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购单类型" prop="pay_after">
              <el-select v-trim v-model="formdata.pay_after" :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" style="width:100%;" filterable placeholder="请选择采购单类型" @change="getWareHouseNo">
                <el-option v-for="item in pay_after" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购类型" prop="cg_type">
              <el-select v-trim v-model="formdata.cg_type" clearable style="width:100%" filterable placeholder="请选择采购类型">
                <el-option v-for="item in cg_typeList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="6">
            <el-form-item label='联系人' prop='contact'>
              <el-input placeholder='请到供应商管理内补充联系人/电话' disabled v-trim v-model='formdata.contact'></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label='联系电话' prop='mobile'>
              <el-input placeholder='请到供应商管理内补充联系人/电话' disabled v-trim v-model='formdata.mobile'></el-input>
            </el-form-item>
          </el-col> -->
          <el-col :span="6">
            <el-form-item label="预计到货时间" prop="expected_ariv_time">
              <el-date-picker v-trim v-model="formdata.expected_ariv_time" :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" type="date" placeholder="请输入预计到货时间" value-format="yyyy-MM-dd" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="货款币种" prop="currency_code">
              <el-select v-trim v-model="formdata.currency_code" :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" clearable style="width:100%;" filterable placeholder="请输入币种" @change="getCurrencyRate">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="汇率" prop="exchange_rate">
              <span style="width:9%;">
                <el-tooltip content="汇率默认为财务汇率，用于推送旺店通使用，可修改" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </span>
              <el-input v-trim :disabled="activeTableRow.order_status==1||activeTableRow.order_status==-2?false:true" v-model="formdata.exchange_rate" placeholder="请输入汇率" style="width:91%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购量" prop="num">
              <el-input v-trim v-model="formdata.num" disabled/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="含税金额(原币)" prop="total_amount">
              <el-input v-trim v-model="formdata.total_amount" placeholder="根据采购的商品自动算出采购单税后原币金额" disabled/>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="含税金额(RMB)" prop="total_amount_rmb">
              <el-input v-trim v-model="formdata.total_amount_rmb" placeholder="根据采购单原币汇率自动计算" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="不含税金额(原币)" prop="pre_tax_total_amount">
              <el-input v-trim v-model="formdata.pre_tax_total_amount" placeholder="根据采购的商品自动算出采购单税前原币金额" disabled/>
            </el-form-item>
          </el-col>

          <el-col :span="6">
            <el-form-item label="不含税金额(RMB)" prop="pre_tax_total_amount_rmb">
              <el-input v-trim v-model="formdata.pre_tax_total_amount_rmb" placeholder="根据采购单原币汇率自动计算" disabled/>
            </el-form-item>
          </el-col>

        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="">
              <el-button :disabled="formdata.warehouse_no?false:true" type="success" size="mini" @click="addProduct">新增商品</el-button>
              <el-button :disabled="formdata.warehouse_no?false:true" type="success" size="mini" @click="handleOpenBatch">
                <span class="mg_0_10">导入</span>
                <el-tooltip content="默认以收货仓的商品导入，导入字段，商品编码，采购量，采购价，自动匹配其他字段数据" placement="top" effect="dark">
                  <i class="el-icon-info"></i>
                </el-tooltip>
              </el-button>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="">
              <el-table ref="related_list" :key="2" :data="chooseGoodsList" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
                <el-table-column label="操作" width="80" align="center">
                  <template slot-scope="scope">
                    <el-button type="danger" size="mini" @click="delPurchase(scope.$index,scope.row)">删除</el-button>
                  </template>
                </el-table-column>
                <el-table-column label="序号" type="index" width="50" align="center"/>
                <el-table-column label="商品编码" width="80" prop="goods_no" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.goods_no }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="商品名称" width="300" prop="goods_name" align="left">
                  <template slot-scope="scope">
                    <el-tag class="primary" size="mini">{{ scope.row.brand_name }}</el-tag>
                    <span>{{ scope.row.goods_name }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="条形码" width="100" prop="barcode" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.barcode }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="实际库存" width="65" prop="stock_num" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.stock_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="可发库存" width="65" prop="avaliable_num" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.avaliable_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="采购在途" width="65" prop="purchase_num" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.purchase_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="月销量" width="50" prop="thirtydays_sales_num" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.thirtydays_sales_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="总销量" width="50" prop="yearly_sales_num" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.yearly_sales_num }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="采购量" min-width="130" prop="num" align="left">
                  <template slot-scope="scope">
                    <el-input-number v-trim v-model="scope.row.num" :min="1" style="width:90%" size="mini" @change="getTotalPrice"/>
                  </template>
                </el-table-column>
                <el-table-column label="含税单价(原币)" min-width="130" prop="price" align="left">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.price" type="number" @change="getTotalPrice"/>
                  </template>
                </el-table-column>
                <el-table-column :render-header="renderHeader" label="税率" min-width="130" prop="tax_rate" align="left">
                  <template slot-scope="scope">
                    <el-input v-trim v-model="scope.row.tax_rate" type="number" @change="getTotalPrice"/>
                  </template>
                </el-table-column>
                <el-table-column :render-header="renderHeader" label="税前金额(原币)" width="120" prop="pre_tax_amount" align="left">
                  <template slot-scope="scope">
                    <span>{{ scope.row.pre_tax_amount }}</span>
                  </template>
                </el-table-column>
                <!--  -->
              </el-table>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" placeholder="备注" type="textarea"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="上传附件" prop="upload_url">
              <UploadFile v-if="dialogFormVisible" id="logo" :files="formdata.upload_url" :accepted-files="'.xlsx,.pdf,.doc,.png,.jpg,'" :max-files="999999" :disabled="true" @changeFile="changeFile"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :disabled="isClick?true:false" type="primary" @click="submitApply('ruleForm')">保存</el-button>
      </div>
    </el-dialog>
    <!-- 导入商品 -->
    <el-dialog :title="'导入商品'" :visible.sync="dialogImportVisible" :append-to-body="true" :close-on-click-modal="false" width="30%">
      <el-form ref="import" :model="importData">
        <el-row>
          <el-col :span="24">
            <el-form-item label="上传模板">
              <el-link :href="ahref" type="primary" target="_blank">点击下载</el-link>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="上传附件" prop="upload_url">
              <UploadFile v-if="dialogImportVisible" id="import" :files="importData.upload_url" :accepted-files="'.xlsx'" :max-files="1" :disabled="true" @changeFile="changeImport"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleImport">确定</el-button>
        <el-button @click="dialogImportVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 添加商品 -->
    <el-dialog :title="'商品列表'" :visible.sync="dialogTableVisible" :append-to-body="true" :close-on-click-modal="false" width="80%">
      <div class="filter-container">
        <el-input v-trim v-model="listQuery1.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter1" />
        <el-input v-trim v-model="listQuery1.goods_name" placeholder="商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter1" />
        <el-select v-trim v-model="listQuery1.warehouse_no" clearable style="width: 200px;" filterable placeholder="请选择仓库名称" class="filter-item" @keyup.enter.native="handleFilter1">
          <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter1">搜索</el-button>
        <el-badge :value="chooseGoodsList.length" :hidden="goodsList.length>0?false:true" class="item">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="dialogTableVisible=false">已选|去下单</el-button>
        </el-badge>
      </div>
      <el-table
        v-loading="listLoading1"
        ref="goodsList"
        :key="2"
        :data="goodsList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width:100%"
        header-cell-class-name="headerstyle"
        @sort-change="sortChange1">
        <el-table-column label="操作" align="left">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" @click="addPurchase(scope.$index,scope.row)">加入采购单</el-button>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" sortable="custom" prop="goods_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" width="350" sortable="custom" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌" sortable="custom" prop="brand_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="条形码" sortable="custom" prop="barcode" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" width="130" sortable="custom" prop="warehouse_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实际库存" sortable="custom" prop="stock_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.stock_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="可发库存" sortable="custom" prop="avaliable_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购在途" sortable="custom" prop="purchase_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="批发价" sortable="custom" prop="wholesale_price" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.wholesale_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="重量" sortable="custom" prop="weight" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.weight }}</span>
          </template>
        </el-table-column>
      </el-table>

      <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getGoodList" />

      <el-button @click="dialogTableVisible = false">关闭</el-button>
    </el-dialog>
    <!-- 拆分采购单 -->
    <el-dialog :title="'拆分采购单'" :visible.sync="dialogSplitFormVisible" :append-to-body="true" :close-on-click-modal="false" width="80%">
      <el-form :model="formdata" label-width="80px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="收货仓库" prop="warehouse_no">
              <el-select v-trim v-model="formdata.warehouse_no" style="width:100%;" filterable placeholder="请选择仓库名称">
                <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <el-table ref="related_list" :key="2" :data="chooseGoodsList" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
        <el-table-column label="商品编码" width="80" prop="goods_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" width="300" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌" width="80" prop="brand_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="条形码" prop="barcode" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" prop="warehouse_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="实际库存" width="65" prop="stock_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.stock_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="可发库存" width="65" prop="avaliable_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购在途" width="65" prop="purchase_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="月销量" width="50" prop="thirtydays_sales_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.thirtydays_sales_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总销量" width="50" prop="yearly_sales_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.yearly_sales_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="原采购量" prop="num" align="left">
          <template slot-scope="scope">
            {{ scope.row.num }}
          </template>
        </el-table-column>
        <el-table-column label="拆分数量" width="140" prop="num1" align="left">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.num1" :min="0" :max="scope.row.num" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="采购价(原币)" prop="price" align="left">
          <template slot-scope="scope">
            {{ scope.row.price }}
          </template>
        </el-table-column>
        <el-table-column label="税率" prop="tax_rate" align="left">
          <template slot-scope="scope">
            {{ scope.row.tax_rate }}
          </template>
        </el-table-column>
        <el-table-column label="税前金额(原币)" prop="pre_tax_amount" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.pre_tax_amount }}</span>
          </template>
        </el-table-column>
        <!--  -->
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSplitFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplySplit()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 备注 -->
    <el-dialog :title="'备注'" :visible.sync="dialogRemarkFormVisible" :append-to-body="true" :close-on-click-modal="false" width="50%">
      <el-form :model="formdata" label-width="80px" class="demo-ruleForm">
        <el-row>
          <el-col :span="24">
            <el-form-item label="备注" prop="remark">
              <el-input v-trim v-model="formdata.remark" type="textarea" rows="3"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row style="max-height:400px;overflow:auto;padding:20px 0 0 0">
          <el-timeline>
            <el-timeline-item v-for="(activity, index) in logList" :key="index" :timestamp="parseTime(activity.operation_date_time)">
              {{ activity.operation_log }}
              <span class="fz-s colorbbb" style="margin:0 0 0 20px ">{{ activity.user_name }}</span>
            </el-timeline-item>
          </el-timeline>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRemarkFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplyRemark()">保存</el-button>
      </div>
    </el-dialog>
    <!--  采购单详情 -->
    <el-dialog :title="'采购单号:'+activeTableRow.purchase_no" :visible.sync="dialogDetailFormVisible" :append-to-body="true" top="2vh" width="90%">
      <el-form ref="ruleForm" :model="formdata" label-width="180px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="采购单状态:" prop="order_status">
              <span class="bold fz-m color444">{{ getStatus(activeTableRow.order_status) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="公司主体:" prop="us_company">
              <span class="bold fz-m color444">{{ formdata.us_company }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="供应商名称:" prop="provider_no">
              <span class="bold fz-m color444">{{ formdata.provider_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购单号:" prop="purchase_no">
              <span class="bold fz-m color444">{{ formdata.purchase_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="旺店通单号:" prop="wdt_purchase_no">
              <span class="bold fz-m color444">{{ formdata.wdt_purchase_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收货仓库:" prop="warehouse_no">
              <span class="bold fz-m color444">{{ formdata.warehouse_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="建单人:" prop="create_user_name">
              <span class="bold fz-m color444">{{ formdata.create_user_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="建单时间:" prop="create_time">
              <span class="bold fz-m color444">{{ parseTime(formdata.create_time) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="预计到货时间:" prop="expected_ariv_time">
              <span class="bold fz-m color444">{{ parseTime(formdata.expected_ariv_time) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购量:" prop="num">
              <span class="bold fz-m color444">{{ formdata.num }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="总金额（RMB）:" prop="total_amount_rmb">
              <el-tooltip content="总金额（RMB）=货款+运费+税费等" placement="top" effect="dark">
                <i class="el-icon-info"></i>
              </el-tooltip>
              <span class="bold fz-m color444">{{ amountFormat(formdata.total_amount_rmb+formdata.ladingbill_amount) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="入库总金额（RMB）:" prop="stockin_cost">
              <span class="bold fz-m color444">{{ amountFormat(formdata.stockin_cost) }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="附件:" prop="upload_url">
              <UploadFile v-if="dialogDetailFormVisible" id="logo" :files="formdata.upload_url" :accepted-files="'.xlsx,.pdf,.doc,.png,.jpg,'" :max-files="999999" :is-allow="false"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-tabs v-trim v-model="activeName" @tab-click="handleClick">

          <el-tab-pane label="商品详情" name="second">
            <el-row>
              <!-- <el-col :span="6">
                <el-form-item label='货款付款状态:' prop='pay_goods_status'>
                  <span class="bold fz-m color444" v-if="formdata.pay_goods_status=='Y'">已付款</span>
                  <span class="bold fz-m color444" v-if="formdata.pay_goods_status=='N'">未付款</span>
                  <span class="bold fz-m color444" v-if="formdata.pay_goods_status=='P'">部分付款</span>
                </el-form-item>
              </el-col> -->
              <el-col :span="6">
                <el-form-item label="货款发票:" prop="invoice_status">
                  <span class="bold fz-m color444">{{ getInvoiceStatus(formdata.invoice_status) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="币种:" prop="currency_code">
                  <span class="bold fz-m color444">{{ formdata.currency_code }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="汇率:" prop="exchange_rate">
                  <span class="bold fz-m color444">{{ formdata.exchange_rate }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="货款总额(原币):" prop="goods_total_amount">
                  <span class="bold fz-m color444">{{ amountFormat(formdata.goods_total_amount) }}</span>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="货款总额(RMB):" prop="goods_total_amount">
                  <span class="bold fz-m color444">{{ amountFormat(formdata.total_amount_rmb) }}</span>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="24">
                <el-table ref="related_detail_list" :key="3" :data="chooseGoodsList" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
                  <el-table-column label="序号" type="index" width="50" align="center"/>
                  <el-table-column label="商品编码" prop="goods_no" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.goods_no }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="商品名称" width="300" prop="goods_name" align="left">
                    <template slot-scope="scope">
                      <el-tag class="primary" size="mini">{{ scope.row.brand_name }}</el-tag>
                      <span>{{ scope.row.goods_name }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="条形码" width="120" prop="barcode" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.barcode }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="含税单价(原币)" prop="price" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat(scope.row.price) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="含税单价(RMB)" prop="price" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat(scope.row.price*formdata.exchange_rate) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="调整后单价(RMB)" prop="fix_price" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat(scope.row.fix_price) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="采购量" prop="num" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.num }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="已入库数量" prop="stockin_num" align="left">
                    <template slot-scope="scope">
                      <span>{{ scope.row.stockin_num }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="货款金额(原币)" prop="pre_tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat((scope.row.price*scope.row.num).toFixed(2)) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="货款金额(RMB)" prop="pre_tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat((scope.row.price*scope.row.num*formdata.exchange_rate).toFixed(2)) }}</span>
                    </template>
                  </el-table-column>
                  <el-table-column label="调整后金额(RMB)" prop="pre_tax_amount" align="right">
                    <template slot-scope="scope">
                      <span>{{ amountFormat((scope.row.fix_price*scope.row.num).toFixed(2)) }}</span>
                    </template>
                  </el-table-column>
                </el-table>
              </el-col>
            </el-row>
          </el-tab-pane>
          <el-tab-pane label="入库单详情" name="first">
            <el-table ref="stockinList" :key="4" :data="stockinList" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
              <el-table-column label="入库单号" prop="order_no" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.order_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="类别" prop="order_type_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.order_type_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="仓库" prop="warehouse_name" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.warehouse_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="金额" prop="goods_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.goods_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="采购量" prop="goods_count" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.goods_count }}</span>
                </template>
              </el-table-column>
              <el-table-column label="创建时间" prop="created_time" align="left">
                <template slot-scope="scope">
                  <span>{{ parseTime(scope.row.created_time) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="国际费用" name="third">
            <el-table ref="freightInfo" :key="6" :data="freightInfo" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
              <el-table-column label="承运商" prop="logistics_company" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.logistics_company }}</span>
                </template>
              </el-table-column>
              <el-table-column label="入库单号" prop="stockin_no" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.stockin_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="汇率" prop="currency_rate" align="right">
                <template slot-scope="scope">
                  <span>{{ scope.row.currency_rate }}</span>
                </template>
              </el-table-column>
              <el-table-column label="国际运费实际金额(原币)" prop="actual_total_trans_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.actual_total_trans_fee) }}</span>
                  <el-tag type="primary">{{ scope.row.currency_code }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="国际运费实际金额(rmb)" prop="actual_total_trans_fee_rmb" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.actual_total_trans_fee_rmb) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="国际运费付款状态" prop="is_payed" align="center">
                <template slot-scope="scope">
                  <span v-if="scope.row.is_payed=='Y'">已付款</span>
                  <span v-if="scope.row.is_payed=='N'">未付款</span>
                  <span v-if="scope.row.is_payed=='P'">部分付款</span>
                </template>
              </el-table-column>
              <el-table-column label="国际运费发票状态" prop="invoice_status" align="center">
                <template slot-scope="scope">
                  <span>{{ getInvoiceStatus(scope.row.invoice_status) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="创建人/创建时间" width="130" prop="create_user_name" align="center">
                <template slot-scope="scope">
                  <span style="display:block">{{ scope.row.create_user_name }}</span>
                  <span style="display:block">{{ parseTime(scope.row.create_time) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
          <el-tab-pane label="国内报关费" name="fourth">
            <el-table ref="smallfreightList" :key="5" :data="smallfreightList" :height="300" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
              <el-table-column label="承运公司" prop="logistics_company" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.logistics_company }}</span>
                </template>
              </el-table-column>
              <el-table-column label="币种" width="40" prop="currency_code" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.currency_code }}</span>
                </template>
              </el-table-column>
              <el-table-column label="汇率" width="50" prop="currency_rate" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.currency_rate }}</span>
                </template>
              </el-table-column>
              <el-table-column label="入库单号" prop="order_no" align="left">
                <template slot-scope="scope">
                  <span>{{ scope.row.order_no }}</span>
                </template>
              </el-table-column>
              <el-table-column label="预估总额" width="60" prop="rate_total_trans_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.rate_total_trans_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="实际总额" width="60" prop="actual_total_trans_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.actual_total_trans_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="预估金额" width="60" prop="rate_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.rate_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="实际金额" width="60" prop="actual_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.actual_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="分摊金额" width="60" prop="share_amount" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.share_amount) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="报关费" width="60" prop="customs_clearing_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.customs_clearing_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="关税" width="60" prop="customs_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.customs_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="运费" width="60" prop="logistics_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.logistics_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="增值税" width="60" prop="premium_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.premium_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="船务费" width="60" prop="shipping_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.shipping_fee) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="保险费" width="60" prop="vat_fee" align="right">
                <template slot-scope="scope">
                  <span>{{ amountFormat(scope.row.vat_fee) }}</span>
                </template>
              </el-table-column>

              <el-table-column label="发票状态" width="60" prop="invoice_status" align="right">
                <template slot-scope="scope">
                  <span>{{ getInvoiceStatus(scope.row.invoice_status) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="付款状态" width="60" prop="is_payed" align="right">
                <template slot-scope="scope">
                  <span>
                    <span v-if="scope.row.is_payed=='Y'" class="bold fz-m color444">已付款</span>
                    <span v-if="scope.row.is_payed=='N'" class="bold fz-m color444">未付款</span>
                    <span v-if="scope.row.is_payed=='P'" class="bold fz-m color444">部分付款</span>
                  </span>
                </template>
              </el-table-column>
              <el-table-column label="创建人/创建时间" width="130" prop="create_user_name" align="center">
                <template slot-scope="scope">
                  <span style="display:block">{{ scope.row.create_user_name }}</span>
                  <span style="display:block">{{ parseTime(scope.row.create_time) }}</span>
                </template>
              </el-table-column>
            </el-table>
          </el-tab-pane>
        </el-tabs>

      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDetailFormVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <!-- 打开申请付款 -->
    <el-dialog :title="'申请付款'" :visible.sync="dialogApplyFormVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="80%">
      <el-table ref="purchaseList" :key="6" :data="purchaseApplyList" :height="250" border fit stripe highlight-current-row style="width:100%" header-cell-class-name="headerstyle">
        <el-table-column label="采购单号" sortable="custom" prop="purchase_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购单金额" sortable="custom" prop="total_amount_rmb" align="left">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.total_amount_rmb) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购单数量" sortable="custom" prop="num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请付款金额" sortable="custom" prop="apply_payment_amout" align="left">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.apply_payment_amout" :disabled="applyFormData.pay_after==1?true:false" :min="0" :max="scope.row.total_amount_rmb" @change="addTotalAmount"/>
          </template>
        </el-table-column>
        <el-table-column label="已付款金额" sortable="custom" prop="goods_payed_amount" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_payed_amount }}</span>
          </template>
        </el-table-column>
        <el-table-column label="入库单金额" sortable="custom" prop="rk_amount" align="right">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.rk_amount) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="入库单商品数量" sortable="custom" prop="rk_num" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.rk_num }}</span>
          </template>
        </el-table-column>
      </el-table>
      <el-divider content-position="left">付款信息</el-divider>
      <el-form ref="applyruleForm" :model="applyFormData" :rules="applyrules" label-width="180px" class="demo-ruleForm">
        <el-row>
          <el-col :span="6">
            <el-form-item label="供应商名称" prop="provider_name">
              <el-input v-trim v-model="applyFormData.provider_name" :disabled="true"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="采购单类型" prop="pay_after">
              <el-select v-trim v-model="applyFormData.pay_after" :disabled="true" clearable filterable placeholder="采购单类型">
                <el-option v-for="item in pay_after" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="付款公司" prop="payer">
              <el-select v-trim v-model="applyFormData.payer" filterable placeholder="请选择付款公司">
                <el-option v-for="item in payer" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="付款方式" prop="pay_type">
              <el-select v-trim v-model="applyFormData.pay_type" filterable placeholder="请选择付款方式">
                <el-option v-for="item in pay_type" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="付款币种" prop="currency_code">
              <el-select v-trim v-model="applyFormData.currency_code" :disabled="true" clearable filterable placeholder="请输入币种">
                <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="付款总额" prop="apply_amount">
              <el-input v-trim v-model="applyFormData.apply_amount" placeholder="采购单付款总额" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="付款日期" prop="pay_date">
              <el-date-picker v-trim v-model="applyFormData.pay_date" type="date" placeholder="请选择需要付款的日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="发票状态" prop="invoice_status">
              <el-select v-trim v-model="applyFormData.invoice_status" :disabled="true" clearable filterable placeholder="请输入发票状态">
                <el-option v-for="item in invoice_status" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="收款方" prop="account_id">
              <el-select v-trim v-model="applyFormData.account_id" clearable filterable placeholder="选择收款方" @change="chooseBankInfo">
                <el-option v-for="item in account_list" :key="item.id" :label="item.account_name+'('+item.account_no+')'" :value="item.id"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="开户行" prop="bank_name">
              <el-input v-trim v-model="applyFormData.bank_name" placeholder="开户行" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="账号" prop="account_no">
              <el-input v-trim v-model="applyFormData.account_no" placeholder="账号" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="开户行地址" prop="bank_addr">
              <el-input v-trim v-model="applyFormData.bank_addr" placeholder="开户行地址" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="企业地址" prop="company_addr">
              <el-input v-trim v-model="applyFormData.company_addr" placeholder="企业地址" disabled/>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="SWIFTCODE" prop="swift_code">
              <el-input v-trim v-model="applyFormData.swift_code" placeholder="SWIFTCODE" disabled/>
            </el-form-item>
          </el-col>
          <!-- <el-col :span="6">
            <el-form-item label='申请部门' prop='dept_id'>
              <el-select v-trim v-model='applyFormData.dept_id' clearable filterable placeholder='请输入申请部门'>
                <el-option v-for="item in deptList" :key="item.node_id" :label="item.member_name" :value="item.node_id">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col> -->
          <el-col :span="12">
            <el-form-item label="付款事由" prop="pay_reason">
              <el-input v-trim v-model="applyFormData.pay_reason" type="textarea" rows="3"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="备注" prop="apply_remark">
              <el-input v-trim v-model="applyFormData.apply_remark" type="textarea" rows="3"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="上传附件" prop="upload_url">
              <UploadFile v-if="dialogApplyFormVisible" id="logo" :files="applyFormData.upload_url" :accepted-files="'.xlsx,.pdf,.doc,.png,.jpg,'" :max-files="999999" :disabled="true" @changeFile="changeFile1"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogApplyFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplyApply()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 费用单申请 -->
    <UnapportionedList v-if="isunapportionedListShow" ref="unapportionedList" :height="height" />

    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetPurchaseOrderList,
  CreatePurchaseOrder,
  GetCreateUser,
  GetProviderByName,
  GetGoodsList,
  GetPurchaseWarehouse,
  GetTaxByUsConpamy,
  GetPurchaseOrderDetail,
  EditCshopGoodsPlan,
  CancelPurchaseOrder,
  SendDingTalkApply4PurchaseOrder,
  SendWTDApply4PurchaseOrder,
  SplitPurchaseOrder,
  AddRemark2PurchaseOrder,
  GetStockinDetail,
  GetPurchaseOrderFreight,
  GetPurchaseOrderInnerFreight,
  ExportPurchaseList,
  CanApplyPayment,
  SendDingTalkPayment4PurchaseOrder,
  GetDingDept,
  GetBankAccountByProviderNo,
  ImportPurchaseOrderGoods
} from '@/api/stockcontrol'
import { logList } from '@/api/log'
import {
  GetBaseDataByCodetype,
  GetCurrencyFinanceRate,
  GetUserDingDept
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import UploadFile from '@/components/UploadFile'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import Recombination from '@/components/Recombination'
import UnapportionedList from './components/UnapportionedList'
export default {
  name: 'PurchaseList',
  components: {
    Pagination,
    Contextmenu,
    UploadFile,
    Log,
    UnapportionedList,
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
      tableKey: 0,
      total: 0,
      total1: 0,
      listLoading: true, // 加载loading
      listLoading1: true,
      loading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listQuery1: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      type: 'create',
      dialogFormVisible: false,
      dialogTableVisible: false,
      dialogSplitFormVisible: false,
      dialogRemarkFormVisible: false,
      dialogDetailFormVisible: false,
      dialogApplyFormVisible: false,
      dialogImportVisible: false,
      isunapportionedListShow: false,
      formdata: {},
      applyFormData: {}, // 付款信息
      rules: {
        provider_no: [
          { required: true, message: '请填写供应商名称', trigger: 'change' }
        ],
        warehouse_no: [
          { required: true, message: '请填写仓库名称', trigger: 'change' }
        ],
        expected_ariv_time: [
          { required: true, message: '请填写预计到货时间', trigger: 'change' }
        ],
        currency_code: [
          { required: true, message: '请填写币种', trigger: 'change' }
        ],
        department_code: [
          { required: true, message: '请选择采购部门', trigger: 'change' }
        ],
        cg_type: [
          { required: true, message: '请选择采购类型', trigger: 'change' }
        ]
      },
      applyrules: {
        pay_date: [
          { required: true, message: '请选择付款日期', trigger: 'change' }
        ],
        account_id: [
          { required: true, message: '请选择收款方账号', trigger: 'change' }
        ],
        pay_reason: [
          { required: true, message: '请填写付款事由', trigger: 'change' }
        ]
      },
      us_company_list: [],
      userList: [],
      providerList: [],
      account_list: [],
      order_status: [
        {
          label: '编辑中',
          value: 1
        },
        {
          label: '已取消',
          value: -1
        },
        {
          label: '审核中',
          value: 2
        },
        {
          label: '待推送',
          value: 3
        },
        {
          label: '审核驳回',
          value: -2
        },
        {
          label: '推送失败',
          value: -3
        },
        {
          label: '待收货',
          value: 4
        },
        {
          label: '部分到货',
          value: 5
        },
        {
          label: '待结算',
          value: 6
        },
        {
          label: '部分到货待结算',
          value: 7
        },
        {
          label: '待财审',
          value: 8
        },
        {
          label: '付款审核驳回',
          value: 9
        },
        {
          label: '已完成',
          value: 10
        }
      ],

      // 1编辑中，-1已取消，审核中2，审核通过（待推送）3，审核驳回-2\r\n 推送失败-3，推送成功（待收货）4，部分到货5，已到货（待结算）6,部分到货完成（待结算）7\r\n 付款待财审8，付款审核驳回9，已完成10
      invoice_status: [
        {
          label: '未提交',
          value: 1
        },
        {
          label: '待审核',
          value: 2
        },
        {
          label: '已驳回',
          value: 3
        },
        {
          label: '部分归档',
          value: 4
        },
        {
          label: '已归档',
          value: 5
        }
      ],
      // invoice_status 货款发票状态 1未提交 2待审核 3已驳回 4部分归档 5已归档
      department_code: [
        { label: '采购部', value: 1 },
        { label: '品牌部', value: 2 },
        { label: '战略品牌部', value: 3 }
      ],
      pay_after: [
        { label: '先货后款', value: 1 },
        { label: '先款后货', value: 2 }
      ],
      payer: [],
      pay_type: [],
      warehouseList: [],
      currencyList: [],
      goodsList: [],
      chooseGoodsList: [],
      goodsNoList: [],
      logList: [],
      activeName: 'second',
      stockinList: [],
      freightInfo: [],
      smallfreightList: [],
      purchaseApplyList: [],
      multipleSelection: [],
      deptList: [],
      deptListNails: [],
      importData: {
        upload_url: ''
      },
      isClick: false,
      cg_typeList: [
        {
          name: '护肤',
          value: '护肤'
        },
        {
          name: '彩妆',
          value: '彩妆'
        },
        {
          name: '其他',
          value: '其他'
        }
      ],
      ahref:
        process.env.BASE_CDN_API + '/erpapi/Uploads/20200325/采购单商品导入模板_135fb4dc-d468-42db-b967-975242f96b09.xlsx'
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      if (this.listQuery.time) {
        this.listQuery.create_time_fr = this.listQuery.time[0] + ' 00:00:00'
        this.listQuery.create_time_to = this.listQuery.time[1] + ' 23:59:59'
      }
      // 如果ycg开头 传预采购单字段
      if (this.listQuery.purchase_orderNo) {
        if (this.listQuery.purchase_orderNo.indexOf('Y') > -1) {
          this.listQuery.purchase_no = this.listQuery.purchase_orderNo
          this.listQuery.wdt_purchase_no = ''
        } else {
          this.listQuery.wdt_purchase_no = this.listQuery.purchase_orderNo
          this.listQuery.purchase_no = ''
        }
      } else {
        this.listQuery.wdt_purchase_no = ''
        this.listQuery.purchase_no = ''
      }
      GetPurchaseOrderList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        GetProviderByName({ provider_name: query }).then(response => {
          this.loading = false
          if (response.data.res_status_code == 0) {
            this.providerList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.options = []
      }
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'us_company' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.us_company_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'dingtalk_purchase_order_payer' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.payer = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({
        codetype: 'dingtalk_purchase_order_pay_type'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.pay_type = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetPurchaseWarehouse().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCreateUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.userList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'currency' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.currencyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetDingDept().then(res => {
        if (res.data.res_status_code == 0) {
          this.deptList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetUserDingDept().then(res => {
        if (res.data.res_status_code == 0) {
          this.deptListNails = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery.direction = 'asc'
      } else {
        this.listQuery.direction = ''
      }
      this.listQuery.order_by = prop
      this.getList()
    },
    sortChange1(data) {
      const { prop, order } = data
      if (order == 'descending') {
        this.listQuery1.direction = 'desc'
      } else if (order == 'ascending') {
        this.listQuery1.direction = 'asc'
      } else {
        this.listQuery1.direction = ''
      }
      this.listQuery1.order_by = prop
      this.getGoodList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleFilter1() {
      this.listQuery1.page_no = 1
      this.getGoodList()
    },
    // 新增
    handleAdd() {
      this.formdata = Object.assign({}, {})
      this.$set(this.formdata, 'pay_after', 1)
      this.$set(
        this.formdata,
        'department_code',
        this.department_code[0].value
      )
      this.chooseGoodsList = []
      this.goodsNoList = []
      this.activeTableRow.order_status = 1
      this.dialogFormVisible = true
      this.type = 'create'
    },
    // 编辑
    handleEdit() {
      this.getPurchaseOrderDetail()
      this.dialogFormVisible = true
      this.type = 'edit'
    },
    // 获取订单详情
    getPurchaseOrderDetail() {
      GetPurchaseOrderDetail({ id: this.activeTableRow.id }).then(response => {
        if (response.data.res_status_code == 0) {
          if (response.data.res_content.provider_no) {
            GetProviderByName({
              provider_name: response.data.res_content.provider_name
            }).then(response => {
              this.loading = false
              if (response.data.res_status_code == 0) {
                this.providerList = response.data.res_content
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
          var List = []
          var NoList = []
          response.data.res_content.remark = ''
          this.formdata = Object.assign({}, response.data.res_content)
          this.formdata.detail_list.forEach(element => {
            this.$set(element, 'goods_no', element.spec_no)
            this.$set(element, 'num1', 0)
            List.push(element)
            NoList.push(element.spec_no)
          })
          this.$set(
            this.formdata,
            'pre_tax_total_amount_rmb',
            Number(
              Number(this.formdata.pre_tax_total_amount) *
                this.formdata.exchange_rate
            ).toFixed(2)
          )
          this.chooseGoodsList = this.formdata.detail_list
          this.goodsNoList = NoList
          this.getFormdataTax()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 提交
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.isClick = true
          const formdata = Object.assign({}, this.formdata)
          formdata.detail_list = this.chooseGoodsList
          if (this.type == 'create') {
            CreatePurchaseOrder(formdata).then(response => {
              this.isClick = false
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogFormVisible = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else if (this.type == 'edit') {
            EditCshopGoodsPlan(formdata).then(response => {
              this.isClick = false
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogFormVisible = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          }
        } else {
          return false
        }
      })
    },
    // 取消采购单
    handleCancel() {
      this.$confirm('此操作将取消此采购单, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CancelPurchaseOrder({ id: this.activeTableRow.id }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 提交订单审核
    handleDingCheck(row) {
      this.$confirm('确认提交钉钉/飞书审核吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const form = {
            is_official: 1,
            data_list: []
          }
          form.data_list.push(this.activeTableRow)
          SendDingTalkApply4PurchaseOrder(form).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '提交成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },

    // 提交旺店通订单
    handlePushWdt() {
      this.$confirm('确认推送旺店通？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          SendWTDApply4PurchaseOrder(this.activeTableRow).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '推送成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 打开拆分订单弹窗，并请求详情
    handleSplitOrder() {
      this.getPurchaseOrderDetail()
      this.dialogSplitFormVisible = true
    },
    // 停止等待
    handleStopWait() {
      this.$confirm('确认停止等待？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          StopPurchaseOrder({ id: this.activeTableRow.id }).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 打开详情
    handleOpenDetail() {
      this.getPurchaseOrderDetail()
      this.dialogDetailFormVisible = true
      this.getStockInList()
    },
    //  切换详情的tab
    handleClick(e) {
      if (e.name == 'first') {
        this.getStockInList()
      }
      if (e.name == 'third') {
        this.getOrderFreight()
      }
      if (e.name == 'fourth') {
        this.getOrderLabel()
      }
    },
    // 获取入库单列表
    getStockInList() {
      GetStockinDetail({
        id: this.activeTableRow.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.stockinList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    //  获取大运费
    getOrderFreight() {
      GetPurchaseOrderFreight({
        id: this.activeTableRow.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.freightInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    //  获取小运费及标签
    getOrderLabel() {
      GetPurchaseOrderInnerFreight({
        id: this.activeTableRow.id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.smallfreightList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开备注弹框
    handleOpenRemark() {
      this.dialogRemarkFormVisible = true
      // 获取备注列表
      logList({
        page_size: 999,
        page_no: 1,
        operation_name: 'pre_pruchase_order_remark_edit',
        key: this.activeTableRow.purchase_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.logList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 导出
    handleDownload() {
      ExportPurchaseList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 打开申请付款
    handleApplyPay(i) {
      this.purchaseApplyList = []
      if (i == 1) {
        this.purchaseApplyList = this.multipleSelection
      } else {
        this.purchaseApplyList.push(this.activeTableRow)
      }

      CanApplyPayment(this.purchaseApplyList).then(res => {
        if (res.data.res_status_code == 0) {
          this.purchaseApplyList = res.data.res_content.order_list
          this.$set(
            this.applyFormData,
            'account_id',
            res.data.res_content.bank_account_id
          )
          this.$set(
            this.applyFormData,
            'provider_name',
            this.purchaseApplyList[0].provider_name
          )
          this.$set(
            this.applyFormData,
            'provider_no',
            this.purchaseApplyList[0].provider_no
          )
          this.$set(
            this.applyFormData,
            'pay_after',
            this.purchaseApplyList[0].pay_after
          )
          this.$set(
            this.applyFormData,
            'currency_code',
            this.purchaseApplyList[0].currency_code
          )
          this.$set(
            this.applyFormData,
            'invoice_status',
            this.purchaseApplyList[0].invoice_status
          )
          this.$set(this.applyFormData, 'payer', '上海缙嘉')
          this.$set(this.applyFormData, 'pay_type', '网银转账')
          this.getBankInfoList()
          // 如果是现货后款,金额为已入库金额-
          if (this.applyFormData.pay_after == 1) {
            this.purchaseApplyList.forEach(element => {
              element.apply_payment_amout =
                element.rk_amount - element.goods_payed_amount
            })
          } else {
            this.purchaseApplyList.forEach(element => {
              element.apply_payment_amout =
                element.total_amount_rmb - element.goods_payed_amount
            })
          }
          this.addTotalAmount()
          this.dialogApplyFormVisible = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getBankInfoList() {
      GetBankAccountByProviderNo({
        provider_no: this.applyFormData.provider_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.account_list = response.data.res_content

          if (this.applyFormData.account_id == 0) {
            this.$set(this.applyFormData, 'account_id', '')
            if (this.account_list.length > 0) {
              this.$set(
                this.applyFormData,
                'account_id',
                this.account_list[0].id
              )
            } else {
              this.$set(this.applyFormData, 'bank_name', '')
              this.$set(this.applyFormData, 'account_name', '')
              this.$set(this.applyFormData, 'account_no', '')
              this.$set(this.applyFormData, 'bank_addr', '')
              this.$set(this.applyFormData, 'company_addr', '')
              this.$set(this.applyFormData, 'swift_code', '')
              this.$set(this.applyFormData, 'payee_info', {})
            }
          }

          this.chooseBankInfo()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    chooseBankInfo() {
      this.$set(this.applyFormData, 'bank_name', '')
      this.$set(this.applyFormData, 'account_name', '')
      this.$set(this.applyFormData, 'account_no', '')
      this.$set(this.applyFormData, 'bank_addr', '')
      this.$set(this.applyFormData, 'company_addr', '')
      this.$set(this.applyFormData, 'swift_code', '')
      this.$set(this.applyFormData, 'payee_info', {})
      this.account_list.forEach(element => {
        if (this.applyFormData.account_id == element.id) {
          this.$set(this.applyFormData, 'bank_name', element.bank_name)
          this.$set(this.applyFormData, 'account_name', element.account_name)
          this.$set(this.applyFormData, 'account_no', element.account_no)
          this.$set(this.applyFormData, 'bank_addr', element.bank_addr)
          this.$set(this.applyFormData, 'company_addr', element.company_addr)
          this.$set(this.applyFormData, 'swift_code', element.swift_code)
          this.$set(this.applyFormData, 'payee_info', element)
        }
      })
    },
    // 提交付款申请
    submitApplyApply() {
      this.$refs['applyruleForm'].validate(valid => {
        if (valid) {
          this.applyFormData.data_list = this.purchaseApplyList
          // this.deptList.forEach(element => {
          //   if (this.applyFormData.dept_id == element.node_id) {
          //     this.applyFormData.dept_name = element.member_name;
          //   }
          // });
          this.applyFormData.is_official = 1
          SendDingTalkPayment4PurchaseOrder(this.applyFormData).then(res => {
            if (res.data.res_status_code == 0) {
              this.dialogApplyFormVisible = false
              this.$message({
                type: 'success',
                message: '提交申请成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    addTotalAmount() {
      let amount = 0
      const purchaseApplyList = Object.assign([], this.purchaseApplyList)
      purchaseApplyList.forEach(element => {
        amount = amount + element.apply_payment_amout
      })
      this.$set(this.applyFormData, 'apply_amount', amount)
    },
    // 拆单接口
    submitApplySplit() {
      const goodsList = []
      this.chooseGoodsList.forEach(element => {
        if (element.num1 && element.num1 > 0) {
          goodsList.push({
            spec_no: element.spec_no,
            weight: element.weight,
            num: element.num1
          })
        }
      })
      SplitPurchaseOrder({
        new_warehouse_no: this.formdata.warehouse_no,
        src_order_id: this.formdata.id,
        new_goods_detail: goodsList
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '拆单成功'
          })
          this.dialogSplitFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 写备注
    submitApplyRemark() {
      AddRemark2PurchaseOrder({
        id: this.activeTableRow.id,
        purchase_no: this.activeTableRow.purchase_no,
        remark: this.formdata.remark
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '填写成功'
          })
          this.dialogRemarkFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 获取汇率
    getCurrencyRate() {
      GetCurrencyFinanceRate({
        currency_code: this.formdata.currency_code
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.formdata, 'exchange_rate', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    changeFile(i) {
      this.formdata.upload_url = i
    },
    changeFile1(i) {
      this.applyFormData.upload_url = i
    },
    changeImport(i) {
      this.importData.upload_url = i
    },
    // 更改仓库，更新数据
    getWareHouseNo() {
      this.warehouseList.forEach(element => {
        if (element.warehouse_no == this.formdata.warehouse_no) {
          this.formdata.us_company_code = element.us_company_code
          this.formdata.us_company = element.us_company
        }
      })
      this.$set(this.listQuery1, 'warehouse_no', this.formdata.warehouse_no)
      this.getFormdataTax()
    },
    // 获取税率
    getFormdataTax() {
      GetTaxByUsConpamy({
        us_company_code: this.formdata.us_company_code,
        provider_no: this.formdata.provider_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(this.formdata, 'tax_rate', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getContactAndMobile() {
      this.providerList.forEach(element => {
        if (element.provider_no == this.formdata.provider_no) {
          this.$set(this.formdata, 'contact', element.contact)
          this.$set(this.formdata, 'mobile', element.mobile)
          this.$set(this.formdata, 'provider_name', element.provider_name)
        }
      })
    },
    getStatus(item) {
      let label = ''
      this.order_status.forEach(element => {
        if (element.value == item) {
          label = element.label
        }
      })
      return label
    },
    getInvoiceStatus(item) {
      let label = ''
      this.invoice_status.forEach(element => {
        if (element.value == item) {
          label = element.label
        }
      })
      return label
    },
    // 打开商品列表弹窗
    addProduct() {
      this.dialogTableVisible = true
      this.getGoodList()
    },
    // 添加商品进采购单
    addPurchase(index, item) {
      console.log(index, item)
      var List = this.chooseGoodsList
      var NoList = this.goodsNoList
      this.$set(item, 'tax_rate', this.formdata.tax_rate)
      this.$set(item, 'spec_no', item.goods_no)
      if (index !== 'import') {
        this.$set(item, 'num', 1)
        this.$set(item, 'price', item.last_price)
      }
      if (NoList.indexOf(item.goods_no) < 0) {
        List.push(item)
        NoList.push(item.goods_no)
        this.$set(this, 'chooseGoodsList', List)
        this.goodsNoList = NoList
        this.getTotalPrice()
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入采购单'
        })
      }
    },
    // 打开导入弹框
    handleOpenBatch() {
      this.dialogImportVisible = true
      this.$nextTick(() => {
        this.$refs.import.resetFields()
      })
    },
    handleImport() {
      // 对导入的商品的处理
      const loading = this.$loading({
        lock: true,
        text: '数据处理中',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      ImportPurchaseOrderGoods({
        file_path: this.importData.upload_url,
        warehouse_no: this.formdata.warehouse_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.goodsList = response.data.res_content
          this.goodsList.forEach(element => {
            this.addPurchase('import', element)
          })
          this.dialogImportVisible = false
          loading.close()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 从采购单删除商品
    delPurchase(index, item) {
      var List = this.chooseGoodsList
      var NoList = this.goodsNoList
      var i = NoList.indexOf(item.goods_no)
      NoList.splice(i, 1)
      List.splice(i, 1)
      this.$set(this, 'chooseGoodsList', List)
      this.goodsNoList = NoList
      this.getTotalPrice()
    },
    // 计算
    getTotalPrice() {
      let total_amount = 0 // 税后总金额原币
      let pre_tax_total_amount = 0 // 税前总金额原币
      const chooseGoodsList = this.chooseGoodsList
      let num = 0
      chooseGoodsList.forEach(element => {
        if (element.num && element.price) {
          this.$set(
            element,
            'amount',
            Number(element.num * element.price).toFixed(2)
          )
          this.$set(
            element,
            'pre_tax_amount',
            Number(
              element.num * (element.price / (1 + Number(element.tax_rate)))
            ).toFixed(2)
          )
          // 税后
          total_amount = Number(
            Number(total_amount) + Number(element.num) * Number(element.price)
          ).toFixed(2)
          // 税前
          pre_tax_total_amount = Number(
            Number(pre_tax_total_amount) +
              Number(
                element.num * (element.price / (1 + Number(element.tax_rate)))
              )
          ).toFixed(2)
          num = num + element.num
        }
      })
      this.$set(this, 'chooseGoodsList', chooseGoodsList)
      this.$set(this.formdata, 'total_amount', total_amount)
      this.$set(this.formdata, 'num', num)
      this.$set(this.formdata, 'pre_tax_total_amount', pre_tax_total_amount)
      this.$set(
        this.formdata,
        'total_amount_rmb',
        Number(Number(total_amount) * this.formdata.exchange_rate).toFixed(2)
      )
      this.$set(
        this.formdata,
        'pre_tax_total_amount_rmb',
        Number(
          Number(pre_tax_total_amount) * this.formdata.exchange_rate
        ).toFixed(2)
      )
    },
    getGoodList() {
      this.listLoading1 = true
      GetGoodsList(this.listQuery1).then(response => {
        this.listLoading1 = false
        if (response.data.res_status_code == 0) {
          this.goodsList = response.data.res_content.data_list
          this.total1 = response.data.res_content.total_count
          if (this.$refs.goodsList) {
            this.$refs.goodsList.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    renderHeader(h, { column, $index }, index) {
      const message = [
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        {
          name: '税率',
          des:
            '1. 小规模纳税人，来票税点为3%；2.一般纳税人，来票税点默认为13%，包括但不限于农产品等特殊物品为0%或9%的情况 '
        },
        { name: '不含税金额(原币)', des: '不含税金额=含税单价/（1+税率）*数量' }
      ]
      return h('span', {}, [
        h('span', {}, message[$index].name),
        h(
          'el-tooltip',
          {
            props: {
              placement: 'top-start',
              effect: 'dark',
              content: message[$index].des
            }
          },
          [h('i', { class: 'el-icon-info' }, '')]
        )
      ])
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime(row, column) {
      if (column.property == 'expect_goods_pay_date') { return parseTime(row.expect_goods_pay_date) }
      if (column.property == 'invoice_date') return parseTime(row.invoice_date)
      if (column.property == 'goods_payed_date') { return parseTime(row.goods_payed_date) }
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.stockin_match == 2) {
        return 'delete-row'
      }
      return ''
    },
    handleAddFee() {
      this.isunapportionedListShow = true
      this.$nextTick(() => {
        this.$refs['unapportionedList'].handleOpenDialog()
      })
    },
    handleCloseunapportioned() {
      this.isunapportionedListShow = false
    },
    // demo
    handleArrowUp() {
      console.log('上一个')
    },
    handleArrowDown() {
      console.log('下一个')
    },
    handleArrowReresh() {
      console.log('刷新')
    },
    handleBeforeClose() {
      console.log('关闭之前')
    },
    //
    amountFormat,
    parseTime
  }
}
// {"search":[{"type":"select","placeholder":"公司主体","model":"us_company","dataname":"","func":"GetBaseDataByCodetype","label":"name","value":"value","format":"","data":"us_company_list"},{"type":"input","placeholder":"采购单号","model":"purchase_no"},{"type":"input","placeholder":"采购单状态","model":"order_status"},{"type":"input","placeholder":"货款发票状态","model":"invoice_status"},{"type":"input","placeholder":"供应商名称","model":"provider_name"},{"type":"select","placeholder":"仓库名称","model":"warehouse_no","data":"warehouseList","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"type":"input","placeholder":"建单人","model":"create_user_name"},{"type":"datepicker","placeholder":"建单时间","model":"create_time_yyyymmdd"}],"button":{"add":true,"delete":false,"edit":true},"table":[{"label":"原始单号","prop":"purchase_no","type":"text","content":"purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"原始单号","placeholder":"原始单号","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"公司主体","prop":"us_company","type":"text","content":"us_company","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"公司主体","placeholder":"公司主体","model":"us_company","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"旺店通采购单号","prop":"purchase_no","type":"text","content":"purchase_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"供应商名称","prop":"provider_name","type":"text","content":"provider_name","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"供应商名称","placeholder":"供应商名称","model":"provider_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购单状态","prop":"order_status","type":"tag","content":"order_status","is_edit":false,"enum":[{"status_code":"1","status":"编辑中","type":"primary"},{"type":"info","status_code":"-1","status":"已取消"},{"type":"primary","status_code":"2","status":"审核中"},{"type":"success","status_code":"3","status":"待推送"},{"type":"danger","status_code":"-1","status":"审核驳回"},{"type":"danger","status_code":"-3","status":"推送失败"},{"type":"primary","status_code":"4","status":"待收货"},{"type":"primary","status_code":"5","status":"部分到货"},{"type":"primary","status_code":"6","status":"待结算"},{"type":"primary","status_code":"7","status":"部分到货待结算"},{"type":"primary","status_code":"8","status":"待财审"},{"type":"danger","status_code":"9","status":"付款审核驳回"},{"type":"success","status_code":"10","status":"已完成"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"仓库名称","prop":"warehouse_name","type":"text","content":"warehouse_name","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"仓库名称","placeholder":"仓库名称","model":"warehouse_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"重量(kg)","prop":"weight","type":"text","content":"weight","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"件数（pcs）","prop":"num","type":"text","content":"num","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"币种","prop":"currency_code","type":"text","content":"currency_code","is_edit":true,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"币种","placeholder":"币种","model":"currency_code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款金额","prop":"total_amount","type":"text","content":"total_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购总额(RMB)","prop":"total_amount_rmb","type":"text","content":"total_amount_rmb","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"Credit金额","prop":"credit_amount","type":"text","content":"credit_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款未支付金额","prop":"goods_unpayed_amount","type":"text","content":"goods_unpayed_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款应付日期","prop":"expect_goods_pay_date","type":"time","content":"expect_goods_pay_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"invoice日期","prop":"invoice_date","type":"time","content":"invoice_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"货款支付日期","prop":"goods_payed_date","type":"time","content":"goods_payed_date","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款单","prop":"payment_no","type":"text","content":"payment_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"付款单已付","prop":"audit_amount","type":"text","content":"audit_amount","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"提单号","prop":"lading_bill_no","type":"text","content":"lading_bill_no","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"采购备注","prop":"remark","type":"text","content":"remark","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单人","prop":"create_user_name","type":"text","content":"create_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"建单时间","prop":"create_time_yyyymmdd","type":"text","content":"create_time_yyyymmdd","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"修改人\t","prop":"update_user_name","type":"text","content":"update_user_name","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"修改时间\t","prop":"update_time_yyyymmdd","type":"text","content":"update_time_yyyymmdd","is_edit":false,"enum":[{"status_code":"","status":"","type":""}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[{"type":"input","label":"公司主体","placeholder":"公司主体","model":"us_company","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"供应商名称","placeholder":"供应商名称","model":"provider_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"仓库名称","placeholder":"仓库名称","model":"warehouse_name","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""},{"type":"input","label":"币种","placeholder":"币种","model":"currency_code","isRequire":true,"data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}],"name":"purchaseList","file":"stockcontrol","pagesize":"50","port":"GetPurchaseOrderList","saveport":"CreatePurchaseOrder","deleteport":"","iscontextmenu":true,"isCustomize":false}
</script>
<style lang="scss" scoped>
/deep/.el-table .delete-row {
  background-color: #acd0ce;
}
/deep/.el-table .delete-row td {
  background-color: #acd0ce !important;
  color: #555;
}
.UnapportionedListDialog {
  background-color: #f9f9f9;
}
</style>

