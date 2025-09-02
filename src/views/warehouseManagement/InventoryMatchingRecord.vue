<template>
  <div class="app-container">
    <div>
      <el-form :inline="true" :model="listQuery" label-position="left" style="margin-bottom:10px">
        <el-date-picker
          v-trim
          v-model="listQuery.from_date"
          type="date"
          placeholder="开始日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"/>
        <span style="line-height: 28px;vertical-align: top;">-</span>
        <el-date-picker
          v-trim
          v-model="listQuery.to_date"
          type="date"
          placeholder="结束日期"
          value-format="yyyy-MM-dd"
          class="filter-item"
          style="width: 200px;"/>
        <el-select
          v-trim
          v-model="listQuery.status"
          class="filter-item"
          style="width: 120px;"
          placeholder="请选择匹配状态"
          clearable
          filterable
          @change="handleFilter"
          @keyup.enter.native="handleFilter">
          <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-select
          v-trim
          v-model="listQuery.mapping_user"
          clearable
          filterable
          placeholder="请选择操作人"
          style="width: 200px;"
          class="filter-item"
          @change="handleFilter"
          @keyup.enter="handleFilter">
          <el-option v-for="item in MapUserList" :key="item.id" :label="item.user_name" :value="item.id"/>
        </el-select>
        <el-input
          v-trim
          v-model="listQuery.bh_orders"
          clearable
          filterable
          placeholder="请输入保宏仓单号"
          style="width: 200px;"
          @change="handleFilter"/>
        <el-input
          v-trim
          v-model="listQuery.wdt_orders"
          clearable
          filterable
          placeholder="请输入旺店通单号"
          style="width: 200px;"
          @change="handleFilter"/>
        <el-input
          v-trim
          v-model="listQuery.oak_spec_no"
          clearable
          filterable
          placeholder="请输入商品编码"
          style="width: 200px;"
          @change="handleFilter"/>
        <el-button v-waves type="primary" icon="el-icon-search" @click="handleFilter">查询</el-button>
        <el-button v-waves type="primary" icon="el-icon-sold-out" @click="handleMap">手动匹配库存</el-button>
      </el-form>
    </div>
    <el-table
      v-loading="listLoading"
      ref="table"
      :key="1"
      :data="list"
      element-loading-text="数据加载中，大概需要4-6S，请耐心等待"
      border
      fit
      :height="height-50"
      stripe
      highlight-current-row
      style="width: 100%;"
      class="lookTap"
      header-cell-class-name="headerstyle"
      @row-contextmenu="openMenu"
      @row-click="openMenu">
      <el-table-column label="商品编码" width="100" align="left" prop="oak_spec_no" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.oak_spec_no }}</span>
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" prop="goods_name" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.goods_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="匹配状态" width="100" align="center" prop="status" sortable>
        <template slot-scope="scope">
          <el-tag v-if="scope.row.status=='0'" type="success">已匹配</el-tag>
          <el-tag v-if="scope.row.status=='1'" type="success">部分匹配</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="保宏单号" width="220" align="left" prop="bh_orders" sortable>
        <template slot-scope="scope">
          <el-popover :width="scope.row.bh_orders.split(',').length>2?'300':'135'" placement="left" trigger="hover">
            <el-row :gutter="20">
              <el-col
                v-for="(item,index) in scope.row.bh_orders.split(',')"
                :key="index"
                :span="scope.row.bh_orders.split(',').length>2?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="scope.row.bh_orders.split(',').length>1" slot="reference" class="cp">
              ({{ scope.row.bh_orders.split(',').length }}){{ scope.row.bh_orders.split(',')[0] }}</span>
          </el-popover>
          <span
            v-show="scope.row.bh_orders&&scope.row.bh_orders.split(',').length==1"
            class="cp">{{ scope.row.bh_orders.split(',')[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column label="旺店通单号" width="220" align="left" prop="wdt_orders" sortable>
        <template slot-scope="scope">
          <el-popover :width="scope.row.wdt_orders.split(',').length>2?'300':'135'" placement="left" trigger="hover">
            <el-row :gutter="20">
              <el-col
                v-for="(item,index) in scope.row.wdt_orders.split(',')"
                :key="index"
                :span="scope.row.wdt_orders.split(',').length>2?12:24">{{ item }}</el-col>
            </el-row>
            <span v-show="scope.row.wdt_orders.split(',').length>1" slot="reference" class="cp">
              ({{ scope.row.wdt_orders.split(',').length }}){{ scope.row.wdt_orders.split(',')[0] }}</span>
          </el-popover>
          <span
            v-show="scope.row.wdt_orders&&scope.row.wdt_orders.split(',').length==1"
            class="cp">{{ scope.row.wdt_orders.split(',')[0] }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作人" width="130" align="left" prop="user_name" sortable>
        <template slot-scope="scope">
          <span>{{ scope.row.user_name }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作日期" width="150" align="left" prop="update_time" sortable>
        <template slot-scope="scope">
          <span>{{ parseTime(scope.row.update_time) }}</span>
        </template>
      </el-table-column>
    </el-table>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleGoUnbundling(activeTableRow)">
          <span>解绑</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleDetail(activeTableRow)">
          <span>查看详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleLooklog(activeTableRow)">
          <span>操作日志</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog
      :before-close="handleBeforeClose"
      :close-on-click-modal="false"
      :visible.sync="dialogTableVisibleN"
      :append-to-body="true"
      width="1600px"
      top="10vh"
      custom-class="inventory">
      <div v-if="titleId!=4" slot="title" class="inventoryTit">
        <span>{{ titleName }}</span>
        <el-tag v-if="titleId==3" type="success">{{ detailObj.status_name }}</el-tag>
      </div>
      <OutInWarehouse
        ref="OutInWarehouse"
        :detail-obj="detailObj"
        :flag="titleId"
        :id="detailId"
        :detail-data="detailData"
        :is-first="isFirst"
        @handleGoUnbund="handleGoUnbund"
        @handleEdit="handleEdit"
        @handleCloseByAefund="handleCloseByAefund"/>
    </el-dialog>
    <el-dialog :visible.sync="dialogTableVisibleLog" :append-to-body="true" width="900px" custom-class="looklogDialog">
      <InventoryLooklog ref="InventoryLooklog" :log-obj="logObj"/>
    </el-dialog>
    <pagination
      v-if="total>0"
      :total="total"
      :page.sync="listQuery.page_no"
      :limit.sync="listQuery.page_size"
      @pagination="getList" />
  </div>
</template>

<script>
import {
  GetBhWtdStockMappedList,
  GetBhStockMappedDetail,
  GetWtdStockMappedDetail,
  ManualStockUnbundling,
  GetMappingUsers
} from '@/api/warehouseManagement'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import OutInWarehouse from './components/OutInWarehouse'
import InventoryLooklog from './components/InventoryLooklog'
export default {
  name: 'InventoryMatchingRecord',
  components: { Pagination, Contextmenu, OutInWarehouse, InventoryLooklog },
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
      dialogTableVisibleN: false, // 详情
      dialogTableVisibleLog: false, // 日志
      total: 0,
      tableKey: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        oak_spec_no: '',
        status: 1,
        from_date: parseTime(
          new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000),
          '{y}-{m}-{d}'
        ),
        to_date: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d}')
      },
      list: [],
      listLoading: false,
      detailObj: {},
      titleName: '',
      detailLoading: false,
      statusList: [
        {
          value: 0,
          name: '已匹配'
        },
        {
          value: 1,
          name: '部分匹配'
        }
      ],
      titleId: null, // 区分1新增，2修改，3查看, 4手动匹配
      detailId: null,
      detailData: {
        bhList: [],
        wdtList: []
      },
      logObj: {}, // 日志
      isFirst: false,
      MapUserList: [] // 操作人
    }
  },
  created() {
    // 获取信息
    /* let timeStart = parseTime(
      new Date(new Date().getTime() - 2 * 24 * 60 * 60 * 1000),
      "{y}-{m}-{d}"
    );
    let timeEnd = parseTime(new Date(new Date().getTime()), "{y}-{m}-{d}");
    this.listQuery.time.push(timeStart);
    this.listQuery.time.push(timeEnd); */
    this.getList()
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {
      // 获取操作人
      GetMappingUsers().then((response) => {
        if (response.data.res_status_code == 0) {
          this.MapUserList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      GetBhWtdStockMappedList(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.data_list
          this.total = res.data.res_content.total_count
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.list = []
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getDetail(id) {
      GetBhStockMappedDetail({
        mapping_id: id
      }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.detailData.bhList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      GetWtdStockMappedDetail({
        mapping_id: id
      }).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.detailData.wdtList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 手动匹配库存
    handleMap() {
      this.dialogTableVisibleN = true
      this.titleId = 4
      this.detailId = ''
    },
    // 查看
    handleDetail(row) {
      this.detailObj = Object.assign({}, row)
      this.titleId = 3
      this.detailId = row.mappingid
      this.titleName = `查看匹配详情:${
        '【' + this.detailObj.oak_spec_no + '】' + this.detailObj.goods_name
      }`
      this.getDetail(this.detailId)
      setTimeout(() => {
        this.$nextTick(() => {
          this.dialogTableVisibleN = true
        })
      }, 200)
    },
    // 修改
    handleEdit() {
      this.titleId = 2
      this.isFirst = true
    },
    // 解绑
    handleUnbund(mapId) {
      this.$confirm('解绑后的数据无法恢复，确定解绑吗？', {
        confirmButtonText: '确定',
        cancelButtonText: '我再想想',
        center: true
      })
        .then(() => {
          ManualStockUnbundling({ mapping_id: mapId }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '已成功解绑'
              })
              if (this.titleId == 3) {
                this.dialogTableVisibleN = false
              }
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    // 右键解绑
    handleGoUnbundling(row) {
      this.handleUnbund(row.mappingid)
    },
    // 详情内解绑
    handleGoUnbund(mapId) {
      this.handleUnbund(mapId)
      this.clearData()
    },
    // 操作日志
    handleLooklog(row) {
      this.dialogTableVisibleLog = true
      this.logObj = row
    },
    // 弹框关闭前
    handleBeforeClose() {
      this.dialogTableVisibleN = false
      this.clearData()
    },
    // 关闭弹框
    handleCloseByAefund() {
      this.dialogTableVisibleN = false
      this.clearData()
      this.getList()
    },
    // 清空事件
    clearData() {
      this.$refs.OutInWarehouse.bhListQuery.src_order_type = ''
      this.$refs.OutInWarehouse.bhListQuery.src_order_no = ''
      this.$refs.OutInWarehouse.wdtListQuery.src_order_no = ''
      this.$refs.OutInWarehouse.wdtListQuery.type = ''
      this.$refs.OutInWarehouse.listQuery.oak_spec_no = ''
      this.$refs.OutInWarehouse.bhTotal = 0
      this.$refs.OutInWarehouse.wdTotal = 0
      this.$refs.OutInWarehouse.bhList = []
      this.$refs.OutInWarehouse.wdtList = []
      if (this.titleId == 4) {
        this.$refs.OutInWarehouse.bhListQuery.from_date = ''
        this.$refs.OutInWarehouse.bhListQuery.to_date = ''
        this.$refs.OutInWarehouse.wdtListQuery.from_date = ''
        this.$refs.OutInWarehouse.wdtListQuery.to_date = ''
      }
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    }
  }
}
</script>
<style lang="scss" scoped>
/deep/.el-tooltip__popper.toolClas {
  max-width: 220px;
}
.inventory{
  /deep/.el-tag.el-tag--success {
    font-size: 16px;
  }
}
.inventoryTit {
  line-height: 24px;
  font-size: 18px;
  color: #303133;
}
.lookTap .spanClas {
  display: inline-block;
  max-width: 220px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}
</style>
