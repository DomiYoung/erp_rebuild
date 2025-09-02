<template>
  <div>
    <div class="filter-container" style="padding-bottom:0px">
      <el-input v-trim v-model="listQuery.shop_name" placeholder="店铺" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.warehouse_no" clearable filterable placeholder="仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
      </el-select>
      <el-select v-trim v-model="listQuery.business_mode_id" clearable filterable placeholder="业务模式" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option key="-1" :value="-1" label="无"/>
        <el-option v-for="item in business_modeList" :key="item.id" :label="item.business_mode_name" :value="item.id"/>
      </el-select>
      <el-input v-trim v-model="listQuery.nc_shop_no" placeholder="店铺NC编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-input v-trim v-model="listQuery.nc_customer_no" placeholder="客商NC编码" clearable filterable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-checkbox v-trim :true-label="1" :false-label="0" v-model="listQuery.maintenance_status">店铺待维护</el-checkbox>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
    </div>
    <el-alert style="margin-bottom:10px;" title="业务人员请根据具体情况准确选择新店铺、新仓库的业务模式类型，如果不确定请与IT部门联系，涉及到新业务模式必须由IT部门定义后才能选择。" type="warning"/>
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
      <el-table-column label="店铺号" width="80" sortable="custom" prop="shop_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺名" sortable="custom" prop="shop_name" min-width="120px" align="left" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺NC编码" width="100" sortable="custom" prop="nc_shop_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.nc_shop_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="平台类型" width="100" sortable="custom" prop="nc_shop_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.platform_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="ToB/Toc" width="80" sortable="custom" prop="nc_shop_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.tob_or_toc }}</span>
        </template>
      </el-table-column>
      <el-table-column label="销售渠道" width="80" sortable="custom" prop="sales_channel" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.sales_channel }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客商名称" width="200" sortable="custom" prop="name" show-overflow-tooltip align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客商NC编码" width="120" sortable="custom" prop="nc_customer_no" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.nc_customer_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="仓库名称" sortable="custom" prop="warehouse_name" align="left" show-overflow-tooltip>
        <template slot-scope="scope">
          <span>{{ scope.row.warehouse_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务模式名称" sortable="custom" width="100" prop="business_mode_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.business_mode_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建人" width="70" sortable="custom" prop="create_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.create_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="创建时间" sortable="custom" prop="create_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新人" width="80" sortable="custom" prop="update_user_name" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.update_user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="更新时间" sortable="custom" prop="update_time" align="left">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item :disabled="checkPermissionByMeta('addfin_btn',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-plus" @click.native="handleAdd(activeTableRow)">
          <span>新增</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.id" :disabled="checkPermissionByMeta('addfin_btn',this.$route.meta.page_functions)=='9'?false:true" size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log :id="activeTableRow.id" show-type="text" type="shop_businessmode_data_change" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :title="titleName" :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" width="600px">
      <el-form ref="ruleForm" :model="ruleForm" :rules="rules" class="ruleForm" label-position="right" label-width="120px">
        <el-form-item label="店铺号" prop="shop_no">
          <el-input v-trim v-model="ruleForm.shop_no" type="text" disabled/>
        </el-form-item>
        <el-form-item label="店铺名" prop="shop_name">
          <el-input v-trim v-model="ruleForm.shop_name" type="text" disabled/>
        </el-form-item>
        <el-form-item label="NC店铺编码" prop="nc_shop_no">
          <el-input v-trim v-model="ruleForm.nc_shop_no" disabled type="text"/>
        </el-form-item>
        <el-form-item label="仓库" prop="warehouse_no">
          <el-select v-trim v-model="ruleForm.warehouse_no" clearable filterable placeholder="请选择" style="width:100%;">
            <el-option v-for="item in warehouseList" :key="item.warehouse_no" :label="item.warehouse_name" :value="item.warehouse_no"/>
          </el-select>
        </el-form-item>
        <el-form-item label="业务模式" prop="business_mode_id">
          <el-select v-trim v-model="ruleForm.business_mode_id" clearable filterable placeholder="请选择" style="width:100%;">
            <el-option v-for="item in business_modeList" :key="item.id" :label="item.business_mode_name" :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="NC对应客商" prop="biz_customer_id">
          <el-select v-trim v-model="ruleForm.biz_customer_id" :remote-method="remoteMethod" :loading="loading" clearable filterable remote reserve-keyword placeholder="请选择关联客商" style="width:100%;">
            <el-option v-for="item in nclist" :key="item.id" :label="item.name" :value="item.id"/>
          </el-select>
        </el-form-item>
        <el-form-item label="销售渠道" prop="sales_channel">
          <el-select
            v-model="ruleForm.sales_channel"
            disabled
            clearable
            filterable
            class="w100"
            placeholder="请选择销售渠道"
          >
            <el-option
              v-for="item in salesChannelList"
              :key="item.sales_channel"
              :label="item.sales_channel_name"
              :value="item.sales_channel"/>
          </el-select>
        </el-form-item>
        <el-form-item label="NC平台类型" prop="platform_code">
          <el-select v-trim v-model="ruleForm.platform_code" :remote-method="remoteMethod" :loading="loading" clearable filterable remote reserve-keyword placeholder="请选择关联客商" style="width:100%;">
            <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="ToB/Toc" prop="tob_or_toc">
          <el-select v-trim v-model="ruleForm.tob_or_toc" :remote-method="remoteMethod" :loading="loading" clearable filterable remote reserve-keyword placeholder="请选择关联客商" style="width:100%;">
            <el-option key="tob" label="tob" value="tob"/>
            <el-option key="toc" label="toc" value="toc"/>
          </el-select>
        </el-form-item>
        <el-form-item label="店铺主体" prop="company_code">
          <el-select v-trim v-model="ruleForm.company_code" clearable filterable disabled placeholder="请选择店铺主体" style="width:100%;">
            <el-option v-for="item in companyData" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
        </el-form-item>

      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handleDiaSure">确 定</el-button>
      </span>
    </el-dialog>
  </div>
</template>
<script>
import {
  GetAllBusinessModeList, // 业务模式下拉
  OperateShopBusinessmodeRelationship, // 新增编辑
  GetShopBusinessmodeRelationshipList, // 列表查询
  GetCompanyByName
} from '@/api/finance'
import { GetWarehouseList, GetBaseDataByCodetype } from '@/api/common'
import {
  EexcuteDataSource
} from '@/api/system'
import { parseTime } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  GetSalesChannelList // 销售渠道下拉数据源
} from '@/api/distributionStatement/distributionStatementTableList'
export default {
  name: 'BusWarehouseTab',
  components: { Pagination, Contextmenu, Log },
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
      listLoading: false, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        maintenance_status: 0 // 维护状态，0是默认，1是待维护
      },
      list: [],
      titleName: '',
      titleNum: null,
      // 新增编辑
      dialogVisible: false,
      business_modeList: [],
      warehouseList: [],
      ruleForm: {
        id: null,
        shop_no: '',
        shop_name: '',
        warehouse_no: '',
        business_mode_id: null,
        nc_shop_no: '' // nc店铺编码
      },
      salesChannelList: [],
      rules: {
        platform_code: [
          { required: true, message: '请选择NC平台类型', trigger: 'change' }
        ]
      },
      nclist: [],
      platformList: [],
      loading: false,
      companyData: []
    }
  },
  created() {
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
    checkPermissionByMeta,
    getInfo() {
      GetWarehouseList().then(response => {
        if (response.data.res_status_code == 0) {
          this.warehouseList = response.data.res_content
          this.warehouseList.unshift({
            warehouse_no: '0000',
            warehouse_name: '全部'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetAllBusinessModeList().then(res => {
        if (res.data.res_status_code == 0) {
          this.business_modeList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // Nc平台类型
      GetBaseDataByCodetype({ codetype: 'platform_type' }).then(res => {
        if (res.data.res_status_code == 0) {
          this.platformList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 主体下拉
      EexcuteDataSource({ data_source_code: 'XNCompanyList', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.companyData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })

      // 销售渠道下拉列表
      GetSalesChannelList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetShopBusinessmodeRelationshipList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    async remoteMethod(query) {
      if (query !== '') {
        this.loading = true
        await GetCompanyByName({ merchant_name: query }).then(res => {
          this.loading = false
          if (res.data.res_status_code == 0) {
            this.nclist = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.nclist = []
      }
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 点击新增按钮
    async handleAdd(row) {
      this.titleName = '新增'
      this.titleNum = 0
      await this.handleCommon(row)
    },
    // 点击编辑按钮
    async handleEdit(row) {
      this.titleName = '编辑'
      this.titleNum = 1
      await this.handleCommon(row)
    },
    async handleCommon(row) {
      await this.remoteMethod(row.name)
      this.$nextTick(() => {
        if (this.titleNum == 1) {
          this.ruleForm.id = row.id
        } else {
          this.ruleForm.id = ''
        }
        this.ruleForm = Object.assign({}, row)
        this.ruleForm.biz_customer_id = row.biz_customer_id.toString()
      })
      this.dialogVisible = true
    },
    // 点击编辑确定按钮
    handleDiaSure() {
      OperateShopBusinessmodeRelationship(this.ruleForm).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.dialogVisible = false
          this.getList()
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
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
