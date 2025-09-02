<template>
  <!-- 列表中直播间信息展示的公用组件 mks-->
  <el-popover
    placement="right"
    title="直播间信息"
    width="400"
    trigger="click"
    @show="handleShow"
  >
    <div v-loading="loading" class="liveInfo">
      <div v-if="objData.live_timespan_once" class="liveRow">
        <div class="liverowleft">单次直播时长</div>
        <div class="liverowright">
          {{ objData.live_timespan_once }}
        </div>
      </div>
      <div v-if="objData.live_timespan_weekly" class="liveRow">
        <div class="liverowleft">单周直播时长</div>
        <div class="liverowright">
          {{ objData.live_timespan_weekly }}
        </div>
      </div>
      <div v-if="objData.live_style" class="liveRow">
        <div class="liverowleft">直播间风格</div>
        <div class="liverowright">
          {{ objData.live_style }}
        </div>
      </div>
      <div v-if="objData.enunciation" class="liveRow">
        <div class="liverowleft">直播口条质量</div>
        <div class="liverowright">
          {{ objData.enunciation }}
        </div>
      </div>
      <div v-if="objData.assistant_style" class="liveRow">
        <div class="liverowleft">直播助理质量</div>
        <div class="liverowright">
          {{ objData.assistant_style }}
        </div>
      </div>
      <div v-if="objData.is_team !== null && objData.is_team !== ''" class="liveRow">
        <div class="liverowleft">是否团队操作</div>
        <div class="liverowright">
          {{ objData.is_team === 1 ? '是' : '否' }}
        </div>
      </div>
      <div v-if="objData.live_category_hobby" class="liveRow">
        <div class="liverowleft">主播类目爱好</div>
        <div class="liverowright">
          {{ objData.live_category_hobby }}
        </div>
      </div>
      <div v-if="objData.private_zone" class="liveRow">
        <div class="liverowleft">私域流量规模</div>
        <div class="liverowright">
          {{ objData.private_zone }}
        </div>
      </div>
      <div v-if="objData.last_uv" class="liveRow">
        <div class="liverowleft">近3场直播平均在线人数</div>
        <div class="liverowright">
          {{ objData.last_uv }}
        </div>
      </div>
      <div v-if="objData.last_sales_volume" class="liveRow">
        <div class="liverowleft">近3场直播平均成交件数</div>
        <div class="liverowright">
          {{ objData.last_sales_volume }}
        </div>
      </div>
      <div v-if="objData.last_refund_volume" class="liveRow">
        <div class="liverowleft">近3场直播平均退货件数</div>
        <div class="liverowright">
          {{ objData.last_refund_volume }}
        </div>
      </div>
      <div v-if="objData.last_price" class="liveRow">
        <div class="liverowleft">近3场直播平均成交单价</div>
        <div class="liverowright">
          {{ amountFormat(objData.last_price) }}
        </div>
      </div>
    </div>
    <span slot="reference" :class="{ 'fz-s':true,colord9:whether_extended,color409:!whether_extended }" style="margin-left:15px;cursor:pointer;">
      <i class="el-icon-info"></i>
      <span>直播间信息</span>
    </span>
  </el-popover>
</template>

<script>
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { parseTime, amountFormat } from '@/utils/index'
export default {
  name: 'LiveRoomInfo',
  props: {
    work_id: {
      type: [Number, String]
    },
    whether_extended: {
      type: [Number, String],
      default: 0
    } // 是否超期
  },
  data() {
    return {
      objData: {}, // 直播信息
      loading: false
    }
  },
  methods: {
    amountFormat,
    // 显示时触发
    handleShow() {
      this.loading = true
      Api.GetLiveRoomInfo({
        work_id: this.work_id
      }).then(res => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.objData = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
    .liveInfo{
        padding:0px 20px 20px 20px;
        font-size: 12px;
    }
    .liveRow{
        display: flex;
        padding:5px 0;
        .liverowleft{
            width:80px;
            color:#bfbfbf;
        }
        .liverowright{
            margin-left:30px;
            flex:1;
            min-width: 0;
        }
    }
    .color409{
        color:#409eff;
    }
</style>
