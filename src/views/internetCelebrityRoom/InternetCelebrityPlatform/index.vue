<!-- 红人平台 -->
<template>
  <div class="app-container padding-tabs">
    <div class="filter-container">
      <AdvancedSearch
        ref="advancedSearch"
        class="filter-item"
        @clearQuery="clearQuery"
      >
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.platform_type"
            clearable
            filterable
            placeholder="请选择平台"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in platformList"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.level"
            clearable
            filterable
            placeholder="请选择阶级"
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in platformLevelList"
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
            style="width: 120px;"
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
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.platform_nick"
            placeholder="平台昵称"
            clearable
            filterable
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.platform_code"
            placeholder="红人平台ID"
            clearable
            filterable
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.celebrity_id"
            placeholder="红人系统编号"
            clearable
            filterable
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-input
            v-trim
            v-model="listQuery.celebrity_nick"
            placeholder="红人昵称"
            clearable
            filterable
            style="width: 120px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
          <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="自动获取" style="width: 120px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
          <el-select v-trim v-model="listQuery.stop_reason" clearable filterable placeholder="停止获取原因" style="width: 120px;" class="filter-item">
            <el-option v-for="item in reasonList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button
              icon="el-icon-search"
              class="filter-item"
              type="primary"
              @click="handleFilter"
            />
            <el-button
              class="filter-item"
              icon="el-icon-plus"
              type="primary"
              @click="handleCreate"
            >新增平台</el-button
            >
            <el-button
              v-if="
                checkPermissionByMeta(
                  'levelConf',
                  this.$route.meta.page_functions
                ) == '9'
              "
              class="filter-item"
              icon="el-icon-s-tools"
              type="primary"
              @click="handleLevelConf"
            >阶级配置</el-button
            >
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="是否入驻平台" prop="is_stay_platform">
                  <el-select v-trim v-model="listQuery.is_stay_platform" class="w100" clearable placeholder="请选择" filterable @keyup.enter.native="handleFilter">
                    <el-option
                      v-for="item in baseInfo.common_bool"
                      :key="item.value"
                      :label="item.name"
                      :value="+item.value"
                    />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="获取备注" prop="pull_remark">
                  <el-input v-trim v-model="listQuery.pull_remark" placeholder="请填写" clearable filterable @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="table"
      :list="list"
      :total="total"
      :field-conf="field_conf"
      :list-loading="listLoading"
      :list-query="listQuery"
      :height="tableHeight"
      @refresh="getList"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="nick_name" slot-scope="slotProps">
        <span class="cp back_url_color" @click="handleView(slotProps.row)">{{
          slotProps.row.nick_name
        }}</span>
      </template>
      <template slot="celebrity_name" slot-scope="slotProps">
        <span
          class="cp back_url_color"
          @click="handleOpenDetail(slotProps.row)"
        >{{ slotProps.row.celebrity_name }}</span
        >
      </template>
      <template slot="link_url" slot-scope="slotProps">
        <el-link
          v-if="slotProps.row.link_url"
          :href="slotProps.row.link_url"
          class="lh-color"
          type="primary"
          target="_blank"
        >点击打开</el-link
        >
        <span v-else>-</span>
      </template>
      <template slot="stay_platform_link" slot-scope="slotProps">
        <el-link
          v-if="slotProps.row.stay_platform_link"
          :href="slotProps.row.stay_platform_link"
          class="lh-color"
          type="primary"
          target="_blank"
        >点击打开</el-link
        >
        <span v-else>-</span>
      </template>
      <template slot="fans_num" slot-scope="slotProps">
        <span v-if="slotProps.row.fans_num < 10000">{{
          slotProps.row.fans_num
        }}</span>
        <span v-else>{{ amountFormat(slotProps.row.fans_num / 10000) }}w</span>
      </template>
      <template slot="actual_fans_num" slot-scope="slotProps">
        <span v-if="slotProps.row.actual_fans_num < 10000">{{
          slotProps.row.actual_fans_num
        }}</span>
        <span
          v-else
        >{{ amountFormat(slotProps.row.actual_fans_num / 10000) }}w</span
        >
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
      </div>
    </Contextmenu>
    <InternetCelebrityPlatformCreate
      ref="InternetCelebrityPlatformCreate"
      :action-type="actionType"
      :platform_id="platform_id"
      @getList="getList"
    />
    <InternetCelebrityLevelConf
      ref="InternetCelebrityLevelConf"
      @getList="getList"
    />
  </div>
</template>
<script>
import { GetCelebrityPlatformList } from '@/api/internetCelebrityRoom/internetCelebrityPlatform'
import { GetBaseDataByCodetype, GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import InternetCelebrityPlatformCreate from './components/InternetCelebrityPlatformCreate'
import InternetCelebrityLevelConf from './components/InternetCelebrityLevelConf'
import resizableTableMixin from '@/utils/resizableTableMixin'
export default {
  name: 'InternetCelebrityPlatform',
  components: {
    AdvancedSearch,
    Contextmenu,
    CommonTable,
    InternetCelebrityPlatformCreate,
    InternetCelebrityLevelConf
  },
  directives: { waves },
  mixins: [resizableTableMixin],
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      tableKey: 0,
      total: 0,
      listLoading: true, // 加载loading
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      platformList: [],
      platformLevelList: [],
      actionType: 'create',
      platform_id: '',
      reasonList: [],
      statusList: [],
      baseInfo: {}
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    initListQuery() {
      if (this.listQuery.monthrange) {
      } else {
      }
    },
    // 获取列表
    getList() {
      this.listLoading = true
      this.initListQuery()
      GetCelebrityPlatformList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'cele_plateform_code' }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.platformList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )

      GetBaseDataByCodetype({ codetype: 'platform_level' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.platformLevelList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      // 爬取状态
      GetBaseDataByCodetype({ codetype: 'cele_plateform_status' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.statusList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 停止爬取原因
      GetBaseDataByCodetype({ codetype: 'cele_plateform_stop_reason' }).then(response => {
        if (response.data.res_status_code === '0') {
          this.reasonList = Object.freeze(response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetBaseData({
        codetypes: 'common_bool'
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
    handleCreate() {
      this.actionType = 'create'
      this.platform_id = ''
      this.$refs['InternetCelebrityPlatformCreate'].handleOpen()
    },
    handleEdit() {
      this.actionType = 'edit'
      this.platform_id = this.activeTableRow.id
      this.$refs['InternetCelebrityPlatformCreate'].handleOpen()
    },
    handleLevelConf() {
      this.$refs['InternetCelebrityLevelConf'].handleOpen()
    },
    // 平台红人详情
    handleView(record) {
      this.$router.push({
        path: '/media/internetCelebrityPlatformDetail',
        query: {
          id: record.id,
          nick_name: record.nick_name,
          t: +new Date(),
          parent_t: this.$route.query.parent_t,
          backUrl: 'internetCelebrityPlatform'
        }
      })
    },
    // 对应红人详情
    handleOpenDetail(record) {
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: record.celebrity_id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityLibrary'
        }
      })
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    parseTime,
    amountFormat,
    checkPermissionByMeta
  }
}
</script>

<style lang="scss" scoped>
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
</style>
