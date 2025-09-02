<template>
  <div>
    <el-dialog
      :visible.sync="dialogTableVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="红人合作信息"
      top="5vh"
      class="kol_home"
      width="80%"
    >
      <!-- 红人详情数据 -->
      <div v-if="detailList && detailList.length === 0" v-loading="loading" class="hgt100">
      </div>
      <div v-if="detailList && detailList.length > 0" class=" content-wrapper">
        <!-- 平台切换tabs -->
        <el-tabs v-model="activeTab" type="card" @tab-click="handleTabClick">

          <!-- 各平台 tab -->
          <el-tab-pane
            v-for="item in detailList"
            :key="item.platform_code"
            :label="item.platform_name"
            :name="item.platform_code"
          >
            <div class="bor3  min-height-150 flex jc_sb pr">
              <div v-if="item" class="flex_start_center pr">
                <div class="wth230 pdB10">
                  <ExpertInformation :detail-obj="item" :no-click="true" />
                </div>
                <DataEffect :detail-obj="item" />
                <RecommendationReasons :detail-obj="item" />
              </div>

              <!-- 按钮选择 -->
              <div class="flex_center_end text-right flexCol mgR15">
                <refreshRedData :data-time="item.get_date" />
              </div>
            </div>
          </el-tab-pane>
          <!-- 全部 tab -->
          <el-tab-pane
            label="全部"
            name="all"
          >
            <div v-for="item in detailList" :key="item.platform_code" class="mb-3">
              <div class="bor3 flex jc_sb  pr">
                <div v-if="item" class="flex_start_center pr">
                  <div class="wth230 pdB10">
                    <ExpertInformation :detail-obj="item" :no-click="true" />
                  </div>
                  <DataEffect :detail-obj="item" />
                  <RecommendationReasons :detail-obj="item" />
                </div>
                <div class="flex_center_end text-right flexCol mgR15">
                  <refreshRedData :data-time="item.get_date" />
                </div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
      <!-- 表格详情 -->
      <div class="mgT10">
        <div class="mgB10">
          <el-input
            v-model="listQuery.work_no"
            v-trim
            placeholder="推广号"
            clearable
            class="wth150 filter-item"
          />
          <el-select
            v-model="listQuery.platform_code"
            clearable
            filterable
            :disabled="activeTab !== 'all'"
            class="filter-item wth150"
            placeholder="平台"
          >
            <el-option
              v-for="item in baseInfo.cele_plateform_code"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-cascader
            v-model="listQuery.promote_type"
            :options="promoteTypeTree"
            :props="defaultProps"
            style="height: 28px"
            class="filter-item wth150"
            placeholder="合作形式"
            clearable
          />
          <el-select
            v-model="listQuery.has_link"
            clearable
            filterable
            placeholder="请选择"
          >
            <el-option
              v-for="item in baseInfo.celeb_work_has_link_type"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-input
            v-model="listQuery.goods_name"
            v-trim
            placeholder="推广商品"
            clearable
            class="filter-item wth150"
          />
          <el-select
            v-model="listQuery.order_status"
            clearable
            filterable
            placeholder="业务状态"
            class="filter-item wth150"
          >
            <el-option
              v-for="item in baseInfo.celeb_promote_work_order_status"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
          <el-button
            class="filter-item primary-btn"
            type="primary"
            icon="el-icon-search"
            @click="searcHandle"
          />
          <el-checkbox
            v-model="listQuery.not_approving"
            :true-label="1"
            :false-label="0"
            class="filter-item kol_checkbox"
          >不含审批中状态</el-checkbox>
        </div>
        <!-- 表格 -->
        <CommonTable
          :list="list"
          :total="total"
          :list-loading="listLoading"
          :height="300"
          :field-conf="field_conf"
          @refresh="getList"
        >
          <!-- 提审粉丝数 -->
          <template slot="approval_fans_num" slot-scope="scope">
            {{ getAmountProcessing(scope.row.approval_fans_num,1) }}
          </template>
          <template slot="remark" slot-scope="scope">
            <span ref="list-copy" title="点击复制" class="pointer" @click="handleCopy($event)">
              {{ scope.row.remark }}
            </span>
          </template>
        </CommonTable>

      </div>
    </el-dialog>
  </div>
</template>

<script>
import { GetCelebrityPlatformInfoList, GetPromoteTypeTree } from '@/api/kolPurchase/PromotionplanDetail'
import ExpertInformation from '@/views/kolPurchase/components/ExpertInformation'
import refreshRedData from '@/views/kolPurchase/components/refreshRedData'
import RecommendationReasons from '@/views/kolPurchase/components/RecommendationReasons'
import DataEffect from '@/views/kolPurchase/components/DataEffect'
import commonMixin from '@/utils/mixins/commonMixin.js'
import CommonTable from '@/components/CommonTable'

import { getAmountProcessing } from '@/utils/index'

export default {
  name: 'RPCollaborationInformation',
  components: {
    ExpertInformation,
    RecommendationReasons,
    DataEffect,
    CommonTable,
    refreshRedData
  },
  mixins: [commonMixin],
  data() {
    return {
      dialogTableVisible: false,
      detailList: [],
      loading: false,
      listQuery: {
        celebrity_id: null,
        page_no: 1,
        page_size: 50,
        promote_type: '',
        platform_code: ''
      },
      baseInfo: {},
      promoteTypeTree: [],
      list: [],
      field_conf: {},
      platformFieldConfs: {
        dy: {}, // 抖音平台表头
        xhs: {}, // 小红书平台表头
        other: {} // 其他平台表头
      },
      listLoading: false,
      total: 0,
      activeTab: '', // 当前选中的tab
      defaultProps: {
        value: 'value',
        label: 'name',
        children: 'children'
      },
      celebrityId: null
    }
  },
  methods: {
    getAmountProcessing,

    /**
     * @description: 获取合作形式
     */
    GetPromoteTypeTreeFn() {
      const params = {
        projectId: null
      }
      GetPromoteTypeTree(params).then((res) => {
        if (res.data.res_status_code === '0') {
          this.promoteTypeTree = res.data.res_content
        }
      })
    },

    // 打开弹框
    openHandle(celebrityId, platform_code) {
      this.dialogTableVisible = true
      this.celebrityId = celebrityId
      this.activeTab = platform_code
      this.listQuery.platform_code = platform_code
      this.redDetailHandle()
      this.getInfo()
      this.GetPromoteTypeTreeFn()
      this.getList()
    },

    // 公共接口获取字段
    async getInfo() {
      this.baseInfo =
        (await this.fetchBaseInfo(
          'cele_plateform_code,celeb_work_has_link_type,celeb_promote_work_order_status,cele_plateform_code'
        )) || {} // 使用混入方法并处理返回结果
    },

    // 获取红人所有信息
    redDetailHandle() {
      this.loading = true
      GetCelebrityPlatformInfoList({ celebrityId: this.celebrityId })
        .then((response) => {
          if (response.data.res_status_code === '0') {
            response.data.res_content.forEach((obj) => {
              obj.head_img = obj.head_img || ''
              obj.celebrity_platform_name = obj.nick_name || ''
              // 将字段industry_labels和content_labels拼接成一个字段，然后转化为数组label_name_list
              const labels = []
              if (obj.industry_labels) {
                labels.push(obj.industry_labels)
              }
              if (obj.content_labels) {
                labels.push(obj.content_labels)
              }
              if (labels.length === 0) {
                obj.label_name_list = null
              } else {
                obj.label_name_list = [...new Set(labels.join(',').split(','))]
              }
              // 根据platform_code匹配平台名称
              if (this.baseInfo.cele_plateform_code && obj.platform_code) {
                const platform = this.baseInfo.cele_plateform_code.find(item => item.value === obj.platform_code)
                obj.platform_name = platform ? platform.name : obj.platform_code
              }
            })
            this.detailList = response.data.res_content
          }
        })
        .finally(() => {
          this.loading = false
        })
    },

    // 刷新
    refreshHandle() {},

    // 搜索
    searcHandle() {
      // 处理合作形式
      const { promote_type } = this.listQuery
      if (Array.isArray(promote_type)) {
        this.listQuery.promote_type = promote_type[promote_type.length - 1]
      }
      this.getList()
    },

    // 初始化不同平台的表头配置
    initPlatformFieldConfs(field_conf) {
      if (!field_conf || !field_conf.field_list) return

      // 抖音特有字段
      const dyFields = ['purchase_type_name', 'xhs_station_external_behavior_uv']
      // 小红书特有字段
      const xhsFields = [
        'two_day_search_count',
        'two_day_search_amount',
        'two_day_search_cost',
        'two_day_search_roi',
        'after_see_search',
        'after_see_amount',
        'search_conversion_rate',
        'search_cost',
        'search_roi',
        'up_link_roi',
        'heat_cost_amount'
      ]

      // 创建三个平台的表头配置
      this.platformFieldConfs = {
        dy: {
          field_list: field_conf.field_list.filter(field =>
            !dyFields.includes(field.field_code)
          )
        },
        xhs: {
          field_list: field_conf.field_list.filter(field =>
            !xhsFields.includes(field.field_code)
          )
        },
        other: {
          field_list: field_conf.field_list
        }
      }
    },

    // 获取平台类型
    getPlatformType(platformCode) {
      if (!platformCode) return 'other'
      const platformMap = {
        'dy': 'dy', // 抖音平台code
        'xhs': 'xhs' // 小红书平台code
      }
      return platformMap[platformCode] || 'other'
    },

    // 获取列表数据
    async getList(data = {}) {
      this.listLoading = true
      this.listQuery.celebrity_id = this.celebrityId
      let listQuery = {}
      if (data.tableListQuery) {
        listQuery = Object.assign(this.listQuery, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = { ...this.listQuery }
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteRecordModule',
        queryName: 'CelebCelebrityCooperationRecordPageList',
        Query: {
          ...this.listQuery
        },
        ...PageInfo
      }
      const res = await this.GetPageTurnList(params)
      if (res) {
        const { data_list, field_conf, total_count } = res
        this.list = data_list

        // 如果是第一次加载数据，初始化不同平台的表头配置
        if (!this.platformFieldConfs.dy.field_list) {
          this.initPlatformFieldConfs(field_conf)
        }

        // 根据当前选中的平台设置对应的表头
        const platform = this.getPlatformType(this.activeTab)
        this.field_conf = this.platformFieldConfs[platform]

        this.total = total_count
        this.listLoading = false
      }
    },

    handleTabClick(tab, event) {
      // 如果是全部，则设置为 null
      this.listQuery.platform_code = this.activeTab === 'all' ? null : this.activeTab
      this.getList()
    },

    // 详情内复制订单号
    handleCopy(e) {
      const text = e.target.innerHTML
      const input = document.createElement('input')
      input.setAttribute('id', 'copyInput')
      input.setAttribute('value', text)
      document.getElementsByTagName('body')[0].appendChild(input)
      document.getElementById('copyInput').select()
      if (document.execCommand('Copy')) {
        this.$message({
          type: 'success',
          message: '复制成功'
        })
      }
      document.getElementById('copyInput').remove()
    }
  }
}
</script>

<style lang="scss" scoped>
.bor3 {
  border: 1px solid #f2f2f3;
  padding: 5px;
  height: 150px;
  overflow: hidden;
}

.min-height-150 {
  min-height: 150px;
}

.all_tab {
  height: 300px;
  overflow: auto;
}

.mb-3 {
  margin-bottom: 10px;
  &:last-child {
    margin-bottom: 0;
  }
}
.flexCol {
  flex-direction: column;
  justify-content: space-between;
  padding: 10px 0px;
}

.loading-div {
  width: 97.5%;
  position: absolute;
}
.kol_checkbox {
  /deep/.el-checkbox__label {
    font-size: 12px;
  }
}

.content-wrapper {
  /deep/ .el-tabs__content {
    overflow: visible;
  }
}

/deep/ .el-table {
  td {
    padding: 8px 0;
  }
  th {
    padding: 8px 0;
    background-color: #f5f7fa;
  }
}
</style>
