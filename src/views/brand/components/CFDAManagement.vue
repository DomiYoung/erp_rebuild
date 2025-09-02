<template>
  <div class="sample-order-settlement-container">
    <div class="filter-container margin_container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-input v-trim v-model="listQuery.approval_no" placeholder="批准文号" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-model="time_data"
            :unlink-panels="false"
            type="daterange"
            size="mini"
            value-format="yyyy-MM-dd"
            format="yyyy-MM-dd"
            style="width: 30  0px; vertical-align: middle; margin-bottom: 10px"
            range-separator="-"
            start-placeholder="起始(到期时间)"
            end-placeholder="终止(到期时间)"
            @keyup.enter.native="handleFilter"
            @change="changeTime"
          />
          <el-select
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
          <el-input v-trim v-model="listQuery.update_user_name" placeholder="CFDA更新人" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.wdt_spec_no" placeholder="sku编码" clearable filterable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        </div>

        <div slot="searchButton" class="searchButton">
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
          <span class="filter-item hasIcon-btn">
            <el-button v-waves round type="primary" @click="handleAdd()">新增</el-button>
            <el-button v-waves :loading="exportFlag" round icon="el-icon-download" @click="handleExport">导出</el-button>
            <el-button v-waves round type="primary" @click="handleBatchImport()">导入CFDA批准文号</el-button>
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
        @rightMenuOperation="rightMenuOperation"

        @refresh="getList"
      >
        <template slot="file_url" slot-scope="scope">
          <img :src="scope.row.file_url" style="width:100px;"/>
        </template>
      </CommonTable>
      <Contextmenu ref="menu" :offset-y="80">
        <div slot="menuList">
          <el-dropdown-item
            size="mini"
            icon="el-icon-edit-outline"
            @click.native="handleEdit(row)"
          >
            <span>修改</span>
          </el-dropdown-item>
          <el-dropdown-item
            v-if="row.is_delete === 1"
            size="mini"
            icon="el-icon-delete"
            @click.native="handleDelete(row)"
          >
            <span>删除</span>
          </el-dropdown-item>

          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenLog(row)">
            <Log
              :is-custom="isCustom"
              :is-low-code-tablelist="isCustom"
              :is-low-code-type="true"
              :custom-data="logData"
              show-type="text"
              title="操作日志" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
      <UploadTemplateDetail
        ref="uploadTemplateDetail"
        :max-files="1"
        temp_code ="CfdaProductInfo"
        @submitFile="submitApply"
      />
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import { GetBaseDataByCodetype } from '@/api/common'
import Contextmenu from '@/components/Contextmenu'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import Log from '@/components/Log'
import {
  GetCfdaInfoList,
  ExportCfdaInfoList,
  DeletedCfdaInfoById
} from '@/api/CFDAManagement'
import waves from '@/directive/waves' // Waves directive
import { exportBlob } from '@/utils'
export default {
  name: 'CFDAManagement',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    Contextmenu,
    Log,
    UploadTemplateDetail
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
      logData: {},
      isCustom: true,
      time_data: '',
      list: [],
      total: 0,
      row: {},
      field_conf: {},
      listLoading: false,
      approvalStatusList: [],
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
    // 右键点击打开菜单
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.row = row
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
    // 打开操作日志
    handleOpenLog(row) {
      this.logData = {
        listQuery: {
          key: row.id,
          table: 'cfda_product_tbl',
          serviceCode: 'erp'
        }
      }
    },
    handleBatchImport() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },

    submitApply() {
      // this.$refs['commonList'].handleFilter({
      //   // goods_name: '111'
      // })
    },
    handleEdit(row) {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: 'CFDAManaDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          id: row.id,
          parent_t: this.$route.query.t,
          backUrl: 'cfdaList'

        }
      })
    },
    getList() {
      this.listLoading = true
      GetCfdaInfoList(this.listQuery).then(res => {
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
     *  页面路由跳转
     */
    handleAdd() {
      this.$router.push({
        path: 'CFDAManaDetail',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          parent_t: this.$route.query.t,
          backUrl: 'cfdaList',
          activeName: 'CFDAManagement'
        }
      })
    },

    async getInfo() {
      await this.handleGetBaseDataByCodetype('cfda_approval_status', 'approvalStatusList')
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

    /**
     * @description: 删除
     * @param {*}
     * @return {*}
     */
    handleDelete(row) {
      this.$confirm('确定删除该条数据吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          DeletedCfdaInfoById({ id: row.id }).then(res => {
            if (res.data.res_status_code == 0) {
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
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消删除'
          })
        })
    },

    // 导出
    handleExport() {
      this.exportFlag = true
      ExportCfdaInfoList(this.listQuery).then((res) => {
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
