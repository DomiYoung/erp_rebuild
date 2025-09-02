<template>
  <div class="padding-10-container app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" >
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.warehouse_no" placeholder="仓库编码" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.warehouse_name" placeholder="仓库名称" clearable filterable class="filter-item" style="width: 200px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.company_name" placeholder="主体名称" class="filter-item" style="width: 200px;" clearable filterable @keyup.enter.native="handleFilter" />
          <el-select
            v-model="listQuery.warehouse_use"
            placeholder="仓库用途"
            class="filter-item"
            clearable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.warehouse_use"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.warehouse_category"
            placeholder="仓库类型"
            class="filter-item"
            clearable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.warehouse_category"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.status"
            class="filter-item"
            style="width: 150px;"
            clearable
            placeholder="数据状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.BasicDataStatus"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>
          <el-select
            v-model="listQuery.is_show_status_warehouse"
            placeholder="显示关联仓"
            class="filter-item"
            filterable
            clearable
          >
            <el-option
              v-for="item in baseInfo.common_bool"
              :key="+item.value"
              :label="item.name"
              :value="+item.value"
            />
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button type="primary" icon="el-icon-search" class="filter-item" @click="handleFilter"/>
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-plus"
            @click="handleCreate">新建</el-button>

          <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" class="filter-item" type="primary" @click.native="handleExportExcel">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :field-conf="field_conf"
      :total="total"
      :list-loading="listLoading"
      :height="tableHeight"
      style="padding-top: 5px"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList"
    />
    <Contextmenu ref="menu" :offset-y="30">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import { exportBlob } from '@/utils/index'
import { GetBaseData } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch' // 搜索组件
import Contextmenu from '@/components/Contextmenu' // 右键菜单
import Apis from '@/api/commonPage/commonList.js'
export default {
  name: 'CustomerAccountList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  props: {

  },
  data() {
    return {
      dateTime: '', // 查询range时间范围
      exportExcelFlag: false, // 导出excel时间
      updateTime: '', // 更新时间
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        is_show_status_warehouse: 0,
      }, // 搜索条件
      listLoading: true, // 列表加载loading
      field_conf: {}, // 动态表头
      total: 0,
      list: [],
      baseInfo: {},
      activeTableRow: {}, // 当前选中数据（点击到列表的行数据）
      tableHeight: 0 // 初始高度

    }
  },
  computed: {},
  watch: {

  },
  created() {
    this.getInfo()
    this.getList()
  },
  activated() {
    // 当组件被激活时触发
    this.$refs.table.doLayout()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    exportBlob,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.table.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    /**
         * @description: 获取初始化信息
         * @param {type}
         * @return {type}
         */
    async getInfo() {
      GetBaseData({ codetypes: 'BasicDataStatus,warehouse_category,warehouse_use,common_bool' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
      * @description: 查询
      * @param {type}
      * @return {type}
      */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'Warehouse',
        queryName: 'Warehouse',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
        .finally(() => {
          this.listLoading = false
        })
    },

    /**
         * @description: 创建仓库主数据
         * @param {type}
         * @return {type}
         */
    handleCreate() {
      this.$router.push({
        path: '/system/WarehouseMasterData/detail',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          businessType: 9,
          backPath: '/system/warehouseMasterData'
        }
      })
    },

    /**
      * @description: 查看仓库主数据详情
      * @param {type}
      * @return {type}
     */
    handleOpenDetail(activeTableRow) {
      this.$router.push({
        path: '/system/WarehouseMasterData/detail',
        query: {
          t: +new Date(),
          backPath: '/system/warehouseMasterData',
          type: '2',
          businessType: 9,
          id: activeTableRow.id
          // name: this.activeTableRow.name
        }
      })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExportExcel() {
      this.exportExcelFlag = true
      const listQuery = Object.assign({}, this.listQuery)
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'Warehouse',
        queryName: 'Warehouse',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
        .finally(() => {
          this.exportExcelFlag = false
        })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
