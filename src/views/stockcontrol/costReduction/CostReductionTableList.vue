<template>
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-model="time_data"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 220px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="开始创建"
            end-placeholder="结束创建"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-date-picker
            v-model="listQuery.year"
            type="year"
            placeholder="选择年"
            value-format="yyyy"
            format="yyyy"
            class="filter-item"
            style="width: 200px;"/>
          <el-select
            v-model="listQuery.bpm_approval_status"
            filterable
            clearable
            placeholder="审批状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in approvalStatusData" :key="item.strValue" :label="item.strKey" :value="item.strValue"/>
          </el-select>
          <el-select
            v-model="listQuery.order_model_status"
            filterable
            clearable
            placeholder="单据审批状态"
            style="width: 150px;"
            class="filter-item"
          >
            <el-option v-for="item in orderApprovalStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>

          <el-input v-trim v-model="listQuery.create_user_name" placeholder="创建人" clearable filterable class="filter-item" style="width: 150px" @keyup.enter.native="handleFilter" />
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" @click="handleCreate()">新增</el-button>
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
        @refresh="getList"

      >
        <template slot="approval_code" slot-scope="scope">
          <a target="_blank" @click="handleOpenDetail(scope.row)">{{ scope.row.approval_code }}</a>
        </template>
        <template slot="order_model_status_name" slot-scope="scope">
          <tag :scene="scope.row.order_model_status_style">{{ scope.row.order_model_status_name }}</tag>
        </template>
      </CommonTable>

    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import { GetBaseDataByCodetype } from '@/api/common'
import resizableTableMixin from '@/utils/resizableTableMixin'

import {
  EexcuteDataSource
} from '@/api/system'
import { GetUserPower } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'CostReductionTableList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable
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
      modular_key: 'cost_down_base_price_jjflow',
      approvalStatusData: [],
      time_data: '',
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      btnPrev: false,
      btnNext: false,
      row: {},
      orderApprovalStatus: []
    }
  },
  computed: {

  },
  watch: {
    // 监测变化
  },
  created() {},

  mounted() {
    // 页面进入时加载内容时干些事情
    this.getInfo()
    this.checkUserPermission()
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
     * @description: 获取审批权限
     * @param {*}
     * @return {*}
     */
    checkUserPermission() {
      GetUserPower({
        modular_key: this.modular_key
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 如果有审核权限，默认选待审核
          if (response.data.res_content) {
            this.$set(this.listQuery, 'bpm_approval_status', 10)
          } else {
            this.$set(this.listQuery, 'bpm_approval_status', 30)
          }
          /** 拿到审批状态的默认值再查询列表 */
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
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
      const params = {
        DocModel: 'CostDownBasePrice',
        queryName: 'CostDownBasePriceGetPageList',
        Query: this.listQuery
      }
      const paramsObj = {
        module: 'erp',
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

    /**
     * @description: 创建新的降本基准价审批
     * @param {type}
     * @return {type}
     */
    handleCreate() {
      this.$router.push({
        path: 'createCostReduction',
        query: {
          // id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 1, // 1 新增 2 修改 3 查看
          backPath: 'costReductionTableList'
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
        path: 'viewCostReductionDetail',
        query: {
          id: obj.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: 'costReductionTableList'
        }

      })
    },

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    changeTime() {
      this.$set(this.listQuery, 'create_time_from', (this.time_data && this.time_data[0] + ' 00:00:00') || '')
      this.$set(this.listQuery, 'create_time_to', (this.time_data && this.time_data[1]) + ' 23:59:59' || '')
    },

    /**
     * @description: 获取审批流下拉
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      EexcuteDataSource({ data_source_code: 'bpm_approval_status', keyword_value: '' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.approvalStatusData = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
      this.handleGetBaseDataByCodetype('CostDownBasePriceOrderModelStatus', 'orderApprovalStatus')
    },

    handleGetBaseDataByCodetype(codetype, obj) {
      GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }

  }
}
</script>
<style scoped lang="scss"></style>
