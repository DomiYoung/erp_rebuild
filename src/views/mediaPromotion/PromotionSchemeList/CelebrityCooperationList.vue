<template>
  <div class="app-container">
    <div>
      <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="红人合作信息" top="2vh" width="90%">
        <el-form ref="formSend" :model="formdata" :rules="formRules" label-position="right" label-width="100px">
          <div style="padding-bottom: 20px;">
            <span>{{ formdata.nick_name }}</span>
            <el-tag v-if="formdata.celeb_type == 1" type="danger">{{ formdata.celeb_type_name }}</el-tag>
            <el-tag v-if="formdata.celeb_type == 2" type="success">{{ formdata.celeb_type_name }}</el-tag>
            <el-tag v-if="formdata.celeb_type == 3" type="warning">{{ formdata.celeb_type_name }}</el-tag>
          </div>
          <el-table
            v-loading="plateformListLoading"
            ref="table"
            :key="tableKey"
            :data="plateformList"
            class="tableStyle2"
            style="width: 100%;margin-bottom: 20px;"
            border
            fit
            highlight-current-row
            stripe
            header-cell-class-name="headerstyle2">
            <el-table-column label="平台昵称" prop="nick" align="left" min-width="150">
              <template slot-scope="scope">
                <span>{{ scope.row.nick }}</span>
              </template>
            </el-table-column>
            <el-table-column label="平台" prop="platform_name" align="left" min-width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.platform_name }}</span>
              </template>
            </el-table-column>
            <el-table-column label="粉丝数" prop="fans_num" align="right" min-width="100">
              <template slot-scope="scope">
                <span v-if="scope.row.fans_num<10000">{{ scope.row.fans_num }}</span>
                <span v-else>{{ amountFormat(scope.row.fans_num/10000) }}w</span>
              </template>
            </el-table-column>
            <el-table-column label="可投粉丝数" prop="actual_fans_num" align="right" min-width="120">
              <template slot-scope="scope">
                <span v-if="scope.row.actual_fans_num<10000">{{ scope.row.actual_fans_num }}</span>
                <span v-else>{{ amountFormat(scope.row.actual_fans_num/10000) }}w</span>
              </template>
            </el-table-column>
            <el-table-column label="带货口碑" prop="actual_fans_num" align="left" min-width="120">
              <template slot="header" slot-scope="scope">
                <el-tooltip
                  effect="dark"
                  content="1、基于抖音小店近90天的数据;2、带货口碑由平台基于用户评价、售后、投诉等多维度综合计算得出,反映达人带货商品靠谱程度。"
                  placement="top-start">
                  <span class="pointer">
                    <span>带货口碑</span><i class="el-icon-info"></i>
                  </span>
                </el-tooltip>
              </template>
              <template slot-scope="scope">
                <span class="cp back_url_color" @click="handleOpenDhEffect(scope.row)">
                  {{ scope.row.ecom_live_score }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="阶级" prop="level" align="left" min-width="100">
              <template slot-scope="scope">
                <span>{{ scope.row.level }}</span>
              </template>
            </el-table-column>
            <el-table-column label="主页链接" prop="link_url" align="left" min-width="100">
              <template slot-scope="scope">
                <el-link v-if="scope.row.link_url" :href="scope.row.link_url" class="lh-color" type="primary" target="_blank">点击打开</el-link>
                <span v-else>-</span>
              </template>
            </el-table-column>
            <el-table-column label="入驻平台" prop="stay_platform_link" align="left" min-width="100">
              <template slot-scope="scope">
                <el-link v-if="scope.row.stay_platform_link" :href="scope.row.stay_platform_link" class="lh-color" type="primary" target="_blank">点击打开</el-link>
                <span v-else>-</span>
              </template>
            </el-table-column>
            <el-table-column label="主平台标记" prop="average_work_amount" align="left" min-width="100">
              <template slot-scope="scope">
                <span v-if="scope.row.is_main">主平台</span>
              </template>
            </el-table-column>
          </el-table>

          <div class="filter-container">
            <AdvancedSearch ref="advancedSearch" :is-show-more="false" class="filter-item" @clearQuery="clearQuery">
              <div slot="searchHeader">
                <el-select v-trim v-model="listQuery.cele_work_type" class="filter-item" style="width: 120px;" filterable clearable placeholder="推广形式" @change="getCelebWorkList">
                  <el-option v-for="item in workTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
                <el-select v-trim v-model="listQuery.cele_plateform_code" class="filter-item" style="width: 120px;" filterable clearable placeholder="平台" @change="getCelebWorkList">
                  <el-option v-for="item in plateform" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
                <el-select v-trim v-model="listQuery.promote_type" class="filter-item" style="width: 120px;" filterable clearable placeholder="类型" @change="getCelebWorkList">
                  <el-option v-for="item in promoteTypeList" :key="item.value" :label="item.name" :value="item.value"/>
                </el-select>
              </div>
              <div slot="searchButton" class="searchButton">
                <el-button icon="el-icon-search" class="filter-item" type="primary" @click="getCelebWorkList"/>
              </div>
              <div slot="searchList" class="searchList" >
                <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="100px">
                  <el-row/>
                </el-form>
              </div>
            </AdvancedSearch>
          </div>
          <CommonTable :list="promotionList" :total="total" :field-conf="field_conf" :list-loading="promotionListLoading" :offset-x="-10" :offset-y="0" height="400px" @refresh="getPlateformInfo" @rightMenuOperation="rightMenuOperation">
            <template slot="work_no" slot-scope="slotProps">
              <a target="_blank" rel="noopener noreferrer" @click="handleOpenPromotionDetail(slotProps.row)">{{ slotProps.row.work_no }}</a>
            </template>
            <template slot="product_list" slot-scope="slotProps">
              <span v-for="(goods, index) in slotProps.row.product_list" :key="goods.goods_name">
                {{ goods.goods_name }}
                <span v-if="index!=slotProps.row.product_list.length-1">、 </span>
              </span>
            </template>
            <template slot="approval_fans_num" slot-scope="slotProps">
              <span v-if="slotProps.row.approval_fans_num<10000">{{ slotProps.row.approval_fans_num }}</span>
              <span v-else>{{ amountFormat(slotProps.row.approval_fans_num/10000) }}w</span>
            </template>
            <template slot="cost" slot-scope="slotProps">
              <div>{{ slotProps.row.can_watch_cost ? number_format(slotProps.row.cost) :'****' }}</div>
            </template>
            <template slot="check_status_name" slot-scope="slotProps">
              <div>{{ slotProps.row.check_status_name }}</div>
              <span
                v-if="slotProps.row.check_status >= 23"
                class="cp back_url_color"
                @click="handlePromotionAccept(slotProps.row)"
              >详情</span>
            </template>
            <!-- 加热费用 -->
            <template slot="heat_cost" slot-scope="slotProps">
              <el-tooltip class="item" effect="light" content="Top Center 提示文字" placement="top">
                <div slot="content">
                  &nbsp;&nbsp;&nbsp; DOU+: {{ slotProps.row.heat_cost_dou>=0&&number_format(slotProps.row.heat_cost_dou,2) }}
                  <br/>
                  内容服务: {{ slotProps.row.heat_cost_content>=0&&number_format(slotProps.row.heat_cost_content,2) }}
                </div>
                <div v-if="slotProps.row.heat_cost>=0" class="underline bluepro pointer">{{ number_format(slotProps.row.heat_cost,2) }}</div>
              </el-tooltip>
            </template>
            <!-- 总销售金额 -->
            <template slot="actual_all_money" slot-scope="slotProps">
              <el-tooltip class="item" effect="light" content="Top Center 提示文字" placement="top">
                <div slot="content">
                  {{ slotProps.row.daihuo_remark }}
                </div>
                <i v-if="slotProps.row.daihuo_remark" class="el-icon-warning colord9 pointer"></i>
              </el-tooltip>
              <span v-if="slotProps.row.actual_all_money>=0">{{ number_format(slotProps.row.actual_all_money,2) }}</span>
            </template>
          </CommonTable>
        </el-form>
        <div slot="footer" class="dialog-footer">
          <el-button @click="dialogVisible = false">关闭</el-button>
        </div>
      </el-dialog>
    </div>
    <!-- 一般推广验收 -->
    <PromotionAccept
      ref="PromotionAccept"
      :flag-detail="true"
      :accept-obj="acceptObj"
    />
    <!-- 直播推广验收 -->
    <LiveAccept
      ref="LiveAccept"
      :flag-detail="true"
      :accept-obj="acceptObj"
    />
    <DaiHuoEffect ref="DaiHuoEffect" :celebrity_id="platformInfo.celebrity_id" :work_type="0" />
  </div>
</template>

<script>
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { GetBaseDataByCodetype } from '@/api/common' // 公用接口
import { amountFormat, parseTime, deepClone, number_format } from '@/utils'
import Contextmenu from '@/components/Contextmenu'
import CommonTable from '@/components/CommonTable'
import AdvancedSearch from '@/components/AdvancedSearch'
import {
  GetPlateformInfoById // 获取平台信息
} from '@/api/media'
import PromotionAccept from '../PromoteImplementation/PromotionAccept' // 一般推广验收
import LiveAccept from '../PromoteImplementation/LiveAccept' // 直播推广验收
import DaiHuoEffect from '../components/DaiHuoEffect' // 带货效果弹窗
export default {
  name: 'CelebrityCooperationList',
  components: { Contextmenu, CommonTable, AdvancedSearch, PromotionAccept, LiveAccept, DaiHuoEffect },
  props: {
    celeb_id: {
      type: [Number, String],
      default: null
    }
  },
  data() {
    return {
      tableKey: 1,
      dialogVisible: false,
      plateformListLoading: false,
      promotionListLoading: false,
      formdata: {},
      formRules: {},
      plateformList: [],
      promotionList: [],
      total: 0,
      activeTableRow: {},
      field_conf: {},
      listQuery: {

      },
      workTypeList: [],
      platformList: [],
      plateform: [],
      workStatusList: [],
      promoteTypeList: [],
      acceptObj: {}, // 验收的对象
      platformInfo: {}
    }
  },
  watch: {
    celeb_id: {
      handler(val) {
        if (val) {
          this.getDetail()
        }
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    getInfo() {
      // 推广形式
      GetBaseDataByCodetype({ codetype: 'cele_work_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 平台
      GetBaseDataByCodetype({ codetype: 'cele_plateform_code' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.plateform = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 合作状态
      GetBaseDataByCodetype({ codetype: 'celeb_promote_work_status' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.workStatusList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // promoteTypeList类型
      GetBaseDataByCodetype({ codetype: 'promote_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.promoteTypeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.dialogVisible = true
      // this.getDetail()
    },
    getDetail() {
      this.getCelebInfo()
      this.getCelebWorkList()
      this.getPlateformInfo()
    },
    getCelebInfo() {
      Api.GetCelebInfoById({ celebrity_id: this.celeb_id }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getCelebWorkList() {
      this.promotionListLoading = true
      Api.GetCelebWorkList({ celeb_id: this.celeb_id, ...this.listQuery }).then(res => {
        this.promotionListLoading = false
        if (res.data.res_status_code == 0) {
          this.promotionList = res.data.res_content.data_list
          this.field_conf = res.data.res_content.field_conf
          this.total = res.data.res_content.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getPlateformInfo() {
      this.plateformListLoading = true
      GetPlateformInfoById({ celebrity_id: this.celeb_id }).then(res => {
        this.plateformListLoading = false
        if (res.data.res_status_code == 0) {
          this.plateformList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 平台红人详情 如果换菜单需要改代码
    handleView(record) {
      // const url = `${window.location.origin}/#/media/internetCelebrityPlatformDetail?id=${record.id}&nick_name=${record.nick}&t=${+new Date()}&parent_t=${this.$route.query.parent_t}&backUrl=internetCelebrityPlatform`
      // window.open(url)
      // this.dialogVisible = false;
      this.$router.push({
        path: '/media/internetCelebrityPlatformDetail',
        query: {
          id: record.id,
          nick_name: record.nick,
          t: +new Date(),
          parent_t: this.$route.query.parent_t,
          backUrl: 'internetCelebrityPlatform'
        }
      })
    },
    // 对应红人详情 如果换菜单需要改代码
    handleOpenDetail(record) {
      // const url = `${window.location.origin}/#/media/internetCelebrityDetail?id=${record.id}&t=${+new Date()}&parent_t=${this.$route.query.parent_t}&backUrl=internetCelebrityLibrary`
      // window.open(url)
      // this.dialogVisible = false;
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
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      // this.$refs.menu.openMenu(row, column, event);
      this.activeTableRow = row
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.handleFilter()
    },
    amountFormat,
    parseTime,
    deepClone,
    number_format,
    //! 单个推广验收按钮
    handlePromotionAccept(obj) {
      // 推广验收只有单个
      this.acceptObj = obj
      this.$set(this.acceptObj, 'work_id', obj.record_id)
      this.$nextTick(() => {
        // 一般推广验收
        if (obj.work_type === 1) {
          this.$refs.LiveAccept.handleOpen()
        } else {
          this.$refs.PromotionAccept.handleOpen()
        }
      })
    },
    handleOpenDhEffect(row) {
      this.platformInfo = {}
      this.platformInfo = deepClone(row)
      this.$refs.DaiHuoEffect.handleOpen()
    },
    // 推广详情
    handleOpenPromotionDetail(obj) {
      this.dialogVisible = false
      let toPath = ''
      if (obj.work_type !== 1) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
      this.$router.push({
        path: toPath,
        query: {
          work_no: obj.work_no,
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
