<template>
  <div class="filter-container kol_home">
    <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item search">
      <div slot="searchHeader" class="promotion-date">
        <el-input
          v-trim
          v-model="listQuery.platform_id"
          placeholder="红人平台ID"
          clearable
          class="wth_150 filter-item"
          @keyup.enter.native="searcHandle" />
        <el-input
          v-trim
          v-model="listQuery.celebrity_platform_name"
          :disable="disable"
          placeholder="红人昵称/红人平台昵称"
          clearable
          class="wth_180 filter-item"
          @keyup.enter.native="searcHandle" />
        <el-select v-model="listQuery.platform_code" class="wth_150 filter-item" clearable filterable placeholder="平台">
          <el-option v-for="item in baseInfo.cele_plateform_code" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
        <el-select v-model="listQuery.level" class="wth_150 filter-item" clearable filterable placeholder="达人量级">
          <el-option v-for="item in baseInfo.platform_level" :key="item.value" :label="item.name" :value="item.value" />
        </el-select>
      </div>
      <div slot="searchButton" style="margin-left: 10px" class="searchButton">
        <div class="button">
          <el-button v-waves class="filter-item primary-btn" type="primary" icon="el-icon-search" @click="searcHandle"/>
        </div>
      </div>
    </AdvancedSearch>
    <!-- 红人数据 -->
    <div v-loading="!showTable" class="flex_column_start  mgT5 scroll_y oHodden maxHRed">
      <div v-if="showTable">
        <div v-if="list.length > 0">
          <div v-for="(item,index) in list" :key="index" class="mgT5 bor5 flex_between_center">
            <div class="flex_start_center">
              <div class="wth230">
                <ExpertInformation :detail-obj="item"/>
              </div>
              <div class="wth200 alself">
                <UpandDownDataShow :detail-obj="item" platform-code="qt" type="rmt"/>
              </div>
              <div class="minW220">
                <RecommendationReasons :detail-obj="item"/>
              </div>

            </div>

            <!-- 按钮选择 -->
            <div class="flex_center_end flex_column mgR15">
              <span class="fS12 color7f" v-if="item.get_date">更新时间:&nbsp;&nbsp;{{ parseTime(item.get_date) }}</span>
              <div>
                <el-button
                  size="mini"
                  round
                  class="filter-item hasIcon-btn info_btn wth90 mgT15"
                  type="default"
                  @click="selectAndEdit(item)">选择并编辑</el-button>
                <el-button
                  v-if="isShowCopy"
                  size="mini"
                  round
                  class="filter-item hasIcon-btn info_btn wth90 mgT15"
                  type="default"
                  @click="selectAndCopy(item)">选择并复制</el-button>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty">
          <el-empty :image-size="80" :description="emptyDescription"/>
        </div>
      </div>
    </div>
    <div class="page">
      <pagination
        v-if="total > 0 && showTable"
        :total="total"
        :page.sync="listQuery.page_no"
        :limit.sync="listQuery.page_size"
        :page-sizes="[10, 20, 30, 50, 100]"
        @pagination="getList()" />
    </div>

    <!-- 分页 -->
  </div>
</template>
<script>
import AdvancedSearch from '@/components/AdvancedSearch'
import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import UpandDownDataShow from '@/views/kolPurchase/components/UpandDownDataShow'
import RecommendationReasons from '@/views/kolPurchase/components/RecommendationReasons'
import Pagination from '@/components/Pagination'
import Apis from '@/api/commonPage/commonList.js'
import { parseTime } from '@/utils/index'
export default {
  name: 'Search',
  components: {
    AdvancedSearch,
    ExpertInformation,
    UpandDownDataShow,
    RecommendationReasons,
    Pagination
  },
  directives: {
    waves
  },
  data() {
    return {
      listQuery: {
        page_size: 20,
        page_no: 1
      },
      baseInfo: {},
      expertInformationObj: {},
      list: [],
      total: 0,
      detailObj: {},
      showTable: true,
      disable: false,
      isShowCopy: true,
      emptyDescription: '请点击查询以显示数据'
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    // 搜索
    searcHandle() {
      this.listQuery.page_no = 1
      this.getList()
    },

    // 获取列表
    getList() {
      this.showTable = false
      const { page_size, page_no, ...Query } = this.listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const paramsObj = {
        module: 'celeb',
        params: {
          DocModel: 'CelebPromoteRecordModule',
          queryName: 'CelebPromoteCelebrityPlatformPageList',
          Query,
          ...PageInfo
        }
      }
      Apis.GetDocumentPageList(paramsObj).then(res => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          this.$set(this, 'list', res.data.res_content.data_list)
          this.total = res.data.res_content.total_count
          if (res.data.res_content.data_list.length === 0) {
            this.emptyDescription = '暂无数据'
          }
        } else {
          this.$message.error(res.data.res_message)
        }
      }).finally(() => {
        this.showTable = true
      })
    },

    // 公共接口获取字段
    async getInfo() {
      await GetBaseData({
        codetypes: 'platform_level,cele_plateform_code'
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
    },

    // 选择并编辑
    selectAndEdit(row) {
      this.$emit('selectEdit', row)
    },

    // 选择并复制
    selectAndCopy(row) {
      this.$emit('selectCopy', row)
    },

    // 组件初始化
    openHandle(row, drawerType) {
      if (row) {
        this.listQuery.celebrity_id = row.celebrity_id
        this.disable = true
      }
      if (drawerType !== 'add') {
        this.getList()
      }
      if (drawerType === 'change') {
        this.isShowCopy = false
      }
    }

  }
}
</script>

<style lang="scss" scoped>
.maxHRed {
  max-height: calc(100vh - 150px);
  overflow: scroll;
}

.loading-div {
  width: 97.5%;
  position: absolute;
}
.empty {
  align-self: center;
}
.page {
  position: absolute;
  background-color: #fff;
  bottom: 10px;
  width: 94%;
  height: 50px;
}
</style>
