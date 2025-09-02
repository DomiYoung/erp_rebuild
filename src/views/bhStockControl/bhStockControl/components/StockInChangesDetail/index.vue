<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-04-06 15:09:23
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <!-- <sticky :stickyTop="104" :zIndex="10" width="100%" :position="'fixed'" style="height: 36px;"> -->
    <div class="flex-box">
      <div class="header">
        <el-row v-loading="saveLoading" class="headInfo-container">
          <div class="opr-header-container">
            <el-col :span="16">
              <!-- && formdata.status === '10' -->
              <el-button v-waves v-if="detailType=='view'" size="mini" class="primary-btn hasIcon-btn" type="primary" icon="el-icon-s-promotion" @click="wdtCreateOrder">旺店通建单</el-button>
            </el-col>
            <el-col :span="8" class="right-align-center">
              <!-- <span v-if="formdata.update_time" class="fz-s">最后一次同步时间: {{parseTime(formdata.update_time)}}</span>
                        <el-button v-waves round size="mini" class="filter-item coloraaa hasIcon-btn" icon="el-icon-refresh" :loading="syncDataLoading" @click="syncLastestData">获取最新数据</el-button> -->
              <el-button-group>
                <el-button :disabled="btnPrev?false:true" size="mini" class="special-mini-button coloraaa" @click="handleArrowUp">
                  <el-tooltip class="item" effect="dark" content="上一个记录" placement="top-start">
                    <i class="el-icon-arrow-left fz-ll"></i>
                  </el-tooltip>
                </el-button>
                <el-button :disabled="btnNext?false:true" size="mini" class="special-mini-button coloraaa" @click="handleArrowDown">
                  <el-tooltip class="item" effect="dark" content="下一个记录" placement="top-start">
                    <i class="el-icon-arrow-right fz-ll"></i>
                  </el-tooltip>
                </el-button>
              </el-button-group>
            </el-col>
          </div>
        </el-row>
        <!-- </sticky> -->
      </div>
      <div class="body">
        <el-card class=" ">
          <el-form ref="send" :model="formdata" :rules="rules" class="pd10" label-width="100px">
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="变动单号">
                  <el-input :value="formdata.stockchange_no" class="border_trans" disabled clearable />
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="状态" prop="status">
                  <el-select v-trim v-model="formdata.status" class="w100" disabled clearable placeholder="状态" filterable>
                    <el-option v-for="item in baseInfo.wms_change_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="操作类型" prop="operation_type">
                  <el-select v-trim v-model="formdata.operation_type" class="w100" disabled clearable placeholder="操作类型" filterable>
                    <el-option v-for="item in baseInfo.wms_change_operation_type" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="变动日期" prop="confirm_time">
                  <el-date-picker
                    v-trim v-model="formdata.confirm_time"
                    :disabled="detailType=='view'?true:false"
                    :default-value="formdata.confirm_time"
                    type="date"
                    placeholder="请选择"/>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="6">
                <el-form-item label="出库仓库" prop="from_stock_area">
                  <el-select v-trim v-model="formdata.from_stock_area" class="w100" disabled clearable placeholder="状态" filterable>
                    <el-option v-for="item in baseInfo.wms_change_from_stock_area" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="入库仓库" prop="status">
                  <el-select v-trim v-model="formdata.to_stock_area" class="w100" disabled clearable placeholder="状态" filterable>
                    <el-option v-for="item in baseInfo.wms_change_to_stock_area" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item label="标记" prop="mark">
                  <el-select v-trim v-model="formdata.mark" class="w100" disabled clearable placeholder="标记" filterable>
                    <el-option v-for="item in baseInfo.wms_outsource_bonded_status" :key="item.value" :label="item.name" :value="item.value"/>
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="30">
              <el-col :span="18">
                <el-form-item label="备注" prop="memo">
                  <el-input :rows="1" :disabled="detailType=='view'?true:false" v-trim v-model="formdata.memo" type="textarea" placeholder="请填写备注" clearable />
                </el-form-item>
              </el-col>
            </el-row>
            <el-tabs v-if="detailType=='view'" v-trim v-model="activeTab">
              <el-tab-pane label="货品详情" name="GoodsDetailList">
                <keep-alive>
                  <GoodsDetailList v-if="activeTab=='GoodsDetailList'" :formdata="this.formdata" />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="出入库详情" name="StockOutDetailList">
                <keep-alive>
                  <StockOutDetailList v-if="activeTab=='StockOutDetailList'" :id="formdata.id" />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="中台操作日志" name="GetAsnMPSOperationLog">
                <keep-alive>
                  <Log v-if="activeTab==='GetAsnMPSOperationLog'" :in-dialog="false" :id="$route.query.id" show-type="text" type="wms_stockchange_tbl" />
                </keep-alive>
              </el-tab-pane>
              <el-tab-pane label="推送日志" name="DetailTrackLog">
                <keep-alive>
                  <DetailTrackLog v-if="activeTab==='DetailTrackLog'" :no="formdata.stockchange_no" :source-type="40"/>
                </keep-alive>
              </el-tab-pane>
            </el-tabs>
          </el-form>
        </el-card>
      </div>
    </div>
    <!-- 推送入库 -->
    <Recombination ref="Recombination" :title="'旺店通建单推送-调拨单'" :icon-flag="false" top="2vh" width="1000">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <PushInWdt
            v-if="dialogVisible"
            :obj-data="detailData"
            @handlerSuccess="handlerSuccess"
            @handleCloseThat="handleCloseThat"/>
        </transition>
      </div>
    </Recombination>
  </div>
</template>

<script>
import '@/styles/bhStockControl/index.scss'
import { GetBaseData } from '@/api/common'
import Apis from '@/api/bhStockControl/stockInChangesDetail'
import waves from '@/directive/waves' // Waves directive
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import GoodsDetailList from './GoodsDetailList'
import PurchaseList from '../PurchaseList'
import Recombination from '@/components/Recombination'
import StockOutDetailList from './StockOutDetailList'
import Sticky from '@/components/Sticky'
import PushInWdt from './PushInWdt'
import DetailTrackLog from '../DetailTrackLog' // 推送日志
import Log from '@/components/Log'

export default {
  name: 'StockInChangesDetail',
  components: {
    GoodsDetailList,
    StockOutDetailList,
    PurchaseList,
    Recombination,
    Sticky,
    PushInWdt,
    DetailTrackLog,
    Log
  },
  directives: {
    waves
  },
  props: {
    detailType: {
      type: String,
      default: 'create'
    }
  },
  data() {
    return {
      disabled: true,
      formdata: {},
      rules: {

      },
      loading: false,
      activeTab: 'GoodsDetailList',
      baseInfo: {},
      baseCodes: [
        {
          name: 'wms_change_from_stock_area', // 出库仓库
          value: 'from_stock_area'
        },
        {
          name: 'wms_change_to_stock_area', // 入库仓库
          value: 'to_stock_area'
        },
        {
          name: 'wms_change_operation_type', // 操作类型
          value: 'operation_type'
        },
        {
          name: 'wms_change_status', // 状态
          value: 'status'
        }
      ],
      orderFlag: 1,
      detailData: {},
      skuDetailCodeList: {},
      multipleSelection: [],
      saveLoading: false,
      syncDataLoading: false,
      dialogVisible: false,
      btnPrev: this.$route.query.btnPrev,
      btnNext: this.$route.query.btnNext,
      detailId: this.$route.query.id
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
    if (this.detailType == 'view' || this.detailType == 'edit') {
      this.loading = true
      this.getDetail(this.detailId, 0)
    }
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},

  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    deepClone,
    parseTime,
    amountFormat,
    /**
     * @description: 获取下拉框数据
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      const codes = []
      this.baseCodes.forEach(element => {
        codes.push(element.name)
      })
      await GetBaseData({
        codetypes: codes.join(',')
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
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      this.getDetail(this.detailId, 1)
    },
    /**
     * @description:todo 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      Apis.GetStockChangeDetail({
        id,
        offset,
        next: this.btnNext,
        prev: this.btnPrev
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const _res_content = response.data.res_content
          this.btnNext = _res_content.next
          this.btnPrev = _res_content.prev
          this.detailId = _res_content.id
          this.formdata = _res_content
          const _detail_list = deepClone(_res_content).detail_list
          // 是否货区类型为 不良品=》良品 良品=》不良品
          const meregeData = _detail_list.reduce((pre, cur) => {
            const _find = pre.find(i => i.sku_no === cur.sku_no && cur.put_stock_area_type === i.put_stock_area_type && cur.down_stock_area_type === i.down_stock_area_type)
            if (_find) {
              // 如果 当前的货区类型 源和目的相同
              _find.push_wdt_qty += cur.push_wdt_qty
              _find.now_push_wdt_qty = _find.push_wdt_qty // 本次推送数量
            } else {
              if ((cur.put_stock_area_type !== cur.down_stock_area_type) && (cur.put_stock_area_type !== 'lack' && cur.down_stock_area_type !== 'lack')) {
                // 出仓
                cur.outStockWareHouseList = [
                  {
                    name: cur.down_warehouse_type,
                    value: cur.down_warehouse_no
                  }
                ],
                // 入仓
                cur.inStockWareHouseList = [
                  {
                    name: cur.put_warehouse_type,
                    value: cur.put_warehouse_no
                  }
                ]
                cur.now_push_wdt_qty = cur.push_wdt_qty // 本次推送数量
                pre.push(cur)
              }
            }
            return pre
          }, [])
          console.log(meregeData)
          this.detailData = {
            data: meregeData,
            stockchange_no: _res_content.stockchange_no
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 同步数据
     * @param {*}
     * @return {*}
     */
    syncLastestData() {
      this.syncDataLoading = true
      SycnUpdate({
        id: this.$route.query.id
      }).then(response => {
        this.syncDataLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getDetail(this.detailId, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 同步数据
     * @param {*}
     * @return {*}
     */
    pushWdt() {
      this.syncDataLoading = true
      SycnUpdate({
        id: this.$route.query.id
      }).then(response => {
        this.syncDataLoading = false
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '同步成功'
          })
          this.getDetail(this.detailId, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 旺店通建单
     * @param {*}
     * @return {*}
     */
    wdtCreateOrder() {
      this.$refs.Recombination.handleOpenDialog()
      this.dialogVisible = true
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.$refs.Recombination.handleClose()
      this.dialogVisible = false
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
      this.handleCloseThat()
      this.getDetail(this.detailId, 0)
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    .padding-10-container.app-container {
        overflow: auto;;
        & /deep/.tableStyle3  {
            max-height: 100%!important;
        }
    }
</style>
