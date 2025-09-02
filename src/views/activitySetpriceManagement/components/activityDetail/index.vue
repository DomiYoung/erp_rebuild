
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class1 common-detail">

    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <tag v-if="flag == 3" :scene="filterTag(formdata)[1]">{{ filterTag(formdata)[0] }}</tag>
                  <el-button v-waves v-show="flag != 3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="createOrUpdatePromotion(0)">保存</el-button>
                  <el-button v-waves v-show="flag != 3" :loading="saveAndPushLoading" size="mini" class="hasIcon-btn primary-btn" type="primary" icon="el-icon-s-promotion" @click="createOrUpdatePromotion(1)">保存并提交</el-button>
                  <el-button v-waves v-show="flag == 3 && ( formdata.active_status == '0' || formdata.active_status == '6' ) && formdata.is_create_approval " :loading="pushLoading" size="mini" class="hasIcon-btn primary-btn" type="primary" icon="el-icon-s-promotion" @click="handleCommonOperator( formdata, 'SubmitPromotion', 0 )">提交审核</el-button>
                  <el-button v-waves v-show="flag == 3 && ( formdata.active_status == '0' || formdata.active_status == '6' ) && formdata.is_create_approval" class="hasIcon-btn primary-btn" size="mini" type="primary" icon="el-icon-edit" @click="toEdit">编辑</el-button>
                  <el-button v-waves v-show="flag == 1" size="mini" type="default" class="hasIcon-btn color333" icon="el-icon-refresh" @click="resetOpr">重置</el-button>
                  <tag v-show="flag==3" :is-text="true" :scene="changeType(formdata)[1]">{{ changeType(formdata)[0] }}</tag>
                </el-col>
                <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                    <el-dropdown v-show="( formdata.active_status == '0' || formdata.active_status == 6 )&&formdata.status==='10'" trigger="click" style="" placement="bottom-start">
                      <span class="el-dropdown-link">
                        操作
                        <i class="el-icon-arrow-down el-icon--right"></i>
                      </span>
                      <el-dropdown-menu slot="dropdown">
                        <el-dropdown-item icon="el-icon-close" @click.native="handleDelOpr">删除</el-dropdown-item>
                      </el-dropdown-menu>
                    </el-dropdown>
                  </div>
                </el-col>
                <el-col :span="8">
                  <div class="flex_end_center pd0_5">
                    <ApproveBtnGroup
                      ref="approveBtnGroup"
                      :is-show-btn="flag == 3 && formdata.active_status == 1 && formdata.is_pending_approval>0"
                      parent-component-name="ActivityDetail"
                      @spBtnOprFunc="spBtnOprFunc" />
                    <DetailPreNextBtn
                      v-if="flag==3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="loading || jjflowModalIsShow"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp" />
                  </div>
                </el-col>

              </el-row>

            </el-col>
            <el-col v-if="flag>1" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="right-align-center" />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <div class="tipsContainer flex_between_start filter-item">
            <div class="flex_son" >
              <i class="el-icon-warning" style="font-size: 28px;"></i>
              <p>折扣： 建议选择“固定价格”提报，“折扣”活动方案在实际执行结算过程中会实时拦截亏损单品。</p>
            </div>
            <div><i class="el-icon-close iconClose cp" @click="ShowTips=false"></i></div>
          </div>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" class="pd10" label-width="120px">
                <el-row class="form-main-body-class">
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="活动名称" prop="title">
                        <el-input v-trim v-model="formdata.title" :disabled="flag==3" class="border_trans" clearable />
                      </el-form-item>
                    </el-col>
                    <el-col :span="18">
                      <el-form-item label="活动生效时间" prop="active_time_to">
                        <el-row>
                          <el-col :span="14">
                            <el-row type="flex" class="row-bg" justify="space-around">
                              <el-col :span="11">
                                <!-- :picker-options="activeTimeFrom" -->
                                <el-date-picker
                                  v-trim
                                  :disabled="flag==3"
                                  v-model="formdata.active_time_from"
                                  value-format="yyyy-MM-dd HH:mm:ss"
                                  style="width: 94%;vertical-align: middle;"
                                  type="datetime"
                                  @change="changeActivityStartTime"/>
                              </el-col>
                              <el-col :span="1">
                                <span> — </span>
                              </el-col>
                              <el-col :span="12">
                                <el-date-picker
                                  v-trim
                                  :disabled="flag==3"
                                  :picker-options="activeTimeTo"
                                  v-model="formdata.active_time_to"
                                  value-format="yyyy-MM-dd HH:mm:ss"
                                  default-time="23:59:59"
                                  style="width: 94%;vertical-align: middle;"
                                  type="datetime"
                                  @change="changeActivityEndTime"/>
                              </el-col>
                            </el-row>
                          </el-col>
                          <el-col :span="10">
                            <span class="colord9 fz-s">下单时间</span>
                          </el-col>
                        </el-row>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item label="活动类型" prop="type">
                        <el-select v-trim ref="shopselect" v-model="formdata.type" :disabled="flag==3" filterable style="width:100%;" placeholder="请选择活动类型" @change="changeActivityType">
                          <el-option v-for="(item,index) in baseInfo.PromotionApplyType" :key="item.value" :label="item.name" :value="+item.value"/>
                        </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="18">
                      <el-form-item label="活动店铺" prop="shop_type">
                        <span v-if="flag==3">{{ formdata.shop_name }}</span>
                        <el-row v-else type="flex" class="row-bg" justify="space-between">
                          <el-col :span="10">
                            <el-radio-group v-model="formdata.shop_type" @change="changeShopType">
                              <el-radio :label="1" :key="1">全部（C店）</el-radio>
                              <el-radio :label="9" :key="9">部分</el-radio>
                            </el-radio-group>
                          </el-col>
                          <el-col :span="14">
                            <el-select
                              v-trim
                              v-if="+formdata.shop_type===9"
                              ref="shopselect"
                              v-model="formdata.shop_list"
                              multiple
                              clearable
                              collapse-tags
                              filterable
                              value-key="shop_no"
                              style="width:220px;"
                              placeholder="请选择活动店铺">
                              <el-option v-for="(item,index) in cShopList" :key="item.shop_no" :label="item.shop_name" :value="item"/>
                            </el-select>
                          </el-col>
                        </el-row>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="6">
                      <el-form-item v-if="+formdata.type === 0" label="活动维度" prop="settlement_type">
                        <span v-if="flag==3">{{ formdata.settlement_name }}</span>
                        <el-checkbox-group v-else v-model="formdata.settlement_type" :min="1" @change="changeSettlement">
                          <el-checkbox v-for="(item,index) in baseInfo.PromotionApplyDimensionBox" :label="+item.value" :key="+item.value">{{ item.name }}</el-checkbox>
                        </el-checkbox-group>
                      </el-form-item>
                      <el-form-item v-if="flag!=3 && +formdata.type === 1" label="满送方式" prop="gift_type">
                        <el-radio-group v-model="formdata.gift_type" @change="changeGiftType">
                          <el-radio v-for="(item,index) in baseInfo.PromotionApplyGiftType" :label="+item.value" :key="+item.value">{{ item.name }}</el-radio>
                        </el-radio-group>
                      </el-form-item>
                    </el-col>
                    <el-col :span="18">
                      <el-form-item v-if="+formdata.type === 0" label="价格模式" prop="price_mode">
                        <span v-if="flag==3">{{ formdata.price_mode_name }} / {{ formdata.rule_name }}</span>
                        <el-row v-else type="flex" class="row-bg" justify="space-between">
                          <el-col :span="10">
                            <el-row>
                              <el-radio-group v-model="formdata.price_mode" @change="changePriceMode">
                                <el-radio v-for="(item,index) in baseInfo.PromotionApplyPriceMode" :label="+item.value" :key="+item.value">{{ item.name }}</el-radio>
                              </el-radio-group>
                            </el-row>
                          </el-col>
                          <el-col :span="14">
                            <el-input v-trim v-if="+formdata.price_mode===1" v-model="formdata.price_mode_extension" class="border_trans" style="width:220px;" clearable @focus="focus($event)">
                              <template slot="append">%</template>
                            </el-input>
                            <el-select v-trim v-if="+formdata.price_mode===2" ref="shopselect" v-model="formdata.price_mode_extension" filterable style="width:220px;" placeholder="请选择价格模式">
                              <el-option v-for="(item,index) in baseInfo.PromotionApplyPriceType" :key="item.value" :label="item.name" :value="item.value"/>
                            </el-select>
                          </el-col>
                        </el-row>
                      </el-form-item>
                      <el-form-item v-if="flag!=3 &&+formdata.type === 1" label="统计周期" prop="stat_period">
                        <el-row type="flex" class="row-bg" justify="space-between">
                          <el-col :span="6">
                            <el-radio-group v-model="formdata.stat_period">
                              <el-radio v-for="(item,index) in baseInfo.PromotionApplyStatPeriod" :label="+item.value" :key="+item.value">{{ item.name }}</el-radio>
                            </el-radio-group>
                          </el-col>
                        </el-row>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row v-if="+formdata.type===1" :gutter="20">
                    <el-col :span="24">
                      <el-form-item label="满送规则" prop="rule_list">
                        <span v-if="flag==3">{{ formdata.rule_name }}</span>
                        <div v-for="( item, index ) in formdata.rule_list" v-else :key="index" class="rebateRules-container">
                          <span class="margin-right-20">{{ formdata.gift_type>0?'销量（组）':'销量每满（组）' }}</span>
                          <el-form-item
                            :prop="'rule_list.'+index+'.every'"
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                                     {
                                       validator: (rule, value, callback)=>{ checkSatisfyNum(rule, value, callback, index) }, //后面的这几个是传的自定义参数
                                       trigger: 'blur'
                                     }
                          ]">
                            <el-input v-model="item.every" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入" style="width: 100px"/>
                          </el-form-item>
                          <span class="margin-right-20">赠送（组）</span>
                          <el-form-item ref="giveaway" :prop="'rule_list.'+index+'.giveaway'" :rules="{ required: true, message: '请输入', trigger: ['blur'] }">
                            <el-input v-model="item.giveaway" onkeyup="this.value=this.value.replace(/\D|^0/g,'')" placeholder="请输入" style="width: 100px"/>
                          </el-form-item>
                          <span v-if=" formdata.gift_type > 0 " class="rebateRules-container-opt-button">
                            <el-button v-if=" +index!==0 " type="primary" icon="el-icon-close" @click="removeOneRules(index)"/>
                            <el-button v-if="+index===0" type="primary" icon="el-icon-plus" @click="addOneMoreRules"/>
                          </span>
                        </div>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row :gutter="20">
                    <el-col :span="24">
                      <el-form-item label="备注" prop="remark">
                        <el-input v-trim v-model="formdata.remark" :rows="3" :disabled="flag==3" style="width: 80%;" type="textarea" maxlength="500" show-word-limit placeholder="易货请填写采购单" clearable />
                      </el-form-item>
                    </el-col>
                  </el-row>
                  <el-row class="import-opr-container">
                    <!-- 查看状态 以及 完善状态时不可修改 -->
                    <el-row>
                      <el-col :span="14"/>
                      <el-col :span="10">
                        <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="addMainProduct">添加主商品</el-button>
                        <el-button v-waves v-show=" +flag !== 3 && +formdata.type===1 " class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="addMainGroupProduct">添加主商品套装</el-button>
                        <el-button v-waves v-show=" +flag !== 3 && +formdata.type===1 " class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="addGiftProduct">添加赠品</el-button>
                        <el-button v-waves v-show=" +flag !== 3 && +formdata.type===1 " class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="addGiftGroupProduct">添加赠品套装</el-button>
                        <!-- <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="handleUpload">导入产品</el-button> -->
                      </el-col>
                    </el-row>
                  </el-row>
                  <ProductTab ref="ProductTab" :formdata="formdata" />
                  <DpcxMainProduct
                    v-if=" +formdata.type===0 && ('field_list' in listData['fieldConf']) "
                    ref="DpcxMainProduct"
                    :list-data="listData"
                    :selection="false"
                    :is-can-right-opr="false"
                    :is-show-index="true" />

                </el-row>
              </el-form>
            </el-col>
            <el-col v-if=" +flag === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="border-left">

              <DetailMultiTabsContainer
                v-if="detailId"
                :id="detailId"
                :active_status="formdata.active_status"
                :log-type="'bcst_yearly_draft_plan_tbl'"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :log-detail-type="'bcst_yearly_draft_plan_detail_tbl'"
                :is-show-tabs="true"
                :is-show-sp-btn="flag == 3 && formdata.active_status == 1 && formdata.is_pending_approval>0"
                :active-name="activeName"
                parent-component-name="ActivityDetail"
                @spBtnOprFunc="spBtnOprFunc" >
                <template slot="tab_body"></template>
              </DetailMultiTabsContainer>
            </el-col>
          </el-row>
        </el-card>
      </div>
      <div class="footer"></div>
    </div>

    <!-- class="w1440" -->

    <Recombination ref="Recombination" :title="titleName" :icon-flag="false" top="2vh" width="1200" height="620" @handleBeforeClose="handleBeforeClose">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ActivityProductList v-if="dialogVisible" :type="productFlag" :obj-data="detailData" @getGoodsData="getGoodsData" />
        </transition>
      </div>
    </Recombination>
    <Recombination
      ref="mainGroupRecombination"
      :title="groupTitleName"
      :icon-flag="false"
      top="2vh"
      width="1200"
      @handleBeforeClose="handleBeforeClose">
      <div slot="body" style="height: 100%;">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <GroupProduct v-if="mainGroupDialogVisible" :flag="mainFlag" :type="groupProductFlag" :obj-data="skuDetailData" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
        </transition>
      </div>
    </Recombination>
    <!--  flex_between_start -->
    <el-dialog v-if="repeatProductVisible" :visible.sync="repeatProductVisible" :close-on-click-modal="false" :append-to-body="true" title="提示" width="600px" top="2vh">
      <div v-if="isShowTips" class="tipsContainer flex_start_center filter-item">
        <div><i class="el-icon-warning" style="font-size:28px;" ></i></div>
        <div>
          <p class="explain bold">活动商品重复</p>
          <p class="fz-s">继续创建，将以新活动为准</p>
        </div>
      </div>
      <el-table :data="repeatProductList" header-cell-class-name="headerstyle2" class="tableStyle2" border fit stripe highlight-current-row style="width: 100%" height="500px">
        <el-table-column
          type="index"
          width="40"/>
        <el-table-column
          prop="spec_no"
          label="商品编码"
          width="80"/>
        <el-table-column
          prop="goods_name"
          label="商品名称"
        />
        <el-table-column
          width="80"
          prop="goods_type_name"
          label="类型"/>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="repeatProductVisible = false">取消</el-button>
        <el-button :loading="warningLoading" type="primary" @click="createOrUpdatePromotion(2)">继续保存</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { mapGetters, mapMutations } from 'vuex'
import { GetBaseData, GetShopByClearingShop, GetFlowTrackList } from '@/api/common'

import { GetUserListField } from '@/api/erpCommon'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import Apis from '@/api/activitySetpriceManagement/activityDetail.js'
import ApiLists from '@/api/activitySetpriceManagement/activityManagementList.js'
import waves from '@/directive/waves' // Waves directive
import {
  parseTime,
  amountFormat,
  deepClone,
  addClac,
  number_format,
  determineVariableType
} from '@/utils/index'
import Recombination from '@/components/Recombination'
import DpcxMainProduct from '../DpcxMainProduct' // 单品促销主商品
import MainProduct from '../MainProduct' // 主商品
import ProductTab from '../productTab' // 商品tab页
import ActivityProductList from '../ActivityProductList' // 商品列表
import GroupProduct from '../GroupProduct' // 主商品套装
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import Sticky from '@/components/Sticky'
import '@/styles/activitySetpriceManagement/index.scss'

const date = new Date()
const year = date.getFullYear()
const month = date.getMonth()
const day = date.getDate() + 1

export default {
  name: 'ActivityDetail',
  components: {
    Recombination,
    Sticky,
    MainProduct,
    ProductTab,
    ActivityProductList: () => import('../ActivityProductList'),
    GroupProduct,
    DpcxMainProduct,
    DetailMultiTabsContainer,
    ApproveBtnGroup,
    DetailPreNextBtn
  },
  directives: {
    waves
  },
  props: {},
  data() {
    return {
      loading: false,
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看 4 复制
      hdtype: this.$route.query.hdtype, // 0 单品促销 1 满送
      baseInfo: {},
      baseCodes: [
        {
          name: 'PromotionApplyDimensionBox', // 活动维度
          value: 'settlement_type'
        },
        {
          name: 'PromotionApplyType', // 活动类型
          value: 'type'
        },
        {
          name: 'PromotionApplyPriceMode', // 价格模式
          value: 'price_mode'
        },
        {
          name: 'PromotionApplyGiftType', // 满送方式
          value: 'gift_type'
        },
        {
          name: 'PromotionApplyStatPeriod', // 统计周期
          value: 'stat_period'
        },
        {
          name: 'PromotionApplyPriceType', // 指定价格模式
          value: 'price_mode_extension'
        },
        {
          name: 'PromotionApplyStatus', // 状态
          value: 'PromotionApplyStatus'
        }
      ],
      cShopList: [], // c店店铺数据源
      listData: {
        fieldConf: {},
        list: [],
        total: 0
      }, // 主商品数据源（单品促销）
      formdata: {
        title: '',
        active_time_from: parseTime(new Date(year, month, day, 0, 0, 0)),
        active_time_to: '',
        active_status: 0,
        type: 0,
        shop_type: 1,
        shop_list: [],
        settlement_type: [1],
        price_mode: 0,
        price_mode_extension: '',
        gift_type: 0,
        stat_period: 0,
        rule_list: [
          {
            every: '',
            giveaway: ''
          }
        ],
        remark: '',
        main_goods_list: [],
        main_goods_suit_list: [],
        main_goods_suit_detail_list: [],
        gift_goods_list: [],
        gift_goods_suit_list: [],
        gift_goods_suit_detail_list: []
      },
      detailData: {},
      activeTimeFrom: {
        disabledDate: time => {
          const endDateVal = this.formdata.active_time_to
          if (endDateVal) {
            return time.getTime() > new Date(endDateVal).getTime()
          }
        }
      },
      activeTimeTo: {
        disabledDate: time => {
          const beginDateVal = this.formdata.active_time_from
          if (beginDateVal) {
            return time.getTime() < new Date(beginDateVal).getTime()
          }
        }
      },
      ShowTips: false,
      rules: {
        title: [{ required: true, message: '请输入活动名称', trigger: 'blur' }],
        type: [
          { required: true, message: '请选择活动类型', trigger: 'change' }
        ],
        shop_type: [
          { required: true, message: '请选择活动店铺', trigger: 'change' }
        ],
        settlement_type: [
          { required: true, message: '请选择活动维度', trigger: 'change' }
        ],
        price_mode: [
          { required: true, message: '请选择价格模式', trigger: 'change' }
        ],
        count: [
          { required: true, message: '请输入总件数', trigger: 'blur' }
          // {
          //   trigger: "change",
          //   validator: checkCount
          // }
        ],
        gift_type: [
          { required: true, message: '请选择满送方式', trigger: 'change' }
        ],
        stat_period: [
          { required: true, message: '请选择统计周期', trigger: 'change' }
        ]
      },
      saveLoading: false, // 保存
      saveAndPushLoading: false, // 保存并递交
      pushLoading: false, // 提交审核
      titleName: '添加商品',
      dialogVisible: true, // 添加商品弹框显示
      mainGroupDialogVisible: false, // 主商品套装弹框
      productFlag: 1, // 1 主商品 3 赠品
      groupProductFlag: 2, // 2 主商品套装 4 赠品套装
      mainFlag: 1, // 1 新增 2 修改
      skuDetailData: {},
      groupTitleName: '添加主商品套装',
      detailId: this.$route.query.id,
      ruleFormRemark: {
        note: '' // 备注
      }, // 添加备注
      dialogRejectToCustomerAuditVisible: false,
      rejectToCustomerAuditFormdata: { op_type: 1 },
      customerAuditLoading: false,
      submitCustomeLoading: false,
      warningLoading: false, // 警告提示弹框显示
      repeatProductVisible: false, // 是否继续创建
      repeatProductList: [], // 重复商品列表
      isShowTips: true,
      activeName: 'approveAndComment',
      logData: {},
      btnPrev: false,
      btnNext: false,
      rejectToCustomerAuditFormRules: {
        remark: [
          { required: true, message: '请输入驳回原因', trigger: 'blur' }
        ],
        op_type: [
          { required: true, message: '请选择审核状态', trigger: 'change' }
        ]
      },
      isCreate: 0, // 0 创建 1 创建并提交
      modular_key: 'settlement_promotionapply' // 业务模块
      // jjflowModalIsShow: false,
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal
    }
  },
  computed: {
    ...mapGetters([
      'mainProduct',
      'productTabObj',
      'msMainGroupProduct',
      'msMainProduct',
      'msGiftProduct',
      'msGiftGroupProduct',
      'activityFormdata',
      'jjflowModalIsShow'
    ])
  },
  watch: {
    // 单品促销主商品
    mainProduct: {
      handler: function(newVal, oldVal) {
        newVal && this.$set(this.formdata, 'main_goods_list', newVal)
      },
      deep: true,
      immediate: true
    },
    // 满送主商品
    msMainProduct: {
      handler: function(newVal, oldVal) {
        newVal && this.$set(this.formdata, 'main_goods_list', newVal)
      },
      deep: true,
      immediate: true
    },
    // 主商品套装
    msMainGroupProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.$set(this.formdata, 'main_goods_suit_list', newVal)
        }
      },
      deep: true,
      immediate: true
    },
    // 赠品
    msGiftProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.$set(this.formdata, 'gift_goods_list', newVal)
        }
      },
      deep: true,
      immediate: true
    },
    // 赠品套装
    msGiftGroupProduct: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.$set(this.formdata, 'gift_goods_suit_list', newVal)
        }
      },
      deep: true,
      immediate: true
    },
    formdata: {
      handler: function(newVal, oldVal) {
        if (newVal && newVal !== oldVal) {
          this.setActivityFormData(newVal)
        }
      },
      deep: true,
      immediate: true
    }

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // 新增时 重置数据源
    this.flag > 1 && (this.loading = true)
    this.resetOpr()
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.setTomorrowTime();
    this.$nextTick(() => {
      // 初始化表单数据 保存入vuex
      this.setActivityFormData(this.formdata)
    })
  },
  methods: {
    checkPermissionByMeta,
    determineVariableType,
    deepClone,
    amountFormat,
    parseTime,
    addClac,
    number_format,
    ...mapMutations({
      setActivityFormData: 'SET_ACTIVITY_FORM_DATA',
      setMainProduct: 'SET_MAIN_PRODUCT',
      setMsMainProduct: 'SET_MS_MAIN_PRODUCT',
      setMsGiftProduct: 'SET_MS_GIFT_PRODUCT',
      setTabProduct: 'SET_TAB_PRODUCT',
      setFilterGoods: 'SET_FILTER_GOODS',
      setMainGroupProduct: 'SET_MAIN_GROUP_PRODUCT',
      setMsGiftGroupProduct: 'SET_MS_GIFT_GROUP_PRODUCT',
      setMsMainProductSku: 'SET_MAIN_GROUP_PRODUCT_SKU',
      setMsGiftProductSku: 'SET_MS_GIFT_GROUP_PRODUCT_SKU',
      setJJflowData: 'SET_JJFLOW_DATA'
    }),
    /**
     * @description: 获取初始化基础拓展数据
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
          this.$nextTick(() => {
            this.$refs.ruleForm && this.$refs.ruleForm.resetFields()
          }) +
          //   新增赋初始值
          this.flag === 1 && this.resetOpr()
          this.$route.query.id && this.getDetail(this.detailId, 0)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      await GetShopByClearingShop({ shop_type: 'Cshop', realizable_method: '-1', is_kol_clearing: '1' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.cShopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 新增时，单品促销’满送调取获取主商品表头接口
      await this.getHeaderMenu()
    },
    filterTag(row) {
      const returnVal = []
      this.baseInfo.PromotionApplyStatus &&
            this.baseInfo.PromotionApplyStatus.forEach(element => {
              if (element.value == row.active_status) {
                returnVal.push(element.name)
                returnVal.push(element.style_label)
              }
            })
      return returnVal
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    createOrUpdatePromotion(type) {
      if (type == 0) {
        this.isCreate = 0
      } else if (type == 1) {
        this.isCreate = 1
      }
      this.formdata['active_time_from'] = parseTime(
        this.formdata['active_time_from']
      )
      const formdata = deepClone(this.formdata)
      formdata['settlement_type'] =
        formdata['settlement_type'].length > 0 &&
        formdata['settlement_type'].join(',')
      if (+formdata.type === 1) {
        formdata['settlement_type'] = ''
      }

      if (+formdata['shop_type'] === 9 && formdata['shop_list'].length <= 0) {
        this.$message({
          type: 'warning',
          message: '请选择店铺！'
        })
        return
      }
      // 单品促销 校验主商品必须有
      if (+formdata['type'] === 0 && formdata['main_goods_list'].length <= 0) {
        this.$message({
          type: 'warning',
          message: '请选择主商品！'
        })
        return
      }
      // 满送 校验主商品 赠品等必须有
      if (+formdata['type'] === 1) {
        let { main_goods_list = [], main_goods_suit_list = [], gift_goods_list = [], gift_goods_suit_list } = formdata
        !main_goods_list
        main_goods_list = !main_goods_list ? [] : main_goods_list
        main_goods_suit_list = !main_goods_suit_list ? [] : main_goods_suit_list
        gift_goods_list = !gift_goods_list ? [] : gift_goods_list
        gift_goods_suit_list = !gift_goods_suit_list ? [] : gift_goods_suit_list
        if ((main_goods_list.length <= 0 && main_goods_suit_list.length <= 0) || (gift_goods_list.length <= 0 && gift_goods_suit_list.length <= 0)) {
          this.$message({
            type: 'warning',
            message: '请选择主商品\主商品套装、赠品\赠品套装！'
          })
          return
        }
      }
      this.$refs['ruleForm'].validate(valid => {
        let dpcxFlag = false
        let msMainFlag = false
        // let msMainGroupFlag = false;
        let msGiftFlag = false
        let msGiftGroupFlag = false
        let isValid = false
        switch (formdata.type) {
          case 0:
            // 单品促销 表格验证
            this.$refs['DpcxMainProduct'].$refs['formData'].validate(flag => {
              dpcxFlag = flag
            })
            break
          case 1:
            // 满送 主商品 表格验证
            this.$refs['ProductTab'].$refs['MsMainProduct'].$refs['formData'].validate(flag => {
              msMainFlag = flag
            })
            // 满送 主商品 套装 表格验证
            // this.$refs['ProductTab'].$refs['MainproGroup'].$refs['formData'].validate(flag=>{
            //   msMainGroupFlag = flag;
            // });
            // 满送 赠品 表格验证
            this.$refs['ProductTab'].$refs['GiftProduct'].$refs['formData'].validate(flag => {
              msGiftFlag = flag
            })
            // 满送 赠品套装 表格验证
            this.$refs['ProductTab'].$refs['GiftProGroup'].$refs['formData'].validate(flag => {
              msGiftGroupFlag = flag
            })
            break
        }

        switch (+this.formdata.type) {
          case 0:
            // 单品促销
            isValid = valid && dpcxFlag
            break
          case 1:
            // 满送
            isValid = valid && msMainFlag && msGiftFlag && msGiftGroupFlag
            break
        }
        let IsContinueCreate = 0
        // 是否继续创建
        if (+type === 2) {
          this.warningLoading = true
          IsContinueCreate = 1
        }
        if (isValid) {
          // 通过
          this[`${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = true
          if (type <= 0) {
            this.saveDraft(formdata, type)
            return
          }
          this.$confirm(`${!this.isCreate ? '确定保存吗' : '确定保存并递交吗?'}`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.saveDraft(formdata, type, IsContinueCreate)
            })
            .catch(() => {
              this[
                `${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`
              ] = false
            })
        } else {
          let reason = '请检查提交数据！'
          if (formdata.type == 0) {
            formdata.main_goods_list.some(element => {
              if ((element.celebrity_price === undefined || element.celebrity_price === '') && formdata.settlement_type.indexOf(1) > -1) {
                reason = '请输入红人结算价'
                return
              }
              if (!reason && (!element.shop_price === undefined || element.shop_price === '') && formdata.settlement_type.indexOf(2) > -1) {
                reason = '请输入店铺结算价'
                return
              }
              if (!reason && !element.num) {
                reason = '请输入活动库存数量'
                return
              }
            })
          }
          if (formdata.type == 1) {
            // 满送 主商品
            formdata.main_goods_list.some(element => {
              if (formdata.type == 1 && !element.num) {
                reason = '请输入主商品数量'
                return
              }
            })
            formdata.gift_goods_list.some(element => {
              if (+formdata.type === 1) {
                if (!reason && !element.num) {
                  reason = '请输入赠品赠送数量'
                  return
                }
                if (!reason && !element.promotion_stock) {
                  reason = '请输入赠品活动库存数量'
                  return
                }
                if (!reason && !element.sort) {
                  reason = '请输入赠品赠送优先级'
                  return
                }
              }
            })
            formdata.gift_goods_suit_list.some(element => {
              if (+formdata.type === 1) {
                if (!reason && !element.sort) {
                  reason = '请输入赠品套装赠送优先级'
                  return
                }
                if (!reason && !element.promotion_stock) {
                  reason = '请输入赠品套装活动库存数量'
                  return
                }
              }
            })
          }

          this.$message({
            type: 'error',
            message: reason
          })
        }
      })
    },
    /**
     * @description: 审批
     * @param {type}
     * @return {type}
     */
    handleAudit(row) {
      this.dialogRejectToCustomerAuditVisible = true
      this.$nextTick(() => {
        this.rejectToCustomerAuditFormdata = Object.assign({}, { op_type: 1 })
        this.rejectToCustomerAuditFormdata.id = row.id
        this.rejectToCustomerAuditFormdata.modular_key = this.modular_key // 审批记录模块名
      })
      this.$forceUpdate()
    },
    /**
     * @description: 获取jjflow流程轨迹
     * @param {*}
     * @return {*}
     */
    getjjFlowTrack() {
      GetFlowTrackList({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async response => {
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          this.setJJflowData(res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 保存操作
     * @param {*} formdata
     * @return {*}
     */
    saveDraft(formdata, type, IsContinueCreate) {
      Apis.SavePromotion({
        data: formdata,
        IsCopy: +this.flag === 4 ? 1 : 0,
        IsSubmit: this.isCreate,
        IsContinueCreate: IsContinueCreate || 0,
        modular_key: this.modular_key
      })
        .then(res => {
          this[`${type == 0 ? 'saveLoading' : 'saveAndPushLoading'}`] = false
          this.warningLoading = false
          if (res.data.res_status_code == 0) {
            const res_content = res.data.res_content
            if (res_content && determineVariableType(res_content, 'array') && res_content.length > 0) {
              this.repeatProductList = res_content || []
              this.repeatProductVisible = true
              return
            }
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.closeCurrentPage()
          } else if (res.data.res_status_code == '50001') {

          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
        .catch(() => {
          this.saveLoading = false
          this.saveAndPushLoading = false
        })
    },
    /**
     * @description: 上一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowUp() {
      if (!this.btnPrev) {
        this.$message({
          type: 'error',
          message: '没有上一条了'
        })
        return
      }
      this.getDetail(this.detailId, -1)
    },
    /**
     * @description: 下一条数据
     * @param {type}
     * @return {type}
     */
    handleArrowDown() {
      if (!this.btnNext) {
        this.$message({
          type: 'error',
          message: '没有下一条了'
        })
        return
      }
      this.getDetail(this.detailId, 1)
    },
    /**
     * @description: 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      this.loading = true
      this.setJJflowData([]) // 清空审批流数据
      Apis.GetPromotionDetail({
        id: this.detailId,
        modular_key: this.modular_key,
        offset
      }).then(async response => {
        if (response.data.res_status_code == 0) {
          if (this.detailId !== response.data.res_content.info.id) {
            this.editRoute(response.data.res_content.info.id)
          }
          const res_content = response.data.res_content
          const { settlement_type, main_goods_list, active_time_from, active_time_to } = res_content.info
          const _settlement_type =
            settlement_type && settlement_type.split(',').map(item => +item)
          this.formdata = res_content.info
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          this.detailId = res_content.info.id

          this.$set(this.formdata, 'settlement_type', _settlement_type)
          this.$set(this.formdata, 'active_time_from', parseTime(active_time_from))
          this.$set(this.formdata, 'active_time_to', parseTime(active_time_to))
          this.$set(this.formdata, 'active_status', res_content.info.active_status)
          // +this.flag === 3 && res_content.info.active_status != '0' && this.$route.query.id && this.getjjFlowTrack(this.detailId);

          await this.getMainProduct()
          // 后端未判空 需要将后端返回的Null值转为空数组
          this.$set(this.formdata, 'main_goods_suit_list', [])
          this.$set(this.formdata, 'main_goods_suit_detail_list', [])
          this.$set(this.formdata, 'gift_goods_list', [])
          this.$set(this.formdata, 'gift_goods_suit_detail_list', [])
          this.$set(this.formdata, 'gift_goods_suit_list', []);

          +this.hdtype === 1 && await this.getMainGroupProduct();
          +this.hdtype === 1 && await this.getGiftProduct();
          +this.hdtype === 1 && await this.getGiftGroupProduct()
          this.setActivityFormData(this.formdata)
          this.$forceUpdate()
          this.logData = {
            listQuery: {
              'main_operation_name': 'promotion_apply_tbl',
              'children': [
                {
                  'detail_operation_name': 'promotion_apply_shop_tbl'
                },
                {
                  'detail_operation_name': 'promotion_apply_gift_rule_tbl'
                },
                {
                  'detail_operation_name': 'promotion_apply_main_goods_tbl'
                },
                {
                  'detail_operation_name': 'promotion_apply_main_suit_tbl',
                  'children': [
                    {
                      'detail_operation_name': 'promotion_apply_main_suit_detail_tbl'
                    }
                  ]
                },
                {
                  'detail_operation_name': 'promotion_apply_gift_goods_tbl'
                },
                {
                  'detail_operation_name': 'promotion_apply_gift_suit_tbl',
                  'children': [
                    {
                      'detail_operation_name': 'promotion_apply_gift_suit_detail_tbl'
                    }
                  ]
                }
              ],
              'user_id': 'string',
              'key': this.detailId,
              'request_type': 'string',
              'order_by': 'string',
              'direction': 'string'
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    editRoute(Id) {
      let route = Object.assign({}, this.$route),
        linkStr = 'id=' + route.query.id,
        link = this.$route.fullPath.replace(linkStr, 'id=' + Id)

      route.query = {
        backUrl: this.$route.query.backUrl,
        type: this.$route.query.type,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      // 通过
      Apis.ApprovalPromotion(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.isShowSpModal = true
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 审核驳回
     * @param {*}
     * @return {*}
     */
    rejectCheck() {
      Apis.RejectPromotion(this.rejectToCustomerAuditFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.isShowSpModal = true
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 提交审核
     * @param {type}
     * @return {type}
     */
    submitRejectToCustomerAudit(row) {
      this.$refs['rejectToCustomerAuditForm'].validate(valid => {
        if (valid) {
          if (this.rejectToCustomerAuditFormdata.op_type == 1) {
            this.customerAuditLoading = true
            // 通过
            this.$confirm(`确定通过?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              Apis.ApprovalPromotion(this.rejectToCustomerAuditFormdata).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '审核成功！'
                  })
                  this.dialogRejectToCustomerAuditVisible = false
                  this.closeCurrentPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                this.customerAuditLoading = false
              })
            }).catch(() => {
              this.customerAuditLoading = false
            })
          } else {
            if (!this.rejectToCustomerAuditFormdata.remark) {
              return this.$message({
                type: 'error',
                message: '请输入驳回原因'
              })
            }
            this.customerAuditLoading = true
            this.$confirm(`确定驳回?`, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              type: 'warning'
            }).then(() => {
              Apis.RejectPromotion(this.rejectToCustomerAuditFormdata).then(res => {
                if (res.data.res_status_code == 0) {
                  this.$message({
                    type: 'success',
                    message: '驳回成功！'
                  })
                  this.dialogRejectToCustomerAuditVisible = false
                  this.closeCurrentPage()
                } else {
                  this.$message({
                    type: 'error',
                    message: res.data.res_message
                  })
                }
                this.customerAuditLoading = false
              })
            }).catch(() => {
              this.$message({
                type: 'info',
                message: `已取消驳回`
              })
              this.customerAuditLoading = false
            })
          }
        } else {
          return false
        }
      })
    },
    /**
     * @description: 获取主商品表头
     * @param {*}
     * @return {*}
     */
    getHeaderMenu() {
      GetUserListField({
        function_method:
          'ERPAssistant.Api.Controllers.PromotionApplyController.GetMainProductList'
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const field_list = response.data.res_content.field_list
          const _cpFieldList = field_list.slice(0)
          const temp = deepClone(_cpFieldList[0])
          temp['field_width'] = 40
          temp['field_sort'] = 0
          temp['field_name'] = ''
          temp['field_code'] = 'del_btn'
          temp['field_type'] = 'string'
          temp['is_slot'] = 1
          temp['is_show'] = 1;
          (this.fromPath !== 'list' && +this.flag !== 3) && _cpFieldList.push(temp)
          this.$set(this.listData, 'fieldConf', {
            field_list: _cpFieldList.sort(
              (pre, cur) => pre.field_sort - cur.field_sort
            )
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 活动状态值
     * @param {*} row
     * @return {*}
     */
    changeType(row) {
      const returnVal = []
      this.baseInfo.wms_asn_push_type &&
        this.baseInfo.wms_asn_push_type.forEach(element => {
          if (element.value == row.push_status) {
            returnVal.push(element.name)
            returnVal.push(element.style_label)
          }
        })
      return returnVal
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    toEdit() {
      this.$router.push({
        path: 'createActivity',
        query: {
          id: this.detailId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 2, // 1 新增 2 修改 3 查看
          hdtype: this.formdata.type, // 0 单品促销 1 满送
          backUrl: 'activityManagementList'
        }
      })
    },
    /**
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    resetOpr() {
      this.detailData = {
        type: 0,
        list: []
      }
      this.skuDetailData = {
        type: 1,
        list: []
      }
      this.$set(this.formdata, 'shop_type', 1) // 店铺类型
      this.$set(this.formdata, 'shop_list', []) // 店铺清除
      this.$set(this.formdata, 'remark', '') // 备注
      this.$set(this.formdata, 'price_mode_extension', '') // 价格模式 拓展字符清除

      this.setMainProduct([]) // 单品促销主商品
      this.setMsMainProduct([]) // 满送主商品
      this.setMsGiftProduct([]) // 满送赠品
      this.setTabProduct({}) //
      this.setFilterGoods([]) // 已选商品编码字符串
      this.setMainGroupProduct([]) // 满送主商品套装
      this.setMsGiftGroupProduct([]) // 满送赠品套装
    },
    /**
     * @description: 详情获取主商品
     * @param {*}
     * @return {*}
     */
    getMainProduct() {
      Apis.GetMainProductList({
        id: this.detailId,
        active_time_to: this.formdata.active_time_to,
        active_time_from: this.formdata.active_time_from,
        main_goods_list: this.formdata.main_goods_list || [],
        query_flag: this.fromPath === 'list' ? 0 : 1,
        quit_flag: this.fromPath === 'list' ? 1 : 0,
        page_size: 999999

      }).then(response => {
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          const { type } = this.formdata
          type === 0 && this.setMainProduct(list) // 单品促销 主商品
          type === 1 && this.setMsMainProduct(list) // 满送 主商品
          this.loading = false
          this.$nextTick(() => {})
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取主商品套装
     * @param {*}
     * @return {*}
     */
    getMainGroupProduct() {
      Apis.GetSuiteProductList({
        id: this.detailId,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          this.setMainGroupProduct(list)
          this.$nextTick(() => {})
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取赠品
     * @param {*}
     * @return {*}
     */
    getGiftProduct() {
      Apis.GetGiftProductList({
        id: this.detailId,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          this.setMsGiftProduct(list)
          this.$nextTick(() => {})
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情获取赠品套装
     * @param {*}
     * @return {*}
     */
    getGiftGroupProduct() {
      Apis.GetGiftSuiteProductList({
        id: this.detailId,
        quit_flag: this.fromPath === 'list' ? 1 : 0
      }).then(response => {
        if (response.data.res_status_code == 0) {
          const list = response.data.res_content.data_list
          this.setMsGiftGroupProduct(list)
          this.$nextTick(() => {})
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 添加商品
     * @param {*}
     * @return {*}
     */
    addMainProduct() {
      if (!this.formdata['active_time_from'] || !this.formdata['active_time_to']) {
        this.$message({
          type: 'warning',
          message: '请先选择活动生效时间！'
        })
        return
      }
      this.$refs.Recombination.handleOpenDialog()
      this.detailData = {
        type: 0
      }
      this.productFlag = 1
      this.dialogVisible = true
    },
    /**
     * @description: 添加主商品套装
     * @param {*}
     * @return {*}
     */
    addMainGroupProduct() {
      if (!this.formdata['active_time_from'] || !this.formdata['active_time_to']) {
        this.$message({
          type: 'warning',
          message: '请先选择活动生效时间！'
        })
        return
      }
      this.$refs.mainGroupRecombination.handleOpenDialog()
      this.mainFlag = 1
      this.groupProductFlag = 2
      this.groupTitleName = '添加主商品套装'
      this.skuDetailData = {
        type: 1,
        list: this.mainProduct
      }
      this.setMsMainProductSku([])
      this.setMsGiftProductSku([])
      this.mainGroupDialogVisible = true
    },
    /**
     * @description: 添加赠品
     * @param {*}
     * @return {*}
     */
    addGiftProduct() {
      if (!this.formdata['active_time_from'] || !this.formdata['active_time_to']) {
        this.$message({
          type: 'warning',
          message: '请先选择活动生效时间！'
        })
        return
      }
      this.$refs.Recombination.handleOpenDialog()
      this.productFlag = 3
      this.dialogVisible = true
    },
    /**
     * @description: 添加赠品套装
     * @param {*}
     * @return {*}
     */
    addGiftGroupProduct() {
      if (!this.formdata['active_time_from'] || !this.formdata['active_time_to']) {
        this.$message({
          type: 'warning',
          message: '请先选择活动生效时间！'
        })
        return
      }
      this.$refs.mainGroupRecombination.handleOpenDialog()
      this.mainFlag = 1
      this.groupProductFlag = 4
      this.groupTitleName = '添加赠品套装'
      this.skuDetailData = {
        type: 1,
        list: this.msGiftProduct
      }
      this.mainGroupDialogVisible = true
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.repeatProductList = []
      this.repeatProductVisible = false
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'activityManagementList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'activityManagementList'
        }
      })
    },
    /**
     * @description: 选中输入框内容
     * @param {*} event
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      const { ref } = val
      this.$refs[ref].handleClose()
      this.mainGroupDialogVisible = false
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {*}
     * @return {*}
     */
    handleBeforeClose() {
      this.dialogVisible = false
      this.mainGroupDialogVisible = false

      // this.$set(this.listData, 'list', this.mainProduct);
      // this.$set(this.formdata, 'main_goods_list', this.mainProduct);
    },
    /**
     * @description: 动态循环校验
     * @param {type}
     * @return {type}
     */
    checkSatisfyNum(rule, values, callback, index) {
      const rule_list = this.formdata.rule_list
      const len = rule_list.length
      if (len < 2) {
        return callback()
      }
      // 处理第一位
      if (index == 0) {
        if (values >= rule_list[1]) {
          return callback(new Error('请输入正确的销量'))
        } else {
          return callback()
        }
      }
      if (index > 0 && index + 1 < len) {
        this.$nextTick(() => {
          if (
            (+values > +rule_list[index - 1]['every'] &&
              +values < +rule_list[index + 1]['every']) || // 大于前一个小于后一个
            (!rule_list[index + 1]['every'] &&
              !rule_list[index - 1]['every']) || // 前一个后一个 同时为空
            (!rule_list[index + 1]['every'] &&
              +rule_list[index - 1]['every'] < +values) || // 后一个为空 同时前一个小于当前
            (!rule_list[index - 1]['every'] &&
              +rule_list[index + 1]['every'] > +values) // 前一个为空 同时后一个大于当前
          ) {
            return callback()
          } else {
            return callback(new Error('请输入正确的销量'))
          }
        })
      }
      // 处理末尾位
      if (index + 1 >= len) {
        if (+values > +rule_list[index - 1]['every']) {
          return callback()
        } else {
          return callback(new Error('请输入正确的销量'))
        }
      }
    },
    /**
     * @description: 新增一条规则
     * @param {type}
     * @return {type}
     */
    addOneMoreRules() {
      const rule_list = this.formdata.rule_list
      if (rule_list.length >= 5) {
        this.$message({
          type: 'warning',
          message: '最多创建5条规则'
        })
        return
      }
      rule_list.push({
        every: '',
        giveaway: ''
      })
    },
    /**
     * @description: 删除当前规则
     * @param {type}
     * @return {type}
     */
    removeOneRules(index) {
      const rule_list = this.formdata.rule_list
      rule_list.splice(index, 1)
    },
    // 单品促销关闭
    getGoodsData(data) {
      this.joinOrExitActivity(data)
    },
    /**
     * @description: 切换活动类型
     * @param {*}
     * @return {*}
     */
    changeActivityType(val) {
      const form = {}
      form.title = this.formdata.title
      form.active_time_from = this.formdata.active_time_from
      form.active_time_to = this.formdata.active_time_to
      this.resetOpr()
      this.$set(this.formdata, 'type', +val)
      this.$set(this.formdata, 'title', form.title)
      this.$set(this.formdata, 'active_time_from', form.active_time_from)
      this.$set(this.formdata, 'active_time_to', form.active_time_to)
      this.$set(this.formdata, 'rule_list', [
        {
          every: '',
          giveaway: ''
        }
      ])
      // 单品促销
      if (val == 0) {
        this.$set(this.formdata, 'settlement_type', [1])
      }
      // 满送
      if (val == 1) {
        this.$set(this.formdata, 'gift_type', 0)
      }
    },
    /**
     * @description: 切换活动维度
     * @param {*}
     * @return {*}
     */
    changeSettlement() {
      // if(this.formdata.settlement_type.length<1) {
      //   this.$message({
      //     type: 'warning',
      //     message: '活动维度为必选选项！'
      //   });
      //   return;
      // }
    },
    /**
     * @description: 更改开始时间
     * @param {*}
     * @return {*}
     */
    changeActivityStartTime() {
      if (this.activityFormdata.main_goods_list.length > 0) {
        this.getMainProduct()
      }
    },
    /**
     * @description: 更改结束时间
     * @param {*}
     * @return {*}
     */
    changeActivityEndTime() {
      if (this.activityFormdata.main_goods_list.length > 0) {
        this.getMainProduct()
      }
    },
    /**
     * @description: 切换活动店铺，选择全部后，清空部分店铺
     * @param {*}
     * @return {*}
     */
    changeShopType() {
      if (this.formdata.shop_type == 1) {
        this.formdata.shop_list = []
      }
    },
    changeGiftType() {
      this.$set(this.formdata, 'rule_list', [{
        every: '',
        giveaway: ''
      }])
    },
    changePriceMode() {
      +this.formdata.price_mode === 1 ? this.ShowTips = true : this.ShowTips = false
      this.$set(this.formdata, 'price_mode_extension', '')
    },
    // 审批按钮组件
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      this.approveData = spBtnFormData
      this.rejectToCustomerAuditFormdata = Object.assign({}, { remark: spBtnFormData.reason })
      this.rejectToCustomerAuditFormdata.id = this.formdata.id
      this.rejectToCustomerAuditFormdata.modular_key = this.modular_key // 审批记录模块名
      spType === '99' ? this.successCheck() : this.rejectCheck()
    },
    /**
     * @description: 通用方法
     * @param {type}
     * @return {type} 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
     */
    handleCommonOperator(row, optMethod, type) {
      // 0 提交 1 撤销 2 结束 3 删除 4 复制 5作废 6提前截止
      const optTypeMap = new Map([
        [0, '提交'],
        [1, '撤销'],
        [2, '结束'],
        [3, '删除'],
        [4, '复制'],
        [5, '作废'],
        [6, '提前截止']
      ])
      const optName = optTypeMap.get(type)
      this.$confirm(`确认${optName}?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            const params = {
              id: row.id,
              modular_key: type <= 1 ? this.modular_key : ''
            }
            ApiLists[optMethod]({
              ...params
            }).then(res => {
              done()
              this.dialogHistoryVisible = false
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: `${optName}成功`
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {

      })
    }
  }
}
</script>

<style lang='scss' scoped>
/deep/ .el-table__body-wrapper {
  /deep/ .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
  /deep/ .el-form-item__error {
    display: none;
  }
}

.padding-10-container.app-container {

  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
/deep/ .text-align-left .el-input__inner {
  text-align: left;
}

.rebateRules-container {
  color: #606266;
  .rebateRules-container-opt-button {
    margin-left: 30px;
  }
  /deep/ .el-form-item--mini {
    display: inline-block;
    margin-right: 10px;
  }
}
.tipsContainer{
    // padding: 8px 5px 8px 10px;
    padding: 8px 5px 8px 10px;
    margin-bottom: 20px;
    border-radius: 2px;
    background: #fdf6ec;
    color: #e6a23c;
    p{
      margin: 0;
    }
    .explain {
      font-size: 13px;
      margin-bottom: 5px;
    }
}
.el-checkbox-group {
  display: flex;
  justify-content: space-around;
}

/deep/.el-form-item .el-form-item__label {
  line-height: 28px !important;
}

>>>.el-tabs__content {
    overflow: visible;
}
.flex_son{
  display: flex;
  align-items:center;
}
</style>
