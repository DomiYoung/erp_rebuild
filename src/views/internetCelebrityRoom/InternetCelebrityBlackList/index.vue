<template>
  <!-- 红人黑名单 -->
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="false"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.sex"
            clearable
            filterable
            placeholder="请选择性别"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['sex']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.platform_code"
            clearable
            filterable
            placeholder="请选择平台"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['cele_plateform_code']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.type"
            clearable
            filterable
            placeholder="请选择类型"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['celebrity_worked_before']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.label_list"
            clearable
            filterable
            multiple
            placeholder="请选择标签"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in labelList"
              :key="item.key"
              :label="item.value"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.nick_name"
            clearable
            placeholder="请输入红人昵称"
            style="width: 140px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" style="margin-left:10px">
          <el-button
            v-waves
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <el-button
            v-waves
            v-if="
              checkPermissionByMeta(
                'moveOut',
                this.$route.meta.page_functions
              ) == '9'
            "
            :disabled="multipleSelection.length < 1"
            class="filter-item"
            type="primary"
            @click="moveOutBlacklist(multipleSelection, 0)"
          >移出黑名单</el-button
          >
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      ref="table"
      :list="list"
      :list-query="listQuery"
      :total="total"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :selection="true"
      :height="tableHeight + 'px'"
      @handleSelectionChangeAll="handleSelectionChangeAll"
      @getSelectionData="getSelectionData"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="link_url" slot-scope="slotProps">
        <el-link
          v-if="slotProps.row.link_url"
          :href="slotProps.row.link_url"
          type="primary"
          target="_blank"
        >点击打开</el-link
        >
      </template>
      <template slot="nick_name" slot-scope="slotProps">
        <span class="cp spantext" @click="handleOpenDetail(slotProps.row)">{{
          slotProps.row.nick_name
        }}</span>
      </template>
      <template slot="fans_num" slot-scope="slotProps">
        <span
          v-if="slotProps.row.fans_num"
        >{{ slotProps.row.fans_num / 10000 }}w</span
        >
        <span v-else>-</span>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="
            checkPermissionByMeta('moveOut', this.$route.meta.page_functions) ==
              '9'
          "
          size="mini"
          icon="el-icon-video-pause"
          @click.native="moveOutBlacklist(activeTableRow, 1)"
        >
          <span>移出黑名单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import {
  GetCelebrityBlackList,
  RemoveCelebrityBlackList,
  GetAllInfoLabel
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'InternetCelebrityBlackList',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable
  },
  directives: {
    waves
  },
  mixins: [resizableTableMixin],
  props: {},
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: false, // 加载loading
      baseInfo: [],
      listQuery: {
        page_size: 50,
        page_no: 1
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      labelList: []
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.getList()
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    /**
     * @description: 清空查询条件
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.handleFilter()
    },
    /**
     * @description: 获取列表
     * @param {*}
     * @return {*}
     */
    getList(data = {}) {
      const { tableListQuery = {}} = data
      this.listLoading = true
      const listQuery = Object.assign({}, this.listQuery)
      if (this.listQuery.label_list) {
        listQuery.label_list = this.listQuery.label_list.join(',')
      }
      GetCelebrityBlackList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.total = response.data.res_content.total_count
          this.fieldConf = response.data.res_content.field_conf
          if (this.$refs.table) {
            this.$refs.table.bodyWrapper.scrollTop = 0
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      await GetBaseData({
        codetypes:
          'cele_plateform_code,sex,celebrity_worked_before,celebrity_cooperation_type,celebrity_quality'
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
      await GetAllInfoLabel().then(response => {
        if (response.data.res_status_code == 0) {
          this.labelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },
    // 移出黑名单
    moveOutBlacklist(data, type) {
      let id
      if (type == 0) {
        id = data.map(item => item.id)
        id = id.join(',')
      } else if (type == 1) {
        id = data.id
      }
      RemoveCelebrityBlackList({
        id: id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message.success('移出成功')
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleSelectionChangeAll(data) {
      data && this.callbackData(data)
    },
    /**
     * @description: 获取子组件多选确定后的值
     * @param {*} data
     * @return {*}
     */
    getSelectionData(data) {
      data && this.callbackData(data)
    },
    /**
     * @description: 返回数据处理
     * @param {*}
     * @return {*}
     */
    callbackData(data) {
      let cpData = [] // 子组件返回数据
      cpData = deepClone(data)
      this.multipleSelection = []
      this.multipleSelection.push(...cpData)
    },
    // 详情
    handleOpenDetail(row) {
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityBlackList'
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.spantext {
  color: #027db4;
}
</style>
