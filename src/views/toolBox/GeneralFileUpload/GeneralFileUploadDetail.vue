<!-- 通用文件上传明细 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item">
        <div slot="searchHeader">
          <el-select v-trim v-model="listQuery.check_status" class="filter-item" placeholder="校验状态" style="width: 150px" clearable>
            <el-option v-for="item in baseInfo.GeneralUploadCheckStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.deal_status" class="filter-item" filterable clearable placeholder="处理状态" style="width: 150px">
            <el-option v-for="item in baseInfo.GeneralUploadDealDetailStatus" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <span class="filter-item">
              <tag v-if="deal_status" :scene="deal_status_style"> {{ deal_status_name }}</tag>
              <span v-if="deal_status ==50">{{ error_message }}</span>
            </span>
            <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="handleFilter"/>
            <el-button
              v-waves
              :disabled="deal_status == 40 || deal_status == 20 || deal_status == 10"
              :loading="loading"
              class="filter-item primary-btn"
              icon="el-icon-brush"
              type="primary"
              @click="changeStatus"
            >
              处理
            </el-button>
          </div>
        </div>
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px"/>
        </div>
      </AdvancedSearch>
    </div>
    <div v-if="fileConfigList.length>1">
      <el-tabs v-model="activeName" @tab-click="handleTabClick">
        <el-tab-pane v-for="(item,index) in fileConfigList" :key="index" :label="item.file_name" :name="item.detail_config_id.toString()" />
      </el-tabs>
    </div>

    <el-table
      v-loading="listLoading"
      ref="table"
      :key="tableKey"
      :data="list"
      :height="tableHeight"
      class="tableStyle2"
      stripe
      style="width: 100%"
      border
      fit
      highlight-current-row
      header-cell-class-name="headerstyle2"
      @cell-click="celledit"
      @row-contextmenu="openMenu"
    >
      <template v-for="(item, index) in column_list">
        <el-table-column v-if="item.column_name == 'deal_status_name'" :key="index" :sortable="false" :prop="item.column_name" label="处理状态" width="80" fixed="right">
          <template slot-scope="scope">
            <el-tooltip v-if="scope.row['error_message'].value" :content="scope.row['error_message'].value" :open-delay="300" class="item" effect="light" placement="top-start">
              <span>{{ scope.row[scope.column.property].value }}</span>
            </el-tooltip>
            <span v-else>{{ scope.row[scope.column.property].value }}</span>
          </template>
        </el-table-column>
        <el-table-column v-else :label="item.column_name" :key="index" :sortable="true" :prop="item.column_name">
          <template slot-scope="scope">
            <el-tooltip :content="scope.row.hint_message.value" :open-delay="300" class="item" effect="light" placement="top-start">
              <i v-if="index === 0 && scope.row.check_status.value == 0" class="el-icon-error" style="color: red; font-size: 20px; float: left;cursor:pointer;" ></i>
            </el-tooltip>
            <span v-if="!scope.row[scope.column.property].edit">{{ scope.row[scope.column.property].value }}</span>

            <!-- 文字类型 -->
            <el-input
              v-trim
              v-if="scope.row[scope.column.property].edit && item.column_type === 0"
              :ref="item.column_name"
              v-model="scope.row[scope.column.property].value"
              style="width: 90%; float: left"
              @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
              @keyup.enter.native="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
            />
            <!-- 日期类型 -->
            <el-date-picker
              v-trim
              v-if="scope.row[scope.column.property].edit && item.column_type === 1"
              :ref="item.column_name"
              v-model="scope.row[scope.column.property].value"
              value-format="yyyy-MM-dd"
              style="width: 90%; float: left"
              type="date"
              placeholder="选择日期"
              @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
              @keyup.enter.native="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
            />
            <!-- 整数 -->
            <el-input
              v-trim
              v-if="scope.row[scope.column.property].edit && item.column_type === 2"
              :ref="item.column_name"
              v-model="scope.row[scope.column.property].value"
              oninput="value=value.replace(/\D/g,'')"
              style="width: 90%; float: left"
              @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
              @keyup.enter.native="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
            />
            <!-- 小数 -->
            <el-input
              v-trim
              v-if="scope.row[scope.column.property].edit && item.column_type === 3"
              :ref="item.column_name"
              v-model="scope.row[scope.column.property].value"
              oninput="value=value.replace(/[^0-9.]/g,'')"
              style="width: 90%; float: left"
              @blur="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
              @keyup.enter.native="handleBlur(scope.row, scope.row[scope.column.property].value, item.column_name)"
            />
          </template>
        </el-table-column>
      </template>
    </el-table>
    <pagination v-show="total > 0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import { GetBaseData } from '@/api/common'
import Contextmenu from '@/components/Contextmenu'
import waves from '@/directive/waves' // Waves directive
import {
  GetMultiFileInfoList,
  GetFileInfoDetailPageList,
  UpdateRowInfo,
  DeleteRowInfo,
  changeStatus // 修改处理状态
} from '@/api/toolBox/generalFileUploadDetail'
import {
  GetGeneralUploadFileInfoPageList
} from '@/api/toolBox/GeneralFileUpload'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import AdvancedSearch from '@/components/AdvancedSearch'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'GeneralFileUploadDetail',
  components: {
    // 组件的引用
    Pagination,
    Contextmenu,
    AdvancedSearch
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  data() {
    return {
      listQuery: {
        check_status: '',
        deal_status: null,
        id: 1,
        page_size: 50,
        page_no: 1
      },
      tableKey: 0,
      total: 0,
      listLoading: false,
      list: [],
      column_list: [],
      beforeData: null,
      afterData: null,
      // 处理状态
      deal_status: null,
      deal_status_style: null,
      deal_status_name: null,
      error_message: '',
      loading: false,
      baseInfo: {},
      detail_id: this.$route.query.id,
      config_id: this.$route.query.config_id,
      fileConfigList: [],
      activeName: ''
    }
  },
  mounted() {
    this.listQuery.id = this.detail_id
    this.getInfo()
    this.getTabConfigList()
    // 页面进入时加载内容时干些事情
  },
  methods: {
    /**
     * @description: 获取下拉数据源
     * @param {*}
     * @return {*}
     */
    getInfo() {
      GetBaseData({
        codetypes:
          'GeneralUploadDealDetailStatus,GeneralUploadCheckStatus'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 查询列表
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },

    /**
     * @description: 获取多模板tab列表
     * @param {*}
     * @return {*}
     */
    getTabConfigList() {
      GetMultiFileInfoList({ config_id: this.config_id }).then(res => {
        if (res.data.res_status_code === '0') {
          console.log('res.data', res.data.res_content)
          const { res_content } = res.data
          if (res_content && res_content.length > 1) {
            const regex = /\.xlsx\b/
            res.data.res_content.forEach(item => {
              item.label = regex.test(item.file_name)
              item.name = item.detail_config_id.toString()
            })
            this.$set(this, 'fileConfigList', res.data.res_content || [])
            const { name } = this.fileConfigList[0]
            this.activeName = name
            this.listQuery.detail_config_id = this.activeName
          }
          this.getList()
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
     * @description: tab切换事件
     * @param {*}
     * @return {*}
     */
    handleTabClick(tab) {
      console.log('tab', tab)
      this.listQuery.detail_config_id = Number(tab.name)
      this.getList()
    },

    /**
     * @description: 获取列表数据
     * @param {*}
     * @return {*}
     */
    getList() {
      GetFileInfoDetailPageList(this.listQuery).then(response => {
        if (response.data.res_status_code === '0') {
          this.column_list = response.data.res_content.column_list
          this.column_list.push({ column_name: 'deal_status_name' })
          this.list = response.data.res_content.data.data_list
          this.list.forEach(item => {
            if (item.deal_status != 20) {
              for (const key in item) {
                item[key] = {
                  value: item[key],
                  edit: false,
                  // 可以编辑
                  canEdit: true
                }
              }
            } else {
              for (const key in item) {
                item[key] = {
                  value: item[key],
                  edit: false,
                  // 不能编辑
                  canEdit: false
                }
              }
            }
          })
          this.total = response.data.res_content.data.total_count
          this.$nextTick(() => {
            this.$refs['table'].doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 查询主表状态
      GetGeneralUploadFileInfoPageList({ id: this.detail_id, config_id: this.config_id }).then(res => {
        if (res.data.res_status_code === '0') {
          const { deal_status, deal_status_name, deal_status_style, error_message } = res.data.res_content.data_list[0]
          this.$set(this, 'deal_status', deal_status)
          this.$set(this, 'deal_status_name', deal_status_name)
          this.$set(this, 'deal_status_style', deal_status_style)
          this.$set(this, 'error_message', error_message)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 修改处理状态
    changeStatus() {
      const params = {
        record_id: this.$route.query.id
      }
      this.loading = true
      changeStatus(params).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.deal_status = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleBlur(row, price, price_type) {
      this.afterData = price
      this.params = {}
      for (const key in row) {
        row[key].edit = false
        this.params[key] = row[key].value
      }
      if (this.afterData == this.beforeData) return false
      UpdateRowInfo(this.params).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '修改成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          this.getList()
        }
      })
    },

    // 方法
    celledit(row, column, cell, event) {
      var obj = this.column_list.find(m => m.column_name == column.property)
      // 在日期格式下判断当前状态是否是日期格式，如果不是就置为空
      if (obj.column_type === 1) {
        if (isNaN(row[column.property].value) && !isNaN(Date.parse(row[column.property].value))) {
          console.log('data是日期格式！')
        } else {
          row[column.property].value = ''
        }
      }

      this.beforeData = row[column.property].value
      if (row[column.property].canEdit) {
        row[column.property].edit = true
        setTimeout(() => {
          if (this.$refs[column.property] instanceof Array) {
            this.$refs[column.property].forEach(item => {
              item.focus()
            })
          } else {
            if (this.$refs[column.property]) this.$refs[column.property].focus()
          }
        }, 20)
      }
    },

    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    // 右键删除
    handleDelete(row) {
      console.log(row)
      DeleteRowInfo({ id: row.id.value }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '删除成功'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    }
  }
}
</script>

</style>
