<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.shop_no" placeholder="请选择店铺" filterable style="width: 200px;" class="filter-item" @change="changeShop()" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse_no" placeholder="请选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_code" placeholder="请选择品牌" filterable clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.filtered_selected" placeholder="查看商品" filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in filtered_selected" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-date-picker v-trim v-model="listQuery.filter_stockin_date" type="date" placeholder=">首次入库日期" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-checkbox v-trim v-model="listQuery.have_stock" label="有库存" true-label="1" false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-button v-waves :loading="listLoading?true:false" class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-badge :value="goodsList.length" :hidden="goodsList.length>0?false:true" class="item">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreate">独立仓调拨单</el-button>
      </el-badge>
      <el-badge :value="newGoodsList.length" :hidden="newGoodsList.length>0?false:true" class="item">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreateNew">上新计划</el-button>
      </el-badge>
      <!-- <el-badge :value="buygoodsList.length" class="item" :hidden="buygoodsList.length>0?false:true">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreatebuy">请购单</el-button>
      </el-badge> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
    </div>

    <!-- <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-30"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange">
      <el-table-column label="操作" fixed="left" align="center" width="350" class-name="small-padding">
        <template slot-scope="scope">
          <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.avaliable_num" style="width: 90px;" size="mini"/>
          <el-button v-if="scope.row.can_add" type="primary" size="mini" icon="el-icon-plus" @click="handleAdd(scope.row)">加入调拨单</el-button>
          <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAddNew(scope.row)">加入上新</el-button> -->
    <!-- <el-button v-if="scope.row.can_add" type="primary" size="mini" @click="handleAddbuy(scope.row)" icon="el-icon-plus">加入请购</el-button> -->
    <!-- </template>
      </el-table-column>
      <el-table-column label="选品" fixed="left" align="center" width="40" class-name="small-padding ">
        <template slot-scope="scope">
          <svg-icon v-show="scope.row.can_select&&scope.row.choice_id>0" :class="scope.row.is_wish_goods ? 'animated tada' : '' " style="font-size: 20px;color:#d81e06" icon-class="collect_active" @click.native="handleRemove(scope.row)" />
          <svg-icon v-show="scope.row.can_select&&scope.row.choice_id==0" style="font-size: 20px;" icon-class="collect" @click.native="handleSelect(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column label="商品编码" fixed="left" width="100" sortable="custom" prop="goods_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通编码" fixed="left" width="100" sortable="custom" prop="wdt_spec_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" fixed="left" width="300" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span style="font-size:11px">{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌名称" width="100" sortable="custom" prop="brand_name" align="left">
        <template slot-scope="scope">
          <span style="font-size:11px">{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="条形码" width="100" sortable="custom" prop="barcode" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库" width="120" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓库存" sortable="custom" width="90" prop="avaliable_num" align="right">
        <template slot-scope="scope">
          <el-popover placement="right" trigger="hover" @show="handleGetNum(scope.row)">
            <el-table v-loading="warehouseNumList_loading" :data="warehouseNumList">
              <el-table-column width="150" property="warehouse_name" label="仓库名"/>
              <el-table-column width="100" property="goods_num" label="库存数"/>
            </el-table>
            <el-button
              slot="reference"
              type="text"
              icon="el-icon-zoom-in"
            >{{ scope.row.avaliable_num }}</el-button>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="独立仓库存" sortable="custom" width="100" prop="independent_avaliable_num" align="right">
        <template slot-scope="scope">
          <span >{{ scope.row.independent_avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="在途库存" sortable="custom" width="90" prop="purchase_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_num }}</span>
          <span v-if="scope.row.purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.expect_arrive_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="独立仓7日销量" sortable="custom" width="120" prop="independent_sales_volume_7" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.independent_sales_volume_7 }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓30日销量" sortable="custom" width="130" prop="thirtydays_sales_num" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.thirtydays_sales_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="首次入库日" width="100" sortable="custom" prop="min_stockin_time" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.min_stockin_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="代发价" sortable="custom" width="80" prop="price" align="right">
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.price) }}</span><span v-if="scope.row.rising_state==1" style="color:red">↑</span><span v-if="scope.row.rising_state==2" style="color:green">↓</span>
        </template>
      </el-table-column>
      <el-table-column label="预估税费" width="90" prop="tax_fee" align="right">
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.tax_fee) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预估含税价" prop="tax_price" width="90" align="right">
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.tax_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="零售价" prop="market_price" width="70" align="right">
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.market_price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="c店A级价" sortable="custom" width="90" prop="sales_c_a_price" align="center">
        <template slot-scope="scope">
          <span>￥{{ scope.row.sales_c_a_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="c店S级价" sortable="custom" width="90" prop="sales_c_s_price" align="center">
        <template slot-scope="scope">
          <span>￥{{ scope.row.sales_c_s_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="控价信息" width="320" sortable="custom" prop="price_control" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.price_control }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->

    <!-- 2022-06-08 修改动态表头,产品雷定宜 -->
    <CommonTable
      ref="CommonTable"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :list-loading="listLoading"
      field-conf-method="GetOAKDFBigWarehouseProductList"
      height="72vh"
      header-cell-class-name="headerstyle"
      @refresh="getList"
    >
      <!-- 商品名称 -->
      <template slot="goods_name" slot-scope="scope">
        <span style="font-size:11px">{{ scope.row.goods_name }}</span>
      </template>

      <!-- 操作 -->
      <template slot="operation" slot-scope="scope">
        <el-input-number v-model="scope.row.apply_num" :min="1" :max="scope.row.avaliable_num" style="width: 90px;" size="mini" />
        <el-button v-if="scope.row.can_add" type="primary" size="mini" icon="el-icon-plus" @click="handleAdd(scope.row)">加入调拨单</el-button>
        <el-button type="primary" size="mini" icon="el-icon-plus" @click="handleAddNew(scope.row)">加入上新</el-button>
      </template>

      <!-- 选品-->
      <template slot="selection" slot-scope="scope">
        <svg-icon v-show="scope.row.can_select&&scope.row.choice_id>0" :class="scope.row.choice_id>0 ? 'animated tada' : '' " style="font-size: 20px;color:#d81e06" icon-class="collect_active" @click.native="handleRemove(scope.row)" />
        <svg-icon v-show="scope.row.can_select&&scope.row.choice_id==0" style="font-size: 20px;" icon-class="collect" @click.native="handleSelect(scope.row)" />
      </template>

      <!-- 品牌名称 -->
      <template slot="brand_name" slot-scope="scope">
        <span style="font-size:11px">{{ scope.row.brand_name }}</span>
      </template>

      <!-- 大仓库存 -->
      <template slot="avaliable_num" slot-scope="scope">
        <!-- <span>{{ scope.row.avaliable_num }}{{ scope.row.confuse_num_status?'+':'' }}</span> -->
        <el-popover placement="right" trigger="hover" @show="handleGetNum(scope.row)">
          <el-table v-loading="warehouseNumList_loading" :data="warehouseNumList">
            <el-table-column width="150" property="warehouse_name" label="仓库名"/>
            <el-table-column width="100" property="goods_num" label="库存数"/>
          </el-table>
          <el-button
            slot="reference"
            type="text"
            icon="el-icon-zoom-in"
          >{{ scope.row.avaliable_num }}</el-button>
        </el-popover>
      </template>

      <!-- 在途库存 -->
      <template slot="purchase_num" slot-scope="scope">
        <span>{{ scope.row.purchase_num }}</span>
        <span v-if="scope.row.purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.expect_arrive_time }}</span>
      </template>

      <!-- 代发价 -->
      <template slot="price" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.price) }}</span><span v-if="scope.row.rising_state==1" style="color:red">↑</span><span v-if="scope.row.rising_state==2" style="color:green">↓</span>
      </template>

      <!-- 预估税费 -->
      <template slot="tax_fee" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.tax_fee) }}</span>
      </template>

      <!-- 预估含税价 -->
      <template slot="tax_price" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.tax_price) }}</span>
      </template>

      <!-- 零售价 -->
      <template slot="market_price" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.market_price) }}</span>
      </template>

      <!-- c店A级价 -->
      <template slot="sales_c_a_price" slot-scope="scope">
        <span>￥{{ scope.row.sales_c_a_price }}</span>
      </template>

      <!-- c店S级价 -->
      <template slot="sales_c_s_price" slot-scope="scope">
        <span>￥{{ scope.row.sales_c_s_price }}</span>
      </template>

    </CommonTable>

    <!-- 生成调拨单模态框 -->
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="调拨单" width="80%">
      <el-row style="margin-bottom:15px;">
        <el-button v-waves class="filter-item" type="primary" @click="handleOpen">
        <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入</el-button>
      </el-row>
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="最晚到货日期" prop="expect_arrival_date">
          <el-date-picker v-trim v-model="formdata.expect_arrival_date" type="date" placeholder="最晚到货日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
        </el-form-item>
        <el-form-item label="申请备注" prop="apply_memo">
          <el-input v-trim v-model="formdata.apply_memo" type="textarea" autosize placeholder="请输入申请备注"/>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="goodsList" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="仓库" align="left" width="130" prop="warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" align="left" width="100" prop="goods_no">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="商品名称" align="left" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="独立仓库存" width="100" prop="independent_avaliable_num" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="独立仓7日销量" width="120" prop="independent_sales_volume_7" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_sales_volume_7 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="apply_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.avaliable_num" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-delete" @click="handleDel(scope.row)">删除</el-button>
          </template>
        </el-table-column>

      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">生成调拨单</el-button>
      </div>
    </el-dialog>
    <el-dialog :title="'上新计划-'+shop_nameTitle" :visible.sync="dialogTableVisiblenew" :append-to-body="true" width="95%">
      <el-form ref="send" :rules="rules" :model="newformdata" label-position="left" label-width="180px">
        <el-form-item label="计划标题" prop="plan_title">
          <el-input v-trim v-model="newformdata.plan_title" placeholder="请输入计划标题"/>
        </el-form-item>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="计划开始日期" prop="plan_date">
              <el-date-picker v-trim v-model="newformdata.plan_date" type="date" placeholder="计划开始日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="计划结束日期" prop="plan_end_date">
              <el-date-picker v-trim v-model="newformdata.plan_end_date" type="date" placeholder="计划结束日期" value-format="yyyy-MM-dd" style="width: 100%;"/>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim v-model="newformdata.remark" type="textarea" autosize placeholder="备注"/>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="newGoodsList" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="仓库" align="center" width="130" prop="warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" align="center" width="100" prop="goods_no">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="商品名称" align="left" width="250" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="成本价" align="left" width="60" prop="cost_price">
          <template slot-scope="scope">
            <span>{{ scope.row.cost_price }}</span>
          </template>
        </el-table-column>
        <!-- <el-table-column label="含税成本价" align="left" width="80" prop="tax_price">
          <template slot-scope="scope">
            <span>{{ scope.row.tax_price }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="活动类型" align="left" width="130" prop="shelves_type">
          <template slot-scope="scope">
            <el-select v-trim v-model="scope.row.shelves_type" clearable filterable placeholder="选择活动类型" style="width: 120px;">
              <el-option v-for="item in shelves_type" :key="'warehouse_'+item.value" :label="item.label" :value="item.value"/>
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="上新数量" prop="goods_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.goods_num" :min="1" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="月销数量" prop="monthly_num" width="150" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.monthly_num" :min="1" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="活动价" prop="shelves_price" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.shelves_price" size="mini" @change="countshelves(scope.$index)"/>
            <i v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit>=30">毛利率:{{ scope.row.shelves_gross_profit }}%</i>
            <i v-if="scope.row.shelves_price&&scope.row.shelves_gross_profit<30" style="color:red">毛利率:{{ scope.row.shelves_gross_profit }}%</i>
          </template>
        </el-table-column>
        <!-- <el-table-column label="活动预估税费" align="left" width="100" prop="shelves_tax_fee">
          <template slot-scope="scope">
            <span>{{ scope.row.shelves_tax_fee }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="日常价" prop="daily_price" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.daily_price" size="mini" @change="countdaily(scope.$index)"/>
            <i v-if="scope.row.daily_gross_profit&&scope.row.daily_gross_profit>=30">毛利率:{{ scope.row.daily_gross_profit }}%</i>
            <i v-if="scope.row.daily_gross_profit&&scope.row.daily_gross_profit<30" style="color:red">毛利率:{{ scope.row.daily_gross_profit }}%</i>
          </template>
        </el-table-column>
        <!-- <el-table-column label="日常预估税费" align="left" width="100" prop="daily_tax_fee">
          <template slot-scope="scope">
            <span>{{ scope.row.daily_tax_fee }}</span>
          </template>
        </el-table-column> -->
        <el-table-column label="备注" prop="remark" width="150" align="center">
          <template slot-scope="scope">
            <el-input v-trim v-model="scope.row.remark" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-delete" @click="handleDelnew(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApplynew()">生成上新计划</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogTableVisiblebuy" :append-to-body="true" title="请购单">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">.
        <el-form-item label="申请备注" prop="apply_memo">
          <el-input v-trim v-model="formdata.apply_memo" type="textarea" autosize placeholder="请输入申请备注"/>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="buygoodsList" border fit stripe highlight-current-row style="width: 100%;" height="433">
        <el-table-column label="仓库" align="center" prop="warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" align="center" prop="goods_no">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="商品名称" align="center" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="独立仓库存" sortable="custom" prop="independent_avaliable_num" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_avaliable_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="独立仓7日销量" sortable="custom" prop="independent_sales_volume_7" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_sales_volume_7 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="apply_num" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.avaliable_num" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="130" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-delete" @click="handleDelbuy(scope.row)">删除</el-button>
          </template>
        </el-table-column>

      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisiblebuy = false">取消</el-button>
        <el-button type="primary" @click="submitApplybuy()">生成请购单</el-button>
      </div>
    </el-dialog>
    <!-- 导入模态框 -->
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="上传" width="800px">
      <el-form ref="sendUpload" :rules="uploadrules" :model="formdata1" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="file_url" :accepted-files="'.xlsx,.xls'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  // GetDfShopList,
  GetBigWareHourseList,
  // GetBigWareHourseProduct,
  QueryGoodsNumSourceWarehouse,
  SaveApplyList,
  AddChoiceGoods,
  DeleteChoiceGoods,
  ExportBigWareHourseProduct,
  SavePurchaseRequestnApply,
  GenerateAllocateApply, // 生成调拨单
  GetDfShopAndCshopList, // 获取店铺下拉框值
  GetBigWareHourseProductNew, // 获取大仓货品list
  ImportGoodsData // 导入
} from '@/api/warehouse'
import { CalculateTaxeFee, GenerateNewGoodsPlan } from '@/api/cstore'
import { GetBrandList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import UploadFile from '@/components/UploadFile'
export default {
  name: 'GoodList',
  components: { UploadFile, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      dialogUploadVisible: false, // 上传导入
      formdata1: {},
      uploadrules: {},
      exampleFile: process.env.BASE_Download_API + 'Templates/独立调拨单导入模板.xlsx', // 下载模板地址
      file_url: '',
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 100,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: '1',
        filtered_selected: '0'
      }, // 搜索条件
      list: [],
      warehouseList: [],
      shopList: [],
      goodsList: [], // 调拨单里的商品
      goodsNoList: [],
      buygoodsList: [],
      buygoodsNoList: [],
      newGoodsList: [],
      newGoodsNoList: [],
      dialogTableVisible: false, // 弹窗，
      dialogTableVisiblebuy: false,
      dialogTableVisiblenew: false,
      formdata: {},
      newformdata: {},
      brandList: [],
      filtered_selected: [
        { label: '查看全部商品', value: '0' },
        { label: '不看已选商品', value: '1' },
        { label: '查看已选商品', value: '2' }
      ],
      warehouseNumList: [],
      warehouseNumList_loading: true,
      shop_nameTitle: '',
      profit: 0,
      shelves_type: [
        {
          label: '上新',
          value: 1
        },
        {
          label: '清仓',
          value: 2
        }
      ]
    }
  },
  computed: {
    rules: function() {
      const rules = {
        expect_arrival_date: [
          {
            required: true,
            message: '请选择最晚到货日期',
            trigger: 'blur'
          }
        ],
        apply_memo: [
          {
            required: true,
            message: '请输入申请备注',
            trigger: 'blur'
          }
        ]
      }
      return rules
    }
  },
  created() {
    // 获取信息
    this.getInfo()
  },
  methods: {
    // 生成调拨单模态框打开导入
    handleOpen() {
      this.dialogUploadVisible = true
    },
    changeFile(i) {
      this.file_url = i
    },
    // 去重方法
    unique(arr1) {
      const res = new Map()
      return arr1.filter((a) => !res.has(a.goods_no) && res.set(a.goods_no, 1))
    },
    // 导入确认
    submitFile() {
      ImportGoodsData({
        filePath: this.file_url,
        shop_no: this.listQuery.shop_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
          if (res.data.res_content.length != 0) {
            // 判断是否存在编号
            const data = res.data.res_content
            let newList = data.concat(this.goodsList)
            newList = this.unique(newList)
            const newNoList = []
            newList.forEach(item => {
              newNoList.push(item.goods_no)
            })
            this.goodsList = newList
            this.goodsNoList = newNoList
          }
          this.$message({
            type: 'success',
            message: '导入成功！'
          })
          this.dialogUploadVisible = false
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetBigWareHourseProductNew(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'info',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetDfShopAndCshopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          this.listQuery.shop_no = this.shopList[0].shop_no
          this.changeShop()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeShop() {
      // 清空
      this.goodsList = []
      this.goodsNoList = []
      this.formdata = {}
      GetBigWareHourseList({ shop_no: this.listQuery.shop_no }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.warehouseList = response.data.res_content
            if (response.data.res_content.length > 0) {
              this.$set(
                this.listQuery,
                'warehouse_no',
                this.warehouseList[0].warehouse_no
              )
            }
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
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
    // 加入调拨单
    handleAdd(item) {
      var List = this.goodsList
      var NoList = this.goodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        // item.apply_num = 1;
        List.push(item)
        NoList.push(item.goods_no)
        this.goodsList = List
        this.goodsNoList = NoList
        // this.goodsList.push(List);
        // this.goodsNoList.push(NoList);
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入调拨单'
        })
      }
    },
    handleAddNew(item) {
      var List = this.newGoodsList
      var NoList = this.newGoodsNoList
      this.$set(item, 'shelves_price', item.sales_c_a_price)
      this.$set(item, 'daily_price', item.market_price)
      this.$set(item, 'cost_price', item.price)
      if (NoList.indexOf(item.goods_no) < 0) {
        List.push(item)
        NoList.push(item.goods_no)
        this.newGoodsList = List
        this.newGoodsNoList = NoList
        this.countshelves(this.newGoodsList.length - 1)
        this.countdaily(this.newGoodsList.length - 1)
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入上新活动'
        })
      }
    },
    // 加入请购单
    handleAddbuy(item) {
      var List = this.buygoodsList
      var NoList = this.buygoodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        item.apply_num = 1
        List.push(item)
        NoList.push(item.goods_no)
        this.buygoodsList = List
        this.buygoodsNoList = NoList
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入请购单'
        })
      }
    },
    handleCreate() {
      this.dialogTableVisible = true
      this.shopList.forEach(element => {
        if (this.listQuery.shop_no == element.shop_no) {
          this.$set(
            this.formdata,
            'apply_memo',
            element.shop_name + '的调拨单'
          )
        }
      })
      this.$set(
        this.formdata,
        'expect_arrival_date',
        parseTime(new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000))
      )
    },
    handleCreateNew() {
      this.dialogTableVisiblenew = true
      const shop_no = this.listQuery.shop_no
      this.shopList.forEach(item => {
        if (shop_no == item.shop_no) {
          this.shop_nameTitle = item.shop_name
        }
      })
    },
    handleCreatebuy() {
      this.dialogTableVisiblebuy = true
      this.shopList.forEach(element => {
        if (this.listQuery.shop_no == element.shop_no) {
          this.formdata.apply_memo = element.shop_name + '的请购单'
        }
      })
    },
    // 删除
    handleDel(item) {
      var List = this.goodsList
      var NoList = this.goodsNoList
      var i = NoList.indexOf(item.goods_no)
      NoList.splice(i, 1)
      List.splice(i, 1)
      this.goodsList = List
      this.goodsNoList = NoList
    },
    handleDelnew(item) {
      var List = this.newGoodsList
      var NoList = this.newGoodsNoList
      var i = NoList.indexOf(item.goods_no)
      NoList.splice(i, 1)
      List.splice(i, 1)
      this.newGoodsList = List
      this.newGoodsNoList = NoList
    },
    handleDelbuy(item) {
      var List = this.buygoodsList
      var NoList = this.buygoodsNoList
      var i = NoList.indexOf(item.goods_no)
      NoList.splice(i, 1)
      List.splice(i, 1)
      this.buygoodsList = List
      this.buygoodsNoList = NoList
    },
    // 确认提交
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          var form = this.formdata
          form.shop_no = this.listQuery.shop_no
          form.detail_list = this.goodsList
          GenerateAllocateApply(form).then(res => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功'
              })
              this.goodsList = []
              this.goodsNoList = []
              this.formdata = {}
              this.dialogTableVisible = false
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
    submitApplynew() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          var alldaily = 0
          var allcost = 0
          this.newGoodsList.forEach(element => {
            alldaily =
              alldaily + Number(element.daily_price) * element.goods_num
            allcost =
              allcost +
              (Number(element.cost_price) + Number(element.daily_tax_fee)) *
                element.goods_num
          })
          var profit = (alldaily - allcost) / alldaily
          profit = profit * 100
          profit = profit.toFixed(2)
          this.profit = profit
          if (this.profit >= 30) {
            this.createPlan()
          } else {
            this.$confirm(
              '<strong>此次活动的毛利率仅为' +
                this.profit +
                '%,不到30%,确认提交？</strong>',
              '警告',
              {
                dangerouslyUseHTMLString: true,
                confirmButtonText: '确定',
                cancelButtonText: '取消'
              }
            )
              .then(() => {
                this.createPlan()
              })
              .catch(() => {
                this.$message({
                  type: 'info',
                  message: '已取消'
                })
              })
          }
        }
      })
    },
    submitApplybuy() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          var form = this.formdata
          this.shopList.forEach(element => {
            if (this.listQuery.shop_no == element.shop_no) {
              form.account_no = element.agency_account_no
            }
          })
          form.shop_no = this.listQuery.shop_no
          form.detail_list = this.buygoodsList
          SavePurchaseRequestnApply(form).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogTableVisiblebuy = false
              this.buygoodsList = []
              this.buygoodsNoList = []
              this.formdata = {}
              this.$message({
                type: 'success',
                message: '操作成功'
              })
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        }
      })
    },
    // 创建上新计划
    createPlan() {
      var form = this.newformdata
      form.shop_no = this.listQuery.shop_no
      form.detail_list = this.newGoodsList
      GenerateNewGoodsPlan(form).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogTableVisiblenew = false
          this.newGoodsList = []
          this.newGoodsNoList = []
          this.newformdata = {}
          this.$message({
            type: 'success',
            message: '操作成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSelect(item) {
      item.shop_no = this.listQuery.shop_no
      AddChoiceGoods(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '选品成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleRemove(item) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeleteChoiceGoods(item).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '删除成功'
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
            message: '已取消'
          })
        })
    },
    handleDownload() {
      ExportBigWareHourseProduct(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          setTimeout(window.open(response.data.res_content.urlPath), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleGetNum(item) {
      this.warehouseNumList_loading = true
      QueryGoodsNumSourceWarehouse({
        warheouse_no: item.warehouse_no,
        goods_no: item.goods_no
      }).then(response => {
        this.warehouseNumList_loading = false
        if (response.data.res_status_code == 0) {
          this.warehouseNumList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    countshelves(i) {
      const item = {}
      item.goods_no = this.newGoodsList[i].goods_no
      item.warehouse_no = this.newGoodsList[i].warehouse_no
      item.cost_price = this.newGoodsList[i].cost_price
      item.goods_price = this.newGoodsList[i].shelves_price
      item.price_blind_range_from = this.newGoodsList[i].price_blind_range_from
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.newGoodsList[i],
            'shelves_gross_profit',
            (response.data.res_content.gross_profit * 100).toFixed(2)
          )
          this.$set(
            this.newGoodsList[i],
            'shelves_tax_fee',
            response.data.res_content.tax_fee
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 计算
    countdaily(i) {
      const item = {}
      item.goods_no = this.newGoodsList[i].goods_no
      item.warehouse_no = this.newGoodsList[i].warehouse_no
      item.cost_price = this.newGoodsList[i].cost_price
      item.goods_price = this.newGoodsList[i].daily_price
      item.price_blind_range_from = this.newGoodsList[i].price_blind_range_from
      CalculateTaxeFee(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$set(
            this.newGoodsList[i],
            'daily_gross_profit',
            (response.data.res_content.gross_profit * 100).toFixed(2)
          )
          this.$set(
            this.newGoodsList[i],
            'daily_tax_fee',
            response.data.res_content.tax_fee
          )
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    amountFormat
  }
}
// {"search":[{"type":"select","placeholder":"请选择仓库","model":"warehouse_no","dataname":"","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no","format":"","data":"warehouseList"},{"type":"input","placeholder":"商品编码","model":"goods_no"},{"type":"input","placeholder":"商品名称","model":"goods_name"},{"type":"datepicker","model":"min_stockin_time_from","placeholder":"首日入库日"},{"type":"datepicker","placeholder":"首次入库日","model":"min_stockin_time_to"},{"type":"checkbox","placeholder":"有库存","model":"have_stock","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"高毛利","model":"is_high_profit","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"代理","model":"is_brand_agent","true_label":"1","false_label":"0"}],"add":{"show":false,"link":""},"table":[{"label":"仓库","prop":"warehouse_name","type":"text","content":"warehouse_name"},{"label":"商品编码","prop":"goods_no","type":"text","content":"goods_no"},{"label":"商品名称","prop":"goods_name","type":"text","content":"goods_name"},{"label":"条形码","prop":"barcode","content":"barcode","type":"text"},{"prop":"avaliable_num","label":"可用库存","type":"text","content":"avaliable_num"},{"label":"价格","prop":"cost_price","content":"cost_price","type":"text"}],"name":"GoodList","file":"warehouse","pagesize":"100","port":"GetListByCondition"}
</script>
<style scoped>
@-webkit-keyframes tada {
  from {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }
}

@keyframes tada {
  from {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    -webkit-transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    -webkit-transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    -webkit-transform: scale3d(1, 1, 1);
    transform: scale3d(1, 1, 1);
  }
}

.tada {
  -webkit-animation-name: tada;
  animation-name: tada;
}

.animated {
  -webkit-animation-duration: 1s;
  animation-duration: 1s;
  -webkit-animation-fill-mode: both;
  animation-fill-mode: both;
}
</style>
