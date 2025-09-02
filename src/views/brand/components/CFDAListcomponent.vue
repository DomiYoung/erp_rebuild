<template>
  <div >
    <div class="filter-container">
      <el-input
        v-trim v-model="listQuery.product_code"
        placeholder="产品编号"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim v-model="listQuery.product_name"
        placeholder="产品名称"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim v-model="listQuery.product_chinese_name"
        placeholder="产品中文名"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim v-model="listQuery.approval_number"
        placeholder="批准文号"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-input
        v-trim v-model="listQuery.responsible_man_name"
        placeholder="负责人"
        clearable
        filterable
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      />
      <el-select
        v-trim v-model="listQuery.brand_code"
        clearable
        filterable
        placeholder="品牌"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in brandList"
          :key="item.brand_code"
          :label="item.brand_name"
          :value="item.brand_code"
        />
      </el-select>
      <el-select
        v-trim v-model="listQuery.oringin_region"
        clearable
        filterable
        placeholder="原产地"
        style="width: 200px;"
        class="filter-item"
        @keyup.enter.native="handleFilter"
      >
        <el-option
          v-for="item in regionList"
          :key="item.region_name"
          :label="item.region_name"
          :value="item.region_name"
        />
      </el-select>
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-search"
        @click="handleFilter"
      >搜索</el-button
      >
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-plus"
        @click="linkTo"
      >新增</el-button
      >
      <el-button
        v-waves
        class="filter-item"
        type="primary"
        icon="el-icon-download"
        @click="handleDownload"
      >导出</el-button
      >
    </div>
    <!-- :height="height" -->
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      border
      fit
      stripe
      highlight-current-row
      height="72vh"
      style="width: 100%;"
      header-cell-class-name="headerstyle"
      @sort-change="sortChange"
      @row-contextmenu="openMenu"
      @row-click="openMenu"
    >
      <el-table-column
        label="产品编号"
        sortable="custom"
        fixed="left"
        prop="product_code"
        width="100"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.product_code }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="产品名称"
        sortable="custom"
        fixed="left"
        prop="product_name"
        width="280"
        align="left"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.product_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="产品中文名"
        sortable="custom"
        prop="product_chinese_name"
        width="120"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.product_chinese_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="批准文号"
        sortable="custom"
        prop="approval_number"
        width="120"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.approval_number }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="品牌"
        sortable="custom"
        prop="brand_name"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.brand_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="负责人"
        sortable="custom"
        prop="responsible_man_name"
        width="80"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.responsible_man_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="关税率"
        sortable="custom"
        prop="tariff_rate"
        width="80"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.tariff_rate }}%</span>
        </template>
      </el-table-column>
      <el-table-column
        :show-overflow-tooltip="true"
        label="备注"
        sortable="custom"
        prop="remark"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.remark }}</span>
        </template>
      </el-table-column>
      <el-table-column
        :formatter="parseTime"
        label="预计完成备案日期"
        sortable="custom"
        prop="estimated_certificate_time"
        width="140"
        align="center"
      />
      <el-table-column
        :formatter="parseTime"
        label="通知申请日期"
        sortable="custom"
        prop="notice_apply_date"
        width="120"
        align="center"
      />
      <el-table-column
        :formatter="parseTime"
        label="批准日期"
        sortable="custom"
        prop="approval_date"
        width="120"
        align="center"
      />
      <el-table-column
        :formatter="parseTime"
        label="批件有效期"
        sortable="custom"
        prop="approval_expired_date"
        width="120"
        align="center"
      />
      <el-table-column
        :show-overflow-tooltip="true"
        label="原产地"
        sortable="custom"
        prop="oringin_region"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.oringin_region }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="包装"
        sortable="custom"
        prop="is_package_checked"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_package_checked_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="配方"
        sortable="custom"
        prop="is_formula_checked"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_formula_checked_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="样品"
        sortable="custom"
        prop="is_sample_inspection"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_sample_inspection_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="CFS"
        sortable="custom"
        prop="is_cfs_provided"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_cfs_provided_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="GMP"
        sortable="custom"
        prop="is_gmp_provided"
        width="70"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_gmp_provided_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="OEM协议"
        sortable="custom"
        prop="is_oem_protocal_provided"
        width="95"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_oem_protocal_provided_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="生产工艺"
        sortable="custom"
        prop="is_technology_provided"
        width="95"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_technology_provided_name }}</span>
        </template>
      </el-table-column>
      <el-table-column
        label="产品规格书"
        sortable="custom"
        prop="is_specification_provided"
        width="105"
        align="center"
      >
        <template slot-scope="scope">
          <span>{{ scope.row.is_specification_provided_name }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu" :offset-y="80">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.unique_code"
            title="跟踪记录"
            show-type="text"
            type="cfda_progress_track_edit_record"
          />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination
      v-if="total > 0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList"
    />
  </div>
</template>
<script>
import { QueryeCfdaRecord, DeleteCfdaRecord } from '@/api/brand'
import { GetInternalBrandList, GetCountryOrRegionList } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log'
export default {
  name: 'CfdaList',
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
      brandList: [],
      regionList: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name))
    }
    this.getList()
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
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery))
      QueryeCfdaRecord(this.listQuery).then(response => {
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
      GetInternalBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetCountryOrRegionList().then(response => {
        if (response.data.res_status_code == 0) {
          this.regionList = response.data.res_content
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
    // 跳转
    linkTo() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'cfdaDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t
        }
      })
    },
    // 导出
    handleDownload() {
      QueryeCfdaRecord({
        ...this.listQuery,
        export_excel: '1'
      }).then(res => {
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
    handleEdit(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'cfdaDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          id: row.id,
          parent_t: this.$route.query.t
        }
      })
    },
    parseTime(row, column) {
      if (column.property == 'estimated_certificate_time') {
        return parseTime(row.estimated_certificate_time, '{y}-{m}-{d}')
      }
      if (column.property == 'notice_apply_date') {
        return parseTime(row.notice_apply_date, '{y}-{m}-{d}')
      }
      if (column.property == 'approval_date') {
        return parseTime(row.approval_date, '{y}-{m}-{d}')
      }
      if (column.property == 'approval_expired_date') {
        return parseTime(row.approval_expired_date, '{y}-{m}-{d}')
      }
    },
    handleDelete(row) {
      DeleteCfdaRecord(row).then(response => {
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
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
// {"search":[{"type":"input","placeholder":"产品编号","model":"product_code"},{"model":"product_name","placeholder":"产品名称","type":"input"},{"placeholder":"产品中文名","type":"input","model":"product_chinese_name"},{"placeholder":"批准文号","type":"input","model":"approval_number"},{"type":"select","placeholder":"品牌","model":"brand_code","data":"brandList","label":"brand_name","value":"brand_code","func":"GetBrandList"}],"add":{"show":true,"link":"cfdaDetail"},"table":[{"label":"产品编号","type":"text","prop":"product_code","content":"product_code"},{"label":"产品名称","prop":"product_name","content":"product_name","type":"text"},{"label":"产品中文名","prop":"product_chinese_name","content":"product_chinese_name","type":"text"},{"label":"批准文号","prop":"approval_number","content":"approval_number","type":"text"},{"prop":"brand_name","content":"brand_name","label":"品牌","type":"text"},{"prop":"responsible_man","label":"责任人","content":"responsible_man","type":"text"},{"label":"预计拿证时间","prop":"estimated_certificate_time","content":"estimated_certificate_time","type":"time"},{"prop":"is_package_checked","content":"is_package_checked","label":"包装","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未审核"},{"type":"success ","status_code":"1","status":"已审核"}]},{"label":"配方","prop":"is_formula_checked","content":"is_formula_checked","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未审核"},{"type":"success ","status_code":"1","status":"已审核"}]},{"label":"样品","prop":"is_sample_inspection","content":"is_sample_inspection","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未送检"},{"type":"success ","status_code":"1","status":"已送检"}]},{"label":"CFS","prop":"is_cfs_provided","content":"is_cfs_provided","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未审核"},{"type":"success ","status_code":"1","status":"已审核"}]},{"label":"GMP","prop":"is_gmp_provided","content":"is_gmp_provided","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未提供"},{"type":"success ","status_code":"1","status":"已提供"}]},{"prop":"is_oem_protocal_provided","label":"OEM协议","type":"tag","content":"is_oem_protocal_provided","enum":[{"type":"primary","status_code":"0","status":"未提供"},{"type":"success ","status_code":"1","status":"已提供"}]},{"label":"生产工艺","prop":"is_technology_provided","content":"is_technology_provided","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未提供"},{"type":"success ","status_code":"1","status":"已提供"}]},{"label":"产品规格书","prop":"is_specification_provided","content":"is_specification_provided","type":"tag","enum":[{"type":"primary","status_code":"0","status":"未提供"},{"type":"success ","status_code":"1","status":"已提供"}]},{"label":"备注","type":"text","prop":"remark","content":"remark"}],"name":"cfdaList","file":"brand","pagesize":"20","port":"QueryeCfdaRecord"}
</script>
