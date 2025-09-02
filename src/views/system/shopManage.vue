<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.shop_no" placeholder="店铺号" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.shop_name" placeholder="店铺名" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.platform_type" clearable filterable placeholder="平台类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in platform_list" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.clearingType" clearable filterable placeholder="结算类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in clearingType_list" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.shop_type" clearable filterable placeholder="店铺类型" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shop_type_list" :key="item.value" :label="item.name" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.cainiao_logistic_sync" clearable filterable placeholder="菜鸟仓物流" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in cainiao_logistic_sync_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.plateform_push_pay_flag" clearable filterable placeholder="平台推送支付单" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in plateform_push_pay_flag_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.plateform_push_order_flag" clearable filterable placeholder="平台推送订单标志" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in plateform_push_order_flag_list" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves :loading="refreshFlag" :disabled="refreshFlag" class="filter-item" type="primary" icon="el-icon-refresh" @click="handleRefresh">同步</el-button>
    </div>
    <el-table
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
      @row-click="openMenu">
      <el-table-column label="店铺号" sortable="custom" prop="shop_no" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" sortable="custom" prop="shop_name" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="店铺平台账户号" sortable="custom" prop="shop_account_no" align="center" width="150">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="实时结算账户号" sortable="custom" prop="agency_account_no" align="center" width="130">
        <template slot-scope="scope">
          <span>{{ scope.row.agency_account_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺logo" align="center" width="100">
        <template slot-scope="scope">
          <img :src="scope.row.potrait_url" :alt="scope.row.potrait_url" width="50"/>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="结算类型" sortable="custom" prop="clearingType" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_clearing_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台类型" sortable="custom" prop="platform_type" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.platform_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺类型" sortable="custom" prop="shop_type" align="center" width="100">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务类型" width="100" sortable="custom" prop="business_type" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.business_type_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="菜鸟仓物流" sortable="custom" prop="cainiao_logistic_sync" align="center" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.cainiao_logistic_sync=='1'" type="primary">是</el-tag>
          <el-tag v-if="scope.row.cainiao_logistic_sync=='0'" type="danger">不是</el-tag>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="海关申报电商品台代码名" sortable="custom" prop="ebp_code" align="center" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.ebp_code }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="海关申报电商平台名称" sortable="custom" prop="ebp_name" align="center" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.ebp_name }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="海关申报电商企业代码" sortable="custom" prop="ebc_code" align="center" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.ebc_code }}</span>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="海关申报电商企业名称" sortable="custom" prop="ebc_name" align="center" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.ebc_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="是否有效" sortable="custom" prop="action_flag" align="center" width="100">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.action_flag=='1'" type="success ">有效</el-tag>
          <el-tag v-if="scope.row.action_flag=='0'" type="danger">无效</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="平台推送支付单标志" sortable="custom" prop="plateform_push_pay_flag" align="center" width="150">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.plateform_push_pay_flag=='0'" type="success ">我方主体推送</el-tag>
          <el-tag v-if="scope.row.plateform_push_pay_flag=='1'" type="warning ">平台主体推送</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="平台推送订单标志" sortable="custom" prop="plateform_push_order_flag" align="center" width="150">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.plateform_push_order_flag=='0'" type="success ">我方主体推送</el-tag>
          <el-tag v-if="scope.row.plateform_push_order_flag=='1'" type="warning ">平台主体推送</el-tag>
        </template>
      </el-table-column>
      <el-table-column :show-overflow-tooltip="true" label="保宏仓库特殊作业店铺代码" sortable="custom" prop="bh_warehouse_shop_no" align="center" width="180">
        <template slot-scope="scope">
          <span>{{ scope.row.bh_warehouse_shop_no }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEditBtn(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" title="编辑店铺信息" width="1000px">
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="180px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="店铺名" prop="shop_name">
              <el-input v-trim v-model="ruleForm.shop_name" placeholder="店铺名" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="店铺平台账户号" prop="shop_account_no">
              <el-input v-trim v-model="ruleForm.shop_account_no" placeholder="店铺平台账户号" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="店铺logo" prop="potrait_url">
              <el-input v-trim v-model="ruleForm.potrait_url" placeholder="店铺logo" style="width:680px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="结算类型" prop="clearingType">
              <el-select v-trim v-model="ruleForm.clearingType" clearable filterable placeholder="结算类型" style="width: 200px;" class="filter-item">
                <el-option v-for="item in clearingType_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="平台类型" prop="platform_type">
              <el-select v-trim v-model="ruleForm.platform_type" clearable filterable placeholder="平台类型" style="width: 200px;" class="filter-item">
                <el-option v-for="item in platform_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="店铺类型" prop="shop_type">
              <el-select v-trim v-model="ruleForm.shop_type" clearable filterable placeholder="店铺类型" style="width: 200px;" class="filter-item">
                <el-option v-for="item in shop_type_list" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="业务类型" prop="business_type">
              <el-select v-trim v-model="ruleForm.business_type" clearable filterable placeholder="业务类型" style="width: 200px;" class="filter-item">
                <el-option v-for="item in shopBusinessTypeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="菜鸟仓物流" prop="cainiao_logistic_sync">
              <el-select v-trim v-model="ruleForm.cainiao_logistic_sync" clearable filterable placeholder="菜鸟仓物流" style="width: 200px;" class="filter-item">
                <el-option v-for="item in cainiao_logistic_sync_list" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="海关申报电商品台代码名" prop="ebp_code">
              <el-input v-trim v-model="ruleForm.ebp_code" placeholder="海关申报电商品台代码名" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="海关申报电商平台名称" prop="ebp_name">
              <el-input v-trim v-model="ruleForm.ebp_name" placeholder="海关申报电商平台名称" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="海关申报电商企业代码" prop="ebc_code">
              <el-input v-trim v-model="ruleForm.ebc_code" placeholder="海关申报电商企业代码" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="海关申报电商企业名称" prop="ebc_name">
              <el-input v-trim v-model="ruleForm.ebc_name" placeholder="海关申报电商企业名称" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="平台推送支付单标志" prop="plateform_push_pay_flag">
              <el-select v-trim v-model="ruleForm.plateform_push_pay_flag" clearable filterable placeholder="平台推送支付单标志" style="width: 200px;" class="filter-item">
                <el-option v-for="item in plateform_push_pay_flag_list" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="平台推送订单标志" prop="plateform_push_order_flag">
              <el-select v-trim v-model="ruleForm.plateform_push_order_flag" clearable filterable placeholder="平台推送订单标志" style="width: 200px;" class="filter-item">
                <el-option v-for="item in plateform_push_order_flag_list" :key="item.value" :label="item.label" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="保宏仓库特殊作业店铺代码" prop="bh_warehouse_shop_no">
              <el-input v-trim v-model="ruleForm.bh_warehouse_shop_no" placeholder="保宏仓库特殊作业店铺代码" style="width:200px;"/>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="收入确认方式" prop="realizable_method">
              <el-select v-trim v-model="ruleForm.realizable_method" clearable filterable placeholder="收入确认方式" style="width: 200px;" class="filter-item">
                <el-option v-for="item in realizable_method" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="是否红人结算店铺" prop="is_kol_clearing">
              <el-checkbox v-trim v-model="ruleForm.is_kol_clearing" :true-label="1" :false-label="0" style="width: 200px;" class="filter-item"/>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="handleDiaSure">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import { GetBaseDataByCodetype } from '@/api/common'
import { GetShopList, UpdateShopInfo, SyncShopData } from '@/api/system'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'ShopManage',
  components: { Pagination, Contextmenu },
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
      dialogVisible: false,
      activeTableRow: {},
      listQuery: {
        page_size: 50,
        page_no: 1,
        shop_no: '',
        order_by: '',
        direction: '',
        shop_name: '',
        platform_type: '', // 平台类型
        clearingType: '', // 结算类型
        shop_type: '', // 店铺类型
        cainiao_logistic_sync: '', // 菜鸟仓
        plateform_push_pay_flag: '', // 平台推送支付
        realizable_method: '',
        plateform_push_order_flag: '' // 平台推送订单
      }, // 搜索条件
      refreshFlag: false, // 同步按钮
      list: [],
      platform_list: [],
      clearingType_list: [],
      shop_type_list: [],
      cainiao_logistic_sync_list: [
        { value: '1', label: '同步' },
        { value: '0', label: '不同步' }
      ],
      plateform_push_pay_flag_list: [
        { value: '1', label: '平台主体推送类型' },
        { value: '0', label: '我方主体推送' }
      ],
      plateform_push_order_flag_list: [
        { value: '1', label: '平台主体推送' },
        { value: '0', label: '我方主体推送' }
      ],
      rules: {
        shop_name: [
          { required: true, message: '请填写店铺名', trigger: ['blur', 'change'] }
        ],
        platform_type: [
          { required: true, message: '请选择平台类型', trigger: ['blur', 'change'] }
        ],
        plateform_push_pay_flag: [
          {
            required: true,
            message: '请选择平台推送支付单标志',
            trigger: ['blur', 'change']
          }
        ],
        plateform_push_order_flag: [
          { required: true, message: '请选择平台推送订单标志', trigger: ['blur', 'change'] }
        ],
        realizable_method: [
          { required: true, message: '请选择收入确认方式', trigger: ['blur', 'change'] }
        ],
        business_type: [{ required: true, message: '请选择业务类型', trigger: ['blur', 'change'] }]
      },
      realizable_method: [],
      ruleForm: {
        shop_name: '',
        shop_account_no: '',
        shop_name: '',
        shop_account_no: '',
        potrait_url: '',
        clearingType: '',
        platform_type: '',
        shop_type: '',
        cainiao_logistic_sync: '',
        ebp_code: '',
        ebp_name: '',
        ebc_code: '',
        ebc_name: '',
        plateform_push_pay_flag: '',
        plateform_push_order_flag: '',
        bh_warehouse_shop_no: ''
      },
      shopBusinessTypeList: [],
      saveLoading: false
    }
  },
  computed: {
    getClearingType() {
      // 结算类型
      return value => {
        const clearingType = this.clearingType_list.filter(item => {
          return item.value == value
        })
        return clearingType.length > 0 ? clearingType[0].name : ''
      }
    },
    getPlatform() {
      // 平台类型
      return value => {
        const clearingType = this.platform_list.filter(item => {
          return item.value == value
        })
        return clearingType.length > 0 ? clearingType[0].name : ''
      }
    },
    getShopType() {
      // 店铺类型
      return value => {
        const clearingType = this.shop_type_list.filter(item => {
          return item.value == value
        })
        return clearingType.length > 0 ? clearingType[0].name : ''
      }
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
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetShopList(this.listQuery).then(response => {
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
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'platform_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platform_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'shop_clearing_type' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.clearingType_list = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'shop_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shop_type_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'realizable_method' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.realizable_method = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'ShopBusinessType' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.shopBusinessTypeList = response.data.res_content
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
    handleEditBtn(row) {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
        this.ruleForm = Object.assign({}, row)
        if (!row.business_type) this.$set(this.ruleForm, 'business_type', null)
        // this.ruleForm.shop_no = row.shop_no;
        // this.ruleForm.shop_name = row.shop_name;
        // this.ruleForm.shop_account_no = row.shop_account_no;
        // this.ruleForm.potrait_url = row.potrait_url;
        // this.ruleForm.clearingType = row.clearingType;
        // this.ruleForm.platform_type = row.platform_type;
        // this.ruleForm.shop_type = row.shop_type;
        // this.ruleForm.cainiao_logistic_sync = row.cainiao_logistic_sync;
        // this.ruleForm.ebp_code = row.ebp_code;
        // this.ruleForm.ebp_name = row.ebp_name;
        // this.ruleForm.ebc_code = row.ebc_code;
        // this.ruleForm.ebc_name = row.ebc_name;
        // this.ruleForm.plateform_push_pay_flag = row.plateform_push_pay_flag;
        // this.ruleForm.plateform_push_order_flag = row.plateform_push_order_flag;
        // this.ruleForm.bh_warehouse_shop_no = row.bh_warehouse_shop_no;
        this.ruleForm.realizable_method = row.realizable_method.toString()
      })
    },
    handleDiaSure() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.saveLoading = true
          UpdateShopInfo(this.ruleForm).then(response => {
            this.saveLoading = false
            if (response.data.res_status_code == 0) {
              this.dialogVisible = false
              this.getList()
              this.$message({
                type: 'success',
                message: '保存成功'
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
    // 点击同步按钮
    handleRefresh() {
      this.refreshFlag = true
      SyncShopData().then(res => {
        this.refreshFlag = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功！'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>

