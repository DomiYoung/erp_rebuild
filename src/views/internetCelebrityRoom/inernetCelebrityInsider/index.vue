<!-- 内部红人 -->
<template>
  <div class="app-container">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" >
          <el-select
            v-trim
            v-model="listQuery.sex"
            clearable
            filterable
            placeholder="性别"
            style="width: 100px;"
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
            placeholder="平台"
            style="width: 100px;"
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
            placeholder="类型"
            style="width: 100px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in baseInfo['celebrity_cooperation_type']"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.quality"
            clearable
            filterable
            placeholder="合作质量"
            style="width: 100px;"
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
            collapse-tags
            placeholder="标签"
            style="width: 150px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          >
            <el-option
              v-for="item in labelList"
              :key="item.label_id"
              :label="item.label_name"
              :value="item.label_id"
            />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.nick_name"
            clearable
            placeholder="红人昵称"
            style="width: 130px;"
            class="filter-item"
            @keyup.enter.native="handleFilter"
          />
        </div>
        <div slot="searchButton" class="searchButton">
          <div>
            <el-button icon="el-icon-search" class="filter-item" type="primary" @click="handleFilter"/>
          </div>
        </div>
        <div slot="searchList" class="searchList" >
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row/>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable ref="table" :height="tableHeight" :list="list" :total="total" :field-conf="field_conf" :list-loading="listLoading" @refresh="getList" @rightMenuOperation="rightMenuOperation">
      <template slot="nick_name" slot-scope="slotProps">
        <span class="cp back_url_color" @click="handleOpenDetail(slotProps.row)">{{
          slotProps.row.nick_name
        }}</span>
      </template>
      <template slot="link_url" slot-scope="slotProps">
        <el-link :href="slotProps.row.link_url" class="lh-color" type="primary" target="_blank">点击打开</el-link>
      </template>
      <template slot="fans_num" slot-scope="slotProps">
        <span v-if="slotProps.row.fans_num">{{ (slotProps.row.fans_num/10000) }}w</span>
        <span v-else>-</span>
      </template>
      <template slot="actual_fans_num" slot-scope="slotProps">
        <span v-if="slotProps.row.actual_fans_num">{{ (slotProps.row.actual_fans_num/10000) }}w</span>
        <span v-else>-</span>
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
          icon="el-icon-video-play"
          @click.native="setLabel(activeTableRow)"
        >
          <span>设置标签</span>
        </el-dropdown-item>
        <el-dropdown-item
          size="mini"
          icon="el-icon-video-pause"
          @click.native="moveToBlacklist(activeTableRow, 1)"
        >
          <span>移入黑名单</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 设置标签 -->
    <SetLabel
      ref="SetLabel"
      :obj-data="activeTableRow"
      type="1"
      @setTag="getList"
    />
  </div>
</template>
<script>
import {
  GetCelebrityLibraryList,
  AddCelebrityBlackList,
  GetAllInfoLabel
} from '@/api/internetCelebrityRoom/internetCelebrityLibrary'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat } from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import SetLabel from '../components/SetLabel'
import resizableTableMixin from '@/utils/resizableTableMixin'

export default {
  name: 'InernetCelebrityInsider',
  components: { AdvancedSearch, Contextmenu, CommonTable, SetLabel },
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
        direction: '',
        is_inside: 1
      }, // 搜索条件
      list: [],
      activeTableRow: {},
      field_conf: {},
      platformList: [],
      actionType: 'create',
      baseInfo: [],
      labelList: []
    }
  },
  created() {
    // 获取信息
    this.getInfo()
    this.getList()
  },
  methods: {
    // 获取列表
    getList() {
      this.listLoading = true
      GetCelebrityLibraryList(this.listQuery).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.list = response.data.res_content.data_list
          this.field_conf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message, duration: '5000'
          })
        }
      })
    },
    async getInfo() {
      await GetBaseData({
        codetypes:
          'cele_plateform_code,sex,celebrity_cooperation_type,celebrity_cooperation_type,celebrity_quality'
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
    // 对应红人详情
    handleOpenDetail(record) {
      this.$router.push({
        path: 'internetCelebrityDetail',
        query: {
          id: record.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          backUrl: 'internetCelebrityLibrary'
        }
      })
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
      if (type == 0) {
        id = data.map(item => item.id)
        id = id.join(',')
      } else if (type == 1) {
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
            if (response.data.res_status_code == 0) {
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
.filter-container {
  padding: 10px 0;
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
</style>
