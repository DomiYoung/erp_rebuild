<template>
  <div class="app-container">
    <split-pane :style="{height:height}" :default-percent="70" split="horizontal">
      <template slot="paneL">
        <div class="filter-container">
          <el-input v-trim v-model="listQuery.goods_no" placeholder="货品编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.spec_no" placeholder="商家编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.goods_name" placeholder="货品名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.barcode" placeholder="条码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.class_id" clearable filterable placeholder="分类" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in classList" :key="item.class_id" :label="item.class_name" :value="item.class_id"/>
          </el-select>
          <el-select v-trim v-model="listQuery.brand_id" clearable filterable placeholder="品牌" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_id" :label="item.brand_name" :value="item.brand_id"/>
          </el-select>
          <el-input v-trim v-model="listQuery.spec_name" placeholder="规格名称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.short_name" placeholder="货品简称" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.flag_id" clearable filterable placeholder="货品标记" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in flag_id" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.created" clearable filterable placeholder="创建时间" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in created" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.large_type" clearable filterable placeholder="大件" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in large_type" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.sort" filterable placeholder="排序方式" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in sort" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.is_sn_enable" clearable filterable placeholder="排序方式" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in is_sn_enable" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-input v-trim v-model="listQuery.prop1" placeholder="保宏C店" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.prop2" placeholder="保宏旗舰店" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.prop3" placeholder="外币币种" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.prop4" placeholder="外币单价" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.prop5" placeholder="自定义属性5" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.prop6" placeholder="自定义属性6" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.replenish_type" filterable placeholder="补货类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in replenish_type" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <el-checkbox v-trim v-model="listQuery.is_allow_neg_stock" label="允许负库存" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.is_zero_cost" label="允许0成本" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.is_not_need_examine" label="出库不用验货" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.is_lower_cost" label="低于成本价" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.barcode_count" label="无条码" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.is_popular" label="畅销品" true-label="1" false-label="0"/>
          <el-checkbox v-trim v-model="listQuery.is_relation" label="未关联平台货品" true-label="1" false-label="0"/>
          <el-select v-trim v-model="listQuery.shop_no" clearable filterable placeholder="店铺编号" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in shopList" :key="item.shop_id" :label="item.shop_name" :value="item.shop_id"/>
          </el-select>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-delete" @click="handleOpenTrash">回收站</el-button>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-download" @click="handleDownload">导出</el-button>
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
height="60%"
          class="tablestyle"
          header-cell-class-name="headerstyle"
          @header-contextmenu="openHeaderMenu"
          @header-dragend="handleDragent"
          @row-contextmenu="openMenu"
          @row-click="openMenu">
          <template v-for="(item,index) in field_conf.field_list">
            <el-table-column v-if="item.field_code=='is_sn_enable'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_sn_enable==1" type="primary">启用序列号</el-tag>
                <el-tag v-if="scope.row.is_sn_enable==0" type="primary">未启用</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_allow_neg_stock'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_allow_neg_stock==0" type="primary">否</el-tag>
                <el-tag v-if="scope.row.is_allow_neg_stock==1" type="primary">是</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_not_need_examine'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_not_need_examine==1" type="primary">是</el-tag>
                <el-tag v-if="scope.row.is_not_need_examine==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_zero_cost'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_zero_cost==1" type="primary">是</el-tag>
                <el-tag v-if="scope.row.is_zero_cost==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_lower_cost'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_lower_cost==1" type="danger">是</el-tag>
                <el-tag v-if="scope.row.is_lower_cost==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_popular'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_popular==1" type="primary">是</el-tag>
                <el-tag v-if="scope.row.is_popular==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='unit'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.unit==0" type="primary">否</el-tag>
                <el-tag v-if="scope.row.unit==1" type="primary">是</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='is_not_use_air'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.is_not_use_air==1" type="primary">是</el-tag>
                <el-tag v-if="scope.row.is_not_use_air==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='aux_unit'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.aux_unit==1" type="primary">是</el-tag>
                <el-tag v-if="scope.row.aux_unit==0" type="primary">否</el-tag>
              </template>
            </el-table-column>
            <el-table-column v-else-if="item.field_code=='img_url'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :show-overflow-tooltip="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <img v-if="scope.row.img_url" :src="scope.row.img_url" style="width:50px" alt="scope.row.img_url"/>
              </template>
            </el-table-column>
            <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
              <template slot-scope="scope">
                <span>{{ scope.row[item.field_code] }}</span>
              </template>
            </el-table-column>
          </template>
        </el-table>
        <Contextmenu ref="menu" :offset-x="10" :offset-y="20">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
              <span>删除</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <HeaderContextmenu ref="headerMenu" :method="field_conf.function_method" @refresh="getList"/>
        <el-dialog :visible.sync="dialogTableVisible" :append-to-body="true" title="回收站" width="90%">
          <ErpGoodsTrashList />
        </el-dialog>
        <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
      </template>
      <template slot="paneR">
        <div style="background:white">
          <ErpGoodsDetail :list-query="{spec_no:spec_no,target_id:target_id}" />
        </div>
      </template>
    </split-pane>
  </div>
</template>
<script>
import { GetProduct, RemoveProduct } from '@/api/erp'
import { GetClassList, GetBrandList, GetShopList } from '@/api/erpCommon'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import splitPane from 'vue-splitpane'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Developing from '@/components/Developing'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import ErpGoodsTrashList from './components/ErpGoodsTrashList'
import ErpGoodsDetail from './components/ErpGoodsDetail'
export default {
  name: 'ErpGoodsList',
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    splitPane,
    ErpGoodsTrashList,
    Developing,
    ErpGoodsDetail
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
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        replenish_type: -1,
        sort: 2
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      classList: [],
      brandList: [],
      shopList: [],
      flag_id: [
        { label: '无', value: 0 },
        { label: '一元区', value: 1 },
        { label: '保税区', value: 2 }
      ],
      created: [
        { label: '不限', value: 0 },
        { label: '今天', value: 1 },
        { label: '昨天', value: 2 },
        { label: '本月', value: 3 }
      ],
      large_type: [
        { label: '普通件', value: 0 },
        { label: '普通大件', value: 1 },
        { label: '独立大件', value: 2 }
      ],
      replenish_type: [
        { label: '补货类型(全部)', value: -1 },
        { label: '持续补货', value: 0 },
        { label: '不补货', value: 1 },
        { label: '低于警戒库存补货', value: 2 }
      ],
      is_sn_enable: [
        { label: '不启用序列号', value: 0 },
        { label: '强序列号', value: 1 },
        { label: '弱序列号', value: 2 }
      ],
      sort: [{ label: '降序', value: 1 }, { label: '升序', value: 2 }],
      dialogTableVisible: false,
      spec_no: '',
      target_id: ''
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
      GetProduct(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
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
      GetClassList().then(response => {
        if (response.data.res_status_code == 0) {
          this.classList = response.data.res_content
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
      GetShopList().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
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
    // 删除
    handleDelete() {
      this.$confirm('是否删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          RemoveProduct(this.activeTableRow).then(response => {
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
            message: '已取消操作'
          })
        })
    },
    // 打开回收站
    handleOpenTrash() {
      this.dialogTableVisible = true
    },
    handleDownload() {
      const listQuery = Object.assign({}, this.listQuery)
      listQuery.export_excel = 1
      GetProduct(listQuery).then(res => {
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.spec_no = row.spec_no
      this.target_id = row.spec_id
    },
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    }
  }
}
// {"search":[{"type":"input","placeholder":"货品编码","model":"goods_no","dataname":"","func":"","label":"","value":"","format":""},{"placeholder":"商家编码","type":"input","model":"spec_no"},{"model":"goods_name","type":"input","placeholder":"货品名称"},{"placeholder":"条码","model":"barcode","type":"input"},{"type":"select","model":"class_id","func":"GetClassList","label":"class_name","value":"class_id","placeholder":"分类","data":"classList"},{"type":"select","model":"brand_id","placeholder":"品牌","data":"brandList","label":"brand_name","value":"brand_id","func":"GetBrandList"},{"type":"input","placeholder":"规格名称","model":"spec_name"},{"placeholder":"货品简称","model":"short_name","type":"input"},{"type":"input","placeholder":"货品标记","model":"flag_id"},{"placeholder":"创建时间","type":"input","model":"created"},{"placeholder":"排序方式","type":"input","model":"sort"},{"placeholder":"序列号","type":"input","model":"is_sn_enable"},{"type":"input","placeholder":"保宏C店","model":"prop1"},{"type":"input","placeholder":"保宏旗舰店","model":"prop2"},{"type":"input","placeholder":"外币币种","model":"prop3"},{"type":"input","placeholder":"外币单价","model":"prop4"},{"model":"prop5","type":"input","placeholder":"自定义属性5"},{"type":"input","placeholder":"自定义属性6","model":"prop6"},{"type":"checkbox","placeholder":"允许负库存","model":"is_allow_neg_stock","true_label":"1","false_label":"0"},{"placeholder":"允许0成本","model":"is_zero_cost","type":"checkbox","true_label":"1","false_label":"0"},{"model":"is_not_need_examine","type":"checkbox","placeholder":"出库不用验货","true_label":"1","false_label":"0"},{"model":"is_lower_cost","placeholder":"低于成本价","type":"checkbox","true_label":"1","false_label":"0"},{"placeholder":"无条码","model":"barcode_count","type":"checkbox","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"畅销品","model":"is_popular","true_label":"1","false_label":"0"},{"type":"checkbox","placeholder":"未关联平台货品","model":"is_relation","true_label":"1","false_label":"0"},{"type":"select","placeholder":"店铺编号","func":"GetShopList","model":"shop_no","label":"shop_name","value":"shop_id","data":"shopList"}],"button":{"add":false,"delete":true,"edit":false},"table":[{"label":"启用序列号","prop":"is_sn_enable","type":"tag","content":"is_sn_enable","is_edit":false,"enum":[{"status_code":"1","status":"启用序列号","type":"primary"},{"type":"primary","status_code":"0","status":"未启用"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"允许负库存","prop":"is_allow_neg_stock","type":"tag","content":"is_allow_neg_stock","is_edit":false,"enum":[{"status_code":"0","status":"否","type":"primary"},{"type":"primary","status_code":"1","status":"是"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"出库不验货","prop":"is_not_need_examine","type":"tag","content":"is_not_need_examine","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"primary"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"允许0成本","prop":"is_zero_cost","type":"tag","content":"is_zero_cost","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"primary"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"允许低于成本价","prop":"is_lower_cost","type":"tag","content":"is_lower_cost","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"danger"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"畅销","prop":"is_popular","type":"tag","content":"","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"primary"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"基本单位","prop":"unit","type":"tag","content":"unit","is_edit":false,"enum":[{"status_code":"0","status":"否","type":"primary"},{"type":"primary","status_code":"1","status":"是"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"航空禁运","prop":"is_not_use_air","type":"tag","content":"is_not_use_air","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"primary"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}},{"label":"辅助单位","prop":"aux_unit","type":"tag","content":"aux_unit","is_edit":false,"enum":[{"status_code":"1","status":"是","type":"primary"},{"type":"primary","status_code":"0","status":"否"}],"edit_info":{"type":"input","label":"","placeholder":"","model":"","isRequire":"false","data":"","func":"","selectlabel":"","value":"","false_label":"","true_label":""}}],"edit_list":[],"name":"erpGoodsList","file":"erp","pagesize":"50","port":"GetProduct","saveport":"","deleteport":"RemoveProduct","iscontextmenu":true,"isCustomize":true}
</script>

<style scoped>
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
