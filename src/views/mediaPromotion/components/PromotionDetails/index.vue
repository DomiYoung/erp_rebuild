<!--
 * @Descripttion: 一般推广详情
 * @Author: etong
 * @Date: 2022-02-18 13:11:28
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-14 13:21:21
-->
<template>
  <div v-loading="loading" class="pd10 fz-m descriptions-container">
    <el-descriptions :column="6" size="medium" title="基本信息" class="bd pd10 mg_bom_10" content-class-name="text_ellipsis mr_10">
      <el-descriptions-item label="推广号">{{ formdata.work_no }}</el-descriptions-item>
      <el-descriptions-item label="创建人">{{ formdata.create_user }}</el-descriptions-item>
      <el-descriptions-item label="处理人">{{ formdata.handle_user }}</el-descriptions-item>
      <el-descriptions-item label="业务主管">{{ formdata.director_name }}</el-descriptions-item>
      <el-descriptions-item label="验收状态">
        {{ formdata.check_status_name }}
        <span v-if="formdata.check_status >= 23" class="canClick" @click="handlePromotionAccept(formdata)">详情</span>
      </el-descriptions-item>
      <el-descriptions-item label="合作状态">
        {{ formdata.cooperation_status_name }}
        <span v-if="formdata.can_cancel == 3" class="canClick" @click="handleSimpleCencel(formdata, 'detail')">详情</span>
      </el-descriptions-item>

      <el-descriptions-item label="红人昵称">{{ formdata.celeb_nickname }}</el-descriptions-item>
      <el-descriptions-item label="主平台">{{ formdata.plateform_name }}</el-descriptions-item>
      <el-descriptions-item label="粉丝数">{{ formdata.fans_num < 10000?number_format(formdata.fans_num):number_format(formdata.fans_num/10000)+'万' }}</el-descriptions-item>
      <el-descriptions-item label="审批时带货口碑">
        <span class="pointer" @click="handleOpenDhEffect">
          内容: <span class="bluepro">{{ formdata.approval_ecom_content_score ? formdata.approval_ecom_content_score : '-' }} </span>
          直播: <span class="bluepro">{{ formdata.approval_ecom_live_score ? formdata.approval_ecom_live_score : '-' }} </span>
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="预计投放时间">{{ parseTime(formdata.publish_time,'{y}-{m}-{d}') }}</el-descriptions-item>
      <el-descriptions-item label="实际投放时间">{{ parseTime(formdata.launch_date_actual,'{y}-{m}-{d}') }}</el-descriptions-item>

      <el-descriptions-item label="推广平台">{{ formdata.cele_plateform_name }}</el-descriptions-item>
      <el-descriptions-item label="形式">{{ formdata.work_type_name }}</el-descriptions-item>
      <el-descriptions-item label="类型">{{ formdata.promote_type_name }}</el-descriptions-item>
      <el-descriptions-item label="是否挂链">{{ formdata.has_link }}</el-descriptions-item>
      <el-descriptions-item label="商品/品牌">
        <el-tooltip
          :content="formdata.goods_names"
          effect="dark"
          placement="top-start">
          <span class="pointer">
            <span>{{ formdata.goods_names }}</span>
          </span>
        </el-tooltip>
      </el-descriptions-item>
      <el-descriptions-item label="合作方式">{{ formdata.settlement_type_name }}</el-descriptions-item>

      <el-descriptions-item label="推广花费">{{ formdata.can_watch_cost ? number_format(formdata.cost) : '****' }}</el-descriptions-item>
      <el-descriptions-item label="返利">{{ number_format(formdata.rebate) }}</el-descriptions-item>
      <el-descriptions-item label="热门费">{{ number_format(formdata.hot_cost) }}</el-descriptions-item>
      <el-descriptions-item label-class-name="no_colon">
        <span>实际推广金额</span>
        <el-tooltip placement="top" content="实际推广金额=推广金额-返利+热门费">
          <span class="mr_10"><i class="el-icon-warning-outline">:</i></span>
        </el-tooltip>
        <span>{{ formdata.can_watch_cost ? number_format(formdata.actual_cost) : '****' }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="销售服务费">{{ number_format(formdata.preCommissionFee) }}</el-descriptions-item>
      <el-descriptions-item label="累计销售服务费">{{ number_format(formdata.preCommissionFeeSum) }}</el-descriptions-item>

      <el-descriptions-item label="累计销售额">{{ number_format(formdata.alipayAmtSum) }}</el-descriptions-item>
      <el-descriptions-item label="累计ROI">{{ number_format(formdata.promotionRoiSum) }}</el-descriptions-item>
      <el-descriptions-item label="合同状态">
        <span v-if="formdata.contract_status_code=='10'">未发起</span>
        <span v-else :class="formdata.contract_status_code=='12'||formdata.contract_status_code=='16'?'info_color':(formdata.contract_status_code=='15'||formdata.contract_status_code=='17'?'warning_color':'success_color')">{{ formdata.contract_status }}</span>
        <span v-if="formdata.contract_status_code=='20' || formdata.contract_status_code=='17'" class="underline canClick" @click="handleOpenContractPdf(formdata.contract_url)">
          {{ formdata.contract_no }}
        </span>
      </el-descriptions-item>
      <el-descriptions-item label="合同金额">{{ formdata.can_watch_cost ? number_format(formdata.contract_cost) : '****' }}</el-descriptions-item>
      <el-descriptions-item :span="2" label="已付金额">{{ number_format(formdata.settlement_cost) }}</el-descriptions-item>

      <el-descriptions-item :span="6" label="推荐理由">{{ formdata.remark }}</el-descriptions-item>

      <el-descriptions-item label="投放需求">{{ formdata.put_demand }}</el-descriptions-item>
      <el-descriptions-item :span="5" label="补救措施">{{ formdata.remedial_measure }}</el-descriptions-item>
      <el-descriptions-item :span="12" label="媒介专员评价">
        <el-rate
          v-trim
          v-model="formdata.media_person_score"
          style="display:inline-block;"
          disabled />
        <span>{{ formdata.media_person_comment }}</span>
      </el-descriptions-item>
    </el-descriptions>
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane label="效果详情" name="executeDetail" >
        <el-descriptions :column="6" size="medium" content-class-name="text_ellipsis mr_10">
          <el-descriptions-item label="发布链接">
            <el-link :href="detailData1.publish_link" type="primary" target="_blank">{{ detailData1.publish_link }}</el-link>
          </el-descriptions-item>
          <el-descriptions-item label="商品链接">
            <el-link :href="detailData1.sore_platform_link" type="primary" target="_blank">{{ detailData1.sore_platform_link }}</el-link>
          </el-descriptions-item>
          <el-descriptions-item label="商品ID">{{ detailData1.itemid }}</el-descriptions-item>
          <el-descriptions-item label="红人带货昵称">{{ detailData1.daihuo_nickname }}</el-descriptions-item>
          <el-descriptions-item :span="2" label="红人带货ID">{{ detailData1.daihuo_account }}</el-descriptions-item>
          <!-- <el-descriptions-item :span="detailData1.img_uri_list&&detailData1.img_uri_list.length>1?6:1" label="发布截图">
            <UploadFile
              id="logo2"
              :is-allow="false"
              :max-files="999"
              :files="detailData1.img_urls"
            />
          </el-descriptions-item> -->
          <el-descriptions-item :span="6" label="数据分析" label-class-name="bold">
            <el-radio-group v-model="infoType" @change="handleChangeInfoType">
              <el-radio-button label="table">表</el-radio-button>
              <el-radio-button label="graph">图</el-radio-button>
            </el-radio-group>
          </el-descriptions-item>
        </el-descriptions>
        <el-row class="mg_bom_10" style="color: #606266;">
          <el-col :span="4" class="bold">转赞评数据（90天）</el-col>
          <el-col :span="4">最近爬取时间:{{ parseTime(detailData1.recent_crawl_time,'{y}-{m}-{d}') }}</el-col>
        </el-row>
        <CommonTable
          v-show="infoType=='table'"
          :height="380"
          :offset-x="20"
          :offset-y="360"
          :list="detailData1.excel_list"
          :total="0"
          :field-conf="detailFieldConf1"
          :list-loading="detailListLoading1">
          <template slot="roi" slot-scope="slotProps">

            <a
              target="_blank"
              rel="noopener noreferrer"
            >{{ slotProps.row.roi }}</a>
          </template>
          <template slot="daily_enterShopPvTk" slot-scope="scope">
            <span>{{ !scope.row.daily_enterShopPvTk || scope.row.daily_enterShopPvTk ==='0'? '-': scope.row.daily_enterShopPvTk }}</span>
          </template>
          <template slot="cvrPercent" slot-scope="scope">
            <span>{{ !scope.row.cvrPercent || ['0.00%','0%'].includes(scope.row.cvrPercent)? '-': scope.row.cvrPercent }}</span>
          </template>
        </CommonTable>
        <el-row v-show="infoType=='graph'" :gutter="10">
          <el-col>
            <el-radio-group v-model="dataType" size="mini" @change="handleChangeDataType">
              <el-radio-button label="total">累计数据</el-radio-button>
              <el-radio-button label="branch">分日数据</el-radio-button>
            </el-radio-group>
          </el-col>
        </el-row>
        <div v-show="infoType=='graph'" id="detailLine"></div>
      </el-tab-pane>
      <el-tab-pane label="结算详情" name="settlementDetail">
        <el-descriptions :column="6" size="medium" content-class-name="text_ellipsis mr_10">
          <el-descriptions-item label="付款主体公司">{{ detailData2.pay_company_name }}</el-descriptions-item>
          <el-descriptions-item label="付款账户名">{{ detailData2.account_no }}</el-descriptions-item>
        </el-descriptions>
        <CommonTable
          :list="detailData2.settlement_list"
          :total="0"
          :offset-x="20"
          :offset-y="360"
          :field-conf="detailFieldConf2"
          :list-loading="detailListLoading2"/>
      </el-tab-pane>
    </el-tabs>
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
    <!-- 带货效果弹窗 -->
    <DaiHuoEffect ref="DaiHuoEffect" :celebrity_id="formdata.celeb_id" :work_id="formdata.work_id" :work_type="1" />
    <!-- 取消合作新 -->
    <ApplyCancelCooperation ref="ApplyCancelCooperation" :can_cancel="can_cancel" :cancel-type="cancelType" :package_ids="package_ids" @getList="getDetail" />

  </div>
</template>
<script>
import echarts from 'echarts'
import detailApi from '@/api/mediaPromotion/promotionDetail'
import { number_format, parseTime } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import '@/styles/mediaPromotion/index.css'
import PromotionAccept from '@/views/mediaPromotion/PromoteImplementation/PromotionAccept' // 一般推广验收
import LiveAccept from '@/views/mediaPromotion/PromoteImplementation/LiveAccept' // 直播推广验收
import DaiHuoEffect from '../DaiHuoEffect' // 带货效果弹窗
import ApplyCancelCooperation from '../../PromoteImplementation/ApplyCancelCooperation'

export default {
  name: 'PromotionDetails',
  directives: { waves },
  components: { UploadFile, CommonTable, PromotionAccept, LiveAccept, DaiHuoEffect, ApplyCancelCooperation },
  data() {
    return {
      work_no: this.$route.query.work_no,
      activeName: 'executeDetail',
      infoType: 'table',
      loading: false,
      formdata: {},
      detailData1: {
        excel_list: []
      },
      detailData2: {},
      detailFieldConf1: {},
      detailFieldConf2: {},
      detailListLoading1: false,
      detailListLoading2: false,
      detailApiList: [
        'GetExecuteResultDetail4HasLink',
        'GetExecuteResultDetail4NoLink'
      ],
      baseCDNUrl: process.env.BASE_CDN_API,
      acceptObj: {},
      can_cancel: null,
      cancelType: null,
      package_ids: '',
      dataType: 'branch'
    }
  },
  created() {
    this.getInfo()
    this.getDetail()
  },
  methods: {
    number_format,
    parseTime,
    getInfo() {},
    // 获取主内容
    getDetail() {
      this.loading = true
      detailApi.GetExecuteDetail4Promote({ work_no: this.work_no }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.formdata = res.data.res_content
          this.getExecuteDetail()
          this.getSettlementDetail()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.loading = false
      })
    },
    // 根据是否挂链请求明细列表（效果详情）
    getExecuteDetail() {
      this.detailListLoading1 = true
      detailApi[this.detailApiList[this.formdata.whether_link == '是' ? 0 : 1]]({ work_id: this.formdata.work_id, work_launch_id: this.formdata.work_launch_id }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.detailData1 = res.data.res_content.return_data
          this.detailData1.excel_list = this.detailData1.has_link_excel_list || this.detailData1.no_link_excel_list
          this.detailFieldConf1 = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.detailListLoading1 = false
      })
    },
    getSettlementDetail() {
      this.detailListLoading2 = true
      detailApi.GetExecuteSettlementDetail({ work_no: this.work_no }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.detailData2 = res.data.res_content.return_data
          this.detailFieldConf2 = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.detailListLoading2 = false
      })
    },
    // 打开合同
    handleOpenContractPdf(str) {
      window.open(this.baseCDNUrl + str)
    },
    // 单个推广验收按钮
    handlePromotionAccept(obj) {
      // 推广验收只有单个
      this.acceptObj = obj
      this.$nextTick(() => {
        // 一般推广验收
        if (obj.work_type === 1) {
          this.$refs.LiveAccept.handleOpen()
        } else {
          this.$refs.PromotionAccept.handleOpen()
        }
      })
    },
    handleChangeInfoType(val) {
      if (val == 'graph' && this.detailData1.excel_list.length > 0) {
        this.initLineChart(this.detailData1.excel_list)
      }
    },
    handleChangeDataType(val) {
      this.detailData1.excel_list.length > 0 && this.initLineChart(this.detailData1.excel_list)
    },
    // 初始化图表
    initLineChart(lineList) {
      const chartList = this.unique(lineList).reverse()
      const lineChart = echarts.init(document.getElementById('detailLine'))
      let legendList = []
      let legendSelected = {}
      const yAxisList = []
      const seriesList = []
      const colorList = []
      // 区分是否挂链
      if (this.formdata.whether_link == '是') {
        legendList = [
          { name: '销售额', color: 'purple', position: 'left', offset: 80, value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'alipayAmtSum' },
          { name: '店铺点击数', color: '#35b23a', position: 'left', value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'enterShopPvTk' },
          { name: '互动量', color: 'red', position: 'right', value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'interact_num' },
          { name: '曝光量', color: '#409eff', position: 'right', offset: 80, value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'read_count' }
        ]
        legendSelected = {
          '曝光量': true,
          '销售额': true,
          '店铺点击数': true,
          '互动量': false
        }
      } else {
        legendList = [
          { name: '曝光量', color: '#409eff', position: 'left', offset: 80, value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'read_count' },
          { name: '互动量', color: 'red', position: 'left', value: `${this.dataType === 'branch' ? 'daily_' : ''}` + 'interact_num' }
        ]
        legendSelected = {
          '曝光量': true,
          '互动量': false
        }
      }

      legendList.forEach((element, index) => {
        yAxisList.push({
          type: 'value',
          name: element.name,
          position: element.position,
          offset: element.offset,
          splitLine: { show: false },
          axisLine: {
            show: true,
            lineStyle: {
              color: element.color
            }
          }
        })
        seriesList.push({
          name: element.name,
          yAxisIndex: index,
          type: 'line',
          data: chartList.map(item => item[element.value])
        })
        colorList.push(element.color)
      })
      const lineOption = {
        color: colorList,
        grid: {
          top: '10%',
          containLabel: true
        },
        tooltip: {
          trigger: 'axis'
        },
        legend: {
          data: legendList,
          selected: legendSelected
        },
        xAxis: [
          {
            type: 'category',
            axisTick: { show: false },
            data: chartList.map(item => this.parseTime(item.create_time, '{y}-{m}-{d}'))
          }
        ],
        yAxis: yAxisList,
        series: seriesList
      }

      lineChart.setOption(lineOption)
    },
    // 去重方法
    unique(arr1) {
      const res = new Map()
      return arr1.filter((a) => !res.has(a.create_time) && res.set(a.create_time, 1))
    },
    handleOpenDhEffect() {
      this.$refs.DaiHuoEffect.handleOpen()
    },
    //! 单个取消合作
    handleSimpleCencel(record, cancelType) {
      this.can_cancel = record.can_cancel
      this.cancelType = cancelType
      this.package_ids = record.package_id + ''
      this.$nextTick(() => {
        this.$refs.ApplyCancelCooperation.handleOpen()
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.descriptions-container{
  /deep/.el-descriptions-row {
    .el-descriptions-item{
      vertical-align: top;
    }
    .el-descriptions-item__container{
      white-space:nowrap;
      .uploadbox .upload{
        margin:6px 0 !important
      }
    }
    .no_colon{
      margin-right: 0;
    }
    .no_colon::after{
      content: "";
    }
  }
}
#detailLine{
  height: 700px;
}
</style>
