<template>
  <div class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button v-waves class="filter-item ml_10 hasIcon-btn color333" size="mini" type="default" @click="closeCurrentPage">返回</el-button>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center"></div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                </div></el-col>
              </el-row>
            </el-col>
            <el-col v-if="orderFlag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center"/>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="border-right-container">
              <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
                <div slot="searchHeader">
                  <el-date-picker
                    v-model="listQuery.created"
                    type="month"
                    placeholder="推送账期"
                    value-format="yyyy-MM"
                    class="filter-item"
                    style="width: 200px;"
                  />
                  <el-input v-trim v-model="listQuery.src_tid" placeholder="原始单号" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
                  <el-input v-trim v-model="listQuery.trade_no" placeholder="JY单号" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
                  <el-select v-trim v-model="listQuery.shop_no" :remote-method="remoteMethod" remote filterable placeholder="店铺" clearable style="width: 220px;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                  </el-select>
                  <el-select
                    v-model="listQuery.status"
                    filterable
                    clearable
                    placeholder="状态"
                    style="width: 180px;"
                    class="filter-item"
                  >
                    <el-option v-for="item in baseInfo.nc_alipay_expand_summary_detail_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </div>
                <div slot="searchButton">
                  <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
                  <el-button v-waves :loading="exportFlag" icon="el-icon-download" class="filter-item" type="primary" @click="handleExport()">导出</el-button>
                </div>
                <div slot="searchList" class="filter-container">
                </div>
              </AdvancedSearch>
              <CommonTable
                :list="list"
                :list-query="listQuery"
                :field-conf="field_conf"
                :total="total"
                :list-loading="listLoading"
                :height="'70vh'"
                style="padding-top: 30px"
                @refresh="getList"
              />
            </el-col>
            <el-col v-if=" +orderFlag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left"/>
          </el-row>
        </el-card>
      </div>
      <div class="footer"></div>
    </div>
  </div>
</template>
<script>
import '@/styles/brandTarget/index.scss'
import waves from '@/directive/waves' // Waves directive
import Apis from '@/api/commonPage/commonList.js'
import CommonTable from '@/components/CommonTable'
import {
  GetShopList,
  GetBaseData
} from '@/api/common'
import AdvancedSearch from '@/components/AdvancedSearch'
import { exportBlob } from '@/utils/index'
import { debounce } from 'lodash'

export default {
  name: 'ExpansionFundsDetailsList',
  directives: { waves },
  components: {
    CommonTable,
    AdvancedSearch
  },
  props: {

  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1,
        created: this.$route.query.process_month ? this.$route.query.process_month : this.getLastMonth(),
        shop_no: this.$route.query.shop_no
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      backPath: this.$route.query.backPath,
      orderFlag: 3, // 区分新增编辑或者查看 1 新增 2 修改 3 查看
      exportFlag: false,
      shopList: [],
      baseInfo: {}

    }
  },

  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }

  },
  watch: {},
  created() {
    this.getInfo()
    this.handleFilter()
  },
  mounted() {
  },
  methods: {

    exportBlob,

    /**
     * @description: 默认显示上个月的日期
     * @return {*}
     */
    getLastMonth() {
      const ct_month = new Date()
      let y = ct_month.getFullYear()
      let m = ct_month.getMonth()
      y = m === 0 ? y - 1 : y
      m = m < 10 ? '0' + m : m
      return y + '-' + m
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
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

    getInfo() {
      GetBaseData({ codetypes: 'nc_alipay_expand_summary_detail_status' }).then(response => {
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
     * @description: 店铺远程搜索
     * @param {String} shop_name 输入关键字
     * @return {*}
     */
    async remoteMethod(shop_name) {
      if (shop_name !== '') {
        await this.getShopName(shop_name)
      } else {
        this.shopList = []
      }
    },

    /**
     * @description: 店铺远程防抖事件
     * @param {String} shop_name 输入关键字
     * @return {*}
     */
    getShopName: debounce(async function(shop_name) {
      await GetShopList({
        shop_name
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }, 700),

    getList() {
      this.listLoading = true
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'erp',
        params: {
          DocModel: 'NcAlipayExpandSummaryModule',
          queryName: 'NcAlipayExpandSummaryDetail',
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

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport() {
      this.exportFlag = true
      const { page_size, page_no, ...Query } = this.listQuery
      console.log(page_size, page_no)
      const params = {
        DocModel: 'NcAlipayExpandSummaryModule',
        queryName: 'NcAlipayExpandSummaryDetail',
        Query: Query

      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        this.exportFlag = false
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
    },

    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    }

  }
}
</script>
<style lang="scss" scoped>
.border-right-container{
  padding: 20px;
}
</style>
