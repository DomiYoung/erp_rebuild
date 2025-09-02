<template>
  <!-- 收货地址智能解析 -->
  <div class="app-container padding-10-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more = "false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-date-picker
            v-model="listQuery.StartTime"
            value-format="yyyy-MM-dd 00:00:00"
            style="width: 200px;vertical-align: middle;"
            type="date"
            class="filter-item"
            placeholder="创建开始时间"
            @keyup.enter.native="handleFilter"
          />
          <el-date-picker
            v-model="listQuery.EndTime"
            value-format="yyyy-MM-dd 23:59:59"
            style="width: 200px;vertical-align: middle;"
            type="date"
            class="filter-item"
            placeholder="创建结束时间"
            @keyup.enter.native="handleFilter"
          />
          <el-input v-trim v-model="listQuery.Creator" placeholder="创建人" clearable filterable class="filter-item" style="width: 200px" @keyup.enter.native="handleFilter" />
          <el-select v-model="listQuery.Status" clearable class="filter-item" placeholder="处理状态" filterable @keyup.enter.native="handleFilter">
            <el-option v-for="item in baseInfo.SmartAddressStatus" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button v-waves class="filter-item" style="margin-left: 5px" type="primary" icon="el-icon-search" @click="handleFilter" />
          <el-button v-waves icon="el-icon-upload" class="filter-item" type="primary" @click="handleUpload()">上传文件</el-button>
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
        style="padding-top: 10px"
        height="72vh"
        @rightMenuOperation="rightMenuOperation"
        @refresh="getList"
      />
      <UploadTemplate ref="uploadTemplate" :max-files="1" template-code="addressParserId" @submitFile="submitFile"/>
      <Contextmenu ref="menu">
        <div slot="menuList">
          <el-dropdown-item v-if="+activeTableRow.status !== 0" size="mini" icon="el-icon-edit" @click.native="handleOpenDetail(activeTableRow)">
            <span>查看</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="+activeTableRow.status !== 0" size="mini" icon="el-icon-download" @click.native="handleExport(activeTableRow)">
            <span>导出明细</span>
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
  </div>
</template>

<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import CommonTable from '@/components/CommonTable'
import Apis from '@/api/commonPage/commonList.js'
import AddressParserApi from '@/api/toolBox/addressParser'
import UploadTemplate from '@/components/UploadTemplate'
import { GetBaseData } from '@/api/common'
import { exportBlob, parseTime } from '@/utils/index'

import waves from '@/directive/waves' // Waves directive
import Contextmenu from '@/components/Contextmenu'
export default {
  name: 'AddressParser',
  components: {
    // 组件的引用
    AdvancedSearch,
    CommonTable,
    UploadTemplate,
    Contextmenu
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
        page_no: 1,
        StartTime: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d} 00:00:00'),
        EndTime: parseTime(new Date(new Date().getTime()), '{y}-{m}-{d} 23:59:59')
      },
      list: [],
      total: 0,
      field_conf: {},
      listLoading: false,
      loading: false,
      exportFlag: false,
      baseInfo: {},
      uploadFormdata: {
        FilePath: ''
      },
      activeTableRow: {}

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
    this.handleFilter()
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
    exportBlob,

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
        DocModel: 'SmartAddress',
        queryName: 'GetSmartAddressList',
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

    clearQuery() {
      this.$refs['searchForm'].resetFields()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} query
     * @return {*}
     */

    getInfo() {
      GetBaseData({ codetypes: 'SmartAddressStatus' }).then(response => {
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
     * @description: 导入弹框
     * @param {*}
     * @return {*}
     */
    handleUpload() {
      this.uploadFormdata.FilePath = ''
      this.$refs.uploadTemplate.handleOpen()
    },

    /**
     * @description: 确认上传文件
     * @param {*}
     * @return {*}
     */
    submitFile(path) {
      this.uploadFormdata.filePath = path
      AddressParserApi.ImportFile(this.uploadFormdata).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '导入成功'
          })
          this.$refs.uploadTemplate.handleClose()
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
        .catch(res => {
        })
        .finally(() => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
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
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      this.$router.push({
        path: '/toolBox/AddressParser/detail',
        query: {
          id: obj.id,
          t: +new Date(),
          type: 3, // 1 新增 2 修改 3 查看
          parent_t: this.$route.query.t,
          backPath: '/toolBox/addressParser'
        }
      })
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport(row) {
      const params = {
        DocModel: 'SmartAddress',
        queryName: 'GetSmartAddressDetailList',
        Query: {
          MasterId: row.id
        }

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
    }

  }
}
</script>
