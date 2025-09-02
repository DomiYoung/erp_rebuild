// 推广方案审核

<template>
  <div>
    <div class="filter-container">
      <el-select v-trim v-model="listQuery.promotion_status" clearable filterable placeholder="全部状态" style="width: 130px;" class="filter-item" @keyup.enter.native="handleFilter">
        <el-option v-for="item in statusList" :key="item.key" :label="item.value" :value="item.key"/>
      </el-select>
      <el-input v-trim v-model="listQuery.product_name" clearable placeholder="商品" class="filter-item" style="width:200px;" @keyup.enter.native="handleFilter"/>
      <el-date-picker v-trim v-model="listQuery.extension_date" type="month" value-format="yyyy-MM" placeholder="选择月" style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter"/>
      <el-input v-trim v-model="listQuery.userName" clearable placeholder="创建人" class="filter-item" style="width:150px;" @keyup.enter.native="handleFilter"/>
      <el-input v-trim v-model="listQuery.promotionName" clearable placeholder="推广方案名称" class="filter-item" style="width:200px;" @keyup.enter.native="handleFilter"/>
      <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
      <el-button v-waves class="filter-item" type="primary" @click="handleCreate">新建推广方案</el-button>
      <el-button v-waves v-if="checkPermissionByMeta('talent_live', this.$route.meta.page_functions) === '9'" class="filter-item" type="primary" @click="handleImport">小直播导入</el-button>
    </div>

    <div>
      <el-table
        v-loading="listLoading"
        ref="table"
        :key="tableKey"
        :data="list"
        :height="tableHeight"
        class="tableStyle2"
        header-cell-class-name="headerstyle2"
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        @header-contextmenu="openHeaderMenu"
        @header-dragend="handleDragent"
        @row-contextmenu="openMenu"
        @row-click="openMenu">
        <template v-for="(item,index) in field_conf.field_list">
          <!-- 推广方案名称 -->
          <el-table-column v-if="item.field_code=='project_name'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span class="blue cp" @click="handleCheck(scope.row)">{{ scope.row[item.field_code] }}</span>
            </template>
          </el-table-column>
          <!-- 推广商品 -->
          <el-table-column v-else-if="item.field_code=='product_list'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span v-for="(a,b) in scope.row[item.field_code]" :key="b">
                {{ a.goods_name }}<span v-if="b !== scope.row[item.field_code].length - 1">、</span>
              </span>
            </template>
          </el-table-column>
          <el-table-column v-else-if="item.field_code=='extension_budget'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row[item.field_code]) }}</span>
            </template>
          </el-table-column>
          <!-- 推广日期 -->
          <el-table-column v-else-if="item.field_code=='extension_date'" :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row.extension_date }}—{{ scope.row.extension_date_end }}</span>
            </template>
          </el-table-column>
          <el-table-column v-else :fixed="item.freeze_type==''?false:item.freeze_type" :label="item.field_name" :key="index" :sortable="true" :prop="item.field_code" :align="item.text_align" :min-width="item.field_width?item.field_width:''">
            <template slot-scope="scope">
              <span>{{ scope.row[item.field_code] }}</span>
            </template>
          </el-table-column>
        </template>
      </el-table>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />

      <HeaderContextmenu ref="headerMenu" :offset-y="70" :method="field_conf.function_method" @refresh="getList"/>
      <Contextmenu ref="menu" :offset-y="80">
        <div slot="menuList">
          <el-dropdown-item size="mini" icon="el-icon-info" @click.native="handleInfo(activeTableRow)">
            <span>概览</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-s-check" @click.native="handleCheck(activeTableRow)">
            <span>审批</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-data-line" @click.native="handleLine(activeTableRow)">
            <span>过程</span>
          </el-dropdown-item>
          <!-- <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleData(activeTableRow)">
            <span>投后数据</span>
          </el-dropdown-item> -->
          <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleEdit(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="activeTableRow.can_cancel" size="mini" icon="el-icon-circle-close" @click.native="handleToVoid(activeTableRow)">
            <span>作废</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="checkPermissionByMeta('talent_live', this.$route.meta.page_functions) === '9'&&activeTableRow.project_type==2" size="mini" icon="el-icon-refresh" @click.native="handleReset(activeTableRow)">
            <span>重置导入</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <Drawer :wrapper-closable="true" :visible.sync="visible" :title="title" :size="'80%'" :is-show-tab="true" :tab-list="tabList" :modal="false" :append-to-body="false" :modal-append-to-body="false" :active-tab-item.sync="activeTabItem">
        <div slot="append">
          <el-button type="text" @click.native="handleEdit(activeTableRow)">编辑</el-button>
        </div>
        <div slot="body">
          <div v-if="activeTabItem=='info'">
            <PromotionCheckListForDetail :id="activeTableRow.project_id" :height="height" />
          </div>
          <div v-show="activeTabItem=='check'">
            <PromotionCheckListForRedCheck :id="activeTableRow.project_id" :current-table-row="activeTableRow" :height="height" @handleOpenDetailspCallBack="handleOpenDetailspCallBack" />
          </div>
          <div v-show="activeTabItem=='course'">
            <PromotionCheckListForCourse :id="activeTableRow.project_id" :height="height" @handleOpenDetailspCallBack="handleOpenDetailspCallBack" />
          </div>
          <!-- <div v-show="activeTabItem=='data'">
            <DataStatistics :id="activeTableRow.project_id" :height="height" />
          </div> -->
        </div>
      </Drawer>
      <el-dialog
        :visible.sync="dialogVisible"
        :append-to-body="true"
        :close-on-click-modal="false"
        title="请选择推广方案类型"
        width="450px">
        <el-radio v-model="project_type" :label="0">一般推广</el-radio>
        <el-radio v-model="project_type" :label="1">直播推广</el-radio>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitApply">确认</el-button>
        </div>
      </el-dialog>
    </div>
    <div v-if="visible" style="width:100%;height:100%;position:fixed;top:84px;left:0;background:#000;opacity:0.5;z-index:1999"></div>
    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      :business_id="business_id"
      temp_code ="xzb_import_template"
      @submitFile="handleSubmit"
    />
  </div>

</template>

<script>
import { GetBaseDataByCodetype } from '@/api/common'
import { GetBrandBaseInfo } from '@/api/media'
import Apis from '@/api/mediaPromotion/promotionSchemeList'
import roleApi from '@/api/mediaPromotion/promoteImplementation'
import Drawer from '@/components/Drawer'
import PromotionCheckListForDetail from './PromotionCheckListForDetail'
import PromotionCheckListForCourse from './PromotionCheckListForCourse'
import PromotionCheckListForRedCheck from './PromotionCheckListForRedCheck'
import DataStatistics from '../components/DataStatistics'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import Contextmenu from '@/components/Contextmenu'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'PromotionCheckList',
  directives: { waves },
  components: {
    Drawer,
    PromotionCheckListForDetail,
    PromotionCheckListForCourse,
    DataStatistics,
    HeaderContextmenu,
    Pagination,
    Contextmenu,
    PromotionCheckListForRedCheck,
    UploadTemplateDetail
  },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default: 750
    }
  },
  data() {
    return {
      visible: false,
      tabList: [
        { icon: 'el-icon-info', title: '概览', name: 'info' },
        { icon: 'el-icon-s-check', title: '审批', name: 'check' },
        { icon: 'el-icon-data-line', title: '过程', name: 'course' }
        // { icon: "el-icon-document", title: "数据", name: "data" }
      ],
      activeTabItem: 'info',
      title: '', // 抽屉标题
      filter_type: '1',
      statusList: [], // 状态列表
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        userName: '',
        promotionName: '',
        extension_date: '',
        promotion_status: ''
      }, // 搜索条件
      list: [],
      field_conf: {},
      activeTableRow: {},
      dialogVisible: false,
      project_type: 0,
      business_id: 0
    }
  },
  mounted() {
    this.$refs.table.bodyWrapper.addEventListener('scroll', () => {
      this.$refs.menu.closeMenu()
    })
  },
  created() {
    this.getInfo()
  },

  methods: {

    handleFilterChange() {
      this.listQuery.userName = ''
      this.listQuery.promotionName = ''
    },
    async getInfo() {
      // 默认获取创建人的信息
      // await roleApi.GetCurrentUserWithRole().then((res) => {
      //   if (res.data.res_status_code === '0') {
      //     const data = res.data.res_content
      //     if (data.should_set) {
      //       this.$set(this.listQuery, 'userName', data.user_name)
      //     }
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: res.data.res_message
      //     })
      //   }
      // })
      await Apis.GetCurrentUserMediaRole().then(res => {
        if (res.data.res_status_code === '0') {
          this.listQuery.promotion_status = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 获取推广状态
      await Apis.GetCelebPromoteStatus({
        typeId: 2
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.getList()
    },
    // 获取列表数据
    getList() {
      this.listLoading = true
      Apis.GetProjectList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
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
    // 概览
    handleInfo(row) {
      this.open('info', row.project_name + '—' + row.create_userName)
    },
    // 审核
    handleCheck(row) {
      this.open('check', row.project_name + '—' + row.create_userName)
    },
    // 过程
    handleLine(row) {
      this.open('course', row.project_name + '—' + row.create_userName)
    },
    // 投后数据
    handleData(row) {
      this.open('data', row.project_name + '—' + row.create_userName)
    },
    // 打开抽屉,
    open(val, title) {
      this.visible = true
      this.activeTabItem = val
      this.title = title
    },
    handleEdit(row) {
      this.visible = false
      this.$router.push({
        name: 'newPromotionPlan',
        query: {
          project_id: row.project_id,
          project_type: row.project_type,
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'PromotionCheckList'
        }
      })
    },
    // 跳转推广详情回调事件
    handleOpenDetailspCallBack() {
      this.$set(this, 'visible', false)
    },
    // 新建推广方案
    handleCreate() {
      this.dialogVisible = true
      this.project_type = 0
    },
    submitApply() {
      this.dialogVisible = false
      this.$router.push({
        name: 'newPromotionPlan',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'PromotionCheckList',
          project_type: this.project_type
        }
      })
    },
    // 筛选
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 作废
    handleToVoid(obj) {
      this.$confirm('作废后不可恢复，确定作废么？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const project_id = obj.project_id
        Apis.ProjectCancel({
          project_id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功!'
            })
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      })
    },
    // 打开右键
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 自定义表头
    openHeaderMenu(column, event) {
      this.$refs.headerMenu.openMenu(column, event)
    },
    handleDragent(newWidth, oldWidth, column, event) {
      this.$refs.headerMenu.handleDragent(newWidth, oldWidth, column, event)
    },
    parseTime,
    amountFormat,
    checkPermissionByMeta,
    handleSubmit() {
      this.getList()
    },
    handleImport() {
      this.$set(this, 'business_id', 0)
      this.$refs.uploadTemplateDetail.handleOpen()
    },
    // 重置导入
    handleReset(row) {
      this.$set(this, 'business_id', row.project_id)
      this.$confirm(`是否确认清空当前方案【${row.project_name}】，并导入生成新方案?`, '重置导入', {
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(() => {
        this.$refs.uploadTemplateDetail.handleOpen()
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消重置'
        })
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.product_item {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.product_list {
  max-height: 500px;
  overflow: auto;
}
/deep/ .el-drawer__wrapper{
  top:84px;
  bottom:-85px
}
</style>
