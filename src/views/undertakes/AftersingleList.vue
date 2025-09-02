<!--coco oak 不同-->
<template>
  <div class="app-container">
    <div class="filter-container">
      <el-input v-trim v-model="listQuery.trade_no" placeholder="旺店通单号" clearable style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter" />
      <el-select v-trim v-model="listQuery.status" clearable placeholder="申请状态" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in status" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.warehouse" clearable placeholder="发货仓库" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in warehouse" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
      <el-select v-trim v-model="listQuery.shop_no" clearable filterable multiple placeholder="选择店铺" style="width: 200px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
      </el-select>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table" 
:key="tableKey" :data="list" border fit :show-summary="summary" stripe :summary-method="getSummaries" highlight-current-row
      style="width: 100%;" 
@sort-change="sortChange" 
:height="height-summaryHeight" header-cell-class-name="headerstyle" @row-contextmenu="openMenu" @row-click="openMenu">
      <el-table-column label="旺店通单号" sortable="custom" prop="trade_no" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.trade_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="退款申请号" sortable="custom" prop="id" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.id }}</span>
        </template>
      </el-table-column>
      <el-table-column label="申请时间" width="130" sortable="custom" prop="create_time" align="center">
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.create_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="审核时间" width="130" sortable="custom" prop="audit_time" align="center">
        <template slot-scope="scope">
          <span v-if="scope.row.audit_time">{{ parseTime(scope.row.audit_time) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="缙嘉金额" sortable="custom" prop="jj_amount" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.jj_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="缙嘉运费" sortable="custom" prop="jj_freight" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.jj_freight }}</span>
        </template>
      </el-table-column>
      <el-table-column label="缙嘉税费" sortable="custom" prop="jj_tax" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.jj_tax }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺金额" sortable="custom" prop="shop_amount" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_amount }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺运费" sortable="custom" prop="shop_freight" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_freight }}</span>
        </template>
      </el-table-column>
      <el-table-column label="店铺税费" sortable="custom" prop="shop_tax" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_tax }}</span>
        </template>
      </el-table-column>
      <el-table-column label="状态" sortable="custom" prop="status" align="center">
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status=='1'" type="primary">已申请</el-tag>
          <el-tag v-if="scope.row.status=='2'" type="primary">申请通过</el-tag>
          <el-tag v-if="scope.row.status=='3'" type="warning">申请不通过</el-tag>
          <el-tag v-if="scope.row.status=='4'" type="success">已结算</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="店铺" sortable="custom" prop="shop_name" align="center">
        <template slot-scope="scope">
          <span>{{ scope.row.shop_name }}</span>
        </template>
      </el-table-column>
      <!-- <el-table-column label="操作" fixed="left" align="center" width="150" class-name="small-padding ">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleLink(scope.row)">查看明细</el-button>
                </template>
            </el-table-column> -->
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleLink(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <pagination v-if="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
  </div>
</template>
<script>
import {
  GetAgencyShopListByUser,
  GetServiceListByCondition
} from '@/api/undertakes'
import { GetShopByUser } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'AftersingleList',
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
      shopList: [],
      status: [
        { label: '已申请', value: '1' },
        { label: '申请通过', value: '2' },
        { label: '申请不通过', value: '3' },
        { label: '已结算', value: '4' }
      ],
      warehouse: [
        { label: '无锡巨沃仓', value: 'G009' },
        { label: '香港八达通', value: '039' },
        { label: '香港直邮仓', value: '017' },
        { label: '香港直邮Joe仓', value: '026' },
        { label: '无锡新', value: '009' },
        { label: '商丘保税仓', value: '117' },
        // { label: "保宏保税仓（C店）", value: "024" },
        { label: '保宏退货仓', value: '007' }
      ],
      sum_data: {},
      summary: false,
      summaryHeight: 0
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    if (JSON.parse(sessionStorage.getItem(this.$route.name))) {
      this.listQuery = JSON.parse(sessionStorage.getItem(this.$route.name))
      this.getList()
    }
    // this.getList();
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
      var query = Object.assign({}, this.listQuery) // copy obj
      if (query.shop_no) {
        query.shop_no = query.shop_no.join(',')
      }
      sessionStorage.setItem(this.$route.name, JSON.stringify(this.listQuery))
      GetServiceListByCondition(query).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.sum_data = response.data.res_content.sum_data
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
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
    getInfo() {
      GetShopByUser({ shop_type: 'proxy' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
          //   this.$set(
          //     this.listQuery,
          //     "shop_no",
          //     response.data.res_content[0].shop_no
          //   );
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
    handleLink(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'aftersingleDetail',
        query: {
          id: row.trade_no,
          t: +new Date(),
          parent_t: this.$route.query.t,
          parent_name: 'aftersingleList'
        }
      })
    },
    parseTime,
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计：'
          return
        }
        if (column.property == 'jj_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_jj_amount)
        } else if (column.property == 'jj_freight') {
          sums[index] = this.amountFormat(this.sum_data.sum_jj_freight)
        } else if (column.property == 'jj_tax') {
          sums[index] = this.amountFormat(this.sum_data.sum_jj_tax)
        } else if (column.property == 'shop_amount') {
          sums[index] = this.amountFormat(this.sum_data.sum_shop_amount)
        } else if (column.property == 'shop_freight') {
          sums[index] = this.amountFormat(this.sum_data.sum_shop_freight)
        } else if (column.property == 'shop_tax') {
          sums[index] = this.amountFormat(this.sum_data.sum_shop_tax)
        }
      })

      return sums
    },
    amountFormat
  }
}
// {"search":[{"type":"input","placeholder":"旺店通单号","model":"trade_no","dataname":"","func":"","label":"","value":"","format":""},{"type":"select","placeholder":"选择店铺","model":"shop_no","data":"shopList","func":"GetAgencyShopListByUser","label":"shop_name","value":"shop_no"}],"add":{"show":false,"link":""},"table":[{"label":"旺店通单号","type":"text","prop":"trade_no","content":"trade_no"},{"label":"退款申请号","type":"text","prop":"id","content":"id"},{"label":"申请时间","type":"time","prop":"create_time","content":"create_time"},{"label":"审核时间","type":"time","prop":"audit_time","content":"audit_time"},{"label":"缙嘉金额","type":"text","prop":"jj_amount","content":"jj_amount"},{"label":"缙嘉运费","type":"text","prop":"jj_freight","content":"jj_freight"},{"label":"缙嘉税费","type":"text","prop":"jj_tax","content":"jj_tax"},{"label":"店铺金额","type":"text","prop":"shop_amount","content":"shop_amount"},{"label":"店铺运费","type":"text","prop":"shop_freight","content":"shop_freight"},{"label":"店铺税费","type":"text","prop":"shop_tax","content":"shop_tax"},{"label":"状态","type":"tag","prop":"status","content":"status","enum":[{"type":"primary","status_code":"1","status":"已申请"},{"type":"primary","status_code":"2","status":"申请通过"},{"type":"warning ","status_code":"3","status":"申请不通过"},{"type":"success ","status_code":"4","status":"已结算"}]},{"label":"店铺","type":"text","prop":"shop_name","content":"shop_name"}],"name":"aftersingleList","file":"undertakes","pagesize":"20","port":"GetServiceListByCondition"}
</script>

