<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.warehouse_name" placeholder="仓库名" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.nc_warehouse_no" placeholder="nc仓库编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.nc_org_no" placeholder="nc组织编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-refresh" @click="handleSync">同步仓库</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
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
      <el-table-column label="仓库名称" width="200" sortable="custom" prop="warehouse_name" align="left">
        <template slot-scope="scope">
          <div class="flex_between_center">
            <div>
              <span>{{ scope.row.warehouse_name }}</span>
            </div>
            <i v-if="scope.row.is_push_to_nc == 1" class="el-icon-success minuscolor" title="已推送NC"></i>
            <i v-else class="el-icon-more addcolor" title="未推送NC"></i>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="仓库类型" width="90" sortable="custom" prop="bond_flag" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.bond_flag=='0'" type="primary">非保税</el-tag>
          <el-tag v-if="scope.row.bond_flag=='1'" type="primary">保税</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="仓库/nc仓库/nc组织编码" width="170" sortable="custom" prop="warehouse_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_no ? scope.row.warehouse_no : '无' }}</span> /
          <span>{{ scope.row.nc_warehouse_no ? scope.row.nc_warehouse_no : '无' }}</span> /
          <span>{{ scope.row.nc_org_no ? scope.row.nc_org_no : '无' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否考核" width="90" sortable="custom" prop="assess_flag" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.assess_flag=='0'" type="primary">不考核</el-tag>
          <el-tag v-if="scope.row.assess_flag=='1'" type="success ">考核</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="在用标记" width="90" sortable="custom" prop="in_use_flag" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.in_use_flag=='0'" type="info">停用</el-tag>
          <el-tag v-if="scope.row.in_use_flag=='1'" type="primary">在用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="小程序统计库存" width="120" sortable="custom" prop="mini_flag" align="center">
        <template slot-scope="scope">

          <el-tag v-if="scope.row.mini_flag=='0'" type="info">未启用</el-tag>
          <el-tag v-if="scope.row.mini_flag=='1'" type="primary">启用</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="运营公司" sortable="custom" width="130" prop="warehouse_keeper" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_keeper }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否独立仓" width="110" sortable="custom" prop="is_independent" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_independent=='0'" type="primary">非独立仓</el-tag>
          <el-tag v-if="scope.row.is_independent=='1'" type="primary">芳星独立仓</el-tag>
          <el-tag v-if="scope.row.is_independent=='2'" type="primary">自采独立仓</el-tag>
          <el-tag v-if="scope.row.is_independent=='3'" type="primary">供应商寄售仓</el-tag>
          <el-tag v-if="scope.row.is_independent=='4'" type="primary">独立仓(不结算)</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="是否打标" width="90" sortable="custom" prop="is_print_label" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_print_label=='0'" type="primary">不打标</el-tag>
          <el-tag v-if="scope.row.is_print_label=='1'" type="primary">打标</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="是否虚拟仓" width="100" sortable="custom" prop="is_virtual" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.is_virtual=='0'" type="primary">否</el-tag>
          <el-tag v-if="scope.row.is_virtual=='1'" type="primary">是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="是否生产加工仓" width="100" sortable="custom" prop="manufacture_flag" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.manufacture_flag=='0'" type="primary">否</el-tag>
          <el-tag v-if="scope.row.manufacture_flag=='1'" type="primary">是</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="类型" sortable="custom" prop="warehouse_type" align="center">
        <template slot-scope="scope">
          <span>{{ fatterType(scope.row.warehouse_type) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="调拨优先级" width="100" sortable="custom" prop="allocate_level" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.allocate_level }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名" sortable="custom" prop="name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库地址" width="150" sortable="custom" prop="province" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.province }}{{ scope.row.city }}{{ scope.row.district }}{{ scope.row.address }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系人" width="80" sortable="custom" prop="contact" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.contact }}</span>
        </template>
      </el-table-column>
      <el-table-column label="联系方式" width="100" sortable="custom" prop="mobile" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.mobile }}</span>
        </template>
      </el-table-column>
      <el-table-column label="备注" sortable="custom" prop="remark" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleDeploy(activeTableRow)">
          <span>调拨配置</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-upload2" @click.native="handlePushNc(activeTableRow)">
          <span>推送NC</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.warehouse_no" title="跟踪记录" show-type="text" type="warehouse_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogFormVisible" :append-to-body="true" title="编辑" top="5vh">
      <el-form ref="send" :model="formdata" :rules="rules" label-position="left" label-width="140px">
        <el-form-item label="仓库名称" prop="warehouse_name">
          <el-input v-trim v-model="formdata.warehouse_name" type="text" disabled placeholder="请输入申请备注" style="width:90%" clearable/>
        </el-form-item>
        <el-form-item label="关联账户" prop="agency_account_no">
          <el-select v-trim v-model="formdata.agency_account_no" clearable placeholder="请选择" style="width: 90%">
            <el-option v-for="item in accountlist" :key="item.account_no" :label="item.account_name" :value="item.account_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="仓库类型" prop="bond_flag">
          <el-switch v-trim v-model="formdata.bond_flag" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="非保税" inactive-text="保税"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 是否保税区 （保税区需要计算跨境综合税费）</p>
        </el-form-item>
        <el-form-item label="是否考核" prop="assess_flag">
          <el-switch v-trim v-model="formdata.assess_flag" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="不考核" inactive-text="考核"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 是否考核 C店采购考核标记：0：不考核，1：考核 in_use_flag 是否被辅助系统的逻辑中处理该仓库订单</p>
        </el-form-item>
        <el-form-item label="在用标记" prop="in_use_flag">
          <el-switch v-trim v-model="formdata.in_use_flag" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="停用" inactive-text="在用"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 在用标记 0：停用，1：在用</p>
        </el-form-item>
        <el-form-item label="虚拟仓标记" prop="is_virtual">
          <el-switch v-trim v-model="formdata.is_virtual" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="备货仓" inactive-text="虚拟仓"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 在用标记 0：备货仓，1：是虚拟仓</p>
        </el-form-item>

        <el-form-item label="是否生产加工仓" prop="manufacture_flag">
          <el-switch v-trim v-model="formdata.manufacture_flag" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="非生产加工仓" inactive-text="生产加工仓"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 在用标记 0：非生产加工仓，1：生产加工仓</p>
        </el-form-item>

        <el-form-item label="小程序统计库存" prop="mini_flag">
          <el-switch v-trim v-model="formdata.mini_flag" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="未启用" inactive-text="启用"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 该仓库库存会被用来同步到小程序端：1：启用，0：未启用</p>
        </el-form-item>
        <el-form-item label="运营公司" prop="warehouse_keeper">
          <el-select v-trim v-model="formdata.warehouse_keeper" style="width: 90%">
            <el-option v-for="item in warehouse_keeper" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> “保宏”“Joe” "八达通" 需要提供身份证验证并打标</p>
        </el-form-item>
        <el-form-item label="是否独立仓" prop="is_independent">
          <el-select v-trim v-model="formdata.is_independent" style="width: 90%">
            <el-option v-for="item in is_independent" :key="item.value" :label="item.label" :value="item.value"/>
          </el-select>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 是否独立仓 0 - 非独立仓 1 - 芳星独立仓（芳星货权） 2 - 自采独立仓（对方货权）3 - 供应商寄售仓 4 - 独立仓(不结算)</p>
        </el-form-item>
        <el-form-item label="是否打标" prop="is_print_label">
          <el-switch v-trim v-model="formdata.is_print_label" :active-value="0" :inactive-value="1" style="display: block" inactive-color="#4c9428" active-text="不打标" inactive-text="打标"/>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i> 该仓库订单是否打标</p>
        </el-form-item>
        <el-form-item label="所属公司" prop="nc_org_no">
          <el-select v-trim v-model="formdata.nc_org_no" :disabled="activeTableRow.is_push_to_nc == 1" clearable style="width: 90%">
            <el-option v-for="item in companyList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <p style="font-size:12px;color:#aaa">
          <i class="el-icon-info" ></i>仓库货品货权归属公司</p>
        </el-form-item>
        <el-form-item label="币种" prop="standard_currency">
          <el-select v-trim v-model="formdata.standard_currency" clearable style="width: 90%">
            <el-option v-for="item in currencyList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="nc仓库编码" prop="nc_warehouse_no">
          <el-input v-trim :disabled="activeTableRow.is_push_to_nc == 1" v-model="formdata.nc_warehouse_no" type="text" placeholder="请输入nc仓库编码" style="width: 90%" clearable/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" title="调拨配置">
      <el-form ref="sends" :model="formdata" label-position="left" label-width="180px">
        <el-form-item label="仓库名称" prop="warehouse_name">
          <el-input v-trim v-model="formdata.warehouse_name" type="text" disabled/>
        </el-form-item>
        <el-form-item label="调拨销量天数" prop="allocation_sales_days">
          <el-input-number v-trim v-model="formdata.allocation_sales_days" :min="0"/>
        </el-form-item>
        <el-form-item label="保留调拨天数" prop="retain_sales_days">
          <el-input-number v-trim v-model="formdata.retain_sales_days" :min="0"/>
        </el-form-item>
        <el-form-item label="最小调拨天数" prop="allocation_min_sales_days">
          <el-input-number v-trim v-model="formdata.allocation_min_sales_days" :min="0"/>
        </el-form-item>
        <el-form-item label="调拨优先级" prop="allocate_level">
          <el-input-number v-trim v-model="formdata.allocate_level" :min="0"/>
        </el-form-item>
        <el-form-item label="关联店铺" prop="shop_no">
          <el-select v-trim v-model="formdata.shop_no" style="width:100%;" filterable clearable>
            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no" />
          </el-select>
        </el-form-item>
        <el-form-item label="调拨可用源仓库" prop="allocation_warehouse_list">
          <!-- <el-select v-trim v-model="allocation_warehouse_list" value-key="warehouse_no" multiple placeholder="请选择">
                        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no">
                        </el-option>
                    </el-select> -->
          <div class="flex_between_center">
            <p class="title fz-s">
            </p>
            <div>
              <el-button v-waves type="text" icon="el-icon-plus" size="mini" @click="handleAddDetail()">新增</el-button>
            </div>

          </div>
          <el-table ref="table" :key="tableKey" :data="formdata.allocation_warehouse_list" border fit stripe highlight-current-row style="width: 100%;" height="300" header-cell-class-name="headerstyle">
            <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="left">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.source_warehouse_no" value-key="warehouse_no" placeholder="请选择">
                  <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="调拨类型" sortable="custom" prop="warehouse_name" align="left">
              <template slot-scope="scope">
                <el-select v-trim v-model="scope.row.allocate_type" value-key="warehouse_no" placeholder="请选择">
                  <el-option v-for="item in allocate_type" :key="item.value" :label="item.label" :value="item.value"/>
                </el-select>
              </template>
            </el-table-column>
            <el-table-column label="操作" align="center">
              <template slot-scope="scope">
                <el-button type="danger" size="mini" @click="handleDelete(scope.row,scope.$index)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>

        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button type="primary" @click="submitSave()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetWarehouseFullList,
  ResyncWarehouse,
  UpdateWarehouseInfo,
  QueryWarehouseAllocationConfig,
  SaveWarehouseAllocationConfig,
  PushWarehouseData, // 推送NC
  GetCompnyData, // 所属公司
  WarehouseNoIsExist, // nc仓库编码
  GetWarehouseCurrency
} from '@/api/system'
import {
  GetBaseDataByCodetype,
  GetAgencyAccount,
  GetShopByUser
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Log from '@/components/Log'
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'RepositoryList',
  components: { Pagination, Log, Contextmenu },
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
      shopList: [],
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      type: [
        { label: '普通仓库', value: '1' },
        { label: '自动流传外部', value: '2' },
        { label: '京东仓储', value: '3' },
        { label: '科捷', value: '4' },
        { label: '百世物流', value: '5' },
        { label: 'SKU360', value: '6' },
        { label: '通天晓', value: '7' },
        { label: '中联网仓', value: '8' },
        { label: '顺丰仓储', value: '9' },
        { label: '网仓2号', value: '10' },
        { label: '奇门仓储', value: '11' },
        { label: '旺店通仓储', value: '12' },
        { label: '心怡仓储', value: '13' },
        { label: '力威仓储', value: '14' },
        { label: '其它', value: '127' }
      ],
      is_independent: [
        { label: '非独立仓', value: 0 },
        { label: '芳星独立仓', value: 1 },
        { label: '自采独立仓', value: 2 },
        { label: '供应商寄售仓', value: 3 },
        { label: '独立仓(不结算)', value: 4 }
      ],
      allocate_type: [
        { label: '分布调拨', value: 0 },
        { label: '快速调拨', value: 1 }
      ],
      dialogFormVisible: false,
      dialogFormVisible1: false,
      formdata: {},
      rules: {
        nc_org_no: [
          { required: true, message: '请选择所属公司', trigger: 'change' }
        ],
        nc_warehouse_no: [
          { required: true, message: '请输入nc仓库编码', trigger: 'blur' }
        ]
      },
      warehouse_keeper: [],
      allocation_warehouse_list: [],
      warehouseList: [],
      accountlist: [],
      companyList: [], // 所属公司
      currencyList: [] // 币种
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
    console.log(this.$route.meta)
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  methods: {
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 获取列表
    getList() {
      this.listLoading = true
      GetWarehouseFullList(this.listQuery).then(response => {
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
      GetBaseDataByCodetype({ codetype: 'warehouse_keeper' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouse_keeper = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 获取币种
      GetBaseDataByCodetype({ codetype: 'currency' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.currencyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 所属公司
      GetCompnyData().then(response => {
        if (response.data.res_status_code == 0) {
          this.companyList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetAgencyAccount().then(response => {
        if (response.data.res_status_code == 0) {
          this.accountlist = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetWarehouseFullList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopByUser().then(res => {
        if (res.data.res_status_code == 0) {
          this.shopList = res.data.res_content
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
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    fatterType(i) {
      var val = ''
      this.type.forEach(element => {
        if (element.value == i) {
          val = element.label
        }
      })
      return val
    },
    handleSync() {
      ResyncWarehouse().then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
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
    // 编辑
    handleEdit(item) {
      this.dialogFormVisible = true
      // 根据仓库获取币种， 记录上有则直接返回， 无则返回对应主体上的，亦无则返回空
      !item.standard_currency && this.GetWarehouseCurrency(item)
      this.formdata = Object.assign({}, item) // copy obj
      this.$nextTick(() => {
        this.$refs['send'].clearValidate()
      })
    },
    // 填入nc仓库编码失去焦点判断重复
    async handleIsExist() {
      await WarehouseNoIsExist({
        nc_warehouseno: this.formdata.nc_warehouse_no ? this.formdata.nc_warehouse_no : '',
        warehouseno: this.activeTableRow.warehouse_no
      }).then(res => {
        if (res.data.res_status_code == 0) {
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
          this.$set(this.formdata, 'nc_warehouse_no', '')
        }
      })
    },
    handleDeploy(item) {
      this.dialogFormVisible1 = true
      QueryWarehouseAllocationConfig({ warehouse_no: item.warehouse_no }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.formdata = Object.assign({}, response.data.res_content) // copy obj
            const list = []
            response.data.res_content.allocation_warehouse_list.forEach(
              element => {
                list.push(element.source_warehouse_no)
              }
            )
            this.allocation_warehouse_list = list
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    // 保存
    async submitApply() {
      // 如果已推送不用再进行校验
      if (this.activeTableRow.is_push_to_nc != 1) {
        await this.handleIsExist()
      }
      this.$refs['send'].validate(valid => {
        if (valid) {
          UpdateWarehouseInfo(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '修改成功'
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
        } else {
          return false
        }
      })
    },
    // 保存
    submitSave() {
      SaveWarehouseAllocationConfig(this.formdata).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.dialogFormVisible1 = false
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 推送NC
    handlePushNc(row) {
      PushWarehouseData(row).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleAddDetail(b) {
      this.formdata.allocation_warehouse_list.push({})
    },
    handleDelete(a, c) {
      this.formdata.allocation_warehouse_list.splice(c, 1)
    },

    // 获取仓库币种
    GetWarehouseCurrency(item) {
      const params = {
        warehouse_no: item.warehouse_no
      }
      GetWarehouseCurrency(params).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.formdata.standard_currency = response.data.res_content.standard_currency
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
// {"search":[],"add":{"show":false,"link":""},"table":[{"label":"仓库名称","type":"text","prop":"warehouse_name","content":"warehouse_name"},{"label":"仓库类型","type":"tag","enum":[{"type":"primary","status_code":"0","status":"非保税"},{"type":"primary","status_code":"1","status":"保税"}],"prop":"bond_flag","content":"bond_flag"},{"label":"是否考核","type":"tag","enum":[{"type":"primary","status_code":"0","status":"不考核"},{"type":"success ","status_code":"1","status":"考核"}],"prop":"assess_flag","content":"assess_flag"},{"label":"在用标记","type":"tag","enum":[{"type":"info","status_code":"0","status":"停用"},{"type":"primary","status_code":"1","status":"在用"}],"prop":"in_use_flag","content":"in_use_flag"},{"label":"小程序统计库存","type":"tag","enum":[{"type":"primary","status_code":"1","status":"启用"},{"type":"info","status_code":"0","status":"未启用"}],"prop":"mini_flag","content":"mini_flag"},{"label":"运营公司","type":"text","prop":"warehouse_keeper","content":"warehouse_keeper"},{"label":"是否独立仓","type":"tag","enum":[{"type":"primary","status_code":"0","status":"非独立仓"},{"type":"primary","status_code":"1","status":"芳星独立仓"},{"type":"primary","status_code":"2","status":"自采独立仓"}],"prop":"is_independent","content":"is_independent"},{"label":"是否打标","type":"tag","enum":[{"type":"primary","status_code":"0","status":"不打标"},{"type":"primary","status_code":"1","status":"打标"}],"prop":"is_print_label","content":"is_print_label"},{"label":"类型","type":"text","prop":"warehouse_type","content":"warehouse_type"},{"label":"仓库名","type":"text","prop":"name","content":"name"},{"label":"仓库地址","type":"text","prop":"province","content":"province"},{"label":"联系人","type":"text","prop":"contact","content":"contact"},{"label":"联系方式","type":"text","prop":"mobile","content":"mobile"},{"label":"备注","type":"text","prop":"remark","content":"remark"}],"name":"repositoryList","file":"repository","pagesize":"20","port":"GetWarehouseFullList"}
</script>

