// 新增直播推广得内容添加
<template>
  <div class="liveBroad newProPlanTable">
    <!-- 表头 -->
    <div class="tableTitle">
      <div class="t1 tc bold p5">红人</div>
      <!-- <div class="t2 tc bold p5">推广平台</div> -->
      <div class="t12 tc bold p12">合作方式</div>
      <div class="t3 tc bold p5">平台</div>
      <div class="t4 tc bold p5">预计直播日期</div>
      <div class="t5 tc bold p5">坑位费</div>
      <div class="t5  bold p5">直播间信息</div>
      <div class="t19 bold p5">推荐理由</div>
      <div class="t5 bold p5">付款方式</div>
      <div class="t12 bold p12">佣金是否开票</div>
      <div class="t12 bold p5">直播测算表</div>
      <div class="t8 tc bold p12">操作</div>
    </div>
    <!-- 结构内容 -->
    <div class="contain">
      <!-- 红人部分 -->
      <div v-for="(item,index) in liveList" :key="index" class="redpart">
        <div class="popularpart">
          <!-- 红人 -->
          <div class="pop1">
            <RedHead :name="item.nick_name" :type="item.celeb_type" :type-name="item.celeb_type_name" :avatar-url="item.celeb_pic"/>
          </div>
          <!-- 合作方式 -->
          <div class="pop12 tc">
            <span v-if="!item.can_edit" class="fz-s">{{ item.settlement_type_name }}</span>
            <el-select v-trim v-else :disabled="!item.can_edit?true:false" v-model="item.settlement_type" filterable style="width:100%" placeholder="选择合作方式">
              <el-option v-for="item in cooperationModeList" :key="item.value_int" :label="item.name" :value="item.value_int"/>
            </el-select>
          </div>
          <!-- 平台 -->
          <div class="pop3 p5 tc">
            <span v-if="!item.can_edit" class="fz-s">{{ item.cele_plateform_code_name }}</span>
            <el-select v-trim v-else :disabled="!item.can_edit?true:false" v-model="item.cele_plateform_code" :class="item.cele_work_type_isError?'input_error':''" filterable style="width:100%" clearable placeholder="选择平台" @change="verifyList('liveList',index,item,checkIsNullList)">
              <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
          </div>
          <!-- 预计直播日期 -->
          <div class="pop4 p5 tc">
            <span v-if="!item.can_edit" class="fz-s">{{ parseTime(item.publish_time,'{y}-{m}-{d}') }}</span>
            <el-date-picker
              v-trim
              v-else
              :disabled="!item.can_edit?true:false"
              :picker-options="pickerOptions0"
              :class="item.publish_time_isError?'input_error':''"
              v-model="item.publish_time"
              style="width:100%;"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择日期"
              @change="verifyList('liveList',index,item,checkIsNullList)"/>
          </div>
          <!-- 坑位费 -->
          <div class="pop5 p5 tc mtop_15">
            <span v-if="!item.can_edit" class="fz-s">{{ item.can_watch_cost? amountFormat(item.cost)+'元':'****' }}</span>
            <el-input v-trim v-else :disabled="!item.can_edit?true:false" :class="item.cost_isError?'input_error':''" v-model="item.cost" style="width:100%;" placeholder="坑位费" @keyup.native="handleKeyUp($event)" @change="verifyList('liveList',index,item,checkIsNullList),handleBudgetCalc()">
              <template slot="append">元</template>
            </el-input>
            <div v-if="(item.can_watch_cost && item.create_user_id === item.current_user_id)|| !item.create_user_id" class="text-left" ><span class="seleGood cp " @click="handleOpenSetCostHiddenDia(item,index)">设置价格隐藏></span></div>
          </div>
          <!-- 直播间信息 -->
          <div class="pop12 p5">
            <div class="seleGoodText">
              <span class="fz-s"></span>
            </div>
            <div class="seleGood fz-s" @click="handleEditRoomInfo(index,item)">
              >完善直播间信息
              <!-- {{ (item.live_timespan_once || item.live_timespan_weekly || item.live_style || item.enunciation || item.assistant_style || item.live_category_hobby || (item.is_team === 0 || item.is_team === 1) || item.private_zone || item.last_uv || item.last_sales_volume || item.last_refund_volume || item.last_price) ? '>编辑' : '>完善直播间信息' }} -->
            </div>
          </div>
          <!-- 推荐理由 -->
          <div class="pop7 p5">
            <el-tooltip v-if="!item.can_edit" :content="item.remark" class="item" effect="dark" placement="top">
              <div slot="content">
                <span class="preWrap">{{ item.remark }}</span>
              </div>
              <span v-if="!item.can_edit" class="fz-s textEmphasis">{{ item.remark }}</span>
            </el-tooltip>
            <el-input
              v-else
              v-model="item.remark"
              :disabled="!item.can_edit?true:false"
              :class="item.remark_isError?'input_error':''"
              :rows="5"
              type="textarea"
              :maxlength="liveRemarkLength"
              show-word-limit
              style="width:100%;"
              :placeholder="`最多${liveRemarkLength}字`"
              @change="verifyList('liveList',index,item,checkIsNullList)"/>
          </div>
          <!-- 付款方式 -->
          <div class="pop5 p5">
            <span v-if="!item.can_edit" class="fz-s">{{ item.pay_type_name }}</span>
            <el-select v-trim v-else v-model="item.pay_type" :class="item.pay_type_isError?'input_error':''" filterable style="width:100%" clearable placeholder="付款方式" @change="verifyList('liveList',index,item,checkIsNullList)">
              <el-option v-for="item in payTypeList" :key="item.value" :label="item.name" :value="+item.value"/>
            </el-select>
          </div>
          <!-- 佣金是否开票 -->
          <div class="pop12 p5">
            <span v-if="!item.can_edit" class="fz-s">{{ item.commission_is_invoice_name }}</span>
            <el-select v-trim v-else v-model="item.commission_is_invoice" :class="item.commission_is_invoice_isError?'input_error':''" filterable style="width:100%" clearable placeholder="佣金是否开票" @change="verifyList('liveList',index,item,checkIsNullList)">
              <el-option v-for="item in commissionInvoiceList" :key="item.value" :label="item.name" :value="+item.value"/>
            </el-select>
          </div>
          <!-- 直播测算表 -->
          <div class="pop9 p5">
            <span v-if="!item.can_edit" class="fz-s">{{ item.calculate_url }}</span>
            <el-input v-trim v-else :class="item.calculate_isError && !item.calculate_url ?'input_error':''" v-model="item.calculate_url "/>
          </div>
          <!-- 操作 -->
          <div class="pop8 p5">
            <div class="operationBtn">
              <div v-if="!item.status || ((item.create_user_id === item.current_user_id) && (item.status == 1 || item.status == 20 || item.status == 3))" @click="handleDeleteLive(index,item)">
                <span class="el-icon-delete red f20"> </span>
              </div>
            </div>
          </div>
        </div>
        <div class="calculate_url">
          <span >坑位费≥2w或佣金≥35%,请录入测算表文档链接</span>
        </div>

        <!-- 商品部分 -->
        <div class="goodpart">
          <!-- 左侧部分 -->
          <div class="goodLeft"></div>
          <!-- 右侧部分用表格做 -->
          <div class="goodRight">
            <el-table :max-height="400" :data="item.live_record_product" border fit style="width:100%;">
              <el-table-column label="序号" align="center" type="index" width="40"/>
              <el-table-column label="推广商品" min-width="240" prop="goods_id" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.goods_name }}</span>
                  <el-select v-trim v-else :disabled="!item.can_edit?true:false" v-model="scope.row.goods_id" :class="scope.row.goods_id_isError?'input_error':''" filterable style="100%" clearable placeholder="选择商品" @change="verifyListSon(scope.$index,scope.row),changeGoodsNo(scope.row,goodsLiveList)">
                    <el-option v-for="a in goodsLiveList" :key="scope.$index+a.goods_id" :label="a.goods_name" :value="a.goods_id"/>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="价格机制" min-width="180" prop="price_system" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.price_system }}</span>
                  <el-input v-trim v-else :disabled="!item.can_edit?true:false" v-model="scope.row.price_system" :class="scope.row.price_system_isError?'input_error':''" style="width:100%;" placeholder="价格机制" @change="verifyListSon(scope.$index,scope.row)"/>
                </template>
              </el-table-column>
              <el-table-column label="红人佣金" width="150" prop="celeb_charges" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.celeb_charges }}%</span>
                  <el-input v-trim v-else :disabled="!item.can_edit?true:false" v-model="scope.row.celeb_charges" :class="scope.row.celeb_charges_isError?'input_error':''" style="width:100%;" placeholder="佣金" @keyup.native="handleKeyUpCommissRate($event)" @change="verifyListSon(scope.$index,scope.row,item)">
                    <template slot="append">%</template>
                  </el-input>
                </template>
              </el-table-column>
              <el-table-column label="保证ROI" width="150" prop="ensure_roi" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.ensure_roi }}</span>
                  <el-input v-trim v-else :disabled="!item.can_edit?true:false" v-model.number.trim="scope.row.ensure_roi" style="width:100%;" placeholder="1-10"/>
                </template>
              </el-table-column>
              <el-table-column label="保本销售数量" width="150" prop="ensure_sale_number" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.ensure_sale_number }}</span>
                  <el-input v-trim v-else :disabled="!item.can_edit?true:false" v-model="scope.row.ensure_sale_number" :class="scope.row.ensure_sale_number_isError?'input_error':''" style="width:100%;" placeholder="件数" @change="verifyListSon(scope.$index,scope.row)"/>
                </template>
              </el-table-column>
              <el-table-column label="纯佣是否亏本" width="150" prop="is_lose_money" align="center">
                <template slot-scope="scope">
                  <span v-if="!item.can_edit" class="fz-s">{{ scope.row.is_lose_money?"是":"否" }}</span>
                  <el-select v-trim v-else :disabled="!item.can_edit?true:false" v-model="scope.row.is_lose_money" :class="scope.row.is_lose_money_isError?'input_error':''" filterable style="100%" clearable placeholder="纯佣是否亏本" @change="verifyListSon(scope.$index,scope.row)">
                    <el-option v-for="item in isloseList" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </template>
              </el-table-column>
              <el-table-column label="操作" min-width="150" prop="work_type" align="center">
                <template slot-scope="scope">
                  <div v-if="!item.status || ((item.create_user_id === item.current_user_id) && (item.status == 1 || item.status == 20 || item.status == 3))" class="operationBtn">
                    <div @click="handleGoodsAddLive(item,scope.$index,scope.row)">
                      <span class="el-icon-circle-plus-outline f20"></span>
                    </div>
                    <div v-if="scope.$index !== 0" @click="handleGoodsDeleteLive(item,scope.$index,scope.row)">
                      <span class="el-icon-delete red f20"> </span>
                    </div>
                  </div>
                </template>
              </el-table-column>
            </el-table>

          </div>
        </div>
      </div>
    </div>
    <!-- 完善直播间信息 -->
    <LiveRoomInfo ref="LiveRoomInfo" :live-obj="liveObj" :index-data="indexData" @handleBackLiveInfo="handleBackLiveInfo"/>
    <!-- 设置价格隐藏 -->
    <SetCostHidden ref="SetCostHidden" @handleSetCostHiddenFunc="handleSetCostHiddenFunc" />
  </div>
</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/newPromotionPlan'
import { GetBaseDataByCodetype } from '@/api/common' // 公用接口
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, addClac } from '@/utils/index'
import RedHead from '../components/RedHead' // 红人头像
import LiveRoomInfo from './LiveRoomInfo' // 完善直播间信息
import SetCostHidden from './SetCostHidden' // 设置价格隐藏
export default {
  name: 'LiveBroad',
  directives: { waves },
  components: {
    RedHead,
    LiveRoomInfo,
    SetCostHidden
  },
  props: {
    // 上面选择的商品的信息
    goodsLiveList: {
      type: Array,
      default: () => []
    },
    plateformList: {
      type: Array,
      default: () => []
    },
    liveList: {
      type: Array,
      default: () => []
    },
    pickerOptions0: {
      type: Object,
      default: () => {}
    },
    // 一般推广合作方式
    celebSettlementTypeList: {
      type: Array,
      default: () => []
    },
    // 佣金是否开票下拉列表
    commissionInvoiceList: {
      type: Array,
      default: () => []
    },
    // 付款方式
    payTypeList: {
      type: Array,
      default: () => []
    },
    // 推荐理由字数控制
    liveRemarkLength:{
      type: null,
      default:0
    }
  },
  data() {
    return {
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
      // 完善直播间信息
      liveObj: {},
      indexData: null, // 记录点击的当前的红人索引
      checkIsNullList: [
        'cele_plateform_code',
        'cost',
        'publish_time',
        'pay_type',
        'commission_is_invoice',
        'remark'
      ], // 需要检测是否为空的字段
      deleteList: [],
      cooperationModeList: [], // 直播推广合作方式
      calculateStatus: false
    }
  },
  watch: {
    liveList: {
      handler(newValue, oldValue) {
        this.$emit('update:liveList', newValue)
        newValue.forEach(l => {
          if (!l.settlement_type) {
            this.$set(l, 'settlement_type', 2)
          }
        })
      },
      deep: true
    },
    celebSettlementTypeList: {
      handler(newValue, oldValue) {
        this.cooperationModeList = newValue.filter(c => +c.memo === 1)
      },
      deep: true,
      immediate: true
    }
  },
  mounted() {
    // this.getInfo()
  },
  methods: {
    parseTime,
    amountFormat,
    addClac,
    // getInfo() {
    //   // 合作方式
    //   GetBaseDataByCodetype({ codetype: 'celeb_settlement_type' }).then(response => {
    //     if (+response.data.res_status_code === 0) {
    //       const arr = response.data.res_content
    //       this.celebSettlementTypeList = arr.filter(c => +c.memo === 1)
    //     } else {
    //       this.$message({
    //         type: 'error',
    //         message: response.data.res_message
    //       })
    //     }
    //   })
    // },
    // 打开设置价格隐藏弹框
    handleOpenSetCostHiddenDia(item, index) {
      this.indexData = index
      this.$refs.SetCostHidden.openDialog(item, item.record_id, item.cost_hidden)
    },
    // 设置价格隐藏
    handleSetCostHiddenFunc(costFormdata) {
      this.$set(this.liveList[this.indexData], 'cost_hidden', costFormdata.cost_hidden)
    },
    // 完善直播间信息,每条数据的记录
    handleEditRoomInfo(index, item) {
      // 直播间信息
      this.liveObj = JSON.parse(JSON.stringify(item))
      this.indexData = index
      this.$refs.LiveRoomInfo.handleOpen()
    },
    //! 直播间信息的完善
    handleBackLiveInfo(obj, index) {
      // 循环赋值给当前的值
      this.$set(
        this.liveList[index],
        'live_timespan_once',
        obj.live_timespan_once
      )
      this.$set(
        this.liveList[index],
        'live_timespan_weekly',
        obj.live_timespan_weekly
      )
      this.$set(this.liveList[index], 'live_style', obj.live_style)
      this.$set(this.liveList[index], 'enunciation', obj.enunciation)
      this.$set(this.liveList[index], 'assistant_style', obj.assistant_style)
      this.$set(
        this.liveList[index],
        'live_category_hobby',
        obj.live_category_hobby
      )
      this.$set(this.liveList[index], 'is_team', obj.is_team)
      this.$set(this.liveList[index], 'private_zone', obj.private_zone)
      this.$set(this.liveList[index], 'last_uv', obj.last_uv)
      this.$set(
        this.liveList[index],
        'last_sales_volume',
        obj.last_sales_volume
      )
      this.$set(
        this.liveList[index],
        'last_refund_volume',
        obj.last_refund_volume
      )
      this.$set(this.liveList[index], 'last_price', obj.last_price)
    },
    //! 添加红人按钮
    handleAddRedLive(index, item) {
      const obj = JSON.parse(JSON.stringify(item))
      this.liveList.splice(index + 1, 0, obj)
      this.handleBudgetCalc()
    },
    //! 删除红人按钮
    handleDeleteLive(index, item) {
      if (item.status == 1 || item.status == 20) {
        this.$confirm('删除后不可恢复，确认删除这条推广?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.handleGetDeleteList(item)
            this.liveList.splice(index, 1)
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消删除'
            })
          })
      } else {
        this.handleGetDeleteList(item)
        this.liveList.splice(index, 1)
      }

      this.handleBudgetCalc()
    },
    handleGetDeleteList(item) {
      if (item.record_id) {
        this.deleteList.push(item.record_id)
      }
    },

    //! 商品的添加
    handleGoodsAddLive(item, index, row) {
      item.live_record_product.splice(index + 1, 0, { is_lose_money: 0 })
    },
    //! 商品的删除
    handleGoodsDeleteLive(item, index, row) {
      item.live_record_product.splice(index, 1)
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
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        if (Number(e.target.value) <= 100) {
          e.target.value = e.target.value.replace(reg, '$2$3$4')
        } else {
          e.target.value = ''
        }
      } else {
        e.target.value = ''
      }
    },
    //! 计算预计花费费用
    handleBudgetCalc() {
      this.$emit('handleBudgetCalc')
    },
    // 切换商品的时候更新商品名称
    changeGoodsNo(item, list) {
      list.forEach(element => {
        if (element.goods_id == item.goods_id) { this.$set(item, 'goods_name', element.goods_name) }
      })
    },
    // todo 克帅同步修改
    verifyList(source, index, item, checkIsNullList) {
      if (source === 'liveList') {
        // 非空校验
        checkIsNullList.forEach(element => {
          if (
            item[element] === '' ||
            item[element] === null ||
            item[element] === undefined
          ) {
            this.$set(item, element + '_isError', true)
          } else {
            this.$set(item, element + '_isError', false)
          }
        })
        // 直播测算表校验
        if (item.cost) {
          if (Number(item.cost) >= 20000) {
            this.$set(item, 'calculate_isError', true)
          } else {
            !this.calculateStatus && this.$set(item, 'calculate_isError', false)
          }
        }
      }
    },
    verifyListSon(index, item, fatherItem) {
      if (fatherItem) {
        if (fatherItem.live_record_product) {
          const list = fatherItem.live_record_product
          this.calculateStatus = !!list.some(v => v.celeb_charges >= 35)
          if (this.calculateStatus) {
            this.$set(fatherItem, 'calculate_isError', true)
          } else {
            !(Number(fatherItem.cost) >= 20000) && this.$set(fatherItem, 'calculate_isError', false)
          }
        }
      } else {
        [
          'goods_id',
          'price_system',
          'celeb_charges',
          'ensure_sale_number',
          'is_lose_money'
        ].forEach(element => {
          if (
            item[element] === '' ||
          item[element] === null ||
          item[element] === undefined
          ) {
            this.$set(item, element + '_isError', true)
          } else {
            this.$set(item, element + '_isError', false)
          }
        })
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.p5 {
  padding: 0 5px;
}
.tc {
  text-align: center;
}
.flc {
  display: flex;
  align-items: center;
}
.red {
  color: red;
}
.operationBtn {
  display: flex;
  justify-content: center;
  align-items: center;
  div {
    margin-right: 10px;
    text-align: center;
  }
}
.f20 {
  font-size: 20px;
  cursor: pointer;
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
.tableTitle {
  color: #909399;
  font-size: 12px;
  display: flex;
  padding: 6px 2px 8px 2px;
  border-bottom: 1px solid #ecedf4;
  .t1 {
    width: 180px;
  }
  .t2 {
    width: 150px;
  }
  .t3 {
    width: 150px;
  }
  .t4 {
    width: 150px;
  }
  .t5 {
    width: 180px;
  }
  .t6 {
    width: 220px;
  }
  .t7 {
    width: 250px;
  }
  .t8 {
    flex: 1;
  }
  .t12{
    width: 120px;
  }
  .t19 {
    width: 190px;
  }
}
.contain {
  .redpart {
    padding-bottom: 15px;
    margin-top: 10px;
    border-bottom: 1px solid #f2f2f2;
  }
  .popularpart {
    display: flex;
    align-items: center;
    .pop1 {
      width: 180px;
      padding: 2px 0;
      text-align: center;
    }
    .pop2 {
      width: 150px;
    }
    .pop3 {
      width: 150px;
    }
    .pop4 {
      width: 150px;
    }
    .pop5 {
      width: 180px;
    }
    .pop6 {
      width: 220px;
    }
    .pop7 {
      width: 250px;
      padding-top: 5px;
      .textEmphasis {
        max-width:250px;
        font-size: 12px;
        display: inline-block;
        white-space: nowrap;
        text-overflow: ellipsis;
        overflow: hidden;
        margin: 0 0 0 5px;
      }
    }
    .pop8 {
      flex: 1;
    }
    .pop9{
      width: 150px;
    }
    .pop12{
      width: 120px;
    }
    .pop10{
      width: 80px;
    }

  }
  .goodpart {
    display: flex;
    margin-top: 10px;
    .goodLeft {
      width: 190px;
    }
    .goodRight {
      flex: 1;
      min-width: 0;
    }
  }
}
.preWrap{
  white-space:pre-wrap
}
.calculate_url {
  float: right;
  font-size: 12px;
  margin-top: -15px;
    color: #dfaf67;
    margin-right: 40px;
}
</style>
