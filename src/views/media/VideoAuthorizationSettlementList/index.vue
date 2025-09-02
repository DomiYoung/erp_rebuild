<template>
  <div>
    <!-- 视频授权结算列表 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" >
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.apply_no" placeholder="申请单号" clearable filterable class="filter-item" style="width: 160px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable filterable class="filter-item" style="width: 160px" @keyup.enter.native="handleFilter" />
            <el-select
              v-model="listQuery.settle_status"
              filterable
              clearable
              placeholder="结算状态"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.celeb_promote_settle_status" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-input v-trim v-model="listQuery.settlement_company_name" placeholder="红人结算公司" clearable filterable class="filter-item" style="width: 160px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.payer" placeholder="付款主体" clearable filterable class="filter-item" style="width: 160px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.creator" placeholder="创建人" clearable filterable class="filter-item" style="width: 160px" @keyup.enter.native="handleFilter" />
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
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
        >
          <template slot="contract_no" slot-scope="scope">
            <span style="text-decoration:underline;cursor:pointer;" @click="handlePreviewContract(scope.row.contract_url)">{{ scope.row.contract_no }}</span>
          </template>

        </CommonTable>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item :disabled="!(activeTableRow.settle_status_value === '1' || activeTableRow.settle_status_value === '2' )" size="mini" icon="el-icon-document" @click.native="handleInitSettlement()" >
              <span>发起结算</span>
            </el-dropdown-item>
            <el-dropdown-item :disabled="activeTableRow.can_recall !== 1" size="mini" icon="el-icon-back" @click.native="handleRevoke(activeTableRow)" >
              <span>撤回</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
        <!-- 发起结算 -->
        <LaunchSettlementDrawer ref="LaunchSettlementDrawer" :authorize_id="activeTableRow.id" @handleSubmit="handleSubmit" />
      </div>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import SettlementApis from '@/api/mediaPromotion/videoAuthorizationSettlementList.js'
import LaunchSettlementDrawer from './components/LaunchSettlementDrawer' // 发起结算
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'VideoAuthorizationSettlementList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    LaunchSettlementDrawer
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
      baseInfo: {},
      BASE_CDN_API: process.env.BASE_CDN_API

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
    this.getInfo()
    this.getList()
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
        module: 'celeb',
        params: {
          DocModel: 'VideoAuthorizationSettlement',
          queryName: 'VideoAuthorizationSettlementPageList',
          Query,
          ...PageInfo
        }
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
     * @description:预览合同
     * @param {*} str
     * @return {*}
     */
    handlePreviewContract(str) {
      window.open(this.BASE_CDN_API + str)
    },

    /**
     * @description: 发起结算
     * @return {*}
     */
    handleInitSettlement() {
      this.$refs.LaunchSettlementDrawer.handleOpen()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    async getInfo() {
      GetBaseData({ codetypes: 'celeb_promote_settle_status' }).then(response => {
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
     * @description: 右键打开菜单
     * @param {*} childProps
     * @return {*}
     */
    rightMenuOperation({ row: tableRow, column, event }) {
      this.$refs.menu.openMenu(tableRow, column, event)
      this.activeTableRow = tableRow
    },

    /**
     * @description: 撤回
     * @param {*}
     * @return {*}
     */
    async handleRevoke(activeTableRow) {
      try {
        await this.$confirm('确定撤回吗?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })

        const res = await SettlementApis.RecallVideoAuthorizationSettlement({ authorize_id: activeTableRow.id })

        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '撤回成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        this.$message({
          type: 'info',
          message: '已取消'
        })
      }
    },

    /**
     * @description: 视频结算回调
     * @return {*}
     */
    handleSubmit() {
      this.getList()
    }

  }
}
</script>
<style scoped lang="scss"></style>
