<template>
  <div>
    <el-dialog :title="`编辑合作—${celeb_nickname}`" :close-on-click-modal="true" :visible.sync="dialogFormVisible" :append-to-body="true" width="80%">
      <div class="liveEditCooper newAddScheme">
        <div class="thead">
          <div class="t1 plr10 bold">合作方式</div>
          <div class="t1 plr10 bold">平台/形式</div>
          <div class="t2 plr10 bold">预计直播日期</div>
          <div class="t3 plr10 bold">坑位费</div>
          <div class="t4 plr10 bold">直播间信息</div>
          <div class="t5 plr10 bold">推荐理由</div>
          <div class="t4 plr10 bold">付款方式</div>
          <div class="t2 plr10 bold">佣金是否开票</div>
          <div class="t5 plr10 bold">直播测算表</div>
        </div>
        <div class="tbody">
          <div class="c1 plr10">
            <el-select v-trim v-model="liveObj.settlement_type" filterable style="100%" placeholder="选择平台">
              <el-option v-for="item in cooperationModeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
            </el-select>
          </div>
          <div class="c1 plr10">
            <el-select v-trim v-model="liveObj.cele_plateform_code" filterable style="100%" placeholder="选择平台">
              <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </div>
          <div class="c2 plr10">
            <el-date-picker v-trim :picker-options="pickerOptions" :clearable="false" v-model="liveObj.publish_time" style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择日期"/>
          </div>
          <div class="c3 plr10">
            <el-input v-trim v-model="liveObj.cost" style="width:100%;" placeholder="坑位费" @keyup.native="handleKeyUp($event)">
              <template slot="append">元</template>
            </el-input>
          </div>
          <div class="c4 plr10">
            <div class="seleGood fz-s" @click="handleEditRoomInfo()">
              {{ (liveObj.live_timespan_once || liveObj.live_timespan_weekly || liveObj.live_style || liveObj.enunciation || liveObj.assistant_style || liveObj.live_category_hobby || (liveObj.is_team === 0 || liveObj.is_team === 1) || liveObj.private_zone || liveObj.last_uv || liveObj.last_sales_volume || liveObj.last_refund_volume || liveObj.last_price) ? '>编辑' : '>完善直播间信息' }}
            </div>
          </div>
          <div class="c5 plr10">
            <el-input v-model="liveObj.remark" :rows="3" type="textarea" maxlength="300" show-word-limit style="width:100%;" placeholder="最多300字"/>
          </div>

          <div class="c4 plr10">
            <el-select v-trim v-model="liveObj.pay_type" filterable style="width:100%" clearable placeholder="付款方式">
              <el-option v-for="item in payTypeList" :key="item.value" :label="item.name" :value="+item.value"/>
            </el-select>
          </div>
          <div class="c2 plr10">
            <el-select v-trim v-model="liveObj.commission_is_invoice" filterable style="width:100%" clearable placeholder="佣金是否开票">
              <el-option v-for="item in commissionInvoiceList" :key="item.value" :label="item.name" :value="+item.value"/>
            </el-select>
          </div>
          <div class="c5 plr10">
            <el-input v-trim v-model="liveObj.calculate_url " :class="(Number(liveObj.cost) >= 20000 || calculateStatus) && !liveObj.calculate_url?'input_error':''" style="width:100%" clearable/>
          </div>
        </div>
        <div class="calculate_url">
          <span >坑位费≥2w或佣金≥35%,请录入测算表文档链接</span>
        </div>
        <!-- 推广商品列表 -->
        <div class="goodHead">
          <div class="goodH1 plr10">推广商品</div>
          <div class="goodH2 plr10">价格机制</div>
          <div class="goodH3 plr10">红人佣金</div>
          <div class="goodH4 plr10">保证ROI</div>
          <div class="goodH5 plr10">保本销售数量</div>
          <div class="goodH6 plr10">纯佣是否亏本</div>
          <div class="goodH7 plr10"></div>
        </div>
        <div v-for="(item,index) in liveObj.live_record_product" :key="index" class="goodBody">
          <div class="b1 plr10">
            <el-select v-trim v-model="item.goods_id" filterable style="width:100%" placeholder="选择商品">
              <el-option v-for="a in liveObj.project_hasSelect_product" :key="index+a.goods_id" :label="a.goods_name" :value="a.goods_id"/>
            </el-select>
          </div>
          <div class="b2 plr10">
            <el-input v-trim v-model="item.price_system" style="width:100%;" clearable placeholder="价格机制"/>
          </div>
          <div class="b3 plr10">
            <el-input v-trim v-model="item.celeb_charges" style="width:100%;" placeholder="佣金" @keyup.native="handleKeyUpCommissRate($event)">
              <template slot="append">%</template>
            </el-input>
          </div>
          <div class="b4 plr10">
            <el-input v-trim v-model.number.trim="item.ensure_roi" style="width:100%;" placeholder="1-10"/>
          </div>
          <div class="b5 plr10">
            <el-input v-trim v-model="item.ensure_sale_number" style="width:100%;" placeholder="件数"/>
          </div>
          <div class="b6 plr10">
            <el-select v-trim v-model="item.is_lose_money" filterable style="100%" clearable placeholder="纯佣是否亏本">
              <el-option v-for="a in isloseList" :key="a.value" :label="a.name" :value="a.value"/>
            </el-select>
          </div>
          <div class="b7 plr10">
            <span class="el-icon-circle-plus-outline f20" @click="handleAddCopy(index,item)"></span>
            <span v-if="index != 0" class="el-icon-delete red f20" @click="handleDeleteCopy(index)"></span>
          </div>
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <div class="footerDialog">
          <div class="red94 fz-s">
            <span v-if="isShowTip">推广金额、佣金增加，合作方式、合作形式、付款方式、商品变更后，该条推广需要重新审批</span>
          </div>
          <div>
            <el-button @click="dialogFormVisible = false">取 消</el-button>
            <el-button :loading="saveLoading" type="primary" @click="handleSure">保 存</el-button>
          </div>
        </div>
      </span>
    </el-dialog>
    <LiveRoomInfo ref="LiveRoomInfo"/>
  </div>
</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import LiveRoomInfo from '../../NewPromotionPlan/LiveRoomInfo' // 完善直播间信息
import { parseTime } from '@/utils/index'
export default {
  name: 'LiveEditCooper',
  components: {
    LiveRoomInfo
  },
  props: {
    celeb_nickname: {
      type: String
    },
    package_id: {
      type: [String, Number]
    },
    isShowTip: {
      type: [String, Number],
      default: 0
    }
  },
  data() {
    return {
      saveLoading: false,
      dialogFormVisible: false,
      liveObj: {}, // 直播数据
      plateformList: [], // 平台list
      isloseList: [
        {
          name: '否',
          value: 0
        },
        {
          name: '是',
          value: 1
        }
      ],
      pickerOptions: {},
      cooperationModeList: [], // 合作方式
      commissionInvoiceList: [], // 佣金是否开票list
      payTypeList: [], // 付款方式list
      calculateStatus: false
    }
  },
  watch: {
    dialogFormVisible(newValue, oldValue) {
      if (newValue) {
        Api.GetLivePromote({
          package_id: this.package_id
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.liveObj = res.data.res_content
            this.calculateHandle()
            this.pickerOptions = {
              disabledDate: time => {
                return time.getTime() < Date.now() - 8.64e7 // 当天及未来可选
              }
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    getInfo() {
      this.handleCommonReauest('cele_plateform_code', 'plateformList') // 平台list
      this.handleCommonReauest('celeb_settlement_type', 'cooperationModeList') // 类型list
      this.handleCommonReauest('celeb_commission_is_invoice', 'commissionInvoiceList') // 佣金是否开票list
      this.handleCommonReauest('celeb_promote_pay_type', 'payTypeList') // 付款方式list
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then(response => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
          if (str === 'celeb_settlement_type') {
            // memo为1代表直播推广的合作方式
            this[strList] = this[strList].filter(c => +c.memo === 1)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 打开直播推广
    handleOpen() {
      this.dialogFormVisible = true
    },
    handleEditRoomInfo() {
      this.$refs.LiveRoomInfo.handleOpen()
    },
    // 点击添加按钮
    handleAddCopy(index, item) {
      const obj = JSON.parse(JSON.stringify(item))
      this.liveObj.live_record_product.splice(index, 0, obj)
    },
    // 点击删除按钮
    handleDeleteCopy(index) {
      this.liveObj.live_record_product.splice(index, 1)
    },
    // 保存
    handleSure() {
      if ((Number(this.liveObj.cost) >= 20000 || this.calculateStatus) && !this.liveObj.calculate_url) {
        return this.$message({
          type: 'error',
          message: '请完善必填项'
        })
      }
      this.saveLoading = true
      Api.LivePromoteEdit({
        ...this.liveObj
      }).then(res => {
        this.saveLoading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.dialogFormVisible = false
          this.$emit('handleUpdateList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 输入佣金比例
    handleKeyUpCommissRate(e) {
      console.log('拿到的值', e.target.value, this.liveObj.live_record_product)
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        if (Number(e.target.value) <= 100) {
          this.calculateHandle()
          e.target.value = e.target.value.replace(reg, '$2$3$4')
        } else {
          e.target.value = ''
        }
      } else {
        e.target.value = ''
      }
    },
    // 佣金必填校验
    calculateHandle() {
      const list = this.liveObj && this.liveObj.live_record_product
      this.calculateStatus = list.some(v => Number(v.celeb_charges) >= 35)
    }

  }
}
</script>

<style lang="scss" scoped>
.plr10{
    padding:0 10px;
}
.liveEditCooper{
    font-size:14px;
}
.thead{
    display: flex;
    align-items: center;
    height: 50px;
    line-height: 50px;
    background: #f2f2f2;
    color:#909399;
    .t1{
        flex:2;
    }
    .t2{
        flex:2;
    }
    .t3{
        flex:2;
    }
    .t4{
        flex:3;
    }
    .t5{
        flex:4;
    }
}
.tbody{
    display: flex;
    height:80px;
    align-items: center;
    .c1{
        flex:2;
    }
    .c2{
        flex:2;
    }
    .c3{
        flex:2;
    }
    .c4{
        flex:3;
    }
    .c5{
        flex:4;
    }
}

.seleGood {
  cursor: pointer;
  color: #67a0eb;
  display: inline-block;
}
.seleGoodText {
  line-height: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.goodHead{
    display: flex;
    align-items: center;
    height: 50px;
    line-height: 50px;
    background: #f2f2f2;
    color:#909399;
    .goodH1{
        flex:3;
    }
    .goodH2{
        flex:3;
    }
    .goodH3{
        flex:1;
    }
    .goodH4{
        flex:1;
    }
    .goodH5{
        flex:1;
    }
    .goodH6{
        flex:1;
    }
    .goodH7{
        flex:1;
    }
}
.goodBody{
    display: flex;
    height:40px;
    align-items: center;
    border-bottom:1px solid #eee;
    .b1{
        flex:3;
    }
    .b2{
        flex:3;
    }
    .b3{
        flex:1;
    }
    .b4{
        flex:1;
    }
    .b5{
        flex:1;
    }
    .b6{
        flex:1;
    }
    .b7{
        flex:1;
        display: flex;
        justify-content: space-around;
    }
}
.f20 {
  font-size: 20px;
  cursor: pointer;
}
.footerDialog{
    display: flex;
    align-items: center;
    justify-content: space-between;
}
.red94 {
    color: #f56c6c;
}

.calculate_url {
  font-size: 12px;
  margin-top: -20px;
    color: #dfaf67;
    display: flex;
    justify-content: flex-end;
}
</style>
