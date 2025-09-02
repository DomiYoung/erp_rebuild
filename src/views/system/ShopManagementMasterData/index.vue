<template>
  <div class="padding-10-container app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" >
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.shop_no" placeholder="店铺编码" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.shop_name" placeholder="店铺名称" clearable filterable class="filter-item wth_200" @keyup.enter.native="handleFilter" />
          <el-select v-model="listQuery.company_code" :remote-method="remoteCompany" style="width: 250px;" remote clearable class="filter-item" placeholder="公司主体" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in subjectOrCustomersList" :key="item.code" :label="item.name" :value="item.code" />
          </el-select>
          <el-select
            v-model="listQuery.brand_code"
            :remote-method="remoteBrand"
            remote
            clearable
            filterable
            placeholder="请输入搜索品牌"
            style="width: 250px;"
            class="filter-item"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
          </el-select>
          <el-select
            v-model="listQuery.shop_status"
            class="filter-item"
            style="width: 150px;"
            clearable
            placeholder="数据状态"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo.shop_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"/>
          </el-select>

        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button
              type="primary"
              icon="el-icon-search"
              class="filter-item primary-btn hasIcon-btn"
              @click="handleFilter"/>
          </div>
          <div>
            <el-button
              v-waves
              class="filter-item primary-btn hasIcon-btn"
              round
              type="primary"
              icon="el-icon-plus"
              @click="handleCreate">新增</el-button>
            <el-button v-waves :disabled="exportExcelFlag" :icon="exportExcelFlag ? 'el-icon-loading':'el-icon-download'" round class="filter-item" @click.native="handleExportExcel">导出</el-button>
          </div>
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
import { GetBaseData, GetBrandList } from '@/api/common'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import AdvancedSearch from '@/components/AdvancedSearch' // 搜索组件
import Contextmenu from '@/components/Contextmenu' // 右键菜单
import Apis from '@/api/commonPage/commonList.js'
import {
  GetCompanyList // 远程搜索
} from '@/api/distributionStatement/distributionStatementTableList'
import { debounce } from 'lodash'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'ShopManagementMasterData',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      exportExcelFlag: false, // 导出excel时间
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      listLoading: true, // 列表加载loading
      field_conf: {}, // 动态表头
      total: 0,
      list: [],
      baseInfo: {},
      brandList: [],
      activeTableRow: {}, // 当前选中数据（点击到列表的行数据）
      subjectOrCustomersList: []
    }
  },
  computed: {},
  watch: {

  },
  activated() {
    // 当组件被激活时触发
    this.$refs.table.doLayout()
  },
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {},
  methods: {
    checkPermissionByMeta,
    exportBlob,

    /**
         * @description: 获取初始化信息
         * @param {type}
         * @return {type}
         */
    async getInfo() {
      GetBaseData({ codetypes: 'shop_status' }).then(response => {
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
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteBrand(query) {
      if (query) {
        this.GetBrandListDebounced(query)
      } else {
        this.brandList = []
      }
    },

    GetBrandListDebounced: debounce(async function(query) {
      try {
        const res = await GetBrandList({ brand_name: query, is_use: false })
        if (res.data.res_status_code === '0') {
          this.brandList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 客商远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await GetCompanyList({ name: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
      * @description: 查询
      * @param {type}
      * @return {type}
      */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
      * @description: 列表
      * @param {type}
      * @return {type}
      */
    getList() {
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      const { page_size, page_no, ...Query } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        DocModel: 'Shop',
        queryName: 'GetShop',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.list = data_list
          this.field_conf = field_conf
          this.total = total_count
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
        path: '/system/ShopManagementMasterData/detail',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          businessType: 11,
          backPath: '/system/ShopManagementMasterData'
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
        path: '/system/ShopManagementMasterData/detail',
        query: {
          t: +new Date(),
          backPath: '/system/ShopManagementMasterData',
          type: '2',
          businessType: 11,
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
        DocModel: 'Shop',
        queryName: 'GetShop',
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
