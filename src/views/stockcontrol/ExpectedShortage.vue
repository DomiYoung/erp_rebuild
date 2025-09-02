<template>
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="70" split="horizontal">
      <template slot="paneL" style="height:60%">
        <div class="filter-container">
          <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.warehouse_no" clearable collapse-tags filterable multiple placeholder="选择仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand" clearable filterable collapse-tags placeholder="选择品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="'brand_'+item.brand_code" :label="item.brand_name" :value="item.brand_name"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_group_name" clearable collapse-tags filterable placeholder="选择分组" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brand_group_name" :key="item.value" :label="item.name" :value="item.name"/>
          </el-select>
          <el-select v-trim v-model="listQuery.is_total_agent" clearable filterable placeholder="选择类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in is_total_agent" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.provider_no" clearable filterable placeholder="选择供应商" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in providerNoList" :key="item.provider_no" :label="item.provider_name" :value="item.provider_no"/>
          </el-select>
          <el-checkbox v-trim v-model="listQuery.filtering_virtual_warehouse" :true-label="1" :false-label="0" label="不看虚拟仓" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.filtering_independent_warehouse" :true-label="1" :false-label="0" label="不看独立仓" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.consider_seven_days_sales" label="不足7日" true-label="YES" false-label="NO" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.consider_forteen_days_sales" label="不足14日" true-label="YES" false-label="NO" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.consider_thirty_days_sales" label="不足30日" true-label="YES" false-label="NO" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-checkbox v-trim v-model="listQuery.consider_sixtydays_sales" label="不足60日" true-label="YES" false-label="NO" @change="handleFilter" @keyup.enter.native="handleFilter"/>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <!-- <el-button v-waves class="filter-item" type="primary" icon="el-icon-arrow-right" @click="handleTableShow">展开/收起</el-button> -->
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAdd">加入预采购单</el-button>
          <el-badge :value="num" :hidden="num?false:true" :max="99" class="item">
            <el-button v-waves class="filter-item" type="primary" icon="el-icon-reading" @click="handleDownload">查看预采购单</el-button>
          </el-badge>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-plus" @click="handleAddPurchaseApplyForOrder">创建采购申请</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleExport">导出</el-button>
          <el-alert
            title="箱规1为默认值，请在加入预采购单之前维护箱规信息"
            type="warning"/>
        </div>
        <el-table
          v-loading="listLoading"
          ref="table"
          :key="tableKey"
          :data="list"
          border
          fit
          stripe
          highlight-current-row
          style="width: 100%;"
          height="70%"
          class="tablestyle tablestyle_min"
          header-cell-class-name="headerstyle"
          @selection-change="handleSelectionChange"
          @sort-change="sortChange"
          @row-click="handleDetail">
          <el-table-column type="selection" fixed="left" align="center" width="50"/>
          <el-table-column label="商品编码" fixed="left" width="120" sortable="custom" prop="good_no" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.good_no }}</span>
            </template>
          </el-table-column>
          <el-table-column label="商品名称" fixed="left" width="400" sortable="custom" prop="goods_name" align="left">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>

          <el-table-column label="总库存" width="120" sortable="custom" prop="stock_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.stock_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="可发库存" width="100" sortable="custom" prop="avaliable_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="采购在途" width="100" sortable="custom" prop="purchase_num" align="center">
            <template slot-scope="scope">
              <el-popover v-if="scope.row.purchase_order_list.length>0" placement="right" trigger="hover">
                <el-table :data="scope.row.purchase_order_list">
                  <el-table-column width="150" property="purchase_no" label="采购单"/>
                  <el-table-column width="150" label="预期到货时间">
                    <template slot-scope="scope">
                      {{ parseTime(scope.row.expect_arrive_time,'{y}-{m}-{d}') }}
                    </template>
                  </el-table-column>
                </el-table>
                <el-button slot="reference" type="text" icon="el-icon-zoom-in">{{ scope.row.purchase_num }}</el-button>
              </el-popover>
              <span v-else>{{ scope.row.purchase_num }}</span>
            </template>
          </el-table-column>
          <!-- <el-table-column label='预计到货日期' width="180" align="center">
            <template slot-scope="scope">
              <p v-for="(item,index) in scope.row.purchase_order_list" :key="index">
                <span>{{item. purchase_no}},</span>
                <span>{{parseTime(item.expect_arrive_time,'{y}-{m}-{d}')}}</span>
              </p>
            </template>
          </el-table-column> -->
          <el-table-column label="调拨在途" width="100" sortable="custom" prop="transfer_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.transfer_num }}</span>
            </template>
          </el-table-column>
          <el-table-column label="建议采购量" width="120" sortable="custom" prop="suggest_purchase_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity!==0?scope.row.suggest_purchase_num:'/' }}</span>
            </template>
          </el-table-column>

          <el-table-column v-if="isTableShow" :key="1" label="7日销量" width="80" sortable="custom" prop="sevendays_sales_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.sevendays_sales_num }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="2" label="14日销量" width="90" sortable="custom" prop="forteendays_sales_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.forteendays_sales_num }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="3" label="30日销量" width="90" sortable="custom" prop="thirtydays_sales_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.thirtydays_sales_num }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="4" label="60日销量" width="90" sortable="custom" prop="sixtydays_sales_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.sixtydays_sales_num }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="5" label="360天销量" width="100" sortable="custom" prop="yearly_sales_num" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.yearly_sales_num }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="6" label="7日销量(上新不计)" width="140" sortable="custom" prop="sevendays_sales_num_nopromotion" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.sevendays_sales_num_nopromotion }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="7" label="14日销量(上新不计)" width="150" sortable="custom" prop="forteendays_sales_num_nopromotion" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.forteendays_sales_num_nopromotion }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="8" label="30日销量(上新不计)" width="150" sortable="custom" prop="thirtydays_sales_num_nopromotion" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.thirtydays_sales_num_nopromotion }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="9" label="60日销量(上新不计)" width="150" sortable="custom" prop="sixtydays_sales_num_nopromotion" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.sixtydays_sales_num_nopromotion }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="10" label="近三月月均量" width="110" sortable="custom" prop="recent_monthly_average_salesvolume" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.recent_monthly_average_salesvolume }}</span>
            </template>
          </el-table-column>
          <el-table-column v-if="isTableShow" :key="11" label="近一周周均量" width="110" sortable="custom" prop="recent_weekly_average_salesvolume" align="center">
            <template slot-scope="scope">
              <span>{{ scope.row.recent_weekly_average_salesvolume }}</span>
            </template>
          </el-table-column>
          <el-table-column label="箱规" width="100" sortable="custom" prop="quantity" align="center">
            <template slot-scope="scope">
              <span v-if="scope.row.quantity" class="cp" @click="handleEdit(scope.row,2)">
              <i class="el-icon-edit" ></i>{{ scope.row.quantity }}</span>
              <span v-else class="cp" @click="handleEdit(scope.row,2)">
                <i class="el-icon-edit" ></i> 请填写箱规
              </span>
            </template>
          </el-table-column>
          <el-table-column label="分组" prop="class_name" align="left">
            <template slot-scope="scope">
              <span class="cp underline" @click="handleEdit(scope.row,1)">
              <i class="el-icon-edit" ></i>{{ scope.row.class_name }}</span>
            </template>
          </el-table-column>
        </el-table>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
        <el-dialog :title="type==1?'修改':'修改'" :visible.sync="dialogFormVisible" :append-to-body="true">
          <el-form ref="send" :model="formdata" label-position="left" label-width="90px">
            <el-form-item v-if="type==2" label="长" prop="length">
              <el-input v-trim v-model="formdata.length" type="number" placeholder="长">
                <template slot="append">CM</template>
              </el-input>
            </el-form-item>
            <el-form-item v-if="type==2" label="宽" prop="width">
              <el-input v-trim v-model="formdata.width" type="number" placeholder="宽">
                <template slot="append">CM</template>
              </el-input>
            </el-form-item>
            <el-form-item v-if="type==2" label="高" prop="height">
              <el-input v-trim v-model="formdata.height" type="number" placeholder="高">
                <template slot="append">CM</template>
              </el-input>
            </el-form-item>
            <el-form-item v-if="type==2" label="箱规" prop="quantity">
              <el-input v-trim v-model="formdata.quantity" type="text" placeholder="箱规">
                <template slot="append">/箱</template>
              </el-input>
            </el-form-item>
            <el-form-item v-if="type==1" label="分组" prop="class_name">
              <el-select v-trim v-model="formdata.class_name" clearable filterable placeholder="选择分组">
                <el-option v-for="item in brand_group_name" :key="item.value" :label="item.name" :value="item.name"/>
              </el-select>
            </el-form-item>
          </el-form>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogFormVisible = false">取消</el-button>
            <el-button type="primary" @click="submitApply()">确定</el-button>
          </div>
        </el-dialog>
        <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="生成预采购单" width="95%">
          <el-alert title="建议采购量公式= （(七日销量(不算上新)/7 *2 * 平均采购周期 -可发在途- 调拨/采购在途）/ 箱规，0) * 箱规" type="warning"/>
          <el-table
            v-loading="listLoadingTable"
            :key="tableKey"
            :data="advancePurchaseOrder"
            :height="height-100"
            border
            fit
            stripe
            highlight-current-row
            style="width: 100%;"
            class="tablestyle"
            header-cell-class-name="headerstyle">
            <el-table-column label="操作" width="50" align="center">
              <template slot-scope="scope">
                <i class="el-icon-delete cp" @click="handleDelete(scope.row)"></i>
              </template>
            </el-table-column>
            <el-table-column label="商品编码" width="120" prop="goods_no" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_no }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品名称" width="200" prop="goods_name" align="left">
              <template slot-scope="scope">
                <span>{{ scope.row.goods_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="可发库存" width="90" prop="avaliable_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.avaliable_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="采购在途" width="90" prop="purchase_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.purchase_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="调拨在途" width="90" prop="transfer_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.transfer_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="平均采购周期" width="120" prop="average_purchasing_cycle" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.average_purchasing_cycle" type="text"/>
              </template>
            </el-table-column>
            <el-table-column label="7日销量" width="90" prop="sevendays_sales_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.sevendays_sales_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="14日销量" width="90" prop="forteendays_sales_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.forteendays_sales_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="月销量" width="90" prop="thirtydays_sales_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.thirtydays_sales_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="箱规" width="90" prop="quantity" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.quantity }}</span>
              </template>
            </el-table-column>
            <el-table-column label="采购历史最低价" width="100" prop="min_purchase_price" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.min_purchase_price }}</span>
              </template>
            </el-table-column>
            <el-table-column label="币种" width="100" prop="currency_code" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.currency_code" clearable filterable placeholder="币种" @change="getCNY(scope.row.currency_code,scope.row.purchase_price,scope.$index)">
                  <el-option v-for="item in currencylist" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="采购价格" width="90" prop="purchase_price" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.purchase_price" type="text" @change="getCNY(scope.row.currency_code,scope.row.purchase_price,scope.$index)"/>
              </template>
            </el-table-column>
            <el-table-column label="人民币价格" width="110" prop="purchase_price" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.CNY_price }}</span>
              </template>
            </el-table-column>
            <el-table-column label="建议采购数" width="90" prop="suggest_purchase_num" align="center">
              <template slot-scope="scope">
                <span>{{ scope.row.suggest_purchase_num }}</span>
              </template>
            </el-table-column>
            <el-table-column label="日常采购" width="90" prop="purchase_count_for_daily" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.purchase_count_for_daily" type="text" @input="handleInput(scope.row.goods_no)"/>
              </template>
            </el-table-column>
            <el-table-column label="店铺上新需求" width="110" prop="purchase_count_for_new" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.purchase_count_for_new" type="text" @input="handleInput(scope.row.goods_no)"/>
              </template>
            </el-table-column>
            <el-table-column label="独立仓需求" width="100" prop="purchase_count_for_independent" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.purchase_count_for_independent" type="text" @input="handleInput(scope.row.goods_no)"/>
              </template>
            </el-table-column>
            <el-table-column label="采购下单数量" width="90" prop="final_purchase_count" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.final_purchase_count" type="text"/>
              </template>
            </el-table-column>
            <el-table-column label="供应商" width="200" prop="provider_no" align="center">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.provider_no" placeholder="请选择">
                  <el-option v-for="item in scope.row.providers" :key="item.provider_no" :label="item.provider_name" :value="item.provider_no"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="备注" width="150" prop="remark" align="center">
              <template slot-scope="scope">
                <el-input v-trim v-model="scope.row.remark" type="textarea"/>
              </template>
            </el-table-column>
          </el-table>
          <div slot="footer" class="dialog-footer">
            <el-button @click="dialogTableVisible = false">取消</el-button>
            <el-button :disabled="advancePurchaseOrder.length?false:true" type="primary" @click="submitSave">保存</el-button>
            <el-button :disabled="advancePurchaseOrder.length?false:true" type="primary" @click="submitDown">导出</el-button>
          </div>
        </el-dialog>
      </template>
      <template slot="paneR">
        <div style="background:white">
          <ExpectedList :sumquery="listQuery" :height="200" :goods="goods" />
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import {
  GetTotalInsufficientStockGoodsList,
  GetProvidersBySKU,
  ExportPrePurchaseGoods,
  GetProviderList,
  SavePrePurchaseGoods,
  AddPrePurchaseGoods,
  GetPrePurchaseGoods,
  DelPrePurchaseGoods,
  GetPrePurchaseGoodsCount,
  GetCNYPrice,
  GetWarehouseList
} from '@/api/stockcontrol'
import { GetBaseDataByCodetype, GetBrandList } from '@/api/common'
import { SaveProductProfileInfo } from '@/api/product'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import splitPane from 'vue-splitpane'
import checkPermission from '@/utils/permission' // 权限判断函数
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import ExpectedList from './components/ExpectedList'
export default {
  name: 'ExpectedShortage',
  components: { Pagination, ExpectedList, splitPane },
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
      listLoading: false, // 加载loading
      listLoading1: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        filtering_virtual_warehouse: 1,
        consider_seven_days_sales: 'YES'
      }, // 搜索条件
      list: [],
      warehouseList: [],
      purchase_list: [],
      brand_group_name: [],
      currencylist: [],
      brandList: [],
      providerNoList: [], // 供应商list
      goods: '',
      dialogFormVisible: false,
      formdata: {},
      isTableShow: true,
      type: 2,
      is_total_agent: [
        { value: 1, label: '总代' },
        { value: 0, label: '非总代' }
      ],
      multipleSelection: [], // 多选
      dialogTableVisible: false,
      listLoadingTable: false,
      advancePurchaseOrder: [],
      num: 0
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
    this.getNumber()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      GetTotalInsufficientStockGoodsList(query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          response.data.res_content.data_list.forEach(element => {
            element.visible = false
          })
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
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencylist = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'brand_group_name' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.brand_group_name = response.data.res_content
          if (response.data.res_content.sum_data.goods_num) {
            this.total_goods_num = response.data.res_content.sum_data.goods_num
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetProviderList().then(res => {
        if (res.data.res_status_code == 0) {
          this.providerNoList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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
      this.getDetailList()
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleDetail(row) {
      this.goods = ''
      this.$nextTick(() => {
        this.goods = row.good_no
      })
    },
    handleEdit(item, i) {
      this.dialogFormVisible = true
      this.type = i
      if (item.carton_size) {
        var carton_size = item.carton_size.split('×')
        item.length = carton_size[0]
        item.width = carton_size[1]
        item.height = carton_size[2]
      }
      this.formdata = Object.assign({}, item) // copy obj
    },
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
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
          this.formdata.goods_no = this.formdata.good_no
          this.formdata.price_control = null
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
    checkPermission,
    amountFormat,
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    // 加入预采购单
    handleAdd() {
      if (this.multipleSelection.length <= 0) {
        return this.$message({
          type: 'error',
          message: '您没有选择任何商品'
        })
      }
      let list = new Array()
      list = this.multipleSelection
      // this.multipleSelection.forEach(element => {
      //   list.push(element.good_no);
      // });
      AddPrePurchaseGoods(list).then(response => {
        if (response.data.res_status_code == 0) {
          this.getNumber()
          this.$message({
            type: 'success',
            message: '加入成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 创建采购申请单
    handleAddPurchaseApplyForOrder() {
      const goods_no = this.multipleSelection.length > 1 ? this.multipleSelection.map(item => item.good_no).join(',') : this.multipleSelection[0].good_no
      localStorage.setItem('createApplyForPurchaseOrder', JSON.stringify({ goods_no: goods_no }))
      this.$router.push({
        path: '/purchaseSettlement/createApplyForPurchaseOrder',
        query: {
          backPath: '/erp/commonList/purchaseSettlement/purchaseApplyForOrderList',
          flag: 2,
          type: 2,
          isClearStorage: 'true', // 清空localStorage
          t: +new Date(),
          parent_t: +new Date()
        }
      })
    },
    // 查成预采购单
    handleDownload() {
      this.dialogTableVisible = true
      this.listLoadingTable = true
      GetPrePurchaseGoods().then(res => {
        this.listLoadingTable = false
        if (res.data.res_status_code == 0) {
          this.advancePurchaseOrder = res.data.res_content
          if (this.advancePurchaseOrder.length <= 0) {
            return this.$message({
              type: 'warning',
              message: '您还没有加入商品到预采购单'
            })
          } else {
            // this.advancePurchaseOrder.forEach(item => {
            //   this.$set(item, "final_purchase_count", this.handleCount(item));
            // });
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 导出
    handleExport() {
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.warehouse_no) {
        query.warehouse_no = query.warehouse_no.join(',')
      }
      query.is_export_excel = '1'
      GetTotalInsufficientStockGoodsList(query).then(response => {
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
    handleInput(id) {
      // 计算
      this.advancePurchaseOrder.forEach(item => {
        if (item.goods_no == id) {
          item.final_purchase_count = this.handleCount(item)
        }
      })
    },
    // 计算方法
    handleCount(item) {
      const final_purchase_count =
        Number(item.purchase_count_for_daily) +
        Number(item.purchase_count_for_new) +
        Number(item.purchase_count_for_independent)
      return final_purchase_count
    },
    // 获取人民币价格
    getCNY(a, b, index) {
      GetCNYPrice({ type: a, price: b }).then(res => {
        if (res.data.res_status_code == 0) {
          this.$set(
            this.advancePurchaseOrder[index],
            'CNY_price',
            res.data.res_content
          )
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 保存
    submitSave() {
      SavePrePurchaseGoods(this.advancePurchaseOrder).then(res => {
        this.dialogTableVisible = false
        if (res.data.res_status_code == 0) {
          this.getNumber()
          this.$message({
            type: 'success',
            message: '保存成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 生成确认按钮
    submitDown() {
      ExportPrePurchaseGoods(this.advancePurchaseOrder).then(res => {
        this.dialogTableVisible = false
        if (res.data.res_status_code == 0) {
          this.getNumber()
          window.open(res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getNumber() {
      GetPrePurchaseGoodsCount().then(res => {
        if (res.data.res_status_code == 0) {
          this.num = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 生成预采购单删除
    handleDelete(item) {
      DelPrePurchaseGoods({ id: item.id }).then(res => {
        this.handleDownload()
        this.getNumber()
      })
    },
    handleTableShow() {
      this.$nextTick(() => {
        this.$refs.table.doLayout()
        this.isTableShow = !this.isTableShow
      })
    },
    parseTime
  }
}
// {"search":[{"type":"input","placeholder":"商品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"选择仓库","model":"warehouse_no","data":"warehouselist","func":"GetWarehouseList","label":"warehouse_name","value":"warehouse_no"},{"placeholder":"订单号","model":"trade_no","type":"input"},{"placeholder":"原始订单号","model":"src_tid","type":"input"},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetShopByUser","label":"shop_name","value":"shop_no"},{"type":"input","placeholder":"单sku数量>=","model":"goods_count_from"},{"model":"goods_count_to","placeholder":"单sku数量<=","type":"input"},{"type":"input","placeholder":"身份证号","model":"id_no"},{"model":"trade_time_from","type":"datepicker","placeholder":"下单时间起"},{"placeholder":"下单时间止","model":"trade_time_to","type":"datepicker"},{"type":"datepicker","placeholder":"支付时间起","model":"pay_time_from"},{"model":"pay_time_to","placeholder":"支付时间止","type":"datepicker"},{"placeholder":"发货时间起","type":"datepicker","model":"consign_time_from"},{"model":"consign_time_to","placeholder":"发货时间止","type":"datepicker"},{"type":"input","model":"proxy_price_percentage","placeholder":"代发价高于"}],"add":{"show":false,"link":""},"table":[{"label":"订单编号","type":"text","prop":"trade_no","content":"trade_no"},{"label":"标记名称","type":"text","prop":"flag_name","content":"flag_name"},{"label":"店铺名称","type":"text","content":"shop_name","prop":"shop_name"},{"label":"订单状态","prop":"trade_status","content":"trade_status","type":"tag","enum":[{"status_code":"5","status":"已取消","type":"info"},{"status_code":"10","status":"待付款","type":"primary"},{"status":"等未付","status_code":"15","type":"primary"},{"status_code":"16","status":"延时审核","type":"primary"},{"status":"预订单前处理","status_code":"19","type":"primary"},{"status":"前处理","status_code":"20","type":"primary"},{"status":"委外前处理","status_code":"21","type":"primary"},{"status_code":"22","status":"抢单前处理","type":"primary"},{"status_code":"25","status":"预订单 ","type":"primary"},{"status":"待抢单","status_code":"27","type":"primary"},{"status":"待客审","status_code":"30","type":"primary"},{"status_code":"35","status":"待财审","type":"primary"},{"type":"primary","status_code":"40","status":"待递交仓库"},{"status_code":"45","type":"primary","status":"递交仓库中"},{"status_code":"50","type":"primary","status":"已递交仓库"},{"type":"primary","status_code":"53","status":"未确认"},{"status_code":"55","status":"已审核 ","type":"primary"},{"status":"已发货","status_code":"95","type":"primary"},{"status":"已签收","type":"success ","status_code":"100"},{"status_code":"105","status":"部分打款","type":"primary"},{"status_code":"110","status":"已完成","type":"success "}]},{"label":"仓库名称","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"客服备注","type":"text","prop":"cs_remark","content":"cs_remark"},{"label":"买家留言","type":"text","prop":"buyer_message","content":"buyer_message"},{"label":"原始单号","type":"text","prop":"src_tids","content":"src_tids"},{"label":"订单类型","type":"text","prop":"trade_type","content":"trade_type"},{"label":"下单时间","type":"time","prop":"trade_time","content":"trade_time"},{"label":"付款时间","type":"time","content":"pay_time","prop":"pay_time"},{"label":"客户网名","type":"text","prop":"buyer_nick","content":"buyer_nick"},{"label":"收件人","type":"text","prop":"receiver_name","content":"receiver_name"},{"label":"省市县","type":"text","content":"receiver_area","prop":"receiver_area"},{"label":"地址","type":"text","content":"receiver_address","prop":"receiver_address"},{"label":"手机","type":"text","content":"receiver_mobile","prop":"receiver_mobile"},{"label":"物流公司","type":"text","prop":"logistics_name","content":"logistics_name"},{"label":"物流单号","type":"text","prop":"logistics_no","content":"logistics_no"},{"label":"商品预估成本","type":"text","prop":"goods_cost","content":"goods_cost"},{"label":"邮资","type":"text","content":"post_cost","prop":"post_cost"},{"label":"应收金额","type":"text","prop":"receivable","content":"receivable"},{"label":"已付金额","prop":"paid","content":"paid","type":"text"}],"name":"wdtOrderList","file":"order","pagesize":"50","port":"GetOrderListBySearchCondition"}
</script>
<style lang="scss" scoped>
/deep/.tablestyle_min .headerstyle {
  padding: 0;
}
/deep/.tablestyle_min .headerstyle .caret-wrapper {
  height: 20px;
}
/deep/.tablestyle_min .sort-caret {
  border: solid 4px transparent;
}
/deep/.tablestyle_min .sort-caret.ascending {
  top: -2px;
}
/deep/.tablestyle_min .sort-caret.descending {
  bottom: 2px;
}
/deep/.tablestyle_min th,
.el-table--mini td {
  padding: 2px 0;
}
/deep/.tablestyle_min .el-table__body tr.current-row > td {
  background-color: #acd0ce;
  color: black;
}
/deep/.tablestyle_min .el-table__body tr.el-table__row--striped.current-row td {
  background-color: #acd0ce;
  color: black;
}
/deep/.tablestyle_min::before {
  height: 0;
}
/deep/.tablestyle_min .cell {
  height: 20px !important;
}
.app-container {
  padding: 20px;
  position: absolute;
  height: 100%;
  width: 100%;
  overflow: auto;
}
.components-container {
  position: relative;
  height: 100vh;
}

.left-container {
  background-color: #f38181;
  height: 100%;
}

.right-container {
  background-color: #fce38a;
  height: 200px;
}

.top-container {
  background-color: #fce38a;
  width: 100%;
  height: 100%;
}

.bottom-container {
  width: 100%;
  background-color: #95e1d3;
  height: 100%;
}
</style>
