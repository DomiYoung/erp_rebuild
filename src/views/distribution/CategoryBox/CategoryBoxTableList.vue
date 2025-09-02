<template>
  <div>
    <!-- 类目箱规 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="旺店通编码" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.sku_id" placeholder="京东SKUID" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.sku_name" placeholder="旺店通SKU名称" clearable filterable class="filter-item" style="width: 220px" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.is_discount_rate"
              filterable
              clearable
              placeholder="折扣率是否为空"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.is_discount_rate" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <!-- <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate()">新增</el-button> -->
          </div>
          <div slot="searchList" class="filter-container">
          </div>
        </AdvancedSearch>
        <CommonTable
          ref="table"
          :list="list"
          :list-query="listQuery"
          :field-conf="field_conf"
          :total="total"
          :list-loading="listLoading"
          :height="tableHeight + 'px'"
          style="padding-top: 10px"
          @rightMenuOperation="rightMenuOperation"
          @refresh="getList"
        />
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item size="mini" icon="el-icon-view" @click.native="handleOpenDetail(activeTableRow)" >
              <span>查看详情</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'CategoryBoxTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      activeTableRow: {},
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      baseInfo: {}
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {
  },

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getList()
    this.getInfo()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
  },
  methods: {

    // 方法
    getInfo() {
      GetBaseData({ codetypes: 'is_discount_rate' }).then(response => {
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
     * @description: 查询方法
     * @param {type}
     * @return {type}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'recon',
        params: {
          DocModel: 'JDCategoryGoods',
          queryName: 'GetJDCategoryGoods',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const list = res.data.res_content.data_list
          this.list = list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 添加类目箱规
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: 'createCategoryBox',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: 'categoryBoxTableList'
        }
      })
    },

    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      this.list.forEach((item, index) => {
        if (obj.id === item.id) {
          this.listindex = index
        }
      })
      const arr = this.$getMenuChangeToStatus(this.list.length, this.listQuery.page_no, this.listQuery.page_size, this.listindex, this.total)
        ;[this.btnPrev, this.btnNext] = arr
      const backPath = 'categoryBoxTableList'
      const { t: parentT } = this.$route.query
      const query = {
        id: obj.id,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 查看
        parent_t: parentT,
        backPath
      }
      const path = 'viewCategoryBoxDetail'
      this.$router.push({ path, query })
    },

    /**
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation({ row: tableRow, column, event }) {
      this.$refs.menu.openMenu(tableRow, column, event)
      this.activeTableRow = tableRow
    }

  }
}
</script>
<style scoped lang="scss"></style>
