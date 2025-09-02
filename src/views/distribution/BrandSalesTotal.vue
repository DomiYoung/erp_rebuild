<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <el-date-picker v-trim v-model="listQuery.yearly" class="filter-item" type="year" value-format="yyyy" placeholder="请选择年"/>
      <el-select v-trim v-model="listQuery.view" clearable filterable placeholder="渠道" style="width: 200px;" class="filter-item" @change="handleFilter">
        <el-option v-for="item in viewList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-checkbox v-trim v-model="listQuery.contain_qj" label="计算旗舰店" true-label="1" false-label="0" @change="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <!-- <el-button v-waves class="filter-item" type="primary" @click="handleImport">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入
          </el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button> -->
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      :show-summary="summary"
      :summary-method="getSummaries"
      :row-class-name="tableRowClassName"
      element-loading-text="数据量较大，请耐心等待"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @cell-click="celledit">
      <el-table-column label="品牌/店铺" sortable="custom" width="180" prop="brand_name" align="left" fixed>
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="1月" sortable="custom" width="120" prop="sales1" align="right">
        <template slot-scope="scope">
          <el-link v-if="1<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales1) < Number(scope.row.target1)}" :underline="false" :disabled="scope.row.sales1 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '01')">{{ amountFormat(scope.row.sales1) }}</el-link>
          <span v-else :style="{'color': 1<=Number(month) ? ((Number(scope.row.sales1) < Number(scope.row.target1) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales1) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="1月目标" width="150" prop="target1" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target1) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="2月" sortable="custom" width="120" prop="sales2" align="right">
        <template slot-scope="scope">
          <el-link v-if="2<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales2) < Number(scope.row.target2)}" :underline="false" :disabled="scope.row.sales2 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '02')">{{ amountFormat(scope.row.sales2) }}</el-link>
          <span v-else :style="{'color': 2<=Number(month) ? ((Number(scope.row.sales2) < Number(scope.row.target2) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales2) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="2月目标" width="150" prop="target2" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target2) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="3月" sortable="custom" width="120" prop="sales3" align="right">
        <template slot-scope="scope">
          <el-link v-if="3<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales3) < Number(scope.row.target3)}" :underline="false" :disabled="scope.row.sales3 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '03')">{{ amountFormat(scope.row.sales3) }}</el-link>
          <span v-else :style="{'color': 3<=Number(month) ? ((Number(scope.row.sales3) < Number(scope.row.target3) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="3月目标" width="150" prop="target3" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target3) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="4月" sortable="custom" width="120" prop="sales4" align="right">
        <template slot-scope="scope">
          <el-link v-if="4<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales4) < Number(scope.row.target4)}" :underline="false" :disabled="scope.row.sales4 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '04')">{{ amountFormat(scope.row.sales4) }}</el-link>
          <span v-else :style="{'color': 4<=Number(month) ? ((Number(scope.row.sales4) < Number(scope.row.target4) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="4月目标" width="150" prop="target4" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target4) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="5月" sortable="custom" width="120" prop="sales5" align="right">
        <template slot-scope="scope">
          <el-link v-if="5<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales5) < Number(scope.row.target5)}" :underline="false" :disabled="scope.row.sales5 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '05')">{{ amountFormat(scope.row.sales5) }}</el-link>
          <span v-else :style="{'color': 5<=Number(month) ? ((Number(scope.row.sales5) < Number(scope.row.target5) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales5) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="5月目标" width="150" prop="target5" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target5) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="6月" sortable="custom" width="120" prop="sales6" align="right">
        <template slot-scope="scope">
          <el-link v-if="6<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales6) < Number(scope.row.target6)}" :underline="false" :disabled="scope.row.sales6 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '06')">{{ amountFormat(scope.row.sales6) }}</el-link>
          <span v-else :style="{'color': 6<=Number(month) ? ((Number(scope.row.sales6) < Number(scope.row.target6) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales6) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="6月目标" width="150" prop="target6" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target6) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="7月" sortable="custom" width="120" prop="sales7" align="right">
        <template slot-scope="scope">
          <el-link v-if="7<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales7) < Number(scope.row.target7)}" :underline="false" :disabled="scope.row.sales7 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '07')">{{ amountFormat(scope.row.sales7) }}</el-link>
          <span v-else :style="{'color': 7<=Number(month) ? ((Number(scope.row.sales7) < Number(scope.row.target7) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales7) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="7月目标" width="150" prop="target7" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target7) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="8月" sortable="custom" width="120" prop="sales8" align="right">
        <template slot-scope="scope">
          <el-link v-if="8<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales8) < Number(scope.row.target8)}" :underline="false" :disabled="scope.row.sales8 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '08')">{{ amountFormat(scope.row.sales8) }}</el-link>
          <span v-else :style="{'color': 8<=Number(month) ? ((Number(scope.row.sales8) < Number(scope.row.target8) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales8) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="8月目标" width="150" prop="target8" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target8) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="9月" sortable="custom" width="120" prop="sales9" align="right">
        <template slot-scope="scope">
          <el-link v-if="9<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales9) < Number(scope.row.target9)}" :underline="false" :disabled="scope.row.sales9 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '09')">{{ amountFormat(scope.row.sales9) }}</el-link>
          <span v-else :style="{'color': 9<=Number(month) ? ((Number(scope.row.sales9) < Number(scope.row.target9) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales9) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="9月目标" width="150" prop="target9" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target9) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="10月" sortable="custom" width="120" prop="sales10" align="right">
        <template slot-scope="scope">
          <el-link v-if="10<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales10) < Number(scope.row.target10)}" :underline="false" :disabled="scope.row.sales10 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '10')">{{ amountFormat(scope.row.sales10) }}</el-link>
          <span v-else :style="{'color': 10<=Number(month) ? ((Number(scope.row.sales10) < Number(scope.row.target10) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales10) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="10月目标" width="150" prop="target10" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target10) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="11月" sortable="custom" width="120" prop="sales11" align="right">
        <template slot-scope="scope">
          <el-link v-if="11<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales11) < Number(scope.row.target11)}" :underline="false" :disabled="scope.row.sales11 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '11')">{{ amountFormat(scope.row.sales11) }}</el-link>
          <span v-else :style="{'color': 11<=Number(month) ? ((Number(scope.row.sales11) < Number(scope.row.target11) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales11) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="11月目标" width="150" prop="target11" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target11) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="12月" sortable="custom" width="120" prop="sales12" align="right">
        <template slot-scope="scope">
          <el-link v-if="12<=Number(month) && scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales12) < Number(scope.row.target12)}" :underline="false" :disabled="scope.row.sales12 == 0" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, '12')">{{ amountFormat(scope.row.sales12) }}</el-link>
          <span v-else :style="{'color': 12<=Number(month) ? ((Number(scope.row.sales12) < Number(scope.row.target12) ? '#F56C6C' : '#42b983')) : '#000'}">{{ amountFormat(scope.row.sales12) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="12月目标" width="150" prop="target12" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target12) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="全年" sortable="custom" width="120" prop="sales" align="right">
        <template slot-scope="scope">
          <el-link v-if="scope.row.brand_name !== 'A组合计' && scope.row.brand_name !== 'B组合计'" :class="{'not-qualified': Number(scope.row.sales) < Number(scope.row.target)}" :underline="false" class="hover-detail" @click="handleSalesDetail(scope.row.brand_name, 'year')">{{ amountFormat(scope.row.sales) }}</el-link>
          <span v-else :style="{'color': (Number(scope.row.sales) < Number(scope.row.target) ? '#F56C6C' : '#42b983')}">{{ amountFormat(scope.row.sales) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="全年目标" width="150" prop="target" align="right">
        <template slot-scope="scope">
          <span>{{ amountFormat(scope.row.target) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <!-- 详情 -->
    <el-dialog :visible.sync="dialogSalesDetailVisible" :append-to-body="true" title="月销售额明细" width="80%">
      <div class="filter-container">
        <span class="nick-name">品牌：{{ salesDetailListQuery.brand }}</span>
        <el-date-picker v-trim :clearable="false" v-model="salesDetailListQuery.year" class="filter-item" type="month" value-format="yyyy-MM" placeholder="请选择年月"/>
        <!-- <el-date-picker
            class="filter-item"
            v-trim v-model="salesDetailListQuery.month"
            value-format="MM"
            type="month"
            placeholder="请选择月">
            </el-date-picker> -->
        <el-select v-trim v-model="salesDetailListQuery.view" clearable filterable placeholder="渠道" style="width: 200px;" class="filter-item" disabled>
          <el-option v-for="item in viewList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-select v-trim v-model="salesDetailListQuery.groupbyshop" clearable filterable placeholder="查看方式" style="width: 200px;" class="filter-item" @change="handleSalesDetailBtn">
          <el-option v-for="item in groupbyshopList" :key="item.value" :label="item.label" :value="item.value"/>
        </el-select>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleSalesDetailBtn">查询</el-button>
        <p v-if="salesDetailListQuery.groupbyshop == 4" class="fz-mi filter-item">单品销量>=50的SKU共
        <span class="addcolor bold">{{ total1 }}</span>个</p>
      </div>
      <div class="container">
        <!-- 店铺汇总 -->
        <el-table
          v-loading="listLoading1"
          v-if="salesDetailListQuery.groupbyshop == 3"
          ref="table1"
          :key="tableKey1"
          :data="salesDetailList"
          :summary-method="getSalesSummaries"
          element-loading-text="数据量较大，请耐心等待"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          height="400"
          header-cell-class-name="headerstyle"
          show-summary
          @sort-change="sortChange1">
          <el-table-column label="店铺" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="销售额" sortable="custom" prop="paid" width="300" align="right">
            <template slot-scope="scope">
              <div>{{ amountFormat(scope.row.paid) }}</div>
            </template>
          </el-table-column>
          <el-table-column label="数量" width="250" align="right">
            <template slot-scope="scope">
              <div>{{ scope.row.goods_count }}</div>
            </template>
          </el-table-column>
        </el-table>
        <!-- sku汇总 -->
        <el-table
          v-loading="listLoading1"
          v-if="salesDetailListQuery.groupbyshop == 2||salesDetailListQuery.groupbyshop == 4"
          ref="table1"
          :key="tableKey1"
          :data="salesDetailList"
          :summary-method="getSalesSummaries"
          element-loading-text="数据量较大，请耐心等待"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          height="400"
          header-cell-class-name="headerstyle"
          show-summary
          @sort-change="sortChange1">
          <el-table-column label="商品" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品代码" prop="goods_no" width="150" align="left">
            <template slot-scope="scope">
              <div>{{ scope.row.goods_no }}</div>
            </template>
          </el-table-column>
          <el-table-column label="销售额" sortable="custom" prop="paid" width="300" align="right">
            <template slot-scope="scope">
              <div>{{ amountFormat(scope.row.paid) }}</div>
            </template>
          </el-table-column>
          <el-table-column label="数量" width="250" align="right">
            <template slot-scope="scope">
              <div>{{ scope.row.goods_count }}</div>
            </template>
          </el-table-column>
        </el-table>
        <!-- 商品明细汇总 -->
        <el-table
          v-loading="listLoading1"
          v-if="salesDetailListQuery.groupbyshop == 1"
          ref="table1"
          :key="tableKey1"
          :data="salesDetailList"
          :summary-method="getSalesSummaries"
          element-loading-text="数据量较大，请耐心等待"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          height="400"
          header-cell-class-name="headerstyle"
          show-summary
          @sort-change="sortChange1">
          <el-table-column label="单号" align="left" width="150">
            <template slot-scope="scope">
              <span>{{ scope.row.trade_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="店铺" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.shop_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="买家" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.buyer_nick }}</span>
            </template>
          </el-table-column>
          <el-table-column label="交易时间" align="left" width="150">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.pay_time ) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="出库时间" align="left" width="150">
            <template slot-scope="scope">
              <span>{{ parseTime(scope.row.consign_time) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品号" align="left" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="卖价" align="right" width="150">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.sell_price) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="总计" align="right" width="150">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.total_amount) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="实付" align="right" prop="paid" width="150">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.paid) }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量" align="right" width="120">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_count }}</span>
            </template>
          </el-table-column>
          <el-table-column label="原始T订单" align="left" width="150">
            <template slot-scope="scope">
              <span>{{ scope.row.src_tid }}</span>
            </template>
          </el-table-column>
          <el-table-column label="原始O订单" align="left" width="150">
            <template slot-scope="scope">
              <span>{{ scope.row.src_oid }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total1>0" :total="total1" :page.sync="salesDetailListQuery.page_no" :limit.sync="salesDetailListQuery.page_size" @pagination="getSalesDetailList" />
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSalesDetailVisible = false">关闭</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogUploadVisible" :append-to-body="true" title="上传">
      <el-form ref="send" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a :href="exampleFile" target="view_window">
          <i class="el-icon-document"></i>下载模板</a>
        </el-form-item>
        <el-form-item label="上传文件">
          <UploadFile v-if="dialogUploadVisible" id="logo" :files="file_url" :accepted-files="'.xlsx,'" :max-files="1" :disabled="true" @changeFile="changeFile"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  getBrandSalesList, // 销售额list
  getOneSalesSkuDetailList, // 详情
  getOneSalesDetailList // 详情
} from '@/api/distribution'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import UploadFile from '@/components/UploadFile'
import resizableTableMixin from '@/utils/resizableTableMixin'
import _ from 'lodash'
export default {
  name: 'InteriorGoodsPriceAsStore',
  components: { Pagination, Contextmenu, UploadFile },
  directives: { waves },
  filters: {
    filterFixed(item, i) {
      return item.toFixed(4)
    }
  },
  mixins: [resizableTableMixin],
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
      tableKey1: 0,
      total1: 0,
      listLoading: true, // 加载loading
      listLoading1: true, // 加载loading
      exampleFile:
        process.env.BASE_Download_API + 'Templates/product_price.xlsx',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        yearly: parseTime(new Date(), '{y}'),
        view: '2',
        contain_qj: '0'
      }, // 搜索条件
      salesDetailListQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        groupbyshop: '3'
      }, // 搜索条件
      list: [],
      salesDetailList: [], // 详情table list
      sum_data: {},
      salesSum_data: {},
      activeTableRow: {},
      viewList: [
        { label: '全部', value: '1' },
        { label: '分销', value: '2' },
        { label: '分销线下', value: '8' },
        { label: '代发', value: '3' },
        { label: '供销', value: '9' },
        { label: '分销+线下+代发+供销', value: '7' },
        { label: 'C店', value: '4' },
        { label: '天猫', value: '5' },
        { label: '国际销售', value: '6' }
      ],
      groupbyshopList: [
        { label: '商品明细', value: '1' },
        { label: '店铺汇总', value: '3' },
        { label: 'SKU汇总', value: '2' },
        { label: '单品sku总销量>=50', value: '4' }
      ],
      dialogEditVisible: false,
      dialogUploadVisible: false,
      dialogSalesDetailVisible: false,
      priceDetailList: [],
      formdata: {},
      rules: {},
      file_url: '',
      brand_list: [],
      beforePrice: null,
      afterPrice: null,
      month: parseTime(new Date(), '{m}'),
      summary: false,
      summaryHeight: 0
    }
  },
  async created() {
    // 获取信息
    await this.getInfo()
    await this.getList()
  },

  methods: {
    amountFormat,
    // 获取列表
    async getList() {
      this.listLoading = true
      await getBrandSalesList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.$nextTick(() => {
            this.$refs.table.doLayout()
          })
          this.$nextTick(() => {
            this.summary = true
            this.summaryHeight = 1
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
    async getInfo() {},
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
        this.salesDetailList.direction = 'desc'
      } else if (order == 'ascending') {
        this.salesDetailList.direction = 'asc'
      } else {
        this.salesDetailList.direction = ''
      }
      this.salesDetailList.order_by = prop
      this.getOrderDetailList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    tableRowClassName({ row, rowIndex }) {
      if (row.brand_name === 'A组合计' || row.brand_name === 'B组合计') {
        return 'blod-row'
      }
      return ''
    },
    parseTime,
    handleExport() {
      // 导出
      GetProductPricePageList({ ...this.listQuery, export_excel: 1 }).then(
        response => {
          this.listLoading = false
          if (response.data.res_status_code == 0) {
            window.open(response.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    handleImport() {
      // 导入
      this.dialogUploadVisible = true
      this.file_url = ''
    },
    changeFile(i) {
      this.file_url = i
    },
    submitFile() {
      CommodityPriceInsideImport({ filePath: this.file_url }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogUploadVisible = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 销售额详情
    handleSalesDetail(brand_name, month) {
      this.dialogSalesDetailVisible = true
      this.$set(
        this.salesDetailListQuery,
        'year',
        this.listQuery.yearly + '-' + month
      ) // 年
      if (month !== 'year') {
        this.$set(this.salesDetailListQuery, 'is_whole_year', 0)
      } else {
        this.$set(this.salesDetailListQuery, 'is_whole_year', 1)
      }
      // this.$set(this.salesDetailListQuery, 'month', month); // 月
      this.salesDetailListQuery.brand = brand_name // 品牌
      this.$set(this.salesDetailListQuery, 'groupbyshop', '3') // 汇总方式
      this.$set(this.salesDetailListQuery, 'view', this.listQuery.view) // 渠道
      this.getSalesDetailList()
    },
    // 详情list
    getSalesDetailList() {
      this.listLoading1 = true
      const listQuery = _.cloneDeep(this.salesDetailListQuery)
      const dateArr = listQuery.year.split('-')
      listQuery.year = dateArr[0]
      listQuery.month = dateArr[1]
      if (listQuery.groupbyshop == 1) {
        getOneSalesDetailList(listQuery).then(response => {
          if (response.data.res_status_code == 0) {
            this.listLoading1 = false
            this.salesDetailList = response.data.res_content.data_list
            this.total1 = response.data.res_content.total_count
            this.salesSum_data = response.data.res_content.sum_data
            this.$nextTick(() => {
              this.$refs.table1.doLayout()
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        getOneSalesSkuDetailList(listQuery).then(response => {
          if (response.data.res_status_code == 0) {
            this.listLoading1 = false
            this.salesDetailList = response.data.res_content.data_list
            this.total1 = response.data.res_content.total_count
            this.salesSum_data = response.data.res_content.sum_data
            this.$nextTick(() => {
              this.$refs.table1.doLayout()
            })
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }
    },
    // dialog中的查询按钮
    handleSalesDetailBtn() {
      this.getSalesDetailList()
    },
    celledit(row, column, cell, event) {
      if (row[column.property] && row[column.property].canEdit) {
        row[column.property].edit = true
        this.beforePrice = row[column.property].value
        setTimeout(() => {
          if (this.$refs[column.property] instanceof Array) {
            this.$refs[column.property].forEach(item => {
              item.focus()
            })
          } else {
            if (this.$refs[column.property]) { this.$refs[column.property].focus() }
          }
        }, 20)
      }
    },
    handleBlur(row, price, price_type) {
      for (const key in row) {
        row[key].edit = false
      }
      this.afterPrice = price
      const formdata = {
        price: Number(price),
        goods_no: row.goods_no.value,
        warehouse_no: row.warehouse_no.value,
        price_level: 10,
        price_type: price_type
      }
      if (this.beforePrice == this.afterPrice) return false
      ChangeFixPrice(formdata).then(response => {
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
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'sales1':
            sums[index] = this.amountFormat(this.sum_data.sum_sales1)
            break
          case 'target1':
            sums[index] = this.sum_data.sum_target1
            break
          case 'sales2':
            sums[index] = this.amountFormat(this.sum_data.sum_sales2)
            break
          case 'target2':
            sums[index] = this.sum_data.sum_target2
            break
          case 'sales3':
            sums[index] = this.amountFormat(this.sum_data.sum_sales3)
            break
          case 'target3':
            sums[index] = this.sum_data.sum_target3
            break
          case 'sales4':
            sums[index] = this.amountFormat(this.sum_data.sum_sales4)
            break
          case 'target4':
            sums[index] = this.sum_data.sum_target4
            break
          case 'sales5':
            sums[index] = this.amountFormat(this.sum_data.sum_sales5)
            break
          case 'target5':
            sums[index] = this.sum_data.sum_target5
            break
          case 'sales6':
            sums[index] = this.amountFormat(this.sum_data.sum_sales6)
            break
          case 'target6':
            sums[index] = this.sum_data.sum_target6
            break
          case 'sales7':
            sums[index] = this.amountFormat(this.sum_data.sum_sales7)
            break
          case 'target7':
            sums[index] = this.sum_data.sum_target7
            break
          case 'sales8':
            sums[index] = this.amountFormat(this.sum_data.sum_sales8)
            break
          case 'target8':
            sums[index] = this.sum_data.sum_target8
            break
          case 'sales9':
            sums[index] = this.amountFormat(this.sum_data.sum_sales9)
            break
          case 'target9':
            sums[index] = this.sum_data.sum_target9
            break
          case 'sales10':
            sums[index] = this.amountFormat(this.sum_data.sum_sales10)
            break
          case 'target10':
            sums[index] = this.sum_data.sum_target10
            break
          case 'sales11':
            sums[index] = this.amountFormat(this.sum_data.sum_sales11)
            break
          case 'target11':
            sums[index] = this.sum_data.sum_target11
            break
          case 'sales12':
            sums[index] = this.amountFormat(this.sum_data.sum_sales12)
            break
          case 'target12':
            sums[index] = this.sum_data.sum_target12
            break
          case 'sales':
            sums[index] = this.amountFormat(this.sum_data.sum_sales)
            break
          case 'target':
            sums[index] = this.sum_data.sum_target
            break
          default:
            sums[index] = ''
            break
        }
      })
      return sums
    },
    getSalesSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        switch (column.property) {
          case 'paid':
            sums[index] = this.amountFormat(this.salesSum_data.sum_paid)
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
.hover-detail {
  text-decoration: underline;
  color: rgb(66, 185, 131);
  cursor: pointer;
}
.nick-name {
  display: inline-block;
  margin-right: 30px;
}
.salesman-name {
  display: inline-block;
  margin-right: 30px;
}
.not-qualified {
  color: #f56c6c;
}
.blod-row span {
  font-weight: 600 !important;
  font-size: 16px !important;
}
/deep/ .blod-row a span {
  font-size: 16px !important;
  font-weight: 600 !important;
}
</style>

