<template>
  <div>
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.trade_no" placeholder="请输入原始单号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="请选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseNoList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.trade_status" clearable filterable placeholder="请选择订单状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in trade_status_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="请输入SKU" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.buyer_nick" placeholder="请输入客户网名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.create_user_id" clearable filterable placeholder="请选择下单人" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in orderCreatorList" :key="item.id" :label="item.user_name" :value="item.id"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleCreateOrder">手工建单</el-button>
      <el-button v-waves :disabled="multipleSelection==0" class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
      @sort-change="sortChange"
      @row-dblclick="handleGetShopList"
      @selection-change="handleTableSelection">
      <el-table-column
        type="selection"
        width="55"/>
      <el-table-column label="原始单号" align="left" width="150" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户网名" prop="buyer_nick" align="left" width="120">
        <template slot-scope="scope">
          <span>{{ scope.row.buyer_nick }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="订单状态" align="center" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.trade_status=='1'" type="primary">预定</el-tag>
          <el-tag v-if="scope.row.trade_status=='2'" type="success">完成</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="商品金额" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.goods_cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="运费" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.post_cost) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="优惠金额" align="right" width="100">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.discount) }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader" label="订单实付金额" align="right" width="120">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.paid) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="收件人" align="left" width="130">
        <template slot-scope="scope">
          <div>姓名:{{ scope.row.receiver_name }}</div>
          <div>电话:{{ scope.row.receiver_mobile }}</div>
        </template>
      </el-table-column>
      <el-table-column label="收件人地址" align="left" width="250">
        <template slot-scope="scope">
          <span>{{ scope.row.receiver_address }}</span>
        </template>
      </el-table-column>
      <el-table-column label="付款截图" align="center" width="100">
        <template slot-scope="scope">
          <a v-if="scope.row.pay_image_url" :href="BASE_CDN_API+scope.row.pay_image_url" target="_blank">
            <img :src="BASE_CDN_API+scope.row.pay_image_url" width="60" height="60" alt="点击查看" />
          </a>
        </template>
      </el-table-column>
      <el-table-column label="备注" align="left" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="下单人" align="left" width="150">
        <template slot-scope="scope">
          <div>{{ scope.row.create_user_name }}</div>
          <div>{{ parseTime(scope.row.create_time) }}</div>
        </template>
      </el-table-column>
      <el-table-column label="修改人 " align="left" width="150">
        <template slot-scope="scope">
          <div>{{ scope.row.update_user_name }}</div>
          <div>{{ parseTime(scope.row.update_time) }}</div>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="20">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.trade_status=='1'" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item size="mini" icon="el-icon-delete" v-if="activeTableRow.trade_status=='1'" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item> -->
        <el-dropdown-item v-if="activeTableRow.trade_status=='1'" size="mini" icon="el-icon-picture" @click.native="handleSubmitPayImg(activeTableRow)">
          <span>提交付款截图</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 手工建单dialog -->
    <el-dialog v-elDialogMarginTop="{marginTop: '30px'}" :title="titleType == 'edit' ? '修改' : titleType == 'create' ? '新增' : '详情'" :visible.sync="dialogVisible" :append-to-body="true" width="90%">
      <el-row>
        <el-col :span="24">
          <div slot="header" class="flex_between_center">
            <div>
              <span>手工建单</span>
            </div>
          </div>
          <el-form v-loading="loading" ref="ruleForm" :model="formdata" :rules="rules" :disabled="titleType == 'detail'" label-width="130px">
            <el-divider content-position="left">下单信息</el-divider>
            <el-row>
              <el-col :span="6">
                <el-form-item label="发货仓库" prop="warehouse_no">
                  <el-select v-trim v-model="formdata.warehouse_no" filterable allow-create default-first-option placeholder="请选择发货仓库" style="width: 100%">
                    <el-option v-for="item in warehouseNoList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="客户网名" prop="buyer_nick">
                  <el-input v-trim v-model="formdata.buyer_nick" placeholder="请输入客户网名" clearable />
                </el-form-item>
              </el-col>
              <el-button v-waves type="primary" icon="el-icon-search" style="margin: 0 0 0 30px;float:left" @click="handleGetTableList">模糊搜索</el-button>
              <!-- <el-col :span="6">
                company_code 传到后台
                <el-form-item label="客商" prop="company_name">
                  <el-input v-trim v-model="formdata.company_name" placeholder="请输入客商" disabled/>
                </el-form-item>
              </el-col>
              <el-button v-waves type="primary" style="margin: 0 0 0 30px;float:left">添加客商</el-button> -->
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="收件人信息" prop="receiver_address">
                  <el-input v-trim v-model="formdata.receiver_address" placeholder="请输入收件人信息" clearable />
                </el-form-item>
              </el-col>
              <el-button v-waves type="primary" icon="el-icon-data-analysis" style="margin: 0 0 0 30px;float:left" @click="handleReceiverBlur">自动解析</el-button>
            </el-row>
            <el-row>
              <el-col :span="6">
                <el-form-item label="收件人姓名" prop="receiver_name">
                  <el-input v-trim v-model="formdata.receiver_name" placeholder="请输入收件人姓名" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="收件人电话" prop="receiver_mobile">
                  <el-input v-trim v-model="formdata.receiver_mobile" placeholder="请输入收件人电话" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="收件人地址" prop="">
                  <el-row>
                    <el-col :span="8">
                      <el-form-item label="" prop="receiver_province" label-width="0px">
                        <el-select v-trim v-model="formdata.receiver_province" placeholder="请选择省" style="width: 100%" @change="changeProvince">
                          <el-option v-for="item in provinceList" :key="item.region_name" :label="item.region_name" :value="item.region_name"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="" prop="receiver_city" label-width="0px">
                        <el-select v-trim v-model="formdata.receiver_city" placeholder="请选择市" style="width: 100%" @change="changeCity">
                          <el-option v-for="item in cityList" :key="item.region_name" :label="item.region_name" :value="item.region_name"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="8">
                      <el-form-item label="" prop="receiver_district" label-width="0px">
                        <el-select v-trim v-model="formdata.receiver_district" placeholder="请选择区/县" style="width: 100%">
                          <el-option v-for="item in countyList" :key="item.region_name" :label="item.region_name" :value="item.region_name"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="详情地址" prop="receiver_area">
                  <el-input v-trim v-model="formdata.receiver_area" placeholder="请输入收件人详情地址" clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="邮编" prop="receiver_zip">
                  <el-input v-trim v-model="formdata.receiver_zip" placeholder="请输入邮编" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-divider content-position="left">配送方式</el-divider>
            <el-row>
              <el-col :span="6">
                <el-form-item label="物流公司" prop="logistics_id">
                  <el-select v-trim v-model="formdata.logistics_id" filterable allow-create default-first-option placeholder="请选择物流公司" style="width: 100%">
                    <el-option v-for="item in logisticsNameList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="物流单号" prop="logistics_no">
                  <el-input v-trim v-model="formdata.logistics_no" placeholder="请填写单号" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-divider content-position="left">商品清单</el-divider>
            <el-row>
              <div class="goods-wrapper" style="min-height:500px;">
                <div class="filter-container" style="margin-left: 100px">
                  <el-button v-waves type="primary" icon="el-icon-plus" style="margin: 0 0 0 30px;" @click="handleAddProduct">添加单品</el-button>
                  <el-button v-waves style="margin: 0 0 0 30px;" type="primary" @click="handleImportProduct">
                    <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
                  </el-button>
                  <el-button v-waves type="primary" icon="el-icon-delete" style="margin: 0 0 0 30px;" @click="handleDeleteProduct">删除</el-button>
                </div>
                <div style="margin-left:130px;">
                  <el-table
                    ref="table3"
                    :key="tableKey3"
                    :data="formdata.goods_list"
                    :height="400"
                    :summary-method="getSummaries"
                    :show-summary="showSum"
                    border
                    fit
                    stripe
                    highlight-current-row
                    style="width: 100%;"
                    header-cell-class-name="headerstyle"
                    @selection-change="handleSelectionChange">
                    <el-table-column
                      type="selection"
                      width="55"/>
                    <el-table-column label="商品编码" prop="goods_no" align="left" width="150">
                      <template slot-scope="scope">
                        <span>{{ scope.row.goods_no }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="商品名称" prop="goods_name">
                      <template slot-scope="scope">
                        <span>{{ scope.row.goods_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="条形码" prop="barcode" align="left" width="150">
                      <template slot-scope="scope">
                        <span>{{ scope.row.barcode }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="仓库" prop="warehouse_name" align="left" width="120">
                      <template slot-scope="scope">
                        <span>{{ scope.row.warehouse_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="占用库存" prop="order_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ scope.row.order_num }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="可发库存" prop="avaliable_num" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ scope.row.avaliable_num }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="商品价格" prop="price" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.price) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="箱规" prop="quantity" align="left" width="100">
                      <template slot-scope="scope">
                        <span>{{ scope.row.quantity }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="数量（个）" prop="num" align="right" width="150">
                      <template slot-scope="scope">
                        <el-input-number v-trim v-if="titleType !== 'detail'" v-model="scope.row.num" :min="1" :max="scope.row.avaliable_num" size="mini" @change="calcTotalMoney(scope.$index, scope.row)"/>
                        <span v-else>{{ scope.row.num }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="总计（元）" prop="amount" align="right" width="100">
                      <template slot-scope="scope">
                        <span>{{ amountFormat(scope.row.amount) }}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </div>
              </div>
              <el-form-item label="订单备注" prop="remark" style="width:100%;margin-top:20px;">
                <el-input v-trim :rows="2" v-model="formdata.remark" type="textarea" placeholder="请填写订单备注"/>
              </el-form-item>
            </el-row>
            <el-divider content-position="left">订单结算</el-divider>
            <el-row>
              <el-col :span="12">
                <el-form-item label="商品金额" prop="goods_cost" label-width="130px">
                  <el-input v-trim v-model="formdata.goods_cost" placeholder="请填写商品金额"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="运费" prop="post_cost" label-width="160px">
                  <el-input v-trim v-model="formdata.post_cost" placeholder="请填写运费" @blur="calcSumPostCost"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="优惠金额" prop="discount" label-width="130px">
                  <el-input v-trim v-model="formdata.discount" placeholder="请填写优惠金额" @blur="calcSumDiscount"/>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="订单应付总金额（元）" prop="paid" label-width="160px">
                  <el-input v-trim v-model="formdata.paid" placeholder="请填写订单应付总金额"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-divider content-position="left">打款信息</el-divider>
            <el-row>
              <el-form-item label="上传打款截图">
                <UploadFile id="logo" :files="formdata.pay_image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="999" :disabled="true" @changeFile="changeFile"/>
              </el-form-item>
            </el-row>
          </el-form>
        </el-col>
      </el-row>
      <!-- 双击填充用户信息dialog -->
      <el-dialog :visible.sync="dialogVisibleClient" :append-to-body="true" title="客户信息" width="70%">
        <div class="filter-container">
          <el-alert title="双击表格获取客户信息" type="warning" show-icon class="msg-alert"/>
        </div>
        <el-table
          v-loading="listLoading1"
          ref="table1"
          :key="tableKey1"
          :data="clientDataList"
          :height="500"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle"
          @row-dblclick="handleDblclick">
          <el-table-column label="客户网名" prop="buyer_nick" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.buyer_nick }}</span>
            </template>
          </el-table-column>
          <el-table-column label="客商信息" prop="company_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.company_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="姓名" prop="receiver_name" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="手机号" prop="receiver_mobile" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_mobile }}</span>
            </template>
          </el-table-column>
          <el-table-column label="省份" prop="receiver_province" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_province }}</span>
            </template>
          </el-table-column>
          <el-table-column label="城市" prop="receiver_city" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_city }}</span>
            </template>
          </el-table-column>
          <el-table-column label="区/县" prop="receiver_district" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_district }}</span>
            </template>
          </el-table-column>
          <el-table-column label="地址" prop="receiver_address" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_address }}</span>
            </template>
          </el-table-column>
          <el-table-column label="邮编" prop="receiver_zip" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.receiver_zip }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total1>0" :total="total1" :page.sync="listQuery1.page_no" :limit.sync="listQuery1.page_size" @pagination="getTableList" />
      </el-dialog>
      <!-- 添加单品dialog -->
      <el-dialog :visible.sync="dialogVisibleProduct" :append-to-body="true" title="单品选择" width="80%">
        <div class="filter-container">
          <el-input v-trim v-model="listQuery2.goods_no" placeholder="请输入商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleGetGoodsListFilter" />
          <el-input v-trim v-model="listQuery2.goods_name" placeholder="请输入商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleGetGoodsListFilter" />
          <el-input v-trim v-model="listQuery2.barcode" placeholder="请输入商品条形码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleGetGoodsListFilter" />
          <el-select v-trim v-model="listQuery2.brand_name" clearable filterable placeholder="请选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleGetGoodsListFilter">
            <el-option v-for="item in brand_list" :key="item" :label="item" :value="item"/>
          </el-select>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleGetGoodsListFilter">搜索</el-button>
          <el-badge :value="formdata.goods_list.length" :hidden="productDataList.length>0?false:true" class="item">
            <el-button v-waves :disabled="formdata.goods_list.length>0?false:true" class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreateNewProduct">已选 | 去下单</el-button>
          </el-badge>
        </div>
        <el-table
          v-loading="listLoading2"
          ref="table2"
          :key="tableKey2"
          :data="productDataList"
          :height="500"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          header-cell-class-name="headerstyle">
          <el-table-column label="操作" align="left" width="100">
            <template slot-scope="scope">
              <el-button type="primary" size="mini" @click="handleAddPurchase(scope.$index,scope.row)">加入清单</el-button>
            </template>
          </el-table-column>
          <el-table-column label="商品编码" prop="goods_no" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="品牌" prop="brand_name" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.brand_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" prop="goods_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="条形码" prop="barcode" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.barcode }}</span>
            </template>
          </el-table-column>
          <el-table-column label="仓库" prop="warehouse_name" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.warehouse_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="占用库存" prop="order_num" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.order_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="可发库存" prop="available_num" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品价格" prop="price" align="right" width="100">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.price) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="箱规" prop="quantity" align="left" width="100">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total2>0" :total="total2" :page.sync="listQuery2.page_no" :limit.sync="listQuery2.page_size" @pagination="getGoodsList" />
      </el-dialog>
      <!-- 导入 -->
      <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="导入商品清单">
        <el-form ref="send" :model="uploadFormdata" :rules="uploadFormRules" label-position="left" label-width="180px">
          <el-form-item label="下载模板">
            <a :href="exampleFile" target="view_window">
            <i class="el-icon-document"></i>下载模板</a>
          </el-form-item>
          <el-form-item label="上传文件">
            <UploadFile v-if="dialogUploadVisible" id="logo" :files="uploadFormdata.pay_image_url" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile1"/>
          </el-form-item>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogUploadVisible = false">取消</el-button>
          <el-button type="primary" @click="submitFile()">确认</el-button>
        </div>
      </el-dialog>

      <span slot="footer" class="dialog-footer">
        <el-button v-if="this.titleType !== 'detail'" @click="dialogVisible = false">取 消</el-button>
        <el-button v-if="this.titleType !== 'detail'" type="primary" @click="handleSubmit">提交</el-button>
        <el-button v-if="this.titleType == 'detail'" @click="dialogVisible = false">关 闭</el-button>
      </span>
    </el-dialog>
    <!-- 提交付款截图dialog -->
    <el-dialog :visible.sync="dialogUploadPayImgVisible" :append-to-body="true" title="提交付款截图">
      <el-form ref="send" :model="payImgFormdata" label-position="left" label-width="180px">
        <el-form-item label="上传文件">
          <UploadFile id="logo2" :files="payImgFormdata.pay_image_url" :accepted-files="'.jpg,.gif,.png'" :max-files="999" :disabled="true" @changeFile="changePayImgFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadPayImgVisible = false">取消</el-button>
        <el-button type="primary" @click="submitPayImgFile()">确认</el-button>
      </div>
    </el-dialog>
    <!-- 双击详情 -->
    <el-dialog v-loading="dbClickGoodsLoading" :visible.sync="dialogVisibleGetShopList" :append-to-body="true" title="详情" width="80%">
      <div class="filter-container">
        <span>客户网名：{{ nick_name }}</span>
      </div>
      <el-table
        key="4"
        ref="table4"
        :data="dbClickGoodsList"
        :height="500"
        :summary-method="getSummaries"
        :show-summary="showSum"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle" >
        <el-table-column label="商品编码" prop="goods_no" align="left" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="条形码" prop="barcode" align="left" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.barcode }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" prop="warehouse_name" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="占用库存" prop="order_num" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.order_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="可发库存" prop="avaliable_num" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品价格" prop="price" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.price) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="箱规" prop="quantity" align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.quantity }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量（个）" prop="num" align="right" width="150">
          <template slot-scope="scope">
            <span>{{ scope.row.avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="总计（元）" prop="amount" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.amount) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <span v-if="this.titleType !== 'detail'" slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleGetShopList = false">关 闭</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { GetRegionList, GetRegionListByName } from '@/api/common'
import { GetManualOrderShop, GetManualOrderInfoByShopNo, GetArchiveByBuyerNick, GetFXShopWarehouseGoods, GetManualOrderWarehouse, GetManualOrderDelivery, GetManualOrderList, GetGoodsList, GetManualOrderBrand, CreateOrderByManual, GetManualOrderDetail, ImportManualOrderGoods, EditOrderByManual, UploadImg, DeleteOrderByManual, GetManualOrderCreator, ExportForManualOrder } from '@/api/order'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import elDialogMarginTop from '@/directive/el-dialogMarginTop'
export default {
  name: 'DistributorManage',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves, elDialogMarginTop },
  props: {
    tableHeight: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tableKey: 0,
      tableKey1: 1,
      tableKey2: 3,
      tableKey3: 2,
      total: 0,
      total1: 0,
      total2: 0,
      loading: false, // 手工建单loading
      listLoading: true, // 加载loading
      listLoading1: true, // 加载loading
      listLoading2: true, // 加载loading
      dialogLoading: true, // 新增/编辑分销商loading
      dbClickGoodsLoading: true, // 双击loading
      dialogVisibleClient: false,
      dialogVisibleProduct: false,
      dialogUploadVisible: false,
      dialogUploadPayImgVisible: false,
      dialogVisibleGetShopList: false,
      titleType: 'create',
      dialogVisible: false,
      showSum: false, // 商品清单合计
      exampleFile: process.env.BASE_Download_API + 'Templates/FxOrderTemplate.xlsx',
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
      }, // 模糊搜索客商搜索条件
      listQuery2: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 商品清单搜索条件
      list: [],
      clientDataList: [], // 客商table信息
      productDataList: [], // 商品清单list
      activeTableRow: {},
      trade_status_list: [
        { label: '预定', value: '1' },
        { label: '完成', value: '2' }
      ],
      shop_no_list: [], // 分销商平台list
      operator_list: [], // 业务员list
      formdata: {
        receiver_province: '',
        receiver_city: '',
        receiver_district: '',
        warehouse_no: '',
        buyer_nick: '', // 客户网名
        company_name: '', // 客商
        receiver_address: '', // 收件人信息
        receiver_name: '', // 收件人姓名
        receiver_address: '', // 详情地址
        receiver_zip: '', // 邮编
        goods_list: [],
        goods_cost: 0, // 运费
        discount: 0 // 优惠金额
      },
      rules: {
        shop_no: [
          { required: true, message: '请选择店铺', trigger: 'change' }
        ],
        warehouse_no: [
          { required: true, message: '请选择发货仓库', trigger: 'change' }
        ],
        buyer_nick: [
          { required: true, message: '请输入客户网名', trigger: 'blur' }
        ],
        receiver_name: [
          { required: true, message: '请输入收件人姓名', trigger: 'blur' }
        ],
        receiver_address: [
          { required: true, message: '请输入收件人信息', trigger: 'blur' }
        ],
        receiver_mobile: [
          { required: true, message: '请输入收件人电话', trigger: 'blur' }
        ],
        company_name: [
          { required: true, message: '请补充客商信息！', trigger: 'blur' }
        ],
        receiver_area: [
          { required: true, message: '请输入收件人详情地址', trigger: 'blur' }
        ],
        receiver_province: [
          { required: true, message: '请选择省', trigger: 'change' }
        ],
        receiver_city: [
          { required: true, message: '请选择市', trigger: 'change' }
        ],
        receiver_district: [
          { required: true, message: '请选择区/县', trigger: 'change' }
        ]
      },
      uploadFormdata: {}, // 导入form
      uploadFormRules: {}, // 导入formrules
      payImgFormdata: {}, // 付款截图form
      shopNoList: [],
      warehouseNoList: [],
      provinceList: [],
      cityList: [],
      countyList: [],
      logisticsNameList: [],
      multipleSelection: [], // 选中的商品列表
      multipleSelection1: [], // 商品清单
      brand_list: [], // 品牌下拉
      goodsNoList: [], // 中间商品数组
      nick_name: '', // 双击nickname
      dbClickGoodsList: [], // 双击商品清单\
      orderCreatorList: [], // 下单人
      multipleSelection: [],
      BASE_CDN_API: process.env.BASE_CDN_API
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
    parseTime,
    amountFormat,

    // 获取列表
    getList() {
      this.listLoading = true
      GetManualOrderList(this.listQuery).then(response => {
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
    getInfo() {
      // 查询店铺
      GetManualOrderShop().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopNoList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询下单人
      GetManualOrderCreator().then(response => {
        if (response.data.res_status_code == 0) {
          this.orderCreatorList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询省
      GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 仓库下拉
      GetManualOrderWarehouse().then(response => {
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          this.warehouseNoList = content
          // this.formdata.warehouse_no = this.warehouseNoList[0].warehouse_no; // 默认选中仓库第一项
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 物流公司下拉
      GetManualOrderDelivery().then(response => {
        if (response.data.res_status_code == 0) {
          const content = response.data.res_content
          this.logisticsNameList = content
          // this.formdata.logistics_name = this.logisticsNameList[0].value;
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 品牌下拉
      GetManualOrderBrand().then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // table select
    handleTableSelection(val) {
      this.multipleSelection = val
    },
    // 导出
    handleDownload() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      ExportForManualOrder({ ...this.listQuery, id_list: id_list }).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 修改
    handleEdit(row) {
      this.dialogVisible = true
      this.loading = true
      this.titleType = 'edit'
      this.$nextTick(() => {
        GetManualOrderDetail({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.loading = false
            const data = response.data.res_content
            this.formdata = data
            this.formdata.goods_list.forEach(item => {
              item.amount = Number(item.price) * Number(item.num)
            })
            this.showSum = true
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    // 详情
    handleDetail(row) {
      this.dialogVisible = true
      this.loading = true
      this.titleType = 'detail'
      this.$nextTick(() => {
        GetManualOrderDetail({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.loading = false
            const data = response.data.res_content
            this.formdata = data
            this.formdata.goods_list.forEach(item => {
              item.amount = Number(item.price) * Number(item.num)
            })
            this.showSum = true
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    // 双击查看网名 商品列表
    handleGetShopList(row, column, event) {
      this.dialogVisibleGetShopList = true
      this.dbClickGoodsLoading = true
      this.$nextTick(() => {
        GetManualOrderDetail({ id: row.id }).then(response => {
          if (response.data.res_status_code == 0) {
            this.dbClickGoodsLoading = false
            const data = response.data.res_content
            this.nick_name = data.buyer_nick
            this.dbClickGoodsList = data.goods_list
            this.dbClickGoodsList.forEach(item => {
              item.amount = Number(item.price) * Number(item.num)
            })
            this.showSum = true
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    //! 列表删除
    handleDelete(row) {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteOrderByManual({
            id: row.id
          }).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功！'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },
    // 提交付款截图
    handleSubmitPayImg(row) {
      this.dialogUploadPayImgVisible = true
      this.payImgFormdata.id = row.id
    },
    changePayImgFile(i) {
      this.payImgFormdata.pay_image_url = i
    },
    submitPayImgFile() {
      UploadImg(this.payImgFormdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '上传成功'
          })
          this.getList()
          this.dialogUploadPayImgVisible = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 模糊搜索table
    getTableList() {
      this.listLoading1 = true
      GetArchiveByBuyerNick(this.listQuery1).then(
        response => {
          this.listLoading1 = false
          if (response.data.res_status_code == 0) {
            this.clientDataList = response.data.res_content.data_list
            this.total1 = response.data.res_content.total_count
            this.clientDataList.forEach(item => {
              const receiver_area = item.receiver_area.split(' ')
              item.receiver_province = receiver_area[0]
              item.receiver_city = receiver_area[1]
              item.receiver_district = receiver_area[2]
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 模糊搜索
    handleGetTableList() {
      this.listQuery1.key = this.formdata.buyer_nick
      if (!this.formdata.buyer_nick) {
        return this.$message({
          type: 'error',
          message: '请填写客户网名再进行搜索'
        })
      }
      this.dialogVisibleClient = true
      this.getTableList()
    },
    // 双击客商信息表格填充信息
    async handleDblclick(row, event, column) {
      const content = row
      this.$set(this.formdata, 'buyer_nick', content.buyer_nick == null ? '' : content.buyer_nick)// 网名
      this.$set(this.formdata, 'company_name', content.company_name == null ? '' : content.company_name)// 客商
      this.$set(this.formdata, 'receiver_address', content.receiver_address == null ? '' : content.receiver_address)// 收件人信息
      this.$set(this.formdata, 'receiver_name', content.receiver_name == null ? '' : content.receiver_name)// 收件人姓名
      this.$set(this.formdata, 'receiver_mobile', content.receiver_mobile == null ? '' : content.receiver_mobile)// 收件人电话
      this.$set(this.formdata, 'receiver_province', content.receiver_province == null ? '' : content.receiver_province)// 收件人地址 省
      // 获取市
      await this.changeProvince()
      this.$set(this.formdata, 'receiver_city', content.receiver_city == null ? '' : content.receiver_city)// 收件人地址 市
      // 获取县
      await this.changeCity()
      this.$set(this.formdata, 'receiver_district', content.receiver_district == null ? '' : content.receiver_district)// 收件人地址 区
      this.$set(this.formdata, 'receiver_area', content.receiver_area == null ? '' : content.receiver_address)// 详情地址
      this.$set(this.formdata, 'receiver_zip', content.receiver_zip == null ? '' : content.receiver_zip)// 邮编
      this.dialogVisibleClient = false
    },
    async handleReceiverBlur() {
      const content = this.smartParse(this.formdata.receiver_address)
      this.$set(this.formdata, 'receiver_name', content.name)
      this.$set(this.formdata, 'receiver_mobile', content.phone)
      this.$set(this.formdata, 'receiver_province', content.province)
      this.$set(this.formdata, 'receiver_area', content.address)
      this.$set(this.formdata, 'receiver_zip', content.zipCode)
      // 获取市
      await this.changeProvince()
      this.$set(this.formdata, 'receiver_city', content.city)
      // 获取县
      await this.changeCity()
      this.$set(this.formdata, 'receiver_district', content.county)
    },
    // 选择省
    changeProvince() {
      this.$set(this.formdata, 'receiver_city', '')
      this.$set(this.formdata, 'receiver_district', '')
      GetRegionListByName({ parent_name: this.formdata.receiver_province }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 选择市
    changeCity() {
      this.$set(this.formdata, 'receiver_district', '')
      GetRegionListByName({ parent_name: this.formdata.receiver_city }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.countyList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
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
        warehouse_no: this.formdata.warehouse_no
      }
      this.getGoodsList()
    },
    // 获取单品清单
    getGoodsList() {
      this.listLoading2 = true
      GetGoodsList(this.listQuery2).then(
        response => {
          this.listLoading2 = false
          if (response.data.res_status_code == 0) {
            this.productDataList = response.data.res_content.data_list
            this.total2 = response.data.res_content.total_count
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 多选单品
    handleAddPurchase(index, item) {
      const HasShopList = this.formdata.goods_list // 已选择商品清单list
      const shopList = this.goodsNoList // 选择商品清单list的goods_no
      this.$set(item, 'amount', Number(item.price) * Number(item.num)) // 默认合计字段
      if (shopList.indexOf(item.goods_no) < 0) {
        HasShopList.push(item)
        shopList.push(item.goods_no)
        this.$set(this.formdata, 'goods_list', HasShopList)
        this.goodsNoList = shopList
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入采购单'
        })
      }
    },
    // 去下单
    handleCreateNewProduct() {
      this.formdata.goods_list.forEach(item => {
        this.$nextTick()
          .then(() => {
            this.showSum = true
          })
      })

      this.dialogVisibleProduct = false
    },
    // 手动搜索单品
    handleGetGoodsListFilter() {
      this.listQuery2.page_no = 1
      this.getGoodsList()
    },
    // 修改商品数量
    calcTotalMoney(index, row) {
      this.formdata.goods_list[index].amount = Number(row.num) * Number(row.price)
      this.showSum = false
      this.$nextTick()
        .then(() => {
          this.showSum = true
        })
    },
    // 运费blur,计算应付金额
    calcSumPostCost() {
      let goods_cost, post_cost, discount
      goods_cost = this.formdata.goods_cost ? Number(this.formdata.goods_cost) : 0
      post_cost = this.formdata.post_cost ? Number(this.formdata.post_cost) : 0
      discount = this.formdata.discount ? Number(this.formdata.discount) : 0
      const paid = goods_cost + post_cost - discount
      this.$set(this.formdata, 'paid', paid)
    },
    // 商品金额blur,计算应付金额
    calcSumDiscount() {
      let goods_cost, post_cost, discount
      goods_cost = this.formdata.goods_cost ? Number(this.formdata.goods_cost) : 0
      post_cost = this.formdata.post_cost ? Number(this.formdata.post_cost) : 0
      discount = this.formdata.discount ? Number(this.formdata.discount) : 0
      const paid = goods_cost + post_cost - discount
      this.$set(this.formdata, 'paid', paid)
    },
    // 导入商品清单
    handleImportProduct() {
      this.dialogUploadVisible = true
      this.formdata.filepath = ''
    },
    changeFile(i) {
      this.formdata.pay_image_url = i
    },
    // 上传打款截图
    changeFile1(i) {
      this.uploadFormdata.file_path = i
    },
    // 多选商品清单
    handleSelectionChange(val) {
      this.multipleSelection1 = val
    },
    // 删除商品清单
    handleDeleteProduct() {
      this.multipleSelection1.forEach(item => {
        const index = this.formdata.goods_list.indexOf(item)
        if (index !== -1) {
          this.formdata.goods_list.splice(index, 1)
          this.goodsNoList.splice(index, 1)
        }
      })
    },
    // 提交导入商品清单
    submitFile() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          this.uploadFormdata.warehouse_no = this.formdata.warehouse_no
          ImportManualOrderGoods(this.uploadFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '导入成功'
              })
              this.formdata.goods_list = response.data.res_content
              this.dialogUploadVisible = false
              this.$nextTick()
                .then(() => {
                  this.showSum = true
                })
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
    // 手工建单
    handleCreateOrder() {
      this.dialogVisible = true
      this.loading = false
      this.titleType = 'create'
      this.$nextTick(() => {
        this.formdata = Object.assign({}, { goods_list: [] })
        this.$refs['ruleForm'].resetFields()
      })
    },
    // 手工下单提交
    handleSubmit() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          if (this.titleType === 'create') { // 新增
            CreateOrderByManual(this.formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else { // 编辑
            EditOrderByManual(this.formdata).then(response => {
              if (response.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '保存成功'
                })
                this.dialogVisible = false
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
        { name: '订单实付金额', des: '分销所下订单默认是RMB' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' },
        { name: '', des: '' }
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
    // 单页合计金额
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item => Number(item['amount']))
      columns.forEach((column, index) => {
        if (index === 1) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
            sums[index] = this.amountFormat(sums[index])
            this.$set(this.formdata, 'goods_cost', sums[index])
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    }
  }
}
</script>

<style lang="scss" scoped>
a {
  text-decoration: underline;
}
.fx-orderlist-wrapper{
  padding-bottom: 100px;
  .msg-alert {
    margin-bottom: 20px;
  }
}
.el-table{
overflow:visible !important;
}
</style>
