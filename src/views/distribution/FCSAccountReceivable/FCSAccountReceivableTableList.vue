<template>
  <div>
    <!-- FCS 应收单 -->
    <div class="app-container padding-10-container">
      <div class="filter-container">
        <AdvancedSearch ref="advancedSearch" :is-show-more= "false" class="filter-item" @clearQuery="clearQuery">
          <div slot="searchHeader">
            <el-input v-trim v-model="listQuery.source_data_no" placeholder="对账单号" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
            <el-input v-trim v-model="listQuery.shop_name" placeholder="店铺名" clearable filterable class="filter-item" style="width: 180px" @keyup.enter.native="handleFilter" />
            <el-date-picker v-model="listQuery.settlement_time" type="month" placeholder="账期" class="filter-item" value-format="yyyy-MM" format="yyyy-MM" style="width:120px;vertical-align: middle;width: 180px" @keyup.enter.native="handleFilter"/>
            <el-select
              v-model="listQuery.status"
              filterable
              clearable
              placeholder="推送状态"
              style="width: 140px;"
              class="filter-item"
            >
              <el-option v-for="item in baseInfo.doc_nc_status" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </div>
          <div slot="searchButton">
            <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
            <el-button v-waves :disabled="!multipleSelection.length" class="filter-item" type="primary" @click="handelPush()">批量生成</el-button>
            <el-button v-waves :disabled="!multipleSelection.length" :loading="delLoading" class="filter-item" type="primary" @click="handelDelete()">删除</el-button>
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
          :selection="true"
          :select-init="selectInit"
          :summary-method="summaryMethod"
          style="padding-top: 10px"
          @getSelectionData="handleSelectionChange"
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
import {
  BatchDeleteReceivables // 批量删除
} from '@/api/categoryBox/categoryBoxTableList'
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import Contextmenu from '@/components/Contextmenu'
import { GetBaseData } from '@/api/common'
import {
  CreateCheck, // 申请开票/申请线下开票-逻辑校验
  PushDataToFlat
} from '@/api/distributionStatement/distributionStatementTableList'
import { addClac, number_format } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'FCSAccountReceivableTableList',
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
      multipleSelection: [],
      delLoading: false,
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
    addClac, number_format,

    /**
     * @description: 查询下拉数据源
     * @return {*}
     */
    getInfo() {
      GetBaseData({ codetypes: 'doc_nc_status' }).then(response => {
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
          DocModel: 'FCSReceivables',
          queryName: 'GetFCSReceivables',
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

    selectInit(row, index) {
      return row.status === 0
    },

    /**
     * @description: 勾选
     * @return {*}
     */
    handleSelectionChange(val) {
      this.multipleSelection = val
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
      const backPath = 'fCSAccountReceivableTableList'
      const { t: parentT } = this.$route.query
      const query = {
        id: obj.id,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 查看
        parent_t: parentT,
        backPath
      }
      const path = 'viewFCSAccountReceivableDetail'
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
    },

    /**
     * @description: 批量删除
     * @param {type}
     * @return {type}
     */
    handelDelete() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.delSubmit(id_list)
    },

    delSubmit(id_list) {
      this.$confirm('确定删除吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.delLoading = true
          BatchDeleteReceivables({ ids: id_list }).then(res => {
            this.delLoading = false
            if (res.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: '删除成功'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 合计
     * @param {*} param
     * @return {*}
     */
    summaryMethod(param) {
      const { columns, data } = param
      const values = this.getValues(data)
      const sums = columns.reduce((prev, column, index) => {
        if (index === 0) {
          prev[index] = '合计'
          return prev
        }
        const property = column.property
        prev[index] = (property in values) ? this.sum(values[property]) : ''
        prev[index] = prev[index] ? number_format(prev[index]) : ''
        return prev
      }, [])
      return sums
    },

    getValues(data) {
      const keys = ['settlement_amount', 'receivable_amount']
      const values = {}
      keys.forEach(key => {
        values[key] = data.map(item => Number(item[key]))
      })
      return values
    },

    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },

    /**
    * @description: 京东FCS申请开票
    * @return {*}
    */
    async handleApplyJDFCSInvoice() {
      const bussinessIds = this.multipleSelection.map(item => item.id)
      const checkLinkPath = await this.CreateCheck(bussinessIds, { isOffline: 0 }, { invoiceFrom: 'FCS' }) // 校验
      if (checkLinkPath === 1) return false
      const query = {
        ids: bussinessIds.join(','),
        t: +new Date(),
        isOffline: 0, // 是否线下开票（0-否，1-是）
        parent_t: this.$route.query.t,
        invoice_type: '003',
        backPath: '/distribution/FCSAccountReceivable/fCSAccountReceivableTableList'
      }
      this.$router.push({ name: 'invoiceApplication', query })
    },

    /**
     * @description: 校验单据
     * @param {*} ids
     * @param {*} isOffline
     * @return {*}
     */
    async CreateCheck(ids, isOffline, invoiceFrom) {
      return await CreateCheck({ ids, ...isOffline, ...invoiceFrom }).then(res => {
        if (res.data.res_status_code === '0' || res.data.res_status_code === '1') {
          res.data.res_status_code === '1' && this.$message.error(res.data.res_message)
          return +res.data.res_status_code
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 点击推送
     * @param {type}
     * @return {type}
     */

    handelPush() {
      const id_list = []
      this.multipleSelection.forEach(item => {
        id_list.push(item.id)
      })
      this.pushSubmit(id_list)
    },

    pushSubmit(id_list) {
      this.$confirm('确定生成吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            ids: id_list
          }
          PushDataToFlat(params).then(res => {})
          this.$message.success('推送完成')
          this.getList()
        })
        .catch(() => {})
    }

  }
}
</script>
<style scoped lang="scss"></style>
