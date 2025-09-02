<template>
  <div>
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.account_no" placeholder="请输入对账单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.trade_no" placeholder="请输入订单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.refund_no" placeholder="请输入退换单号" clearable filterable class="filter-item" style="width: 140px" @keyup.enter.native="handleFilter" />
            <el-select v-model="listQuery.company_code" :remote-method="remoteCompany" remote clearable class="filter-item" placeholder="请输入客商" filterable @keyup.enter.native="handleFilter">
              <el-option v-for="item in subjectOrCustomersList" :key="item.code" :label="item.name" :value="item.code" />
            </el-select>
            <el-select
              v-model="listQuery.shop_no"
              filterable
              clearable
              placeholder="店铺"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.fx_account_application_shop" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>

            <el-select
              v-model="listQuery.status"
              filterable
              clearable
              placeholder="状态"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.fx_account_application_status" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>

            <el-date-picker
              v-model="listQuery.create_start_time"
              value-format="yyyy-MM-dd 00:00:00"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="创建时间开始"
              @keyup.enter.native="handleFilter"
            />

            <el-date-picker
              v-model="listQuery.create_end_time"
              value-format="yyyy-MM-dd 23:59:59"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="创建时间结束"
              @keyup.enter.native="handleFilter"
            />

            <el-date-picker
              v-model="listQuery.approve_start_time"
              value-format="yyyy-MM-dd 00:00:00"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="确认时间开始"
              @keyup.enter.native="handleFilter"
            />

            <el-date-picker
              v-model="listQuery.approve_end_time"
              value-format="yyyy-MM-dd 23:59:59"
              style="width: 140px;vertical-align: middle;"
              type="date"
              class="filter-item"
              placeholder="确认时间结束"
              @keyup.enter.native="handleFilter"
            />
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <el-button v-waves class="filter-item" icon="el-icon-plus" type="primary" @click="handleCreate()">新增</el-button>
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
            <el-dropdown-item v-if="+activeTableRow.status === 0" size="mini" icon="el-icon-delete" @click.native="handleDelOpr(activeTableRow)" >
              <span>删除</span>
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
import CommonApis from '@/api/commonPage/common.js'
import Contextmenu from '@/components/Contextmenu'
import { GetBaseData } from '@/api/common'
import {
  GetCompanyCode // 远程搜索
} from '@/api/distributionStatement/distributionStatementTableList'
import _ from 'lodash'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'DistributionStatementTableList',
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
      baseInfo: {},
      subjectOrCustomersList: []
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
      const params = {
        DocModel: 'FxAccountStatement',
        queryName: '',
        Query: Query,
        ...PageInfo
      }
      const paramsObj = {
        module: 'recon',
        params: { ...params }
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
     * @description: 添加分销对账信息
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: 'createDistributionStatement',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: 'distributionStatementTableList'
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
      this.$router.push({
        path: 'viewDistributionStatementDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: 'distributionStatementTableList'
        }
      })
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      GetBaseData({ codetypes: 'fx_account_application_shop,fx_account_application_status' }).then(response => {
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
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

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

    GetCompanyCode: _.debounce(async function(query) {
      try {
        const res = await GetCompanyCode({ keyword: query })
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
     * @description: 单据删除
     * @param {*}
     * @return {*}
     */
    handleDelOpr(row) {
      const query = {}
      query['docModel'] = 'FxAccountStatement'
      query['id'] = row.id
      const params = {
        module: 'recon',
        params: { ...query }
      }
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            CommonApis.DeleteDocumentById({
              ...params
            }).then(res => {
              if (+res.data.res_status_code === 0) {
                this.$message({
                  type: 'success',
                  message: '删除成功！'
                })
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {})
    }

  }
}
</script>
<style scoped lang="scss"></style>
