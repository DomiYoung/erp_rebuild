<template>
  <div class="stockoutList">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.sku_no" placeholder="商品编号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.sku_name" placeholder="商品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <!-- <el-input placeholder='品牌' v-trim v-model='listQuery.brand_name' clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" /> -->
      <el-select v-trim v-model="listQuery.brand_codes" clearable filterable multiple placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code"/>
      </el-select>
      <el-select v-trim v-model="listQuery.brand_zdtype" clearable filterable placeholder="总代/非总代" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_zdtype" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse_no" clearable multiple filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.classname" clearable filterable placeholder="采购人" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in classname" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-date-picker
        v-trim
        v-model="listQuery.expect_arrive_time_from"
        type="date"
        placeholder="预计到货时间起"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <span style="line-height: 28px;vertical-align: top;">-</span>
      <el-date-picker
        v-trim
        v-model="listQuery.expect_arrive_time_to"
        type="date"
        placeholder="预计到货时间止"
        value-format="yyyy-MM-dd"
        class="filter-item"
        style="width: 200px;"/>
      <el-date-picker v-trim v-model="listQuery.remark_modify_time" type="date" placeholder="备注修改时间" value-format="yyyy-MM-dd" class="filter-item" style="width: 200px;"/>
      <el-checkbox v-trim v-model="listQuery.filtering_virtual_warehouse" :true-label="1" :false-label="0" label="不看虚拟仓" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-checkbox v-trim v-model="listQuery.filtering_independent_warehouse" :true-label="1" :false-label="0" label="不看独立仓" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-checkbox v-trim v-model="listQuery.filtering_count" :true-label="1" :false-label="0" label="数量<=" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-input v-trim v-model="listQuery.count" style="width: 100px; margin-left:-20px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
      <el-badge :value="abormal_count" :max="99">
        <el-button v-waves class="filter-item" type="primary" @click="handleUnusualList">查看异常订单</el-button>
      </el-badge>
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
      @sort-change="sortChange">
      <el-table-column label="仓库" width="140" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" width="100" sortable="custom" prop="wdt_spec_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.wdt_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="280" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购人" width="100" sortable="custom" prop="class_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.class_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可发库存" width="100" sortable="custom" prop="avaliable_num" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预计到货数" width="100" prop="num" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预计到货时间" width="130" prop="expect_arrive_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.expect_arrive_time,'{y}-{m}-{d}') }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购单备注" prop="purchase_order_remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_order_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购备注" sortable="custom" prop="purchase_remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购备注更新时间" width="150" sortable="custom" prop="remark_modify_time" align="center">
        <template slot-scope="scope">
          <div>{{ scope.row.cg_update_name }}</div>
          <div>{{ parseTime(scope.row.remark_modify_time) }}</div>
        </template>
      </el-table-column>
      <el-table-column label="客服备注" sortable="custom" prop="cs_remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.cs_remark }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客服备注更新时间" width="150" sortable="custom" prop="cs_update_time" align="center">
        <template slot-scope="scope">
          <div>{{ scope.row.cs_update_name }}</div>
          <div>{{ parseTime(scope.row.cs_update_time) }}</div>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="310" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button v-if="checkPermission(['purchase','purchase-assistant','purchase-manager','admin','developer','purchase-assistant-special'])" type="primary" size="mini" @click="handleEdit(scope.row)" icon="el-icon-edit">备注</el-button>
                    <el-button type="primary" size="mini" @click="handleOpenOrderList(scope.row)" icon="el-icon-s-order">采购单</el-button>
                    <el-button type="primary" size="mini" @click="handleOpenShopList(scope.row)" icon="el-icon-s-home">缺货店铺</el-button>
                </template>
            </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item :disabled="checkPermission(['purchase','purchase-assistant','purchase-manager','admin','developer','purchase-assistant-special'])?false:true" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow, 'pr')">
          <span>采购备注</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="checkPermissionByMeta('customerRemark',this.$route.meta.page_functions)!=='9'" size="mini" icon="el-icon-edit-outline" @click.native="handleEdit(activeTableRow, 'cs')">
          <span>客服备注</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenOrderList(activeTableRow)">
          <span>采购单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-house" @click.native="handleOpenShopList(activeTableRow)">
          <span>缺货店铺</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" width="85%">
      <div slot="title" >
        <span>查看订单</span>
        <el-checkbox
          v-trim
          v-model="finish_flag"
          :true-label="1"
          :false-label="0"
          label="不看已完成"
          @change="handleFilterN"
          @keyup.enter.native="handleFilterN"/>
      </div>
      <el-table
        v-loading="listLoading1"
        ref="table1"
        :key="1"
        :row-style="rowClassName"
        :data="orderList"
        :height="500"
        border
        fit
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="供应商名称" sortable="custom" prop="warehouse_name" width="200" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" sortable="custom" prop="warehouse_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购单号" sortable="custom" prop="purchase_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购状态" sortable="custom" prop="status_name" width="100" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status=='90' ? 'success':'primary'">{{ scope.row.status_name }}</el-tag>
            <!-- <el-tag type='primary' v-if="scope.row.status=='30'">待审核</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='40'">已审核</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='50'">部分到货</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='60'">已到货</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='70'">待结算</el-tag>
                        <el-tag type='primary' v-if="scope.row.status=='80'">部分结算</el-tag>
                        <el-tag type='success' v-if="scope.row.status=='90'">已完成</el-tag> -->
          </template>
        </el-table-column>
        <el-table-column label="采购信息更改日期" sortable="custom" prop="modified" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.modified,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="数量" sortable="custom" prop="num" width="100" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预计到货日期" sortable="custom" prop="expect_arrive_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.expect_arrive_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预计到货日期_改" sortable="erpa_expect_arrive_time" prop="modified" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.erpa_expect_arrive_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购备注" sortable="custom" prop="purchase_remark" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="修改人" sortable="custom" prop="remark_modify_user_name" width="80" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.remark_modify_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="修改时间" sortable="custom" prop="remark_modify_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.remark_modify_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="left" align="left" width="110" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit1(scope.row)">修改备注</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible = false">取消</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogTableVisible1" :append-to-body="true" title="缺货店铺" width="85%">
      <p>
        <span v-for="(item,index) in shopListtotal" :key="index" class="bold fz-m">{{ item.name }}:{{ item.count }}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
      </p>
      <el-table
        v-loading="listLoading2"
        ref="table"
        :key="1"
        :data="shopList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="店铺编号" sortable="custom" prop="shop_no" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="店铺名" sortable="custom" prop="shop_name" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.shop_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单号" sortable="custom" prop="trade_no" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.trade_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="件数" sortable="custom" prop="num" align="center">
          <template slot-scope="scope">
            <span>{{ scope.row.num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="订单状态" sortable="custom" prop="trade_status" align="center">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.trade_status=='30'" type="primary">待客审</el-tag>
            <el-tag v-if="scope.row.trade_status=='35'" type="primary">待财审</el-tag>
            <el-tag v-if="scope.row.trade_status=='55'" type="success">已审核</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="下单时间" sortable="trade_time" prop="modified" align="center">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.trade_time) }}</span>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisible1 = false">取消</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" :title="editRemarkTitle" :close-on-click-modal="false" width="500px">
      <el-form ref="send" :model="formdata" label-position="right" label-width="80px">
        <el-form-item label="商品信息" prop="good_no">
          <el-input v-trim v-model="formdata.good_no" placeholder="商品信息" disabled/>
        </el-form-item>
        <el-form-item v-if="remarkType === 'cs' " label="备注" prop="cs_remark">
          <el-input v-trim v-model="formdata.cs_remark" placeholder="备注" type="textarea"/>
        </el-form-item>
        <el-form-item v-if="remarkType === 'pr' " label="备注" prop="purchase_remark">
          <el-input v-trim v-model="formdata.purchase_remark" placeholder="备注" type="textarea"/>
        </el-form-itemv-if=>
      </el-form-item></el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" title="修改备注" width="500px">
      <el-form ref="send" :model="formdata1" label-position="right" label-width="100px">
        <el-form-item label="采购单" prop="purchase_no">
          <el-input v-trim v-model="formdata1.purchase_no" placeholder="采购单" disabled/>
        </el-form-item>
        <el-form-item label="预计到货时间" prop="erpa_time">
          <el-date-picker v-trim v-model="formdata1.erpa_time" type="date" placeholder="预计到货时间" value-format="yyyy-MM-dd"/>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim v-model="formdata1.remark" placeholder="备注" type="textarea"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button type="primary" @click="submitApply1('send')">保存</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogTableVisibleU" :append-to-body="true" title="查看异常订单" width="85%">
      <el-table
        v-loading="listLoading3"
        ref="table"
        :key="1"
        :data="unusualList"
        :height="500"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        header-cell-class-name="headerstyle">
        <el-table-column label="仓库" prop="warehouse_name" width="150" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="供应商名称" prop="provider_name" width="160px" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.provider_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购单号" prop="purchase_no" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购状态" prop="status_name" align="center">
          <template slot-scope="scope">
            <el-tag :type="scope.row.status=='90' ? 'success':'primary'">{{ scope.row.status_name }}</el-tag>
            <!-- <el-tag type='primary' v-if="scope.row.status=='20'">编辑中</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='30'">待审核</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='40'">已审核</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='50'">部分到货</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='60'">已到货</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='70'">待结算</el-tag>
                <el-tag type='primary' v-if="scope.row.status=='80'">部分结算</el-tag>
                <el-tag type='success' v-if="scope.row.status=='90'">已完成</el-tag> -->
          </template>
        </el-table-column>
        <el-table-column label="采购信息更改日期" prop="modified" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.modified,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预计到货日期" prop="expect_arrive_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.expect_arrive_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="预计到货日期_改" prop="modified" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.erpa_expect_arrive_time,'{y}-{m}-{d}') }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购备注" prop="purchase_remark" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchase_remark }}</span>
          </template>
        </el-table-column>
        <el-table-column label="采购单创建人" prop="purchaser_name" width="100" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.purchaser_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="修改人" prop="remark_modify_user_name" width="70" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.remark_modify_user_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="修改时间" sprop="remark_modify_time" align="left">
          <template slot-scope="scope">
            <span>{{ parseTime(scope.row.remark_modify_time) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="left" align="left" width="110" class-name="small-padding ">
          <template slot-scope="scope">
            <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEditN(scope.row)">修改备注</el-button>
          </template>
        </el-table-column>
      </el-table>
      <pagination
        v-show="total>0"
        :total="total2"
        :page.sync="listQuery2.page_no"
        :limit.sync="listQuery2.page_size"
        @pagination="handleUnusualList" />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTableVisibleU = false">取消</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible2" :append-to-body="true" title="修改备注" width="500px">
      <el-form ref="send" :model="formdataN" label-position="right" label-width="100px">
        <el-form-item label="采购单" prop="purchase_no">
          <el-input v-trim v-model="formdataN.purchase_no" placeholder="采购单" disabled/>
        </el-form-item>
        <el-form-item label="预计到货时间" prop="erpa_time">
          <el-date-picker v-trim v-model="formdataN.erpa_time" type="date" placeholder="预计到货时间" value-format="yyyy-MM-dd"/>
        </el-form-item>
        <el-form-item label="商品名称" prop="goods_name">
          <el-select v-trim v-model="formdataN.spec_no" style="width:360px" clearable placeholder="请选择商品名称">
            <el-option v-for="item in goodsList" :key="item.spec_no" :label="item.goods_name" :value="item.spec_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim v-model="formdataN.remark" placeholder="备注" type="textarea"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible2 = false">取消</el-button>
        <el-button type="primary" @click="submitApplyN('send')">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetOutStockListByCondition,
  GetPurchaseListByCondition,
  GetOutStockShopsByCondition,
  GetOutStockShopsTotalByCondition,
  SaveRemark,
  SavePRemark,
  SaveCsRemark,
  GetWarehouses,
  GetAbnormalOrdersList, // 异常订单列表
  GetProductByPurchaseNo, // 商品列表
  SaveAbnormalRemark // 异常订单 保存备注
} from '@/api/stockcontrol'
import { GetBrandList, GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import checkPermission from '@/utils/permission' // 权限判断函数
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import { cloneDeep } from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'StockoutList',
  components: { Pagination, Contextmenu },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        filtering_virtual_warehouse: 1, // 不看虚拟仓勾选
        filtering_count: 1, // 数量默认勾选
        warehouse_no: [],
        expect_arrive_time_from: '', // 预计到货时间起
        expect_arrive_time_to: '' // 预计到货时间止
      }, // 搜索条件
      list: [],
      warehouse: [
        { label: '无锡新', value: '009' },
        { label: '香港直邮仓', value: '017' },
        { label: '保宏保税仓（C店）', value: '024' },
        { label: '香港八达通', value: '039' }
      ],
      classname: [

      ],
      brand_zdtype: [
        { label: '总代', value: 'ZD' },
        { label: '非总代', value: 'FZD' }
      ],
      dialogTableVisible: false,
      orderList: [],
      listLoading1: true,
      dialogTableVisible1: false,
      shopList: [],
      shopListtotal: [],
      listLoading2: true,
      formdata: {},
      formdata1: {},
      formdataN: {},
      dialogFormVisible: false,
      dialogFormVisible1: false,
      dialogFormVisible2: false,
      activeTableRow: {},
      brandList: [],
      listLoading3: true,
      unusualList: [], // 异常订单
      dialogTableVisibleU: false,
      abormal_count: '',
      total2: 0,
      listQuery2: {
        page_size: 50,
        page_no: 1
      },
      finish_flag: 1, // 已完成
      goodsList: [],
      saveNote: false,
      remarkType: 'pr',
      editRemarkTitle: '采购备注'
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    parseTime,
    checkPermission,
    checkPermissionByMeta,
    // 获取列表
    getList() {
      this.listLoading = true
      const listquery = Object.assign({}, this.listQuery)
      if (listquery.brand_codes) {
        listquery.brand_codes = listquery.brand_codes.join(',')
      }
      if (listquery.warehouse_no.length > 0) {
        listquery.warehouse_no = listquery.warehouse_no.join(',')
      } else {
        listquery.warehouse_no = ''
      }
      GetOutStockListByCondition(listquery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.abormal_count = response.data.res_content.abormal_count // 异常订单数量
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
      GetWarehouses().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse = response.data.res_content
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
      GetBaseDataByCodetype({ codetype: 'purchase_team_group_qhyl' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.classname = response.data.res_content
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
    // 查看采购单 完成状态
    handleFilterN() {
      this.getOrderList()
    },
    // 导出
    handleExport() {
      var query = Object.assign({}, this.listQuery) // copy obj
      query.is_export_excel = '1'
      GetOutStockListByCondition(query).then(response => {
        if (response.data.res_status_code == 0) {
          window.open(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 异常订单
    handleUnusualList() {
      const listquery2 = Object.assign({}, this.listQuery2)
      GetAbnormalOrdersList(listquery2).then(res => {
        this.listLoading3 = false
        if (res.data.res_status_code == 0) {
          this.unusualList = res.data.res_content.data_list
          this.total2 = res.data.res_content.total_count
          this.dialogTableVisibleU = true
        }
      })
    },
    // 高亮显示
    rowClassName({ row, rowIndex }) {
      const index = rowIndex + 1
      if (row.provider_name == '虚单供应商') {
        return { 'background-color': '#7cd1d8' }
      } else if (index % 2 == 0) {
        return { 'background-color': '#f3f3f3' }
      }
    },
    handleOpenOrderList(item) {
      this.listLoading1 = true
      this.dialogTableVisible = true
      this.formdata = item
      this.getOrderList()
    },
    handleOpenShopList(item) {
      this.listLoading2 = true
      this.dialogTableVisible1 = true
      this.formdata = item
      GetOutStockShopsByCondition({
        goods_no: this.formdata.spec_no,
        warehouse_no: this.formdata.warehouse_no
      }).then(response => {
        this.listLoading2 = false
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetOutStockShopsTotalByCondition({
        goods_no: this.formdata.spec_no,
        warehouse_no: this.formdata.warehouse_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopListtotal = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getOrderList() {
      GetPurchaseListByCondition({
        spec_no: this.formdata.spec_no,
        warehouse_no: this.formdata.warehouse_no,
        finish_flag: this.finish_flag
      }).then(response => {
        this.listLoading1 = false
        if (response.data.res_status_code == 0) {
          this.orderList = response.data.res_content.data_list
          this.$refs['table1'].doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleEdit(record, type) {
      this.dialogFormVisible = true
      this.remarkType = type
      type === 'pr' ? this.editRemarkTitle = '采购备注' : this.editRemarkTitle = '客服备注'
      this.formdata = cloneDeep(record)
    },
    handleEdit1(item) {
      this.dialogFormVisible1 = true
      this.formdata1 = Object.assign(item, {})
    },
    handleEditN(item) {
      this.dialogFormVisible2 = true
      this.formdataN = Object.assign(item, {})
      GetProductByPurchaseNo({ purchase_no: item.purchase_no }).then(response => {
        if (response.data.res_status_code == 0) {
          this.goodsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitApply() {
      const apiData = {
        'pr': SavePRemark,
        'cs': SaveCsRemark
      }
      apiData[this.remarkType]({
        goods_no: this.formdata.spec_no,
        warehouse_no: this.formdata.warehouse_no,
        remark: this.remarkType === 'pr' ? this.formdata.purchase_remark : this.formdata.cs_remark
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.dialogFormVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitApply1() {
      SaveRemark({
        spec_no: this.formdata1.spec_no,
        purchase_no: this.formdata1.purchase_no,
        erpa_time: this.formdata1.erpa_time,
        remark: this.formdata1.remark
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.dialogFormVisible1 = false
          this.getOrderList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 异常订单 修改备注
    submitApplyN() {
      const formdataN = Object.assign({}, this.formdataN)
      if (formdataN.remark == null || formdataN.remark == '' || formdataN.remark == undefined) {
        if (formdataN.erpa_time == undefined || formdataN.erpa_time == null || formdataN.erpa_time == '') {
          this.saveNote = false
          this.$message({
            type: 'error',
            message: '请选择预计到货时间或填写备注'
          })
        } else {
          this.saveNote = true
        }
      } else if (formdataN.remark !== '') {
        if (formdataN.spec_no !== null && formdataN.spec_no !== undefined && formdataN.spec_no !== '') {
          this.saveNote = true
        } else {
          this.saveNote = false
          this.$message({
            type: 'error',
            message: '填写备注必须选择商品名称'
          })
        }
      }
      if (this.saveNote == true) {
        SaveAbnormalRemark({
          spec_no: this.formdataN.spec_no,
          purchase_no: this.formdataN.purchase_no,
          erpa_time: this.formdataN.erpa_time,
          remark: this.formdataN.remark
        }).then(response => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '保存成功'
            })
            this.dialogFormVisible2 = false
            this.handleUnusualList() // 重新获取异常订单列表
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>

