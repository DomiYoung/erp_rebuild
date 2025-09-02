<template>
  <!-- 红人库 -->
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        :is-show-more="true"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.platform_code"
            clearable
            filterable
            placeholder="平台"
            style="width: 120px;"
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
          <el-input
            v-trim
            v-model="listQuery.fans_lower_limit"
            placeholder="粉丝数下限"
            clearable
            filterable
            style="width: 110px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <span class="separator">-</span>
          <el-input
            v-trim
            v-model="listQuery.fans_upper_limit"
            placeholder="粉丝数上限"
            clearable
            filterable
            style="width: 110px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-select
            v-trim
            v-model="listQuery.level"
            clearable
            filterable
            placeholder="阶级"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['platform_level']"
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
            placeholder="类型"
            style="width: 90px;"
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
          <div style="width: 150px;" class="filter-item filter-input-item">
            <el-input v-trim v-model="listQuery.work_times" placeholder="合作次数" class="input-with-select" clearable @keyup.enter.native="handleFilter">
              <el-select v-trim slot="prepend" v-model="listQuery.work_times_operator" placeholder="请选择">
                <el-option label=">" value=">"/>
                <el-option label="<" value="<"/>
                <el-option label="=" value="="/>
              </el-select>
            </el-input>
          </div>
          <el-select
            v-trim
            v-model="listQuery.quality"
            clearable
            filterable
            placeholder="合作质量"
            style="width: 90px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['celebrity_quality']"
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
            placeholder="标签"
            style="width: 110px;"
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
          <el-select
            v-trim
            v-model="listQuery.sex"
            clearable
            filterable
            placeholder="性别"
            style="width: 80px;"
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
          <el-input
            v-trim
            v-model="listQuery.nick_name"
            clearable
            placeholder="红人昵称"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.id"
            clearable
            placeholder="红人系统编号"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <el-button
            v-waves
            class="filter-item primary-btn"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter"
          />
          <div>
            <el-button
              v-waves
              class="filter-item primary-btn"
              round
              type="primary"
              @click="handleCreate"
            >新增红人</el-button
            >
            <el-button
              v-waves
              v-if="
                checkPermissionByMeta(
                  'delete',
                  this.$route.meta.page_functions
                ) == '9'
              "
              :disabled="multipleSelection.length === '0'"
              class="filter-item primary-btn"
              round
              type="primary"
              @click="handleDelete(0, multipleSelection)"
            >删除红人</el-button
            >
            <el-button
              v-waves
              v-if="
                checkPermissionByMeta('merge', this.$route.meta.page_functions) ==
                  '9'
              "
              :disabled="multipleSelection.length != 2"
              class="filter-item primary-btn"
              round
              type="primary"
              @click="handleMerge"
            >合并红人</el-button
            >
            <el-button
              v-waves
              v-if="
                checkPermissionByMeta(
                  'blackList',
                  this.$route.meta.page_functions
                ) == '9'
              "
              :disabled="multipleSelection.length < 1"
              class="filter-item primary-btn"
              round
              type="primary"
              @click="moveToBlacklist(multipleSelection, 0)"
            >移入黑名单</el-button
            >
          </div>
        </div>
        <div slot="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="红人所属" prop="is_inside">
                  <el-select v-trim v-model="listQuery.is_inside" placeholder="红人所属" class="w100" clearable filterable @keyup.enter.native="handleFilter" >
                    <el-option
                      v-for="item in baseInfo['celebrity_is_inside']"
                      :key="item.value"
                      :label="item.name"
                      :value="item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="签约公司" prop="company_id">
                  <el-select
                    v-trim
                    v-model="listQuery.company_id"
                    clearable
                    filterable
                    placeholder="请选择签约公司"
                    class="w100"
                  >
                    <el-option
                      v-for="item in companyList"
                      :key="item.id"
                      :label="item.company_name"
                      :value="item.id"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="平台昵称" prop="platform_nickname">
                  <el-input
                    v-trim
                    v-model="listQuery.platform_nickname"
                    placeholder="平台昵称"
                    clearable
                    filterable
                    style="width: 100%;"
                    class="filter-item"
                    @keyup.enter.native="handleFilter"
                  />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>

    <CommonTable
      ref="CommonTable"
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
      <template slot="fans_num" slot-scope="slotProps">
        <span
          v-if="slotProps.row.fans_num"
        >{{ amountFormat(slotProps.row.fans_num / 10000) }}w</span
        >
        <span v-else>-</span>
      </template>
      <template slot="actual_fans_num" slot-scope="slotProps">
        <span
          v-if="slotProps.row.actual_fans_num"
        >{{ amountFormat(slotProps.row.actual_fans_num / 10000) }}w</span
        >
        <span v-else>-</span>
      </template>
      <template slot="nick_name" slot-scope="slotProps">
        <span class="cp spantext" @click="handleOpenDetail(slotProps.row)">{{
          slotProps.row.nick_name
        }}</span>
      </template>
      <template slot="label_list" slot-scope="slotProps">
        <tag
          v-for="v in slotProps.row['label_list']"
          :key="v.label_id"
          :style-options="{
            'border-color': v.label_colour,
            color: v.label_colour,
            'background-color': '#fff'
          }"
        >
          {{ v.label_name }}
        </tag>
      </template>
    </CommonTable>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit"
          @click.native="handleEdit(activeTableRow)"
        >
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="
            checkPermissionByMeta('delete', this.$route.meta.page_functions) ==
              '9'
          "
          size="mini"
          icon="el-icon-delete"
          @click.native="handleDelete(1, activeTableRow)"
        >
          <span>删除</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-video-play"
          @click.native="setLabel(activeTableRow)"
        >
          <span>设置标签</span>
        </el-dropdown-item>
        <el-dropdown-item
          v-if="
            checkPermissionByMeta(
              'blackList',
              this.$route.meta.page_functions
            ) == '9'
          "
          size="mini"
          icon="el-icon-video-pause"
          @click.native="moveToBlacklist(activeTableRow, 1)"
        >
          <span>移入黑名单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 新增红人 -->
    <SetUpInternetCelebrity
      ref="SetUpInternetCelebrity"
      :title="title"
      :title-name="titleName"
      :row-data="redInfo"
      @handleSuccess="getList"
    />
    <!-- 合并红人 -->
    <MergeInternetCelebrity
      ref="MergeInternetCelebrity"
      :list="multipleSelection"
      @mergeSuccess="getList"
    />
    <!-- 设置标签 -->
    <SetLabel
      ref="SetLabel"
      :type="1"
      :obj-data="activeTableRow"
      @setTag="getList"
    />
  </div>
</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { GetBaseData } from '@/api/common'
import {
  GetCelebrityLibraryList,
  AddCelebrityBlackList,
  GetAllInfoLabel,
  DeleteCelebrityLibraryInfo,
  GetCelebCompanyList
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import waves from '@/directive/waves' // Waves directive
import { amountFormat, deepClone } from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import SetUpInternetCelebrity from '../components/SetUpInternetCelebrity'
import MergeInternetCelebrity from './components/MergeInternetCelebrity'
import SetLabel from '../components/SetLabel'
export default {
  name: 'InternetCelebrityLibrary',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    SetUpInternetCelebrity,
    MergeInternetCelebrity,
    SetLabel
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      tableKey: 0,
      total: 0,
      tableHeight: 0, // 初始高度
      listLoading: false, // 加载loading
      baseInfo: [],
      listQuery: {
        page_size: 50,
        page_no: 1,
        work_times_operator: '>',
        is_inside: '-1',
        company_id: -1,
        platform_nickname: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      fieldConf: {},
      slotProps: {}, // commonTable点击右键回传的当前条对应的所有数据
      multipleSelection: [],
      title: 0,
      titleName: '新增红人',
      labelList: [],
      redInfo: {},
      companyList: []
    }
  },
  computed: {},
  watch: {},
  created() {
    this.getInfo()
    this.getList()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  methods: {
    deepClone,
    amountFormat,
    checkPermissionByMeta,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.CommonTable.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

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
      GetCelebrityLibraryList({
        ...listQuery,
        ...tableListQuery
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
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
          'cele_plateform_code,sex,celebrity_worked_before,celebrity_cooperation_type,celebrity_quality,platform_level,celebrity_is_inside'
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 标签;
      await GetAllInfoLabel().then(response => {
        if (response.data.res_status_code === '0') {
          this.labelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 签约公司
      await GetCelebCompanyList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.companyList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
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

    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      // this.$refs.table.setCurrentRow(row); // 选中当前行
      this.activeTableRow = row
    },

    changeType(row) {
      const returnVal = []
      this.baseInfo.cShop_export_effect_type &&
        this.baseInfo.cShop_export_effect_type.forEach(element => {
          if (element.value === row.is_nearest) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    // 新增红人
    handleCreate() {
      this.title = 0
      this.titleName = '新增红人'
      this.$refs.SetUpInternetCelebrity.handleDiaOpen()
    },
    handleEdit(row) {
      this.resetFormdata(row)
      this.redInfo = Object.assign({}, row)
      this.title = 1
      this.titleName = '编辑红人'
      this.$refs.SetUpInternetCelebrity.handleDiaOpen()
    },
    resetFormdata(object) {
      for (const key in object) {
        const element = object[key]
        if (!element) {
          object[key] = null
        }
        if (key === 'sex' && !element) {
          object[key] = '0'
        }
      }
    },
    // 删除红人
    handleDelete(type, data) {
      let id
      if (type === 0) {
        id = data.map(item => item.id)
        id = id.join(',')
      } else if (type === 1) {
        id = data.id
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteCelebrityLibraryInfo({ ids: id }).then(response => {
          if (response.data.res_status_code === '0') {
            this.$message.success('删除成功')
            this.getList()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    // 合并红人
    handleMerge() {
      this.$refs.MergeInternetCelebrity.handleDiaOpen()
    },
    // 设置标签
    setLabel(row) {
      if (this.$refs.SetLabel) {
        this.$refs.SetLabel.handleDiaOpen()
      }
    },
    // 移入黑名单
    moveToBlacklist(data, type) {
      let id
      if (type === 0) {
        id = data.map(item => item.id)
        id = id.join(',')
      } else if (type === 1) {
        id = data.id
      }
      this.$prompt('移入原因', '移入黑名单', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        inputType: 'textarea'
      })
        .then(({ value }) => {
          AddCelebrityBlackList({
            id: id,
            reason: value
          }).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message.success('移入成功')
              // this.$refs.CommonTable.tableclearSelection();
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消'
          })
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
          backUrl: 'internetCelebrityLibrary'
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.mr10 {
  margin-right: 5px;
}
.separator {
  display: inline-block;
  height: 100%;
  padding: 0 5px;
  margin: 0;
  text-align: center;
  line-height: 28px;
  font-size: 14px;
  color: #303133;
  vertical-align: top;
}
.spantext {
  color: #027db4;
}
.filter-input-item {
  /deep/.el-select .el-input {
    width: 55px;
  }
  /deep/.input-with-select .el-input-group__prepend {
    background-color: #fff;
  }
}
</style>
