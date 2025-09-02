<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container margin_container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.approval_no" placeholder="批准文号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="产品编号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.brand_code"
            placeholder="品牌"
            class="filter-item"
            clearable
            style="width: 150px;"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in brandList"
              :key="item.brand_code"
              :label="item.brand_name"
              :value="item.brand_code"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.approval_status"
            placeholder="批文状态"
            class="filter-item"
            clearable
            style="width: 150px;"
            filterable
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in approvalStatusList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </div>

        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <span class="filter-item hasIcon-btn">
            <el-button v-waves :loading="exportFlag" round icon="el-icon-download" @click="handleExport">导出</el-button>
          </span>

        </div>
        <div slot="searchList" class="searchList">

        </div>

      </AdvancedSearch>
      <CommonTable
        :list="list"
        :list-query="listQuery"
        :field-conf="field_conf"
        :total="total"
        :list-loading="listLoading"
        style="padding-top: 10px"
        height="72vh"
        @refresh="getList"
      />
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import {
  GetBaseDataByCodetype,
  GetBrandList
} from '@/api/common'
import {
  GetCfdaDetailList,
  ExportCfdaDetailList
} from '@/api/CFDAManagement'
import { exportBlob } from '@/utils/index'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'CompensationOrderList',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      listQuery: {
        page_size: 50,
        page_no: 1
      },
      time_data: '',
      approvalStatusList: [],
      brandList: [],
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      exportFlag: false
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
    this.getInfo()
    this.handleFilter()
  },
  mounted() {
    // 页面进入时加载内容时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    exportBlob,
    // 方法
    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },
    changeTime() {
      this.$set(this.listQuery, 'approval_expired_date_from', (this.time_data && this.time_data[0]) || '')
      this.$set(this.listQuery, 'approval_expired_date_to', (this.time_data && this.time_data[1]) || '')
      // this.handleFilter();
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    getList() {
      this.listLoading = true
      GetCfdaDetailList(this.listQuery).then(res => {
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
    async getInfo() {
      await this.handleGetBaseDataByCodetype('cfda_approval_status', 'approvalStatusList')
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 导出
    handleExport() {
      this.exportFlag = true
      ExportCfdaDetailList(this.listQuery).then((res) => {
        this.exportFlag = false
        this.exportBlob(res)
      })
    }
  }
}
</script>
<style scoped lang='scss'>
.margin_container{
  margin-top: 10px;
}
</style>
