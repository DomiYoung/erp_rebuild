<template>
  <div>
    <div class="filter-container">
      <el-select
        v-trim
        v-model="listQuery.level_1_id"
        placeholder="选择业务一级分类"
        clearable
        filterable
        style="width: 150px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
        @change="handleChangeStair">
        <el-option
          v-for="item in goods_class_list1"
          :key="item.id"
          :label="item.classification_name"
          :value="item.id" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.level_2_id"
        placeholder="选择业务二级分类"
        clearable
        filterable
        style="width: 150px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option
          v-for="item in goods_class_list2"
          :key="item.id"
          :label="item.classification_name"
          :value="item.id" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_sell_goods"
        placeholder="是否非卖品"
        clearable
        filterable
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option
          v-for="item in is_sell_goods_list"
          :key="item.value_int"
          :label="item.name"
          :value="item.value_int" />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.goods_no"
        placeholder="商品编码"
        clearable
        filterable
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-trim
        v-model="listQuery.goods_name"
        placeholder="商品名称"
        clearable
        filterable
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-input
        v-trim
        v-model="listQuery.commodity_financial_code"
        placeholder="NC编码"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-trim
        v-model="listQuery.goods_status"
        placeholder="状态"
        clearable
        filterable
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in goods_status" :key="item.value" :label="item.label" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.brand_group_name"
        clearable
        filterable
        placeholder="选择分组"
        style="width: 110px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in brand_group_name" :key="item.value" :label="item.name" :value="item.name" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.not_categorized"
        filterable
        clearable
        multiple
        placeholder="财务分类"
        style="width: 110px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in base_Data.GoodsNotCategorized" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>

      <el-select
        v-trim
        v-model="listQuery.is_total_agent"
        clearable
        filterable
        placeholder="总代/非总代"
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_total_agent" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_hot"
        filterable
        clearable
        placeholder="爆款非爆款"
        style="width: 100px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_hot" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <el-input
        v-trim
        v-model="listQuery.validity_days"
        placeholder="保质期天数"
        clearable
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter" />
      <el-select
        v-trim
        v-model="listQuery.purchase_way"
        filterable
        clearable
        placeholder="采购方式"
        style="width: 120px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option
          v-for="item in base_Data.GoodsPurchaseWay"
          :key="item.value"
          :label="item.name"
          :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_trace_bind"
        filterable
        clearable
        placeholder="是否溯源绑定"
        style="width: 110px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option
          v-for="item in base_Data.GoodsIsTraceBind"
          :key="item.value"
          :label="item.name"
          :value="item.value" />
      </el-select>
      <el-select
        v-trim
        v-model="listQuery.is_recycle"
        filterable
        clearable
        placeholder="是否在回收站"
        style="width: 110px;"
        class="filter-item"
        @keyup.enter.native="handleFilter">
        <el-option v-for="item in base_Data.GoodsIsRecycle" :key="item.value" :label="item.name" :value="item.value" />
      </el-select>
      <!-- <el-checkbox label='货品未指定仓库' v-trim v-model='listQuery.no_indicate_warehouse' true-label='Y' false-label='N' @change="handleFilter" @keyup.enter.native="handleFilter"></el-checkbox> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddProductCode">新增商品编码</el-button> -->
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出
      </el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :row-class-name="tableRowClassName"
      :height="height"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="商品编码" width="90" sortable="custom" prop="wdt_spec_no" align="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <span>{{ scope.row.wdt_spec_no }}</span>
            <i v-if="scope.row.approval_result==1" class="el-icon-success minuscolor" title="已审核并推送nc"></i>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="非卖品" width="100" sortable="custom" prop="is_sell_goods" align="left">
        <template slot-scope="scope">
          <span v-if="scope.row.is_sell_goods === 0">非卖品</span>
          <span v-else-if="scope.row.is_sell_goods === 1">常规</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" width="250" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <svg-icon v-if="scope.row.is_hot" class-name="size-icon addcolor fz-m" icon-class="bao" />
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品别名" width="150" sortable="custom" prop="alias" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.alias }}</span>
        </template>
      </el-table-column>
      <el-table-column label="NC物料名称" width="250" sortable="custom" prop="nc_goods_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.nc_goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="计量单位" width="100" sortable="custom" prop="measname" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.measname }}</span>
        </template>
      </el-table-column>
      <el-table-column label="品牌名称" width="90" sortable="custom" prop="brand_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="规格" width="90" sortable="custom" prop="spec_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="规格名称" width="90" sortable="custom" prop="spec_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.spec_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="保质期" width="90" sortable="custom" prop="validity_days" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.validity_days }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="控价信息"
        width="180"
        sortable="custom"
        prop="price_control"
        align="left"
        show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.price_control }}</span>
        </template>
      </el-table-column>
      <el-table-column label="条码" width="100" sortable="custom" prop="barcode" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通分类" width="100" sortable="custom" prop="class_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.class_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="财务分类" width="100" sortable="custom" prop="finance_property_value" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.finance_property_value }}</span>
        </template>
      </el-table-column>
      <el-table-column label="NC编码" width="120" sortable="custom" prop="commodity_financial_code" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.commodity_financial_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务分类" width="100" sortable="custom" prop="systeam_property_value" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.systeam_property_value }}</span>
        </template>
      </el-table-column>
      <el-table-column label="重量" width="80" sortable="custom" prop="weight" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.weight }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80" sortable="custom" prop="goods_status" align="center">
        <template slot-scope="scope">

          <el-tag v-if="scope.row.goods_status==1&&scope.row.deleted !== 1" type="primary">正常</el-tag>
          <el-tag v-if="scope.row.goods_status==2&&scope.row.deleted !== 1" type="warning">暂停</el-tag>
          <el-tag v-if="scope.row.goods_status==8&&scope.row.deleted !== 1" type="danger">停产</el-tag>
          <el-tag v-if="scope.row.goods_status==9&&scope.row.deleted !== 1" type="danger">停做</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="尺寸" width="80" sortable="custom" prop="carton_size" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.carton_size }}</span>
        </template>
      </el-table-column>
      <el-table-column label="箱规" width="80" sortable="custom" prop="quantity" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.quantity }}</span>
        </template>
      </el-table-column>
      <el-table-column label="cfda" width="120" sortable="custom" prop="cfda" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.cfda }}</span>
        </template>
      </el-table-column>
      <el-table-column label="采购方式" width="80" sortable="custom" prop="purchase_way_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.purchase_way_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否溯源绑定" width="120" sortable="custom" prop="trace_bind_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.trace_bind_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否在回收站" width="120" sortable="custom" prop="recycle_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.recycle_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="最低价(旺店通)" width="120" sortable="custom" prop="lowest_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.lowest_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="零售价(旺店通)" width="120" sortable="custom" prop="retail_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.retail_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="批发价(旺店通)" width="120" sortable="custom" prop="wholesale_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.wholesale_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="会员价(旺店通)" width="120" sortable="custom" prop="member_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.member_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="市场价(旺店通)" width="120" sortable="custom" prop="market_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.market_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="币种" width="80" sortable="custom" prop="currency_code" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.currency_code }}</span>
        </template>
      </el-table-column>
      <el-table-column label="海外原价" width="100" sortable="custom" prop="oversea_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.oversea_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="海外采购价" width="100" sortable="custom" prop="oversea_purchase_price" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.oversea_purchase_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="清关费" width="100" sortable="custom" prop="customs_clearance_fee" align="right">
        <template slot-scope="scope">
          <span>{{ scope.row.customs_clearance_fee }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" width="150" sortable="custom" prop="memo" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.memo }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>修改</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.is_confirm==0?false:true"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCheckConfirm(activeTableRow)">
          <span>确认</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.approval_result==1?true:false"
          size="mini"
          icon="el-icon-check"
          @click.native="handleCheck(activeTableRow)">
          <span>审核</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.show_set_hot_btn?false:true"
          size="mini"
          @click.native="handleSetHot(activeTableRow)">
          <svg-icon class-name="size-icon addcolor" icon-class="bao" />
          <span>设为爆款</span>
        </el-dropdown-item>
        <el-dropdown-item
          :disabled="activeTableRow.show_cancel_hot_btn?false:true"
          size="mini"
          @click.native="handleSetHot(activeTableRow)">
          <svg-icon class-name="size-icon color444" icon-class="bao" />
          <span>取消爆款</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item :disabled="activeTableRow.approval_result==1?false:true" size="mini" icon="el-icon-upload2" @click.native="handlePushNc(activeTableRow)">
          <span>推送NC</span>
        </el-dropdown-item> -->
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.goods_no" type="product_list_tbl" show-type="text" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="type==1?'新增':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="110px">
        <el-form-item label="是否非卖品" prop="is_sell_goods">
          <el-select
            v-trim
            v-model="formdata.is_sell_goods"
            placeholder="是否非卖品"
            clearable
            filterable
            style="width: 100%;"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in is_sell_goods_list"
              :key="item.value_int"
              :label="item.name"
              :value="item.value_int" />
          </el-select>
        </el-form-item>
        <div style="color:red;padding-left: 110px;padding-bottom: 20px;">注：非卖品是指首锅、中试生产商品，设置后该商品所有单据均不推送NC</div>
        <el-form-item label="控价信息" prop="price_control">
          <el-input v-trim v-model="formdata.price_control" type="text" placeholder="控价信息" />
        </el-form-item>
        <el-form-item label="长" prop="length">
          <el-input v-trim v-model="formdata.length" type="number" placeholder="长">
            <template slot="append">CM</template>
          </el-input>
        </el-form-item>
        <el-form-item label="宽" prop="width">
          <el-input v-trim v-model="formdata.width" type="number" placeholder="宽">
            <template slot="append">CM</template>
          </el-input>
        </el-form-item>
        <el-form-item label="高" prop="height">
          <el-input v-trim v-model="formdata.height" type="number" placeholder="高">
            <template slot="append">CM</template>
          </el-input>
        </el-form-item>
        <el-form-item label="箱规" prop="quantity">
          <el-input v-trim v-model="formdata.quantity" type="text" placeholder="箱规">
            <template slot="append">/箱</template>
          </el-input>
        </el-form-item>
        <el-form-item label="状态" prop="goods_status">
          <el-select v-trim v-model="formdata.goods_status" placeholder="状态" style="width:100%">
            <el-option v-for="item in goods_status" :key="item.value" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="采购方式" prop="purchase_way">
          <el-select v-trim v-model="formdata.purchase_way" placeholder="请选择" style="width:100%">
            <el-option
              v-for="item in base_Data.GoodsPurchaseWay"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="checkPermission(GoodsTraceBindRole)" label="是否需要溯源绑定配置" prop="is_trace_bind">
          <el-select v-trim v-model="formdata.is_trace_bind" placeholder="请选择" style="width:100%">
            <el-option
              v-for="item in base_Data.GoodsIsTraceBind"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item v-if="formdata.is_trace_bind==1&&checkPermission(GoodsTraceBindRole)" label="">
          <el-checkbox v-model="formdata.is_online" :true-label="1" :false-label="0" label="线上" />
          <el-checkbox v-model="formdata.is_offline" :true-label="1" :false-label="0" label="线下" />
        </el-form-item>
        <el-form-item label="NC物料名称" prop="nc_goods_name">
          <el-input v-trim v-model="formdata.nc_goods_name" type="text" placeholder="请输入NC物料名称" />
        </el-form-item>
        <el-form-item label="保质期" prop="validity_days">
          <el-input v-trim v-model="formdata.validity_days" type="number" placeholder="保质期">
            <template slot="append">天</template>
          </el-input>
        </el-form-item>
        <el-form-item label="cfda" prop="cfda_id">
          <el-select
            v-trim
            v-model="formdata.cfda_id"
            :disabled="CfdaDisabled"
            filterable
            placeholder="cfda"
            style="width:94%">
            <el-option v-for="item in CfdaDropList" :key="item.id" :label="item.approval_no" :value="item.id" />
          </el-select>
          <el-button icon="el-icon-plus" @click="handleOpen()" />

        </el-form-item>
        <el-form-item

          label="计量单位"
          prop="measname">
          <!-- <el-input type="text" placeholder="请输入计量单位"  :disabled="activeTableRow.approval_result == 1" v-trim v-model="formdata.measname"> -->
          <!-- </el-input> -->
          <el-select
            v-trim
            :disabled="activeTableRow.approval_result == 1"
            v-model="formdata.measname"
            placeholder="请选择计量单位"
            style="width:100%"
            filterable>
            <el-option v-for="item in measnameList" :key="item.name" :label="item.name" :value="item.name" />
          </el-select>
        </el-form-item>
        <el-form-item label="一级分类" prop="level_1_property_id">
          <el-select
            v-trim
            v-model="formdata.level_1_property_id"
            placeholder="请选择一级分类"
            filterable
            clearable
            style="width:100%"
            @change="getSecondType">
            <el-option
              v-for="item in level_1_id_list"
              :key="item.id"
              :label="item.classification_name"
              :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="二级分类" prop="level_2_property_id">
          <el-select
            v-trim
            v-model="formdata.level_2_property_id"
            placeholder="请选择二级分类"
            filterable
            clearable
            style="width:100%">
            <el-option
              v-for="item in level_2_id_list"
              :key="item.id"
              :label="item.classification_name"
              :value="item.id" />
          </el-select>
        </el-form-item>
        <div style="color:red">
          注：一经推送无法修改，请谨慎确认计量单位
        </div>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogProductCodeVisible" :append-to-body="true" title="商品编码(请复制商品编码)" width="30%">
      <el-form label-position="left" label-width="90px">
        <el-form-item label="商品编码" prop="brand_code">
          <div>
            <strong style="font-size:15px;color:#4D939F">{{ this.productCode }}</strong>
          </div>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogProductCodeVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <!-- 上传cfda -->
    <el-dialog
      :visible.sync="dialogUploadVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="新增cfda"
      width="500px">
      <el-form ref="importForm" :model="importForm" :rules="importRules" label-position="right" label-width="120px">
        <el-form-item label="批准文号" prop="approval_no">
          <el-input v-trim v-model="importForm.approval_no" placeholder="批准文号" @blur="approvalNoBlur()" />
          <span class="tips_color">此批文已经存在，无法新增批文！</span>
        </el-form-item>

        <el-form-item label="批准日期" prop="approval_date">
          <el-date-picker
            v-trim
            v-model="importForm.approval_date"
            type="date"
            placeholder="批准日期"
            value-format="yyyy-MM-dd"
            style="width: 100%"
            @change="dateChange()" />
        </el-form-item>
        <el-row>
          <el-col :span="16">
            <el-form-item
              :rules="checked == false ? importRules.approval_expired_date : [{ required: false }]"
              label="批件有效期"
              prop="approval_expired_date">
              <el-date-picker
                v-trim
                ref="approval_expired_date"
                :disabled="checked"
                v-model="importForm.approval_expired_date"
                :picker-options="pickerOptions"
                type="date"
                placeholder="批件有效期"
                value-format="yyyy-MM-dd"
                style="width: 130%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label-width="60px">
              <el-checkbox v-model="checked" @change="handleCheckSelect()">批文无限期</el-checkbox>
            </el-form-item>
          </el-col>
        </el-row>

        <el-form-item label="批文" prop="file_path">
          <UploadFileV1
            id="logo"
            :files="importForm.file_path"
            :accepted-files="'.jpg,.gif,.png,.pdf'"
            :max-files="1"
            class-name1="ERP"
            class-name2="CFDA"
            @changeFile="changeFile" />

        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button :loading="loading" :disabled="showTips" type="primary" @click="submitFile()">确定</el-button>
      </div>
    </el-dialog>
    <pagination
      v-show="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>
<script>
import {
  GetProductProfileList,
  SaveProductProfileInfo,
  ConfirmWarehouseChange,
  AddProductCode,
  GetStair,
  GetSecond,
  PushProductInfoToNc,
  ProductServiceCategoryApproval,
  SetAsHotProduct,
  GetCfdaList, // 商品列表-修改-加载cfda下拉框
  CheckCfda, // 校验cfda 批准文号
  AddCfdaByProduct // 新增cfda数据源
} from '@/api/product'
import {
  GetBaseDataByCodetype,
  GetBrandList,
  GetBaseData, GetBaseDataInt
} from '@/api/common'
import UploadFileV1 from '@/components/UploadFileV1'
import {
  deepClone
} from '@/utils/index'

import checkPermission from '@/utils/permission' // 权限判断函数
import waves from '@/directive/waves' // Waves directive
// import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Log from '@/components/Log'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'BrandFiles',
  components: {
    Pagination,
    Log,
    Contextmenu,
    UploadFileV1
  },
  directives: {
    waves
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      measnameList: [], // 计量单位
      auditFlag: false,
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        no_indicate_warehouse: 'N',
        not_categorized: [],
        level_1_id: '',
        level_2_id: '',
        is_hot: -1
      }, // 搜索条件
      productCode: '',
      list: [],
      dialogFormVisible: false,
      dialogUploadVisible: false,
      importForm: {
        approval_no: '',
        approval_date: '',
        approval_expired_date: '',
        file_path: ''
      },
      showTips: false,
      // 全局定义接受旺店通id，商品goods_no
      CopyObj: {},
      loading: false,
      checked: false,
      pickerOptions: {},
      CfdaDisabled: false,
      dialogAddProductCodeVisible: false,
      CfdaDropList: [],
      dialogProductCodeVisible: false,
      formdata: {},
      AddProductCodeFormdata: {},
      type: 1,
      GoodsBusinessClassRole: [], // 商品业务分类有修改权限的角色
      GoodsTraceBindRole: [], // 商品溯源有绑定权限
      goods_status: [{
        value: 1,
        label: '正常'
      },
      {
        value: 2,
        label: '暂停'
      },
      {
        value: 8,
        label: '停产'
      },
      {
        value: 9,
        label: '停做'
      }
      ],
      brand_group_name: [],
      goods_class_list1: [],
      goods_class_list2: [],
      brandList: [],
      level_1_id_list: [],
      level_2_id_list: [],
      activeTableRow: {},
      has_class_list: [{
        label: '有分类',
        value: 0
      },
      {
        label: '无分类',
        value: 1
      },
      {
        label: '财务待审核',
        value: 2
      }
      ],
      is_total_agent: [{
        name: '总代',
        value: '1'
      },
      {
        name: '非总代',
        value: '2'
      }
      ],
      is_hot: [{
        name: '全部(爆款非爆款)',
        value: -1
      },
      {
        name: '爆款',
        value: 1
      },
      {
        name: '非爆款',
        value: 0
      }
      ],
      is_sell_goods_list: Object.freeze([]),
      importRules: {
        approval_expired_date: [{
          required: true,
          message: '请输入批件有效期',
          trigger: 'blur'
        }],
        approval_date: [{
          required: true,
          message: '请输入批准日期',
          trigger: 'blur'
        }],
        approval_no: [{
          required: true,
          message: '请输入批文',
          trigger: 'blur'
        }]

      },
      base_Data: []
    }
  },
  computed: {
    rules: function() {
      const rules = {
        // measname: [
        //   { required: true, message: "请填写计量单位", trigger: "change" }
        // ],
        quantity: [{
          validator: (rule, value, callback) => {
            if (this.formdata.is_trace_bind === 1 && this.formdata.quantity <= 0) { return callback(new Error('当需要绑定防伪溯源时，箱规必须大于0 ！')) } else { return callback() }
          }, // 后面的这几个是传的自定义参数
          trigger: 'blur'
        }],
        nc_goods_name: [{
          required: true,
          message: '请选择NC物料名称',
          trigger: 'change'
        }],
        is_sell_goods: [{
          required: true,
          message: '请选择商品维护',
          trigger: 'change'
        }],
        purchase_way: [{
          required: true,
          message: '请选择采购方式',
          trigger: 'blur'
        }],
        is_trace_bind: [{
          required: true,
          message: '请选择是否需要溯源绑定配置',
          trigger: 'blur'
        }],
        measname: [{
          validator: (rule, value, callback) => {
            if (this.formdata.approval_result !== 1 && !this.formdata.measname) { return callback(new Error('请填写计量单位')) } else { return callback() }
          }, // 已经推送nc 无需校验
          trigger: 'change'
        }],
        level_1_property_id: [{
          validator: (rule, value, callback) => {
            if (this.formdata.approval_result === 1 && !this.formdata.level_1_property_id) { return callback(new Error('已推送nc，一级分类必须填写')) } else { return callback() }
          }, // 已经推送nc 无需校验
          trigger: 'change'
        }],
        level_2_property_id: [{
          validator: (rule, value, callback) => {
            if (this.formdata.approval_result === 1 && !this.formdata.level_2_property_id) { return callback(new Error('已推送nc，二级分类必须填写')) } else { return callback() }
          }, // 已经推送nc 无需校验
          trigger: 'change'
        }]

      }
      return rules
    },
    AddProductCodeRules: function() {
      const rules = {
        level_1_id: [{
          required: true,
          message: '请选择一级分类',
          trigger: 'change'
        }],
        level_2_id: [{
          required: true,
          message: '请选择二级分类',
          trigger: 'change'
        }],
        brand_code: [{
          required: true,
          message: '请选择商品品牌',
          trigger: 'change'
        }]
      }
      return rules
    }
  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
    this.$nextTick(() => {
      this.$refs.table.doLayout()
    })
  },
  methods: {
    deepClone, checkPermission,
    // 日期修改
    dateChange() {
      const _this = this
      this.pickerOptions = { // 日期禁用
        disabledDate(date) {
          return date.getTime() < new Date(_this.importForm.approval_date).getTime()
        }
      }
      if (this.importForm.approval_expired_date) {
        const enactDateBeginText = new Date(this.importForm.approval_date).getTime()
        const enactDateEndText = new Date(this.importForm.approval_expired_date).getTime()
        if (enactDateBeginText >= enactDateEndText) {
          this.importForm.approval_expired_date = ''
        }
      }
    },
    handleCheckSelect() {
      if (this.checked) {
        this.importForm.approval_expired_date = '9999-12-31'
        this.$refs.importForm.clearValidate('approval_expired_date')
      } else {
        this.importForm.approval_expired_date = ''
      }
    },

    // 校验批准文号是否存在
    approvalNoBlur() {
      CheckCfda({
        approval_no: this.importForm.approval_no
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.showTips = false
        } else {
          this.showTips = true
        }
      })
    },

    // 获取列表
    async getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (listQuery.not_categorized) listQuery.not_categorized = listQuery.not_categorized.join(',')
      GetProductProfileList(listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.dialogUploadVisible = true
      this.$nextTick(() => {
        this.$refs.importForm.clearValidate()
      })
      this.importForm = {
        approval_no: '',
        approval_date: '',
        approval_expired_date: '',
        file_path: ''
      }
      this.showTips = false
      this.checked = false
    },
    changeFile(i) {
      this.$set(this.importForm, 'file_path', i)
    },
    submitFile() {
      this.$refs['importForm'].validate(valid => {
        if (valid) {
          this.loading = true
          if (this.checked) {
            this.importForm.is_unlimited = 1
          } else {
            this.importForm.is_unlimited = 0
          }
          this.importForm.goods_no = this.CopyObj.goods_no
          AddCfdaByProduct(this.importForm).then(res => {
            this.loading = false
            if (+res.data.res_status_code === 0) {
              // 查询cfda下拉数据源
              this.GetCfdaList()
              // 新增成功之后默认显示更新的这条数据
              this.formdata.cfda_id = res.data.res_content.id
              this.$message({
                type: 'success',
                message: '新增成功'
              })
              this.dialogUploadVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
            .catch(res => {

            })
        }
      })
    },
    async getInfo() {
      // 计量单位
      GetBaseDataByCodetype({
        codetype: 'measname'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.measnameList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'purchase_team_group_qhyl'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.brand_group_name = response.data.res_content
          // this.total_goods_num = response.data.res_content.sum_data.goods_num;  // 未知用途
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'is_sell_goods'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.is_sell_goods_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // GetBaseData
      GetBaseData({
        codetypes: 'GoodsBusinessClassRole,GoodsTraceBindRole'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const GoodsTraceBindRole = []
          const GoodsBusinessClassRole = []
          response.data.res_content.GoodsTraceBindRole.forEach(element => {
            GoodsTraceBindRole.push(element.value)
          })
          response.data.res_content.GoodsBusinessClassRole.forEach(element => {
            GoodsBusinessClassRole.push(element.value)
          })
          this.GoodsBusinessClassRole = GoodsBusinessClassRole
          this.GoodsTraceBindRole = GoodsTraceBindRole
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataInt({
        codetypes: 'GoodsPurchaseWay,GoodsIsTraceBind,GoodsIsRecycle,GoodsNotCategorized'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.base_Data = response.data.res_content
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
      await GetStair().then(async response => {
        if (response.data.res_status_code == 0) {
          this.level_1_id_list = response.data.res_content
          this.goods_class_list1 = response.data.res_content
          // 如果是从分类页面跳转过来
          if (this.$route.query.level_1_id) {
            this.listQuery.level_1_id = Number(this.$route.query.level_1_id)
            await GetSecond({
              parent_id: this.listQuery.level_1_id
            }).then(
              response => {
                if (response.data.res_status_code == 0) {
                  this.goods_class_list2 = response.data.res_content
                  if (this.$route.query.level_2_id) {
                    this.listQuery.level_2_id = Number(
                      this.$route.query.level_2_id
                    )
                  }
                } else {
                  this.$message({
                    type: 'error',
                    message: response.data.res_message
                  })
                }
              }
            )
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetSecond().then(response => {
        if (response.data.res_status_code == 0) {
          this.goods_class_list2 = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    sortChange(data) {
      const {
        prop,
        order
      } = data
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
    getSecondType() {
      const data = {
        parent_id: this.formdata.level_1_property_id
      }
      GetSecond(data).then(response => {
        if (response.data.res_status_code == 0) {
          this.level_2_id_list = response.data.res_content
          this.formdata.level_2_property_id = ''
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 搜索条件一级分类change
    handleChangeStair() {
      GetSecond({
        parent_id: this.listQuery.level_1_id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.goods_class_list2 = response.data.res_content
          this.listQuery.level_2_id = ''
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.export = 1
      GetProductProfileList(listQuery).then(response => {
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
    handleEdit(obj) {
      // 右键获取 cfda 查询下拉
      this.CopyObj = deepClone(obj)
      this.GetCfdaList()

      this.dialogFormVisible = true
      if (obj.cfda) {
        this.CfdaDisabled = true
      } else {
        this.CfdaDisabled = false
      }
      this.$nextTick(() => {
        this.$refs['send'].clearValidate()
      })
      this.type = 2
      const item = Object.assign({}, obj)
      if (item.carton_size) {
        var carton_size = item.carton_size.split('×')
        item.length = carton_size[0]
        item.width = carton_size[1]
        item.height = carton_size[2]
      }
      if (item.level_1_property_id !== '' && item.level_1_property_id !== null) {
        item.level_1_property_id = Number(item.level_1_property_id)
      }
      if (item.level_2_property_id !== '' && item.level_2_property_id !== null) {
        item.level_2_property_id = Number(item.level_2_property_id)
      }
      if (item.level_1_property_id) {
        const data = {
          parent_id: item.level_1_property_id
        }
        GetSecond(data).then(response => {
          if (response.data.res_status_code == 0) {
            this.level_2_id_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
      // 计量单位的判断赋值
      // if (!item.measname) {
      //   if (item.finance_property_value.indexOf("护肤化妆品原料") == -1) {
      //     item.measname = "个";
      //   } else {
      //     item.measname = "克";
      //   }
      // }
      // nc物料名称
      if (!item.nc_goods_name) {
        item.nc_goods_name = item.goods_name
      }
      this.formdata = Object.assign({}, item) // copy obj
    },
    //  商品列表-修改-加载cfda下拉框

    GetCfdaList() {
      GetCfdaList({
        wdt_brand_id: this.CopyObj.wdt_brand_id
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.CfdaDropList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    submitApply() {
      console.log(-1)
      this.$refs['send'].validate(valid => {
        console.log(valid)
        if (valid) {
          console.log(1)
          if (
            this.formdata.length &&
              this.formdata.width &&
              this.formdata.height
          ) {
            this.formdata.carton_size =
                this.formdata.length +
                '×' +
                this.formdata.width +
                '×' +
                this.formdata.height
          }
          console.log(2)
          SaveProductProfileInfo(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogFormVisible = false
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
        }
      })
    },
    // 设为爆款 取消爆款
    handleSetHot() {
      const formdata = {}
      if (this.activeTableRow.is_hot == 1) {
        formdata.is_hot = 0
      } else {
        formdata.is_hot = 1
      }
      formdata.goods_id = this.activeTableRow.goods_id
      SetAsHotProduct(formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '设置成功'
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    handleAddProductCode() {
      this.dialogAddProductCodeVisible = true
      this.$nextTick(() => {
        this.$refs['AddProductCode'].resetFields()
        this.AddProductCodeFormdata = Object.assign({}, {})
      })
    },
    submitAddProductCodeApply() {
      this.$refs['AddProductCode'].validate(valid => {
        if (valid) {
          AddProductCode(this.AddProductCodeFormdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogAddProductCodeVisible = false
              this.productCode = response.data.res_content
              this.dialogProductCodeVisible = true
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

    handleCheckConfirm(item) {
      this.handleConfirm(item)
    },
    handleConfirm(item) {
      ConfirmWarehouseChange(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '确认成功'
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
    tableRowClassName({
      row,
      rowIndex
    }) {
      if (row.is_confirm == 0) {
        return 'active-row'
      }
      return ''
    },
    handleCheck(item) {
      this.$confirm('确认审核通过并推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            instance.confirmButtonText = '执行中...'
            ProductServiceCategoryApproval({
              goods_no: this.activeTableRow.goods_no,
              approval_result: 1
            }).then(response => {
              if (response.data.res_status_code == 0) {
                instance.confirmButtonLoading = false
                this.$message({
                  type: 'success',
                  message: '审核成功'
                })
                this.getList()
                done()
              } else {
                done()
                instance.confirmButtonLoading = false
                this.$message({
                  type: 'error',
                  message: response.data.res_message
                })
              }
            })
          } else {
            done()
          }
        }
      })
        .then(() => {
          // this.handleCommonProduct();
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
        // }
    },
    // handleCommonProduct() {

    // },
    handlePushNc() {
      this.$confirm('确认推送NC?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          PushProductInfoToNc({
            goods_no: this.activeTableRow.goods_no
          }).then(
            response => {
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
            }
          )
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    }
  }
}
// {"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"商品名称","model":"goods_name","type":"input"}],"add":{"show":true,"link":""},"table":[{"label":"商品编码","prop":"goods_no","content":"goods_no","type":"text"},{"prop":"goods_name","content":"goods_name","type":"text","label":"商品名称"},{"prop":"spec_no","content":"spec_no","type":"text","label":"规格"},{"prop":"spec_name","content":"spec_name","type":"text","label":"规格名称"},{"label":"条码","prop":"barcode","content":"barcode","type":"text"},{"prop":"class_name","content":"class_name","type":"text","label":"分类"},{"prop":"weight","content":"weight","type":"text","label":"重量"},{"label":"尺寸","prop":"carton_size","type":"text","content":"carton_size"},{"label":"箱规","prop":"quantity","content":"quantity","type":"text"},{"label":"最低价(旺店通)","prop":"lowest_price","content":"lowest_price","type":"text"},{"prop":"retail_price","content":"retail_price","label":"零售价(旺店通)","type":"text"},{"prop":"wholesale_price","content":"wholesale_price","type":"text","label":"批发价(旺店通)"},{"prop":"member_price","content":"member_price","type":"text","label":"会员价(旺店通)"},{"prop":"market_price","content":"market_price","type":"text","label":"市场价(旺店通)"},{"prop":"currency_code","content":"currency_code","type":"text","label":"币种"},{"prop":"oversea_price","content":"oversea_price","type":"text","label":"海外原价"},{"prop":"oversea_purchase_price","content":"oversea_purchase_price","type":"text","label":"海外采购价"},{"prop":"customs_clearance_fee","content":"customs_clearance_fee","type":"text","label":"清关费"},{"label":"备注","prop":"memo","content":"memo","type":"text"}],"name":"brandFiles","file":"product","pagesize":"20","port":"GetProductProfileList"}

</script>

<style lang="scss" scoped>
  /deep/.el-table .active-row {
    background-color: aquamarine;
  }

  /deep/.el-table .active-row td {
    background-color: #acd0ce !important;
  }

</style>
<!-- sr:弹框中的样式，不能scope -->
<style lang="scss">
.tips_color {
    color: red;
    font-size: 12px;
  }
</style>
