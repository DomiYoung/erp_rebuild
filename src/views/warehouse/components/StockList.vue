<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.warehouse_no" :disabled="goodsNoList.length>0" filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-input v-trim v-model="listQuery.goods_no" placeholder="商品编码" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.goods_name" placeholder="商品名称" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.is_frozen" filterable placeholder="冻结状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in is_frozen" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-checkbox v-trim v-model="listQuery.have_stock" label="有库存" true-label="1" false-label="0" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-checkbox v-trim v-model="listQuery.is_shelves" label="待上架" true-label="0" false-label="-1" @change="handleFilter" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-badge :value="goodsList.length" :hidden="goodsList.length>0?false:true" class="item">
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-goods" @click="handleCreate">独立仓调回单</el-button>
      </el-badge>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
      <div class="flex_start_center">
        <p v-loading="listLoading" class="bold" style="color:#ff6e51">
          <span>在库总金额：</span>
          <count-to :start-val="0.00" :end-val="sum_data.price" :decimals="2" :duration="500" prefix="￥" class="important_color bold" />
          <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;在途总金额：</span>
          <count-to :start-val="0.00" :end-val="sum_data.goods_value_on_way" :decimals="2" :duration="500" prefix="￥" class="important_color bold" />
        </p>
        <el-alert title="大仓所有库存指（大仓库存+C店独立仓库存）的数量" type="warning" style="width:500px;margin:0 0 0 20px " show-icon/>
      </div>

    </div>

    <!-- <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="height-50"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu"> -->
    <!-- <el-table-column label="操作" fixed="left" align="center" width="130" class-name="small-padding ">
        <template slot-scope="scope">
          <el-button v-if="scope.row.can_repatriate==1" type="primary" size="mini" @click="handleAdd(scope.row)" icon="el-icon-plus">加入调回单</el-button>
          <el-button v-if="scope.row.stock_num==0" type="danger" size="mini" @click="handleStop(scope.row)" icon="el-icon-delete">停用</el-button>
        </template>
      </el-table-column> -->
    <!-- <el-table-column label="商品编码" fixed="left" width="100" sortable="custom" prop="goods_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" fixed="left" width="250" sortable="custom" prop="goods_name" align="left">
        <template slot-scope="scope">
          <span style="font-size:11px">{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品条码" width="100" sortable="custom" prop="barcode" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.barcode }}</span>
        </template>
      </el-table-column>
      <el-table-column label="库存数量" width="90" sortable="custom" prop="stock_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.stock_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="可发库存" width="90" sortable="custom" prop="avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓所有库存" width="110" sortable="custom" prop="big_warehouse_all_avaliable_num" align="center">
        <template slot-scope="scope">
          <el-popover placement="right" trigger="hover" @show="handleGetNum(scope.row)">
            <el-table v-loading="warehouseNumList_loading" :data="warehouseNumList">
              <el-table-column width="150" property="warehouse_name" label="仓库名"/>
              <el-table-column width="100" property="goods_num" label="库存数"/>
            </el-table>
            <el-button slot="reference" type="text" icon="el-icon-zoom-in">{{ scope.row.big_warehouse_all_avaliable_num }}</el-button>
          </el-popover>
        </template>
      </el-table-column>
      <el-table-column label="大仓库存" width="90" sortable="custom" prop="big_warehouse_avaliable_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.big_warehouse_avaliable_num }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓在途数量" width="90" prop="big_warehouse_purchase_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.big_warehouse_purchase_num }}</span>
          <span v-if="scope.row.big_warehouse_purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.expect_arrive_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="独立仓在途数量" width="120" sortable="custom" prop="independent_purchase_num" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.independent_purchase_num }}</span>
          <span v-if="scope.row.independent_purchase_num>0&&scope.row.independent_warehouse_expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.independent_warehouse_expect_arrive_time }}</span>
        </template>
      </el-table-column>
      <el-table-column label="控价信息" width="340" sortable="custom" prop="price_control" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.price_control }}</span>
        </template>
      </el-table-column>
      <el-table-column label="在途货值" width="70" prop="goods_value_on_way" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.goods_value_on_way }}</span>
        </template>
      </el-table-column>

      <el-table-column label="独立仓成本价" width="110" sortable="custom" prop="good_cost" align="center">
        <template slot-scope="scope">
          <span>￥{{ scope.row.good_cost }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓调拨价" width="100" sortable="custom" prop="allocate_price" align="center">
        <template slot-scope="scope">
          <span>￥{{ scope.row.allocate_price }}</span>
        </template>
      </el-table-column>
      <el-table-column label="大仓代发价" width="100" sortable="custom" prop="price" align="center">
        <template slot-scope="scope">
          <span>￥{{ scope.row.price }}</span>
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
      <el-table-column label="总货值" width="90" prop="amount" align="center">
        <template slot-scope="scope">
          <span>￥{{ amountFormat(scope.row.amount) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="七日销量" sortable="custom" width="90" prop="independent_sales_volume_7" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.independent_sales_volume_7 }}</span>
        </template>
      </el-table-column>
      <el-table-column label="30日销量" sortable="custom" width="90" prop="independent_sales_volume_30" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.independent_sales_volume_30 }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否冻结金额" width="120" sortable="custom" prop="is_frozen" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.is_frozen=='1'">冻结</span>
          <span v-if="scope.row.is_frozen=='0'">不冻结</span>
        </template>
      </el-table-column>
    </el-table> -->

    <!-- 2022-06-08 修改动态表头,产品雷定宜 -->
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :list-loading="listLoading"
      field-conf-method="GetVirtualWarehouseStocknumList"
      height="72vh"
      header-cell-class-name="headerstyle"
      @rightMenuOperation="openMenu"
      @refresh="getList"
    >
      <!-- 商品名称 -->
      <template slot="goods_name" slot-scope="scope">
        <span style="font-size:11px">{{ scope.row.goods_name }}</span>
      </template>

      <!-- 大仓所有库存 -->
      <template slot="big_warehouse_all_avaliable_num" slot-scope="scope">
        <el-popover placement="right" trigger="hover" @show="handleGetNum(scope.row)">
          <el-table v-loading="warehouseNumList_loading" :data="warehouseNumList">
            <el-table-column width="150" property="warehouse_name" label="仓库名"/>
            <el-table-column width="100" property="goods_num" label="库存数"/>
          </el-table>
          <el-button slot="reference" type="text" icon="el-icon-zoom-in">{{ scope.row.big_warehouse_all_avaliable_num }}</el-button>
        </el-popover>
      </template>

      <!-- 大仓在途数量 -->
      <template slot="big_warehouse_purchase_num" slot-scope="scope">
        <span>{{ scope.row.big_warehouse_purchase_num }}</span>
        <span v-if="scope.row.big_warehouse_purchase_num>0&&scope.row.expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.expect_arrive_time }}</span>
      </template>

      <!-- 独立仓在途数量 -->
      <template slot="independent_purchase_num" slot-scope="scope">
        <span>{{ scope.row.independent_purchase_num }}</span>
        <span v-if="scope.row.independent_purchase_num>0&&scope.row.independent_warehouse_expect_arrive_time" style="display:block;font-size:12px">{{ scope.row.independent_warehouse_expect_arrive_time }}</span>
      </template>

      <!-- 独立仓成本价 -->
      <template slot="good_cost" slot-scope="scope">
        <span>￥{{ scope.row.good_cost }}</span>
      </template>

      <!-- 大仓调拨价 -->
      <template slot="allocate_price" slot-scope="scope">
        <span>￥{{ scope.row.allocate_price }}</span>
      </template>

      <!-- 大仓代发价 -->
      <template slot="price" slot-scope="scope">
        <span>￥{{ scope.row.price }}</span>
      </template>

      <!-- c店A级价 -->
      <template slot="sales_c_a_price" slot-scope="scope">
        <span>￥{{ scope.row.sales_c_a_price }}</span>
      </template>

      <!-- c店S级价 -->
      <template slot="sales_c_s_price" slot-scope="scope">
        <span>￥{{ scope.row.sales_c_s_price }}</span>
      </template>

      <!-- 总货值 -->
      <template slot="amount" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.amount) }}</span>
      </template>

      <!-- 总货值 -->
      <template slot="amount" slot-scope="scope">
        <span>￥{{ amountFormat(scope.row.amount) }}</span>
      </template>

      <!-- 是否冻结金额 -->
      <template slot="is_frozen" slot-scope="scope">
        <span v-if="scope.row.is_frozen=='1'">冻结</span>
        <span v-if="scope.row.is_frozen=='0'">不冻结</span>
      </template>

    </CommonTable>

    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item :disabled="activeTableRow.can_repatriate==1?false:true" size="mini" icon="el-icon-plus" @click.native="handleAdd(activeTableRow)">
          <span>加入调回单</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.stock_num==0?false:true" size="mini" icon="el-icon-delete" @click.native="handleStop(activeTableRow)">
          <span>停用</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" /> -->
    <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="调回单" width="60%">
      <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="仓库" prop="warehouse_no">
          <el-select v-trim v-model="formdata.warehouse_no" disabled filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="外部不可见" prop="is_internal">
          <el-checkbox v-trim v-model="formdata.is_internal" :true-label="1" :false-label="0" label="外部不可见"/>
        </el-form-item>
        <el-form-item label="申请备注" prop="apply_memo">
          <el-input v-trim v-model="formdata.apply_memo" type="textarea" autosize placeholder="请输入申请备注"/>
        </el-form-item>
      </el-form>
      <el-table key="1" :data="goodsList" border fit stripe highlight-current-row style="width: 100%;" height="433">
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
        <el-table-column label="独立仓库存" sortable="custom" prop="stock_num" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.stock_num }}</span>
          </template>
        </el-table-column>
        <el-table-column label="独立仓7日销量" sortable="custom" prop="independent_sales_volume_7" align="right">
          <template slot-scope="scope">
            <span>{{ scope.row.independent_sales_volume_7 }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="apply_num" align="center">
          <template slot-scope="scope">
            <el-input-number v-trim v-model="scope.row.apply_num" :min="1" :max="scope.row.stock_num" size="mini"/>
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
        <el-button type="primary" @click="submitApply()">生成调回单</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetUserIndependentWarehouse,
  GetVirtualWarehouseStocknumList1,
  // SaveBigWarehouseAllocateApply,
  ExportVirtualWarehouseStocknumList,
  StopVirtualWarehouseProduct,
  QueryGoodsNumSourceWarehouse,
  GenerateAllocateReturnApply // 新生成调回申请
} from '@/api/warehouse'
import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
import CountTo from 'vue-count-to'
import { amountFormat } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
export default {
  name: 'StockList1',
  components: { CountTo, Contextmenu, CommonTable },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeTableRow: {},
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        have_stock: '1',
        is_frozen: '-1',
        is_shelves: '-1'
      }, // 搜索条件
      list: [],
      shopList: [],
      sum_data: {
        price: 0
      },
      is_frozen: [
        { label: '全部', value: '-1' },
        { label: '冻结金额', value: '1' },
        { label: '不冻结金额', value: '0' }
      ],
      goodsList: [], // 调拨单里的商品
      goodsNoList: [],
      dialogTableVisible: false, // 弹窗，
      formdata: {},
      warehouseNumList: [],
      warehouseNumList_loading: false
    }
  },
  computed: {
    rules: function() {
      const rules = {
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
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetVirtualWarehouseStocknumList1(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
          this.sum_data = response.data.res_content.sum_data
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetUserIndependentWarehouse({ search_from: 'oak' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          this.$set(
            this.listQuery,
            'warehouse_no',
            this.shopList[0].warehouse_no
          )
          this.getList()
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
    // 加入调拨单
    handleAdd(item) {
      var List = this.goodsList
      var NoList = this.goodsNoList
      if (NoList.indexOf(item.goods_no) < 0) {
        item.apply_num = 1
        List.push(item)
        NoList.push(item.goods_no)
        this.goodsList = List
        this.goodsNoList = NoList
      } else {
        this.$message({
          type: 'error',
          message: '此商品已加入调回单'
        })
      }
    },
    handleStop(item) {
      StopVirtualWarehouseProduct(item).then(response => {
        if (response.data.res_status_code == 0) {
          this.getList()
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
    handleCreate() {
      this.dialogTableVisible = true
      this.formdata.warehouse_no = this.listQuery.warehouse_no
      this.shopList.forEach(element => {
        if (this.listQuery.warehouse_no == element.warehouse_no) {
          this.formdata.apply_memo = element.warehouse_name + '的调回单'
        }
      })
      this.$set(this.formdata, 'is_internal', 1)
    },
    handleGetNum(item) {
      this.warehouseNumList_loading = true
      QueryGoodsNumSourceWarehouse({
        warheouse_no: item.big_warehouse_no,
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
    // 确认提交
    submitApply() {
      this.$refs['send'].validate(valid => {
        if (valid) {
          var form = this.formdata
          // form.detail_list = this.goodsList;
          var detail_list = []
          this.goodsList.forEach(element => {
            var item = {}
            item.goods_no = element.goods_no
            item.apply_num = element.apply_num
            item.source_warehouse_no = element.warehouse_no
            item.target_warehouse_no = element.big_warehouse_no
            detail_list.push(item)
          })
          form.detail_list = detail_list
          GenerateAllocateReturnApply(form).then(response => {
            if (response.data.res_status_code == 0) {
              this.dialogTableVisible = false
              this.goodsList = []
              this.goodsNoList = []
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
    handleDownload() {
      ExportVirtualWarehouseStocknumList(this.listQuery).then(response => {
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
    amountFormat,
    // openMenu(row, column, event) {
    //   this.$refs.menu.openMenu(row, column, event)
    //   this.activeTableRow = row
    // },

    // 右键点击打开菜单
    openMenu(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    }
  }
}
// {"search":[{"type":"select","placeholder":"账户","model":"account_no","dataname":"","func":"GetAgencyAccountList","label":"account_name","value":"account_no","format":"","data":"shopList"},{"type":"input","placeholder":"商品编码","model":"goods_no"},{"type":"input","placeholder":"商品名称","model":"goods_name"}],"add":{"show":false,"link":""},"table":[{"label":"商品编码","type":"text","prop":"goods_no","content":"goods_no"},{"label":"商品名称","type":"text","prop":"goods_name","content":"goods_name"},{"label":"商品条码","type":"text","prop":"barcode","content":"barcode"},{"label":"库存数量","type":"text","prop":"stock_num","content":"stock_num"},{"label":"大仓库存","type":"text","prop":"big_warehouse_avaliable_num","content":"big_warehouse_avaliable_num"},{"label":"可发库存","type":"text","prop":"avaliable_num","content":"avaliable_num"},{"label":"价格","prop":"price","content":"price","type":"text"},{"label":"总货值","type":"text","prop":"amount","content":"amount"},{"label":"七日销量","type":"text","prop":"independent_sales_volume_7","content":"independent_sales_volume_7"}],"name":"stockList","file":"warehouse","pagesize":"20","port":"GetVirtualWarehouseStocknumList"}
</script>

