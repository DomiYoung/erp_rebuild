<!--
 * @Descripttion: 
 * @version: 
 * @Author: etong
 * @Date: 2020-10-21 11:33:20
 * @LastEditors: your name
 * @LastEditTime: 2021-04-06 14:59:02
-->
<template>
    <div class="padding-10-container app-container hlDetail-card-class1 common-detail" v-loading="loading">
        <!-- <sticky :stickyTop="104" width="100%" :zIndex="10" :position="'fixed'" style="height: 36px;"> -->
        <div class="flex-box">
          <div class="header">
            <el-row class="headInfo-container" v-loading="saveLoading">
                <div class="opr-header-container">
                    <el-col :span="16">
                      <!-- formdata.push_status -->
                      <el-button v-if="detailType=='view'" v-waves size="mini" class="primary-btn hasIcon-btn" type="primary" icon="el-icon-s-promotion" @click="wdtCreateOrder">旺店通建单</el-button>
                    </el-col>
                    <el-col :span="8" class="right-align-center">
                        <!-- <span v-if="formdata.update_time" class="fz-s">最后一次同步时间: {{parseTime(formdata.update_time)}}</span>
                        <el-button v-waves round size="mini" class="filter-item color333 hasIcon-btn" icon="el-icon-refresh" :loading="syncDataLoading" @click="syncLastestData">获取最新数据</el-button> -->
                        <el-button-group>
                            <el-button size="mini" :disabled="btnPrev?false:true" class="special-mini-button coloraaa" @click="handleArrowUp">
                                <el-tooltip class="item" effect="dark" content="上一个记录" placement="top-start">
                                    <i class="el-icon-arrow-left fz-ll"></i>
                                </el-tooltip>
                            </el-button>
                            <el-button size="mini" :disabled="btnNext?false:true" class="special-mini-button coloraaa" @click="handleArrowDown">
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
            <el-card>
                <el-form class="pd10" v-loading="loading" ref="send" :model="formdata" :rules="rules" label-width="100px">
                    <el-row :gutter="30">
                        <el-col :span="6">
                            <el-form-item label="领用单号">
                                <el-input class="border_trans" disabled :value="formdata.stock_out_no" clearable />
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="状态" prop="status">
                                <el-select class="w100" v-trim v-model='formdata.status' disabled clearable placeholder='状态' filterable>
                                    <el-option v-for="item in baseInfo.wms_stockout_other_status" :key="item.value" :label="item.name" :value="item.value">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="仓库" prop="warehouse_no">
                                <el-select class="w100" :disabled="detailType=='view'?true:false" v-trim v-model='formdata.warehouse_no' clearable placeholder='仓库' filterable>
                                    <el-option v-for="item in baseInfo.wms_outsource_bonded_warehouse" :key="item.value" :label="item.name" :value="item.value">
                                    </el-option>
                                </el-select>
                            </el-form-item>
                        </el-col>
                        <el-col :span="6">
                            <el-form-item label="单据日期" prop="create_time">
                              <el-date-picker
                                v-trim v-model="formdata.create_time"
                                type="date"
                                :disabled="detailType=='view'?true:false"
                                placeholder="请选择"
                                :default-value="formdata.create_time">
                              </el-date-picker>
                            </el-form-item>
                        </el-col>
                    </el-row>
                    <el-row :gutter="30">
                        <el-col :span="18">
                            <el-form-item label="备注" prop="remark">
                                <el-input type="textarea" :rows="1" :disabled="detailType=='view'?true:false" v-trim v-model="formdata.remark" placeholder="请填写备注" clearable />
                            </el-form-item>
                        </el-col>
                    </el-row>
                <el-tabs v-if="detailType=='view'" v-trim v-model="activeTab">
                    <el-tab-pane label="货品详情" name="GoodsDetailList">
                        <keep-alive>
                          <GoodsDetailList :formdata="this.formdata" v-if="activeTab=='GoodsDetailList'" />
                        </keep-alive>
                    </el-tab-pane>
                    <!-- <el-tab-pane label="单据日志" name="OrderLog">
                        <OrderLog :id="$route.query.id" v-if="activeTab=='OrderLog'" />
                    </el-tab-pane> -->
                    <el-tab-pane label="旺店通出库单详情" name="StockOutDetailList">
                        <keep-alive>
                            <StockOutDetailList :id="formdata.stock_out_no" v-if="activeTab=='StockOutDetailList'" />
                        </keep-alive>
                    </el-tab-pane>
                    <el-tab-pane label="中台操作日志" name="GetAsnMPSOperationLog">
                        <keep-alive>
                            <Log :inDialog="false" showType="text" v-if="activeTab==='GetAsnMPSOperationLog'" type="wms_stockout_otherinfo_tbl" :id="$route.query.id" />
                        </keep-alive>
                    </el-tab-pane>
                    <el-tab-pane label="推送日志" name="DetailTrackLog">
                        <keep-alive>
                            <DetailTrackLog  v-if="activeTab==='DetailTrackLog'" :no="formdata.stock_out_no" :sourceType="30"/>
                        </keep-alive>
                    </el-tab-pane>
                </el-tabs>
                </el-form>
            </el-card>
        </div>
        </div>
        <!-- 推送入库 -->
        <Recombination ref="Recombination" top="2vh" width="1000" :title="'旺店通建单推送-其他出库'" :iconFlag="false">
            <div slot="body">
                <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
                    <PushInWdt v-if="dialogVisible" 
                    :objData="detailData"
                    @handlerSuccess="handlerSuccess"
                    @handleCloseThat="handleCloseThat"/>
                </transition>
            </div>
        </Recombination>
    </div>
</template>

<script>
import "@/styles/bhStockControl/index.scss";
import { GetBaseData } from "@/api/common";
import Apis from "@/api/bhStockControl/otherOutStockDetail";
import waves from "@/directive/waves"; // Waves directive
import { parseTime, amountFormat, deepClone } from "@/utils/index";
import GoodsDetailList from "./GoodsDetailList";
import PurchaseList from "../PurchaseList";
import Recombination from "@/components/Recombination";
import ReExitDetailList from "./ReExitDetailList";
import StockOutDetailList from "./StockOutDetailList";
import Sticky from "@/components/Sticky";
import PushInWdt from './PushInWdt';
import DetailTrackLog from '../DetailTrackLog' // 推送日志
import Log from "@/components/Log";

export default {
  name: "otherOutStockDetail",
  components: {
    GoodsDetailList,
    ReExitDetailList,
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
      default: "create"
    }
  },
  data() {
    return {
      disabled: true,
      formdata: {},
      rules: {

      },
      loading: false,
      activeTab: "GoodsDetailList",
      baseInfo: {},
      baseCodes: [
        {
          name: "wms_stockout_other_status",
          value: "status"
        },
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
      syncDataLoading: false, 
      btnPrev: this.$route.query.btnPrev,
      btnNext: this.$route.query.btnNext,
      detailId: this.$route.query.id,
      dialogVisible: false, 
    };
  },
  computed: {},
  watch: {},
  //生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo();
    if (this.detailType == "view" || this.detailType == "edit") {
      this.loading = true;
      this.getDetail(this.detailId, 0);
    }
  },
  //生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {},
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
      let codes = [];
      this.baseCodes.forEach(element => {
        codes.push(element.name);
      });
      await GetBaseData({
        codetypes: codes.join(",")
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.baseInfo = response.data.res_content;
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 上一条数据
     * @param {type} 
     * @return {type} 
     */
    handleArrowUp() {
        this.getDetail(this.detailId, -1);
    },
    /**
     * @description: 下一条数据
     * @param {type} 
     * @return {type} 
     */
    handleArrowDown() {
        this.getDetail(this.detailId, 1);
    },
    /**
     * @description:todo 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail( id, offset = 0 ) {
      Apis.GetOtherStockOutDetail({
        id,
        offset,
        next: this.btnNext,
        prev: this.btnPrev,
      }).then(response => {
        this.loading = false;
        if (response.data.res_status_code == 0) {
          let _res_content = response.data.res_content;
          this.btnNext = _res_content.next;
          this.btnPrev = _res_content.prev;
          this.detailId = _res_content.id;
          this.formdata = _res_content;
          let _sku_infos = deepClone(_res_content).sku_infos;
          let meregeData = _sku_infos.reduce( ( pre, cur ) => {
              let _find = pre.find( i => i.spec_no === cur.spec_no );
              if ( _find ) {
                _find.push_num += cur.push_num
                _find.out_num = _find.push_num;
                if(_find.sku_no !== cur.sku_no) {
                  _find.push_sku_no.push(cur.sku_no);
                }
              }else {
                  cur.out_num = cur.push_num; // 本次推送数量
                  cur.push_sku_no = [ cur.sku_no ];
                  pre.push(cur);
              }
              return pre;
          }, []);
          console.log(meregeData)
          this.detailData = {
            data: meregeData,
          };
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message
          });
        }
      });
    },
    /**
     * @description: 同步数据
     * @param {*}
     * @return {*}
     */
    syncLastestData() {
      this.syncDataLoading = true;
        SycnUpdate({
            id: this.$route.query.id
        }).then(response => {
            this.syncDataLoading = false;
            if (response.data.res_status_code == 0) {
                this.$message({
                    type: "success",
                    message: '同步成功'
                });
                this.getDetail(this.detailId, 0);
            } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
            }
        });
    },
    /**
     * @description: 同步数据
     * @param {*}
     * @return {*}
     */
    pushWdt() {
      this.syncDataLoading = true;
        SycnUpdate({
            id: this.$route.query.id
        }).then(response => {
            this.syncDataLoading = false;
            if (response.data.res_status_code == 0) {
                this.$message({
                    type: "success",
                    message: '同步成功'
                });
                this.getDetail(this.detailId, 0);
            } else {
                this.$message({
                    type: "error",
                    message: response.data.res_message
                });
            }
        });
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type} 
     * @return {type} 
     */
    handleCloseThat(val) {
        // this.detailData = {};
        this.$refs.Recombination.handleClose();
        this.dialogVisible = false;
    },
    /**
     * @description: 旺店通建单
     * @param {*}
     * @return {*}
     */
    wdtCreateOrder() {
      this.$refs.Recombination.handleOpenDialog();
      this.dialogVisible = true;
    },
    /**
     * @description: 成功回调
     * @param {*}
     * @return {*}
     */
    handlerSuccess() {
        this.handleCloseThat();
        this.getDetail(this.detailId, 0);
    }
  },

  //beforeCreate() {}, //生命周期 - 创建之前
  //beforeMount() {}, //生命周期 - 挂载之前
  //beforeUpdate() {}, //生命周期 - 更新之前
  //updated() {}, //生命周期 - 更新之后
  //beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {} //生命周期 - 销毁完成
  //activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
};
</script>
<style lang='scss' scoped>
    .padding-10-container.app-container {
        // overflow: auto;;
        & /deep/.tableStyle3  {
            max-height: 100%!important;
        }
    }
</style>