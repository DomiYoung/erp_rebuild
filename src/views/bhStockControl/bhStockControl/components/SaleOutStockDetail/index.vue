<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: etong
 * @LastEditTime: 2020-12-04 18:29:38
-->
<template>
  <div class="padding-10-container app-container hlDetail-card-class">
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px;">
      <el-row v-loading="saveLoading" :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-button v-waves v-if="detailType=='view'&&formdata.push_status==='1'" :loading="pushLoading" size="mini" class="primary-btn hasIcon-btn" type="primary" icon="el-icon-s-promotion" @click="pushWdt">推送旺店通</el-button>
          </el-col>
          <el-col :span="8">
            <!-- <span v-if="formdata.update_time" class="fz-s">最后一次同步时间: {{parseTime(formdata.update_time)}}</span>
                        <el-button v-waves class="coloraaa hasIcon-btn" size="mini" type="primary" icon="el-icon-refresh" :loading="syncDataLoading" @click="syncLastestData">获取最新数据</el-button> -->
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
    </sticky>
    <el-card class="w1440 ">
      <el-form v-loading="loading" ref="send" :model="formdata" :rules="rules" class="pd10" label-width="100px">
        <el-row :gutter="30">
          <el-col :span="6">
            <el-form-item label="领用单号">
              <el-input :value="formdata.stockchange_no" class="border_trans" disabled clearable />
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="状态" prop="status">
              <el-select v-trim v-model="formdata.status" class="w100" disabled clearable placeholder="状态" filterable>
                <el-option v-for="item in baseInfo.wms_outsource_bonded_status" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="仓库" prop="warehouse_no">
              <el-select :disabled="detailType=='view'?true:false" v-trim v-model="formdata.warehouse_no" class="w100" clearable placeholder="仓库" filterable>
                <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value"/>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="单据日期" prop="update_date">
              <el-date-picker
                v-trim v-model="formdata.update_date"
                :disabled="detailType=='view'?true:false"
                :default-value="formdata.update_date"
                type="date"
                placeholder="请选择"/>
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
          <el-tab-pane label="复出境详情" name="ReExitDetailList">
            <ReExitDetailList v-if="activeTab=='ReExitDetailList'" :id="$route.query.id" />
          </el-tab-pane>
          <el-tab-pane label="出库单详情" name="StockOutDetailList">
            <keep-alive>
              <StockOutDetailList v-if="activeTab=='StockOutDetailList'" :id="formdata.outsource_bonded_no" />
            </keep-alive>
          </el-tab-pane>
        </el-tabs>
      </el-form>
    </el-card>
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
import ReExitDetailList from './ReExitDetailList'
import StockOutDetailList from './StockOutDetailList'
import Sticky from '@/components/Sticky'
export default {
  name: 'SaleOutStockDetail',
  components: {
    GoodsDetailList,
    ReExitDetailList,
    StockOutDetailList,
    PurchaseList,
    Recombination,
    Sticky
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
          name: 'wms_outsource_bonded_warehouse',
          value: 'warehouse_no'
        }
      ],
      orderFlag: 1,
      detailData: {},
      skuDetailCodeList: {},
      multipleSelection: [],
      saveLoading: false,
      syncDataLoading: false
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
        stockchangeNo: this.$route.query.id
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          this.formdata = response.data.res_content
          this.btnNext = response.next
          this.btnPrev = response.prev
          this.detailId = response.id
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
          this.getDetail()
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
          this.getDetail()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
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
