<!--
 * @Descripttion: 直播推广详情
 * @Author: etong
 * @Date: 2022-02-18 13:12:07
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-05 09:41:09
-->
<template>
  <div v-loading="loading" class="pd10 fz-m descriptions-container">
    <div class="bd mg_bom_10">
      <el-descriptions :column="6" style="padding-bottom:0" size="medium" title="基本信息" class="pd10" content-class-name="text_ellipsis mr_10">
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

        <el-descriptions-item label="红人名称">{{ formdata.celeb_nickname }}</el-descriptions-item>
        <el-descriptions-item label="红人粉丝">{{ formdata.fans_num < 10000?number_format(formdata.fans_num):number_format(formdata.fans_num/10000)+'万' }}</el-descriptions-item>
        <el-descriptions-item label="审批时带货口碑">
          <span class="pointer" @click="handleOpenDhEffect">
            内容: <span class="bluepro">{{ formdata.approval_ecom_content_score ? formdata.approval_ecom_content_score : '-' }} </span>
            直播: <span class="bluepro">{{ formdata.approval_ecom_live_score ? formdata.approval_ecom_live_score : '-' }} </span>
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="合作方式">{{ formdata.settlement_type_name }}</el-descriptions-item>
        <el-descriptions-item :span="3" label="直播间信息"> <LiveRoomInfo :work_id="formdata.work_id"/></el-descriptions-item>

        <el-descriptions-item label="推广平台">{{ formdata.cele_plateform_name }}</el-descriptions-item>
        <el-descriptions-item label="预计直播日期">{{ parseTime(formdata.publish_time,'{y}-{m}-{d}') }}</el-descriptions-item>
        <el-descriptions-item label="直播时间">{{ parseTime(formdata.live_date) }}</el-descriptions-item>
        <el-descriptions-item label="合同状态">
          <span v-if="formdata.contract_status_code=='10'">未发起</span>
          <span v-else :class="formdata.contract_status_code=='12'||formdata.contract_status_code=='16'?'info_color':(formdata.contract_status_code=='15'||formdata.contract_status_code=='17'?'warning_color':'success_color')">{{ formdata.contract_status }}</span>
          <span
            v-if="formdata.contract_status_code=='20' || formdata.contract_status_code=='17'"
            :class="formdata.contract_no&&formdata.contract_no.includes('VHT')?'':'underline canClick'"
            @click="handleOpenContractPdf(formdata.contract_url)">
            {{ formdata.contract_no }}
          </span>
        </el-descriptions-item>
        <el-descriptions-item label="合同金额">{{ formdata.can_watch_cost ? number_format(formdata.contract_cost ) : '****' }}</el-descriptions-item>
        <el-descriptions-item label="已付金额">{{ formdata.can_watch_cost ? number_format(formdata.settlement_cost ) : '****' }}</el-descriptions-item>
        <el-descriptions-item :span="6" label="推荐理由">{{ formdata.remark }}</el-descriptions-item>

      </el-descriptions>
      <el-descriptions :colon="false" label-class-name="mg_0" class="mg_bom_10">
        <el-descriptions-item label="">
          <el-table
            :data="formdata.products"
            max-height="200"
            style="width:1000px"
            border
            fit
            stripe
            highlight-current-row>
            <el-table-column type="index" align="center" width="40"/>
            <el-table-column :show-overflow-tooltip="true" width="250" property="goods_name" label="推广商品" />
            <el-table-column :show-overflow-tooltip="true" width="250" property="price_system" label="价格机制" />
            <el-table-column property="celeb_charges" align="right" label="红人佣金">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.celeb_charges) }}</span>
              </template>
            </el-table-column>
            <el-table-column property="ensure_roi" align="right" label="保证ROI">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.ensure_roi) }}</span>
              </template>
            </el-table-column>
            <el-table-column property="ensure_sale_number" align="right" label="保本销售数量">
              <template slot-scope="scope">
                <span>{{ number_format(scope.row.ensure_sale_number,0) }}</span>
              </template>
            </el-table-column>
            <el-table-column property="is_lose_money" align="left" label="纯佣是否亏本">
              <template slot-scope="scope">
                <span v-if="scope.row.is_lose_money === 0">否</span>
                <span v-if="scope.row.is_lose_money === 1">是</span>
              </template>
            </el-table-column>
          </el-table>
        </el-descriptions-item>
      </el-descriptions>
    </div>
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane label="效果详情" name="executeDetail" >
        <el-descriptions :column="6" size="medium" content-class-name="text_ellipsis mr_10">
          <el-descriptions-item label="总销售金额">{{ number_format(detailData1.total_sale_amount) }}</el-descriptions-item>
          <el-descriptions-item label="总销售利润">{{ number_format(detailData1.total_sale_profit) }}</el-descriptions-item>
          <el-descriptions-item label-class-name="no_colon">
            <span>实际利润</span>
            <el-tooltip effect="light" placement="top" content="总销售利润-坑位费">
              <span class="mr_10"><i class="el-icon-warning-outline">：</i></span>
            </el-tooltip>
            <span>{{ number_format(detailData1.total_profit_loss) }}</span>
          </el-descriptions-item>
          <el-descriptions-item label-class-name="no_colon">
            <span>ROI</span>
            <el-tooltip effect="light" placement="top" content="总销售金额/(主播总佣金+坑位费)">
              <span class="mr_10"><i class="el-icon-warning-outline">：</i></span>
            </el-tooltip>
            <span>{{ number_format(detailData1.total_roi) }}</span>
          </el-descriptions-item>
          <el-descriptions-item :span="2" label="红人总佣金">{{ number_format(detailData1.total_live_amount) }}</el-descriptions-item>
          <!--  <el-descriptions-item :span="detailData1.img_uris&&detailData1.img_uris.split(',').length>1?6:1" label="直播截图">
            <UploadFile
              id="logo2"
              :is-allow="false"
              :max-files="999"
              :files="detailData1.img_uris"
            />
          </el-descriptions-item> -->
        </el-descriptions>
        <!-- 商品数据 -->
        <div v-if="detailData1.check_status !== 10">
          <div class="goodsData">
            <div class="goodtitle">
              <span>商品数据</span>
            </div>
            <div v-for="(item,index) in detailData1.cost_and_sale" :key="index" class="goodcon">
              <!-- 单个 -->
              <div class="goodcontit">
                {{ item.oak_spec_name }}
              </div>
              <div class="goodconAl">
                <div class="conal1">
                  <div class="a1">单品信息</div>
                  <div class="a2">
                    <div class="firstLine">C店零售价</div>
                    <div class="secondLine">
                      {{ number_format(item.retail_price) }}
                    </div>
                  </div>
                  <div class="a3">
                    <div class="firstLine">旗舰店日常价</div>
                    <div class="secondLine">
                      {{ number_format(item.daily_price) }}
                    </div>
                  </div>
                  <div class="a4">
                    <div class="firstLine">旗舰店S级价格</div>
                    <div class="secondLine">
                      {{ number_format(item.s_class_price) }}
                    </div>
                  </div>
                  <div class="a5">
                    <div class="firstLine">直播时活动价</div>
                    <div class="secondLine">
                      {{ number_format(item.activity_price) }}
                    </div>
                  </div>
                  <div class="a6">
                    <div class="firstLine">直播间到手价</div>
                    <div class="secondLine">
                      {{ number_format(item.finnal_price) }}
                    </div>
                  </div>
                  <div class="a7">
                    <div class="firstLine">成本价</div>
                    <div class="secondLine">
                      {{ number_format(item.cost_price) }}
                    </div>
                  </div>
                  <div class="a8">
                    <div class="firstLine">邮费</div>
                    <div class="secondLine">
                      {{ number_format(item.freight_amount) }}
                    </div>
                  </div>
                  <div class="a9">
                    <div class="firstLine">税费</div>
                    <div class="secondLine">
                      {{ number_format(item.tax_amount) }}
                    </div>
                  </div>
                  <div class="a10">
                    <div class="firstLine">平台佣金比例</div>
                    <div class="secondLine">
                      {{ item.tb_service_rate }}
                    </div>
                  </div>
                </div>
                <div class="conal2">
                  <div class="a11">
                    <div class="firstLine">平台佣金</div>
                    <div class="secondLine">
                      {{ number_format(item.tb_service_fee) }}
                    </div>
                  </div>
                  <div class="a18">
                    <div class="firstLine">主播佣金比例</div>
                    <div class="secondLine">
                      {{ item.live_commission }}
                    </div>
                  </div>
                  <div class="a19">
                    <div class="firstLine">主播佣金</div>
                    <div class="secondLine">
                      {{ number_format(item.live_amount) }}
                    </div>
                  </div>
                  <div class="a12">
                    <div class="firstLine">总成本</div>
                    <div class="secondLine">
                      {{ number_format(item.live_total_cost) }}
                    </div>
                  </div>
                  <div class="a13">
                    <div class="firstLine">单品盈亏</div>
                    <div class="secondLine">
                      {{ number_format(item.live_profit) }}
                    </div>
                  </div>
                  <div class="a14">销售数据</div>
                  <div class="a15">
                    <div class="firstLine">实际销售金额</div>
                    <div class="secondLine">
                      {{ number_format(item.sales_amount) }}
                    </div>
                  </div>
                  <div class="a16">
                    <div class="firstLine">销售数量</div>
                    <div class="secondLine">
                      {{ item.sales_num }}
                    </div>
                  </div>
                  <div class="a17">
                    <div class="firstLine">销售利润</div>
                    <div class="secondLine">
                      {{ number_format(item.sales_profit) }}
                    </div>
                  </div>

                  <div class="a20">
                    <div class="firstLine">7天退货金额</div>
                    <div class="secondLine">
                      {{ number_format(item.return_amount) }}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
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
import '@/styles/mediaPromotion/index.css'
import detailApi from '@/api/mediaPromotion/promotionDetail'
import { number_format, parseTime, deepClone } from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import CommonTable from '@/components/CommonTable'
import waves from '@/directive/waves' // Waves directive
import LiveRoomInfo from '../LiveRoomInfo' // 直播间信息
import PromotionAccept from '@/views/mediaPromotion/PromoteImplementation/PromotionAccept' // 一般推广验收
import LiveAccept from '@/views/mediaPromotion/PromoteImplementation/LiveAccept' // 直播推广验收
import DaiHuoEffect from '../DaiHuoEffect' // 带货效果弹窗
import ApplyCancelCooperation from '../../PromoteImplementation/ApplyCancelCooperation'

export default {
  name: 'LivePromotionDetails',
  directives: { waves },
  components: { UploadFile, CommonTable, LiveRoomInfo, PromotionAccept, LiveAccept, DaiHuoEffect, ApplyCancelCooperation },
  data() {
    return {
      work_no: this.$route.query.work_no,
      activeName: 'executeDetail',
      infoType: 'table',
      loading: false,
      formdata: {},
      detailData1: {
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
      package_ids: ''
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
      detailApi.GetExecuteDetail4Live({ work_no: this.work_no }).then((res) => {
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
    // 效果详情
    getExecuteDetail() {
      this.detailListLoading1 = true
      detailApi.GetExecuteDetail4LiveWork({ work_id: this.formdata.work_id }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.detailData1 = res.data.res_content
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
    // 结算详情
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
      if (this.formdata.contract_no && this.formdata.contract_no.includes('VHT')) return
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
.goodcon {
  margin-top: 10px;
  .goodcontit {
    padding: 8px 0 8px 10px;
    background: #d7d7d7;
    font-size: 12px;
    font-weight: 700;
  }
  .goodconAl {
    .conal1,
    .conal2 {
      font-size: 12px;
      display: flex;
      > div {
        flex: 1;
        border-left: 1px solid #e1e1e1;
        border-top: 1px solid #e1e1e1;
      }
    }
    .conal2 > div {
      border-bottom: 1px solid #e1e1e1;
    }
    .firstLine {
      padding: 8px 10px;
      text-align: center;
      border-bottom: 1px solid #e1e1e1;
    }
    .secondLine {
      padding: 5px;
      text-align: center;
    }
    .a10,
    .a20 {
      border-right: 1px solid #e1e1e1;
    }
    .a1,
    .a14 {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
.goodtitle {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>

