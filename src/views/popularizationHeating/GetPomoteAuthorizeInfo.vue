<template>
  <div class="app-container padding-10-container">

    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">
          <el-select
            v-trim
            v-model="listQuery.mix_status"
            class="filter-item"
            clearable
            filterable
            style="width: 100px;"
            placeholder="状态"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in baseInfo.celeb_promote_authorize_mix_status"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
          <el-input
            v-trim
            v-model="listQuery.work_no"
            placeholder="推广号"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-input
            v-trim
            v-model="listQuery.nick_name"
            placeholder="博主名称"
            clearable
            class="filter-item wth_150"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.plateform_code"
            class="filter-item"
            clearable
            filterable
            style="width: 100px;"
            placeholder="推广平台"
            @keyup.enter.native="handleFilter">
            <el-option
              v-for="item in baseInfo.cele_plateform_code"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.brand_code"
            class="filter-item"
            clearable
            filterable
            placeholder="品牌"
            @change="handleChangeCode"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandCodeList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
          </el-select>
          <el-select
            v-trim
            v-model="listQuery.wdt_spec_no"
            class="filter-item"
            clearable
            filterable
            placeholder="推广商品"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in goodsNoList" :key="item.wdt_spec_no" :label="item.goods_name" :value="item.wdt_spec_no" />
          </el-select>

          <el-date-picker
            v-trim
            v-model="listQuery.authorize_begin_time"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="授权开始时间"
            @keyup.enter.native="handleFilter" />
          <el-date-picker
            v-trim
            v-model="listQuery.authorize_end_time"
            type="date"
            clearable
            style="width: 150px;"
            class="filter-item"
            unlink-panels
            range-separator="-"
            format="yyyy-MM-dd "
            value-format="yyyy-MM-dd"
            placeholder="授权结束时间"
            @keyup.enter.native="handleFilter" />
          <el-select
            v-trim
            v-model="listQuery.celeb_promote_authorize_type"
            class="filter-item"
            clearable
            style="width: 100px;"
            filterable
            placeholder="授权类型"
            @keyup.enter.native="handleFilter">
            <el-option v-for="item in promoteAuthorizeType" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton">
          <el-button
            v-waves
            :loading="listLoading"
            class="filter-item"
            type="primary"
            icon="el-icon-search"
            @click="handleFilter" />
          <el-button
            v-waves
            :loading="exportLoading"
            class="filter-item hasIcon-btn"
            type="default"
            round
            icon="el-icon-download"
            @click="handleExport">导出</el-button>
        </div>
        <!-- 表格得查询条件 -->
        <div slot="searchList" class="filter-container">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="授权金额起" prop="amount_start">
                  <el-input
                    v-trim
                    v-model="listQuery.amount_start"
                    placeholder="授权金额起"
                    clearable
                    class="filter-item w100"
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="授权金额止" prop="amount_end">
                  <el-input
                    v-trim
                    v-model="listQuery.amount_end"
                    placeholder="授权金额止"
                    clearable
                    class="filter-item w100"
                    @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <CommonTable
      ref="commonTable"
      :total="total"
      :list="list"
      :list-query="listQuery"
      :field-conf="fieldConf"
      :list-loading="listLoading"
      :height="tableHeight + 'px'"
      @rightMenuOperation="rightMenuOperation"
      @refresh="getList">
      <template slot="contract_no" slot-scope="scope">
        <span
          style="text-decoration:underline;cursor:pointer;color:#027DB4;"
          @click="handleOpenContractPdf(scope.row.contract_url)">{{ scope.row.contract_no }}</span>
      </template>
      <template slot="attachment_list" slot-scope="scope">
        <span
          v-for="(temp,index) in scope.row['attachment_list']"
          :key="index"
          class="image-item"
          style="width: 40px;height: 40px;">
          <el-image
            v-if="temp['file_type'] !=='pdf'"
            :key="'attachment_list_'+scope.$index"
            :src="BASE_CDN_API+temp['file_url']"
            :alt="scope.row['attachment_list']||''"
            :preview-src-list="[BASE_CDN_API+temp['file_url']]"
            fit="scale-down"
          >
            <div slot="error" class="image-slot">
              <i class="el-icon-picture-outline"></i>
            </div>
            <div slot="placeholder" class="image-slot">
              加载中<span class="dot">...</span>
            </div>
          </el-image>
          <template v-if="temp['file_type'] =='pdf'">
            <a @click="handleOpenContractPdf(temp['file_url'])"><img :title="temp['file_name']" style="width:40px" src="@/assets/word/pdf.png"/></a>
          </template>
        </span>
      </template>
    </CommonTable>
    <Contextmenu v-if="isLaunchPermission || isPromotionPermission" ref="menu">
      <div slot="menuList">
        <el-dropdown-item
          v-if="isLaunchPermission || isPromotionPermission"
          :icon="(isLaunchPermission || isPromotionPermission)?'el-icon-edit':'el-icon-view'"
          size="mini"
          @click.native="handleOpenDetail(activeTableRow)">
          <span>{{ (isLaunchPermission || isPromotionPermission)?'编辑':'查看' }}</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document">
          <Log
            :id="activeTableRow.id"
            title="操作日志"
            show-type="text"
            type="celeb_promote_authorize_tbl" />
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <PomoteAuthorizeInfoDetail ref="pomoteAuthorizeInfoDetail" @handlerSuccess="handleFilter"/>
    <!-- 查看多个上传文件弹框 -->
    <LookUploadFile ref="LookUploadFile" :upload-files="file_urls" />

  </div>
</template>

<script>
import {
  GetPomoteAuthorizeInfo,
  ExportPomoteAuthorizeInfo
} from '@/api/popularizationHeating'
import Api from '@/api/mediaPromotion/newPromotionPlan'
import UploadFile from '@/components/UploadFile'
import LookUploadFile from '@/components/LookUploadFile'

import { GetBaseData } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import Log from '@/components/Log' // 操作日志
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import PomoteAuthorizeInfoDetail from './components/PomoteAuthorizeInfoDetail'
import AdvancedSearch from '@/components/AdvancedSearch'

export default {
  name: 'GetPomoteAuthorizeInfo',
  components: {
    CommonTable,
    Contextmenu,
    Log,
    PomoteAuthorizeInfoDetail,
    UploadFile,
    LookUploadFile,
    AdvancedSearch
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      listLoading: false,
      exportLoading: false,
      tableHeight: 0, // 初始高度
      listQuery: {
        page_size: 50,
        page_no: 1,
        mix_status: '',
        order_by: '',
        direction: '',
        amount_start: '',
        amount_end: '',
        celeb_promote_authorize_type: ''
      }, // 搜索条件
      list: [],
      total: 0,
      fieldConf: {},
      baseInfo: {},
      brandCodeList: [],
      goodsNoList: [],
      activeTableRow: {},
      isLaunchPermission: checkPermissionByMeta('video_authorize_launch', this.$route.meta.page_functions) === '9', // 投放专员
      isPromotionPermission: checkPermissionByMeta('video_authorize_celeb', this.$route.meta.page_functions) === '9', // 媒介专员
      BASE_CDN_API: process.env.BASE_CDN_API,
      file_urls: '' // 多个上传文件地址

    }
  },
  computed: {
    promoteAuthorizeType() {
      return this.baseInfo.celeb_promote_authorize_type && this.baseInfo.celeb_promote_authorize_type.filter(item => item.value > 0)
    }
  },
  watch: {},
  created() {
    this.$set(this.listQuery, 'mix_status', (this.isLaunchPermission || this.isPromotionPermission) ? '1' : '')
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
    checkPermissionByMeta,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonTable.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },
    /**
     * @description: 渲染链接
     * @param {*}
     * @return {*}
     */
    handleOpenDialog(file_urls) {
      this.$set(this, 'file_urls', file_urls)
      this.$refs.LookUploadFile.openDialog()
    },
    getInfo() {
      GetBaseData({
        codetypes:
          'celeb_promote_authorize_mix_status,cele_plateform_code,celeb_promote_authorize_type'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      Api.GetCelebBrandInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.brandCodeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
      GetPomoteAuthorizeInfo({
        ...listQuery,
        ...tableListQuery
      }).then((response) => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.list = response.data.res_content.data_list
          this.fieldConf = response.data.res_content.field_conf
          this.total = response.data.res_content.total_count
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
    getGoodsNoList(code) {
      Api.GetPromoteProduct({
        brand_code: code
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.goodsNoList = response.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleChangeCode(e) {
      this.getGoodsNoList(e)
      this.$set(this.listQuery, 'wdt_spec_no', '')
    },

    handleOpenDetail(row) {
      this.$refs.pomoteAuthorizeInfoDetail.handleOpenDialog(row)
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
     * @description: 导出
     * @param {*}
     * @return {*}
     */
    handleExport() {
      this.exportLoading = true
      ExportPomoteAuthorizeInfo({
        ...this.listQuery
      }).then((response) => {
        this.exportLoading = false
        if (response.data.res_status_code === '0') {
          setTimeout(window.open(response.data.res_content), 500)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 右键操作
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.commonTable.setCurrentRow(row)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 打开合同
    handleOpenContractPdf(str) {
      window.open(this.BASE_CDN_API + str)
    },
    /**
     * @description: 清空筛选项
     * @param {*}
     * @return {*}
     */
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'submit_count_end', '')
      this.handleFilter()
    }
  }
}
</script>
<style lang="scss" scoped>
.image-item {
  position: relative;
  display: inline-block;
  cursor: pointer;
  & + .image-item {
      margin-left: 10px;
  }
  .image {
      width: 100%;
      height: 100%;
  }
  .warp {
      position: absolute;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #fff;
  }
  &:hover {
      .warp {
          z-index: 1;
          background-color: rgba(0, 0, 0, 0.7);
      }
  }
}

</style>
