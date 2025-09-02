
<template>
  <!-- // 新增推广方案todo 克帅 -->
  <div v-loading="pageLoading" class="all allmeadia newAddScheme">
    <div class="container">
      <!-- 上半部分 -->
      <div class="top">
        <el-form ref="ruleForm" :rules="rules" :model="ruleForm" label-position="top" label-width="100px">
          <el-row :gutter="20">
            <el-col :span="8">
              <el-form-item label="方案名称" prop="project_name">
                <el-input v-trim :disabled="!draftFlag" v-model="ruleForm.project_name" placeholder="自定义方案名称" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="推广时间" prop="promotetimeValue">
                <el-date-picker
                  v-trim
                  :picker-options="pickerOptions"
                  :disabled="timeFlag"
                  :clearable="false"
                  v-model="ruleForm.promotetimeValue"
                  type="daterange"
                  style="width:100%;"
                  value-format="yyyy-MM-dd"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期" />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="公司主体">
                <span>{{ ruleForm.pay_company_name }}</span>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row :gutter="20" class="mt_05">
            <el-col :span="8">
              <div class="UploadFile">
                <el-form-item label="上传方案附件" prop="attach">
                  <UploadFile
                    id="logo"
                    :files="ruleForm.attach"
                    :filenames="ruleForm.attach_name"
                    :is-allow="draftFlag"
                    :max-files="1"
                    :disabled="true"
                    @changeFileName="changeFileName"
                    @changeFile="changeFile" />
                </el-form-item>
                <p v-if="+project_type ===1" class="template_url" @click="templateDown">直播测算表模板下载</p>
              </div>

            </el-col>
            <el-col :span="8">
              <el-form-item :prop="+project_type ===0?'brand_code':'promote_product_str'">
                <span slot="label">
                  <el-select
                    v-trim
                    v-if="+project_type ===0"
                    v-model="ruleForm.brand_code"
                    filterable
                    placeholder="选择品牌"
                    @change="handleChangeBrandCode($event)">
                    <el-option
                      v-for="item in brandCodeList"
                      :key="item.brand_code"
                      :label="item.brand_name"
                      :value="item.brand_code" />
                  </el-select>
                  <span>推广商品</span>
                  <span>（已选择{{ ruleForm.promote_product_str ? ruleForm.promote_product_str : 0 }}件）</span>
                  <span
                    v-if="draftFlag"
                    style="color:#6292d8;cursor:pointer;text-align:center;"
                    @click="handleEditGoods">选择推广商品</span>
                </span>
                <div class="promotionBox clearfix">
                  <div v-for="(item,index) in ruleForm.promote_product" :key="item.goods_id" class="boxitem">
                    <span>{{ item.goods_name }}</span>
                    <span v-if="draftFlag" class="xdelete" @click="handleDeleteX(index,item.goods_id)">X</span>
                  </div>
                </div>
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item label="方案描述" prop="remark">
                <el-input
                  v-trim
                  :rows="5"
                  :disabled="!draftFlag"
                  v-model="ruleForm.remark"
                  type="textarea"
                  maxlength="400"
                  show-word-limit
                  placeholder="最多输入400字" />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
      <!-- 下半部分 -->
      <div class="bottom">
        <!-- 一般推广 -->
        <div v-if="+project_type ===0" class="generalpro">
          <div class="generalTitle">
            <span class="bold">一般推广</span>
            <el-button
              v-if="draftFlag"
              type="primary"
              @click="handleAddRed(1)">选择红人</el-button>
          </div>
          <div class="generalcontent">
            <!-- 表头 -->
            <div class="tableTitle">
              <div class="t1 tc bold p5">红人</div>
              <div class="t2 bold p5">合作方式</div>
              <div class="t2 bold p5">推广平台</div>
              <div class="t3 bold p5">形式</div>
              <div class="t4 bold p5">类型</div>
              <div class="t4 bold p5">是否挂链</div>
              <div class="t5 bold p5">预计投放日期</div>
              <div class="t6 bold p5">推广商品</div>
              <div class="t7 bold p5">推广金额(元)</div>
              <div class="t7 bold p5">广告公司金额(元)</div>
              <div class="t7 bold p5">返利(元)</div>
              <div class="t8 bold p5">佣金</div>
              <div class="t9 bold p5">推荐理由</div>
              <div class="t10 tc bold p5">操作</div>
            </div>
          </div>
          <!-- 结构内容 -->
          <div class="content">
            <div v-for="(item,index) in list" :key="index" class="everycon">
              <!-- 左侧红人部分 -->
              <div class="redPart">
                <div>
                  <RedHead :show-avatar="false" :name="item.nick_name" :type="item.celeb_type" :type-name="item.celeb_type_name" :avatar-url="item.celeb_pic" />

                </div>
              </div>
              <!-- 合作方式 -->
              <div class="settlementPart">
                <div class="part2 p5">
                  <span v-if="!item.can_edit" class="fz-s">{{ item.settlement_type_name }}</span>
                  <el-select
                    v-trim
                    v-else
                    v-model="item.settlement_type"
                    :disabled="!item.can_edit?true:false"
                    :class="item.settlement_type_isError?'input_error':''"
                    filterable
                    style="width:100%"
                    placeholder="合作方式"
                    clearable=""
                    @change="verifyList('list',index,item,checkIsNullList,checkIsEmptyList,settlementTypeChange(item,$event))">
                    <el-option v-for="item in item.common_record[0].cele_plateform_code?platFormMap[item.common_record[0].cele_plateform_code]:celebSettlementTypeList" :key="item.value_int" :label="item.name" :value="item.value_int" :disabled="item.memo==='2'"/>
                  </el-select>
                </div>
              </div>
              <!-- 右侧表格部分 -->
              <div class="dataPart">
                <!-- 外层总数据 -->
                <div class="lineallData">
                  <!-- 每一条数据 -->
                  <div v-for="(aline,ai) in item.common_record" :key="ai" class="lineEvery">
                    <!-- 平台 如果创建人和当前操作人是一样的才能进行编辑-->
                    <div class="part2 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ aline.cele_plateform_code_name }}</span>
                      <el-select
                        v-trim
                        v-else
                        v-model="aline.cele_plateform_code"
                        :disabled="!item.can_edit?true:false"
                        :class="aline.cele_plateform_code_isError?'input_error':''"
                        filterable
                        style="width:100%"
                        clearable
                        placeholder="选择平台"
                        @change="plateformChange('list',ai,aline,checkIsNullList,checkIsEmptyList)">
                        <el-option
                          v-for="item in item.settlement_type?celeTypeMap[item.settlement_type]: plateformList"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value"
                          :disabled="item.memo==='2'" />
                      </el-select>
                    </div>
                    <!-- 形式 -->
                    <div class="part3 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ aline.cele_work_type_name }}</span>
                      <el-select
                        v-trim
                        v-else
                        v-model="aline.cele_work_type"
                        :disabled="!item.can_edit?true:false"
                        :class="aline.cele_work_type_isError?'input_error':''"
                        filterable
                        style="width:100%"
                        clearable
                        placeholder="选择形式"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList)">
                        <el-option
                          v-for="item in workTypeList"
                          :key="item.value"
                          :label="item.name"
                          :value="item.value" />
                      </el-select>
                    </div>
                    <!-- 类型 -->
                    <div class="part4 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ aline.promote_type_name }}</span>
                      <el-select
                        v-trim
                        v-else
                        v-model="aline.promote_type"
                        :disabled="!item.can_edit?true:false"
                        :class="aline.promote_type_isError?'input_error':''"
                        filterable
                        style="width:100%"
                        clearable
                        placeholder="选择类型"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList,'promote_type',$event,index)">
                        <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value" />
                      </el-select>
                    </div>
                    <!-- 抖音快手平台 不挂链/橱窗/挂车； -->
                    <!--  其余平台 是否挂链 -->
                    <div class="part4 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ aline.has_link_name }}</span>
                      <el-select
                        v-trim
                        v-else
                        v-model="aline.has_link"
                        :disabled="!item.can_edit?true:false"
                        :class="aline.has_link_isError?'input_error':''"
                        filterable
                        style="width:100%"
                        clearable
                        placeholder="是否挂链"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList,'has_link',$event,index)">
                        <el-option
                          v-for="item in aline.promote_type? hasLinkMap[aline.cele_plateform_code]:[]"
                          :disabled="item.memo.includes(aline.promote_type)?false:true"
                          :key="+item.value_int"
                          :label="item.name"
                          :value="item.value_int" />
                      </el-select>
                      <div v-if="+aline.promote_type === 2 && (aline.cele_plateform_code ==='wx' || aline.cele_plateform_code ==='wb' || aline.cele_plateform_code ==='db')">
                        <!-- 微信 微博 豆瓣 并且为硬广  显示团购类型设置 -->
                        <span
                          :class="!aline.group_purchase_type?'red cp':'seleGood cp'"
                          @click="handleOpenSetGroupBuy(item,index,ai,aline)">{{ getGbTypeName(item,aline) }}
                        </span>

                      </div>
                    </div>
                    <!-- <div class="part4 p5">
                      <el-select v-trim v-model="aline.has_link" :disabled="!item.can_edit" :class="aline.has_link_isError?'input_error':''" filterable style="width:100%" clearable placeholder="是否挂链" @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList)">
                        <el-option v-for="item in baseInfoInt.promote_has_link" :key="+item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </div> -->
                    <!-- 预计投放日期 -->
                    <div class="part5 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ parseTime(aline.publish_time,'{y}-{m}-{d}') }}</span>
                      <el-date-picker
                        v-trim
                        v-else
                        :picker-options="pickerOptions0"
                        :disabled="!item.can_edit?true:false"
                        v-model="aline.publish_time"
                        :class="aline.publish_time_isError?'input_error':''"
                        style="width:100%;"
                        type="date"
                        value-format="yyyy-MM-dd"
                        placeholder="选择日期"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList)" />
                    </div>
                    <!-- 推广商品 -->
                    <div class="part6 p5">
                      <div v-if="aline.record_product.length > 0">
                        <el-popover placement="top-start" title="商品信息" width="260" trigger="hover">
                          <div class="fz-s">
                            <span v-for="(c,ic) in aline.record_product" :key="ic">{{ `${ic+1}，${c.goods_name}` }}<br /><br /></span>
                          </div>
                          <div slot="reference">
                            <span class="seleGoodText">
                              <span v-for="g in aline.record_product" :key="g.wdt_spec_no">
                                <span :class="aline.daihuo_goods_no===g.wdt_spec_no?'activeLink':''">
                                  {{ `${g.goods_name}${aline.daihuo_goods_no===g.wdt_spec_no?'(带货商品)':''}、` }}
                                </span>
                              </span>
                            </span>
                          </div>
                        </el-popover>
                        <span class="fz-s">（已选择{{ aline.record_product.length }}种商品）</span>
                      </div>
                      <div
                        v-if="!item.status || ((item.create_user_id === item.current_user_id) && (item.status == 1 || item.status == 20 || item.status == 3))"
                        :class="aline.record_product.length?'seleGood cp':aline.record_product_isError?'red cp':'seleGood cp'"
                        @click="handleSeleSonGoods(index,ai,aline)">选择商品></div>
                    </div>
                    <!-- 推广金额 -->
                    <div class="part7 p5 mtop_15">
                      <!--  :max="(item.settlement_type==4||item.settlement_type==5)?20000:Infinity" :min="item.settlement_type==6?20000:0" -->
                      <span v-if="!item.can_edit" class="fz-s">{{ aline.can_watch_cost?amountFormat(aline.cost):'****' }}</span>
                      <el-input
                        v-trim
                        v-else
                        :disabled="!item.can_edit?true:false"
                        v-model="aline.cost"
                        :class="aline.cost_isError?'input_error':''"
                        style="width:100%;"
                        placeholder="推广金额"
                        @keyup.native="handleKeyUp($event)"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList,'cost',$event,index,item),handleBudgetCalc(),handleContractCostChange('cost',aline,$event)">
                        <!-- <template slot="append">元</template> -->
                      </el-input>
                      <div>
                        <span
                          v-if="(aline.can_watch_cost && item.create_user_id===item.current_user_id)||!item.create_user_id"
                          class="seleGood cp"
                          @click="handleOpenSetCostHiddenDia(item,index,ai,aline)">设置价格隐藏>
                        </span>
                      </div>
                    </div>
                    <!-- 广告公司金额 -->
                    <div class="part7 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ amountFormat(aline.contract_cost) }}</span>
                      <el-input
                        v-trim
                        v-else-if="item.settlement_type==5&&!!item.can_edit"
                        :max="aline.cost"
                        :disabled="!item.can_edit?true:false"
                        v-model="aline.contract_cost"
                        :class="aline.contract_cost_isError?'input_error':''"
                        style="width:100%;"
                        placeholder="广告公司金额"
                        @keyup.native="handleKeyUp($event)"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList,'contract_cost',$event,index,item),handleContractCostChange('contract_cost',aline,$event)">
                        <!-- <template slot="append">元</template> -->
                      </el-input>
                    </div>
                    <!-- 返利 -->
                    <div class="part7 p5">
                      <span v-if="!item.can_edit" class="fz-s">{{ amountFormat(aline.rebate) }}</span>
                      <el-input
                        v-trim
                        v-else
                        :disabled="!item.can_edit?true:false"
                        v-model="aline.rebate"
                        style="width:100%;"
                        placeholder="返利"
                        @keyup.native="handleKeyUp($event)">
                        <!-- <template slot="append">元</template> -->
                      </el-input>
                    </div>
                    <!-- 佣金 -->
                    <div class="part8 p5">
                      <span v-if="!item.can_edit">
                        <span class="fz-s">{{ aline.commission_rate }}%</span>
                        <span>{{ aline.commission_is_invoice_name }}</span>
                      </span>
                      <span v-else>
                        <el-input
                          v-trim
                          :disabled="!item.can_edit?true:false"
                          v-model="aline.commission_rate"
                          style="width:100%;"
                          placeholder="佣金"
                          @keyup.native="handleKeyUpCommissRate($event)">
                          <template slot="append">%</template>
                        </el-input>
                        <div v-if="aline.commission_rate>0">
                          <el-checkbox v-model.trim="aline.commission_is_invoice" :true-label="1" :false-label="0" class="fz-s" @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList)">佣金开票</el-checkbox>
                        </div>
                      </span>
                    </div>
                    <!-- 推荐理由 -->
                    <!-- sr -->
                    <div class="part9" style="padding:5px;">
                      <el-tooltip v-if="!item.can_edit" :content="aline.remark" class="item" effect="dark" placement="top">
                        <div slot="content">
                          <span class="preWrap">{{ aline.remark }}</span>
                        </div>
                        <span class="fz-s textEmphasis">{{ aline.remark }}</span>
                      </el-tooltip>
                      <el-input
                        v-trim
                        v-else
                        v-model="aline.remark"
                        :disabled="ai !== 0 || (!item.can_edit?true:false)"
                        :rows="5"
                        :class="aline.remark_isError?'input_error':''"
                        :maxlength="common_remark_length"
                        :placeholder="`最多${common_remark_length}字`"
                        type="textarea"
                        show-word-limit
                        style="width:100%;"
                        @blur="handleBlurRemarkCopy(index,aline)"
                        @change="verifyList('list',ai,aline,checkIsNullList,checkIsEmptyList)" />
                    </div>
                    <div class="part10 p5">
                      <div class="operationBtn">
                        <div v-if="!item.status || ((item.create_user_id === item.current_user_id) && (item.status == 1 || item.status == 20 || item.status == 3))">
                          <span class="el-icon-circle-plus-outline f20" @click="handleAddList(item.common_record);handleBlurRemarkCopy(index,aline)"></span>
                        </div>
                        <div v-if="!item.status || ((item.create_user_id === item.current_user_id) && (item.status == 1 || item.status == 20 || item.status == 3))">
                          <span class="el-icon-remove-outline f20" @click="handleDeleteList(index,ai,item.common_record,aline)"> </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- 直播推广 -->
        <div v-if="+project_type ===1||+project_type ===2" class="livepro">
          <div class="generalTitle">
            <span class="bold">直播推广</span>
            <el-button v-if="draftFlag" type="primary" @click="handleAddRed(2)">选择红人</el-button>
          </div>
          <!-- <span v-if="liveList.length <= 0" class="liveempty" style="position:absolute;top:50%;left:50%;">暂无数据</span> -->
          <LiveBroad ref="LiveBroad" :live-remark-length="live_remark_length" :plateform-list="plateformList" :pay-type-list="payTypeList" :commission-invoice-list="commissionInvoiceList" :celeb-settlement-type-list="celebSettlementTypeList" :goods-live-list="ruleForm.promote_product" :live-list.sync="liveList" :picker-options0="pickerOptions0" @handleBudgetCalc="handleBudgetCalc" />
        </div>
      </div>
    </div>
    <!-- 固定操作 -->
    <div class="detail_bottom">
      <div class="bomcon pd20_0">
        <div class="flex_inherit_center flexCon">
          <div>
            <span class="fz-m line28">
              共 {{ promoteNum }} 条推广
            </span>
            <span class="fz-m line28">预计花费：
              <span class="bold red fz-l">￥{{ amountFormat(generalBudget) }}</span>
            </span>
          </div>
          <div>
            <!-- 取消 -->
            <el-button @click="handleCencelPage">取消</el-button>
            <el-button :loading="saveFlag" type="primary" @click="handleSaveDraft">保存</el-button>
            <!-- 记录状态草稿或者已驳回或者没有状态都可以操作否则不能操作v-if="draftFlag" -->
            <el-button :loading="saveFlag" type="primary" @click="handleInitiateAudit">发起审批</el-button>
          </div>
        </div>
      </div>
    </div>
    <!-- 选择红人 -->
    <PromotionChooseRedMan
      ref="PromotionChooseRedMan"
      :promote-live-type="promoteLiveType"
      @handleUpdateList="handleUpdateList" />
    <!-- 选择商品 -->
    <PromotionChooseGoods
      ref="PromotionChooseGoods"
      :parent-bom-list="list"
      :live-bom-list="liveList"
      :project_id="project_id"
      :record_id="record_id"
      :all-goods-list="ruleForm.promote_product"
      :form-data="ruleForm"
      :pass-list="goodsList"
      :dis-good-flag="disGoodFlag"
      :index-son="indexSon"
      :ai-index="aiIndex"
      :active-row="activeRow"
      :promotion-type="project_type"
      @handleUpdateGoodList="handleUpdateGoodList"
      @handleUpdateSonList="handleUpdateSonList"
      @getDaihuoGood="getDaihuoGood"
      @getPayCompany="getPayCompany" />
    <!-- 校验红人平台信息 -->
    <CelePlateformWarning
      ref="CelePlateformWarning"
      :cele-info="celeInfo" />
    <!-- 设置团购类型 -->
    <SetGroupBuy
      ref="SetGroupBuy"
      @handleSetGroupBuy="handleSetGroupBuy" />
    <!-- 设置价格隐藏 -->
    <SetCostHidden
      ref="setCostHidden"
      @handleSetCostHiddenFunc="handleSetCostHiddenFunc" />
    <!-- 提交审批确认弹框 -->
    <StartApproveWork ref="startApproveWork" />
  </div>
</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/newPromotionPlan'
import { GetBaseDataByCodetype, GetBaseDataInt } from '@/api/common' // 公用接口
import { GetBrandBaseInfo } from '@/api/media' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import {
  parseTime,
  amountFormat,
  addClac,
  excClac,
  deepClone
} from '@/utils/index'
import UploadFile from '@/components/UploadFile'
import RedHead from '../components/RedHead' // 红人头像
import PromotionChooseRedMan from './PromotionChooseRedMan' // 选择红人
import PromotionChooseGoods from './PromotionChooseGoods' // 选择商品
import LiveBroad from './LiveBroad' // 直播
import CelePlateformWarning from '../components/CelePlateformWarning'
import SetCostHidden from './SetCostHidden' // 设置价格隐藏
import SetGroupBuy from '../components/SetGroupBuy' // 设置团购类型
import StartApproveWork from './StartApproveWork' // 设置价格隐藏
export default {
  name: 'NewPromotionPlan',
  directives: { waves },
  components: {
    UploadFile,
    RedHead,
    PromotionChooseRedMan,
    PromotionChooseGoods,
    LiveBroad,
    CelePlateformWarning,
    SetCostHidden,
    StartApproveWork,
    SetGroupBuy
  },
  filters: {
    capitalize(arr) {
      let str = ''
      arr.forEach((item, index) => {
        if (index === arr.length - 1) {
          str += item.goods_name
        } else {
          str += item.goods_name + '、'
        }
      })
      return str
    }
  },
  props: {},
  data() {
    var validatecontract = (rule, value, callback) => {
      if (this.ruleForm.project_name) {
        Api.GetProjectHasSameName({
          project_id: this.project_id,
          project_name: this.ruleForm.project_name
        }).then((response) => {
          if (response.data.res_status_code == 0) {
            const flag = response.data.res_content
            if (flag) {
              callback(new Error('存在相同的方案名称，请重新输入'))
            } else {
              callback()
            }
          } else {
            callback(new Error(response.data.res_message))
          }
        })
      }
    }
    return {
      project_id: null, // 推广方案id，编辑使用
      record_id: null, // 单条记录的id
      goodsList: [], // 商品已经选择了的list
      disGoodFlag: 1, // 区分父级点击还是子及点击1父级点击，2子级点击
      indexSon: null, // 选择子级外层index
      aiIndex: null, // 记录内层index
      ruleForm: {
        project_id: null, // 推广方案id
        project_no: '', // 推广方案号
        promotetimeValue: [], // 推广时间
        promote_time: '', // 推广开始时间
        promote_time_end: '', // 推广结束时间
        project_name: '', // 方案名称
        promote_product: [], // 选择的方案列表
        promote_product_str: '', // 已选择10件商品
        remark: '', // 描述
        attach: '', // 文件
        attach_name: '' // 文件名称
      },
      live_remark_length: null,
      common_remark_length: null,
      rules: {
        promotetimeValue: [
          { required: true, message: '请选择推广时间', trigger: 'change' }
        ],
        project_name: [
          { required: true, message: '请输入方案名称', trigger: 'blur' },
          { validator: validatecontract, trigger: 'blur' }
        ],
        brand_code: [
          { required: true, message: '请选择品牌', trigger: 'change' }
        ],
        promote_product_str: [
          {
            required: true,
            message: '请选择推广商品',
            trigger: ['blur', 'change']
          }
        ]
      },
      pickerOptions: {
        disabledDate(time) {
          const t = new Date().getDate()
          return time.getTime() < Date.now() - 8.64e7 * t
        }
      }, // 推广时间
      pickerOptions0: {}, // 预计投放/直播日期
      list: [], // 红人下方列表
      typeList: [],
      strPlateformList: '',
      strCelebSettlementTypeList: '',
      celeTypeMap: {},
      baseInfoInt: {},
      plateformList: [], // 选择平台
      workTypeList: [], // 选择形式
      generalBudget: 0, // 总预算
      saveFlag: false, // 保存的loading
      activeName: '',
      schemeStatus: false, // 方案状态
      timeFlag: false, // 控制时间禁用启用
      editFlag: false, // 编辑禁用
      draftFlag: true, // 保存为草稿状态按钮控制
      checkIsNullList: [
        'settlement_type',
        'cele_plateform_code',
        'cele_work_type',
        'promote_type',
        'has_link',
        'cost',
        'contract_cost',
        'publish_time',
        'remark'
      ], // 需要检测是否为空的字段
      checkIsEmptyList: ['record_product'], // 需要检测是否为空的数组
      //   end
      liveList: [], // 直播推广
      promoteLiveType: 1, //! 区分一般推广或者直播1代表一般推广，2代表直播推广
      deleteList: [],
      hasLinkMap: {}, // 挂链data
      platFormMap: {},
      activeRow: {},
      oldValue: null, // 是否挂链
      celebSettlementTypeList: [], // 合作方式
      project_type: undefined, // 0一般推广 1直播推广
      celeInfo: {}, // 红人平台信息
      celebPersonalSettlementList: [],
      celebPersonalSettlementAmount: 0,
      commissionInvoiceList: [], // 佣金是否开票
      payTypeList: [], // 付款方式
      templateURLList: [], //
      yunSingleAmount: 0, // 合作方式为云账户推广限额
      brandCodeList: [], // 品牌列表
      pageLoading: false //
    }
  },
  computed: {
    promoteNum() {
      let num = 0
      this.list.forEach((item) => {
        num += item.common_record.length
      })
      num = num + this.liveList.length
      return num
    }
  },
  async created() {
    await this.getInfo()
    // 获取方案id
    this.activeName = this.$route.query.activeName
    this.project_type = this.$route.query.project_type
    this.$set(this.ruleForm, 'biz_customer_id', '')
    this.$set(this.ruleForm, 'pay_company_name', '')
    const project_id = this.$route.query.project_id
    this.project_id = project_id || null
    if (this.project_id) {
      this.editFlag = true
      await this.getEdit()
    } else {
      this.editFlag = false
      this.ruleForm.promotetimeValue = [
        this.getCurrentMonthFirst(),
        this.getCurrentMonthLast()
      ]
      this.pickerOptions0 = {
        disabledDate: (time) => {
          return (
            new Date(this.ruleForm.promotetimeValue[1]).getTime() - 8.64e6 <
              time.getTime() ||
            time.getTime() <
              new Date(this.ruleForm.promotetimeValue[0]).getTime() - 8.64e7
          )
        }
      }
    }
  },
  methods: {
    parseTime,
    amountFormat,
    addClac,
    excClac,
    deepClone,
    //! 删除选择的商品
    handleDeleteX(index, goods_id) {
      // 判断下面是否选择了当前的商品否则不能删除
      let arr = []
      const parentBomList = JSON.parse(JSON.stringify(this.list))
      // 将所有的子级选择的goods_id取出来
      parentBomList.forEach((item) => {
        item.common_record.forEach((a) => {
          a.record_product.forEach((b) => {
            arr.push(b.goods_id)
          })
        })
      })
      // 直播的数据
      const liveBomList = JSON.parse(JSON.stringify(this.liveList))
      liveBomList.forEach((item) => {
        item.live_record_product.forEach((a) => {
          arr.push(a.goods_id)
        })
      })
      arr = [...new Set(arr)]
      // 判断当前取消的项如果子级有选择则提示
      if (arr.indexOf(goods_id) != -1) {
        return this.$message({
          type: 'error',
          message:
            '该选项在下方列表商品选项中有选择,请先取消下方列表中选择再进行操作！'
        })
      }
      this.ruleForm.promote_product.splice(index, 1)
      this.handleUpdateGoodList(this.ruleForm.promote_product) // 更新商品
    },
    // 默认当月的1号到30号
    getCurrentMonthFirst() {
      var date = new Date()
      date.setDate(1)
      var month = parseInt(date.getMonth() + 1)
      var day = date.getDate()
      if (month < 10) month = '0' + month
      if (day < 10) day = '0' + day
      return date.getFullYear() + '-' + month + '-' + day
    },
    getCurrentMonthLast() {
      var date = new Date()
      var year = date.getFullYear()
      var month = date.getMonth() + 1
      month = month < 10 ? '0' + month : month
      var day = new Date(year, month, 0)
      return year + '-' + month + '-' + day.getDate()
    },
    // 预算计算
    handleBudgetCalc() {
      let sum1 = 0
      let sum2 = 0
      this.list.forEach((item) => {
        item.common_record.forEach((a) => {
          if (a.cost) {
            sum1 = this.addClac(sum1, a.cost)
          }
        })
      })
      this.liveList.forEach((item) => {
        if (item.cost) {
          sum2 = this.addClac(sum2, item.cost)
        }
      })
      this.generalBudget = this.addClac(sum1, sum2)
    },
    // 公用请求
    async handleCommonReauest(str, strList) {
      await GetBaseDataByCodetype({ codetype: str }).then((response) => {
        if (response.data.res_status_code === '0') {
          this[strList] = response.data.res_content

          // 获取推广平台选项
          if (strList === 'plateformList') {
            this.strPlateformList = response.data.res_content
              .map((item) => item.value)
              .join(',')
            this.getCooperationMode(this.strPlateformList)
            this.getPromoteLinkByCode(this.strPlateformList)
          }
          if (strList === 'celebSettlementTypeList') {
            const strCelebSettlementTypeList = response.data.res_content
              .map((item) => item.value)
              .join(',')
            this.getPlateformCode(strCelebSettlementTypeList)
          }
          if (strList === 'celebPersonalSettlementList') {
            this.getLimitAmount()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getPromoteLinkByCode(strPlateformList) {
      Api.GetPromoteLinkByCode({ plateform_code: strPlateformList }).then(
        (res) => {
          if (res.data.res_status_code === '0') {
            this.hasLinkMap = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    // 获取不同合作方式配置的推广限额
    getLimitAmount() {
      this.celebPersonalSettlementList.forEach((item) => {
        if (item.value == '1') {
          this.celebPersonalSettlementAmount = Number(item.name)
        }
        if (item.value == 'yunSingle') {
          this.yunSingleAmount = Number(item.name)
        }
      })
    },
    async getInfo() {
      await this.handleCommonReauest('cele_plateform_code', 'plateformList') // 平台list
      this.handleCommonReauest('cele_work_type', 'workTypeList') // 形式list
      this.handleCommonReauest('promote_type', 'typeList') // 类型list
      this.handleCommonReauest(
        'celeb_settlement_type',
        'celebSettlementTypeList'
      ) // 合作方式list
      this.handleCommonReauest(
        'celeb_personal_settlement',
        'celebPersonalSettlementList'
      )
      this.handleCommonReauest(
        'celeb_commission_is_invoice',
        'commissionInvoiceList'
      ) // 佣金是否开票list
      this.handleCommonReauest(
        'celeb_promote_pay_type',
        'payTypeList'
      ) // 付款方式list
      // 直播测试模板下载
      this.handleCommonReauest(
        'celeb_calculate_template_url',
        'templateURLList'
      )

      GetBaseDataInt({
        codetypes: 'promote_has_link,celeb_common_remark_length,celeb_live_remark_length'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfoInt = response.data.res_content
          const { celeb_common_remark_length, celeb_live_remark_length } = this.baseInfoInt
          if (celeb_common_remark_length.length > 0) {
            this.common_remark_length = celeb_common_remark_length[0].value
          }
          if (celeb_live_remark_length.length > 0) {
            this.live_remark_length = celeb_live_remark_length[0].value
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      Api.GetCelebBrandInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.brandCodeList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    changeFile(i) {
      this.ruleForm.attach = i
    },
    changeFileName(i) {
      this.ruleForm.attach_name = i
    },
    // 直播测试模板下载
    templateDown() {
      window.open(this.templateURLList[0].memo)
    },
    //! 失去焦点赋值所有的项
    handleBlurRemarkCopy(index, a) {
      this.list[index].common_record.forEach((item) => {
        this.$set(item, 'remark', a.remark)
      })
    },
    //! 添加红人
    handleAddRed(type) {
      this.promoteLiveType = type // 区分一般推广和直播推广
      this.$refs.PromotionChooseRedMan.handleOpen()
    },
    //! 添加红人更新list
    handleUpdateList(item, promoteLiveType) {
      // 一般推广
      if (promoteLiveType === 1) {
        const flag = this.list.some((a) => {
          return a.celeb_id == item.celeb_id
        })
        if (flag) {
          this.$confirm('该红人在列表中已存在, 是否继续添加?', '提示', {
            confirmButtonText: '添加',
            cancelButtonText: '取消',
            type: 'warning'
          })
            .then(() => {
              this.list.unshift({
                ...item,
                common_record: [
                  {
                    cele_plateform_code: item.cele_plateform_code,
                    cele_work_type: item.cele_work_type,
                    commission_is_invoice: 1,
                    record_product: []
                  }
                ],
                // settlement_type: 1,
                can_edit: 1
              })
            })
            .catch(() => {
              this.$message({
                type: 'info',
                message: '已取消添加'
              })
            })
        } else {
          this.list.unshift({
            ...item,
            common_record: [
              {
                cele_plateform_code: item.cele_plateform_code,
                cele_work_type: item.cele_work_type,
                commission_is_invoice: 1,
                record_product: []
              }
            ],
            // settlement_type: 1,
            can_edit: 1,
            commission_is_invoice: 1
          })
        }
      } else {
        // 直播推广
        this.liveList.unshift({
          ...item,
          live_record_product: [
            {
              is_lose_money: 0
            }
          ],
          can_edit: 1,
          commission_is_invoice: 1
        })
      }
    },
    // 新增一条数据
    handleAddList(arr) {
      arr.push({
        record_product: []
      })
      this.handleBudgetCalc() // 更新花费
    },
    // 删除一条数据
    handleDeleteList(index, i, arr, aline) {
      // 如果arr只有一项时直接删除整个list
      if (aline.status == 1 || aline.status == 20) {
        this.$confirm('删除后不可恢复，确认删除这条推广?', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(() => {
            this.handleGetDeleteList(aline)
            if (arr.length === 1) {
              this.list.splice(index, 1)
            } else {
              arr.splice(i, 1)
            }
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消删除'
            })
          })
      } else {
        if (arr.length === 1) {
          this.handleGetDeleteList(aline)
          this.list.splice(index, 1)
        } else {
          arr.splice(i, 1)
        }
      }
      this.handleBudgetCalc() // 更新花费
    },
    handleGetDeleteList(item) {
      if (item.record_id) {
        this.deleteList.push(item.record_id)
      }
    },

    //! 父emit操作商品
    handleUpdateGoodList(arr) {
      this.ruleForm.promote_product = arr
      const length = this.ruleForm.promote_product.length
      if (length > 0) {
        this.$set(this.ruleForm, 'promote_product_str', length)
      } else if (+this.project_type !== 0) { // 一般推广商品清空时，不需要清空公司（公司主体由选择的品牌获得）
        this.$set(this.ruleForm, 'promote_product_str', '')
        this.$set(this.ruleForm, 'biz_customer_id', '')
        this.$set(this.ruleForm, 'pay_company_name', '')
      }
    },
    //! 父级编辑选择商品
    handleEditGoods() {
      if (+this.project_type === 0 && !this.ruleForm.brand_code) return this.$message.error('请先选择品牌')
      this.disGoodFlag = 1
      this.record_id = null
      this.goodsList = this.ruleForm.promote_product // 打开获取
      this.$nextTick(() => {
        this.$refs.PromotionChooseGoods.handleOpen()
      })
    },
    //! 子表格选择商品
    handleSeleSonGoods(index, aiIndex, row) {
      this.activeRow = row
      //! 判断上面的推广商品如何选择
      if (this.ruleForm.promote_product.length <= 0) {
        return this.$message({
          type: 'error',
          message: '请先选择推广商品，再进行操作！'
        })
      }
      this.disGoodFlag = 2
      this.indexSon = index // 传入index区分传入的是哪一条数据
      this.aiIndex = aiIndex // 记录子级内层index
      // 记录id
      this.record_id = row.record_id ? row.record_id : null
      this.goodsList = row.record_product || [] // 每个子级
      this.$nextTick(() => {
        this.$refs.PromotionChooseGoods.handleOpen()
      })
    },
    // 更新子列表数据
    handleUpdateSonList(arr, index, aiIndex) {
      // arr代表选择的数据，index代表当前操作的索引
      this.list[index].common_record.forEach((item, i) => {
        if (i === aiIndex) {
          this.$set(item, 'record_product', arr)
        }
      })
    },
    // 获取带货商品
    getDaihuoGood(arr, index, aiIndex) {
      const goods_nos = arr
        .map((n) => {
          if (n.is_daihuo_good === 1) {
            return n.wdt_spec_no
          } else {
            return ''
          }
        })
        .join(',')
      this.list[index] &&
        this.list[index].common_record.forEach((item, i) => {
          if (i === aiIndex) {
            this.$set(item, 'daihuo_goods_no', goods_nos)
            this.$set(item, 'last_daihuo_goods_no', goods_nos)
          }
        })
    },
    // 获取公司主体
    getPayCompany(data) {
      if (data) {
        this.$set(this.ruleForm, 'biz_customer_id', data.biz_customer_id)
        this.$set(this.ruleForm, 'pay_company_name', data.pay_company_name)
      }
    },
    // 打开团购类型设置弹框
    handleOpenSetGroupBuy(item, index, aiIndex, aline) {
      if (!item.can_edit) return
      this.indexSon = index // 传入index区分传入的是哪一条数据
      this.aiIndex = aiIndex // 记录子级内层index
      this.$refs.SetGroupBuy.openDialog(item, aline.group_purchase_type)
    },
    // 打开设置价格隐藏弹框
    handleOpenSetCostHiddenDia(item, index, aiIndex, aline) {
      this.indexSon = index // 传入index区分传入的是哪一条数据
      this.aiIndex = aiIndex // 记录子级内层index
      this.$refs.setCostHidden.openDialog(item, aline.record_id, aline.cost_hidden)
    },
    // 设置价格隐藏
    handleSetCostHiddenFunc(costFormdata) {
      this.list[this.indexSon] &&
        this.list[this.indexSon].common_record.forEach((item, i) => {
          if (i === this.aiIndex) {
            this.$set(item, 'cost_hidden', costFormdata.cost_hidden)
          }
        })
    },
    handleSetGroupBuy(formdata) {
      this.list[this.indexSon] &&
        this.list[this.indexSon].common_record.forEach((item, i) => {
          if (i === this.aiIndex) {
            this.$set(item, 'group_purchase_type', formdata.group_purchase_type)
            this.$set(item, 'group_purchase_type_name', formdata.group_purchase_type_name)
          }
        })
    },
    // 保存为草稿
    handleSaveDraft() {
      this.handleSaveInitiateCommon(1)
    },
    // 发起审核
    handleInitiateAudit() {
      this.handleSaveInitiateCommon(10)
    },
    // 取消按钮当前页面
    handleCencelPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'promotionSchemeList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: this.activeName
        }
      })
    },
    // 一般推广 挂链推广必须设置带货商品
    validateDaihuoGoods() {
      return new Promise((resolve, reject) => {
        let not_daihuo_goods_no_arr = [] // 挂链推广没有带货商品数据
        let cele_plateform_code_arr = [] // 红人带货平台code
        let cele_plateform_name_arr = [] // 红人带货平台name
        const noSetGroupTypeArr = [] // 没有设置团购类型的商品数据

        const errMessage = []
        this.list.forEach((item, index) => {
          const result = item.common_record.every((a, i) => {
            if (!a.has_link || (+a.has_link > 0 && a.daihuo_goods_no)) {
              return true
            } else if ((+a.has_link > 0 && !a.daihuo_goods_no)) {
              return false
            }
          })
          this.$set(item, 'passValidate', result)
          not_daihuo_goods_no_arr = item.common_record.filter(
            (a) => {
              if (+a.has_link > 0 &&
              (!a.daihuo_goods_no || !a.hasOwnProperty('daihuo_goods_no'))) {
                return a
              }
              // 硬广 微信微博豆瓣 同时没有选择团购类型的
              if (item.can_edit && !a.group_purchase_type && +a.promote_type === 2 && ['wx', 'wb', 'db'].includes(a.cele_plateform_code)) {
                const plateformName = this.plateformList.find((p) => p.value === a.cele_plateform_code)
                noSetGroupTypeArr.push({
                  nick_name: item.nick_name,
                  plateform: plateformName && plateformName['name']
                })
              }
            }
          )
          if (not_daihuo_goods_no_arr && not_daihuo_goods_no_arr.length) {
            cele_plateform_code_arr = not_daihuo_goods_no_arr.map(
              (c) => c.cele_plateform_code
            )
            const arr = []
            cele_plateform_code_arr.forEach((code) => {
              arr.push(this.plateformList.find((p) => p.value === code))
            })
            cele_plateform_name_arr = arr.map((p) => p.name)
            errMessage.push({
              plateform: cele_plateform_name_arr,
              nick_name: item.nick_name,
              type: item.group_purchase_type <= 0 ? 2 : 1
            })
          }
        })
        if (noSetGroupTypeArr && noSetGroupTypeArr.length > 0) {
          const { nick_name, plateform } = noSetGroupTypeArr[0]
          this.$message({
            type: 'error',
            message: `请设置团购类型（红人：${nick_name}， 平台：${plateform})`,
            duration: 5000
          })
          reject()
        }
        if (errMessage && errMessage.length) {
          const errInfoArr = []
          let errInfo = ''
          errMessage.forEach((e) => {
            const platenameStr = e.plateform.join(',')
            const str = `红人:${e.nick_name},推广平台:${platenameStr}`
            errInfoArr.push(str)
          })
          errInfo = errInfoArr.join(';')
          this.$message({
            type: 'error',
            message: `挂链推广请选择带货商品 (${errInfo})`,
            duration: 5000
          })
          reject()
        }
        if (this.list.every((e) => e.passValidate)) {
          resolve()
        } else {
          reject()
        }
      })
    },
    validateRuleForm() {
      return new Promise((resolve, reject) => {
        this.$refs['ruleForm'].validate((valid) => {
          if (valid) {
            // this.saveFlag = true
            // 保存或者发起审批时候,除所有必填项，需要把一般推广和直播推广必须有一条数据
            if (this.list.length <= 0 && this.liveList.length <= 0) {
              this.saveFlag = false
              return this.$message({
                type: 'error',
                message: '请创建至少一条记录',
                duration: 5000
              })
            }

            let flag = true
            //! 一般推广非空校验
            this.list.forEach((item, index) => {
              if (!item.settlement_type) {
                flag = false
                this.verifyList('list', index, item, this.checkIsNullList, this.checkIsEmptyList)
              }
              item.common_record.forEach((a, i) => {
                if (
                  !a.cele_plateform_code ||
                  !a.cele_work_type ||
                  !a.promote_type ||
                  a.has_link === '' ||
                  a.has_link === null ||
                  a.has_link === undefined ||
                  a.cost === '' ||
                  a.cost === null ||
                  a.cost === undefined ||
                  (item.settlement_type == 5 &&
                    (a.contract_cost === '' ||
                      a.contract_cost === null ||
                      a.contract_cost === undefined)) ||
                  !a.publish_time ||
                  ((a.promote_type === '1' || a.promote_type === '2') && a.record_product.length <= 0) ||
                  !a.remark
                ) {
                  flag = false
                  this.verifyList(
                    'list',
                    i,
                    a,
                    this.checkIsNullList,
                    this.checkIsEmptyList
                  )
                }
              })
            })
            //! 直播推广非空校验
            this.liveList.forEach((item, index) => {
              if (
                item.can_edit &&
                (!item.cele_plateform_code ||
                  item.cost === '' ||
                  item.cost === null ||
                  item.cost === undefined ||
                  !item.publish_time ||
                  !item.remark ||
                  item.commission_is_invoice === null ||
                  item.commission_is_invoice === undefined ||
                  item.commission_is_invoice === '' ||
                  item.pay_type === null ||
                  item.pay_type === undefined ||
                  item.pay_type === ''
                )
              ) {
                flag = false
                this.$refs.LiveBroad.verifyList(
                  'liveList',
                  index,
                  item,
                  this.$refs.LiveBroad.checkIsNullList
                )
              }
              if (Number(item.cost) >= 20000 && !item.calculate_url) {
                flag = false
                this.$refs.LiveBroad.verifyList(
                  'liveList',
                  index,
                  item,
                  this.$refs.LiveBroad.checkIsNullList
                )
              }
              if (item.live_record_product.some(v => v.celeb_charges >= 35) && !item.calculate_url) {
                flag = !!item.calculate_url
                this.$refs.LiveBroad.verifyListSon(null, null, item)
              }
              item.live_record_product.forEach((a, i) => {
                if (
                  a.goods_id === '' ||
                  a.goods_id === null ||
                  a.goods_id === undefined ||
                  a.price_system === '' ||
                  a.price_system === null ||
                  a.price_system === undefined ||
                  a.celeb_charges === '' ||
                  a.celeb_charges === null ||
                  a.celeb_charges === undefined ||
                  a.ensure_sale_number === '' ||
                  a.ensure_sale_number === null ||
                  a.ensure_sale_number === undefined ||
                  a.is_lose_money === '' ||
                  a.is_lose_money === null ||
                  a.is_lose_money === undefined
                ) {
                  flag = false
                  this.$refs.LiveBroad.verifyListSon(i, a)
                }
              })
            })
            if (!flag) {
              this.saveFlag = false
              return this.$message({
                type: 'error',
                message: '请完善所有必填项'
              })
            }
            resolve()
          } else {
            reject()
            this.saveFlag = false
            return false
          }
        })
      })
    },
    //! 保存草稿发起审核公用接口
    handleSaveInitiateCommon(type) {
      const validataList = []
      validataList.push(this.validateRuleForm(), this.validateDaihuoGoods())
      Promise.all(validataList)
        .then(() => {
          this.saveFlag = true
          this.$set(this.ruleForm, 'project_type', this.project_type) // 推广类型
          // 推广日期的起始日期
          this.ruleForm.promote_time = this.ruleForm.promotetimeValue[0]
          this.ruleForm.promote_time_end = this.ruleForm.promotetimeValue[1]
          const delete_work_id = this.$refs.LiveBroad
            ? [...this.deleteList, ...this.$refs.LiveBroad.deleteList]
            : [...this.deleteList]
          let list = deepClone(this.list)
          let liveList = deepClone(this.liveList)
          list = list.filter((item) => !!item.can_edit)
          liveList = liveList.filter((item) => !!item.can_edit)
          list.forEach((i) => {
            i.common_record.forEach((j) => {
              if (!j.commission_rate || j.commission_rate === '0') {
                j.commission_is_invoice = null
              }
            })
          })
          const obj = {
            ...this.ruleForm,
            delete_work_id: delete_work_id,
            promote_common: list, // 一般推广
            promote_live: liveList, // 直播推广
            status: type
          }
          Api.PromoteEdit(obj).then((res) => {
            if (res.data.res_status_code === '0') {
              this.project_id = res.data.res_content
              this.getEdit()
              // 发起审核，打开确认审批列表
              if (type === 10) {
                this.$refs.startApproveWork.handleOpen(res.data.res_content)
              } else {
                this.$message({
                  type: 'success',
                  message: '操作成功'
                })
              }
            } else if (res.data.res_status_code == 50) {
              const dataArr = res.data.res_content
              let str = ''
              dataArr.forEach((item, index) => {
                str += `<span>${index + 1}.${item}</span><br/>`
              })
              this.$alert(
                `
                <div class="errTitle bold">
                  下列商品已不支持新建推广，请编辑后再次提交
                </div>
                <div class="errcontent">
                  ${str}
                </div>
                `,
                '操作失败',
                {
                  dangerouslyUseHTMLString: true
                }
              )
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
            this.saveFlag = false
          })
        })
        .catch((e) => {
          this.saveFlag = false
          return e
        })
    },
    plateformChange(source, index, item, checkIsNullList, checkIsEmptyList) {
      this.$set(item, 'has_link', '')
      this.verifyList(source, index, item, checkIsNullList, checkIsEmptyList)
    },

    // 获取不同平台对应的合作方式
    getCooperationMode(strPlateformList) {
      Api.GetSettleTypePlateformRelation({
        plateform_code: strPlateformList
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.platFormMap = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 获取合作方式对应的不同平台
    getPlateformCode(strCelebSettlementTypeList) {
      Api.GetSettleTypePlateformRelation({
        settlement_type: strCelebSettlementTypeList
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.celeTypeMap = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // todo 克帅同步修改
    verifyList(
      source,
      index,
      item,
      checkIsNullList,
      checkIsEmptyList,
      e,
      val,
      cIndex,
      cItem
    ) {
      if (e === 'has_link') {
        if (val > 0 && this.oldValue === 0) {
          this.list[cIndex].common_record.forEach((c, i) => {
            if (i === index && !c.daihuo_goods_no && c.last_daihuo_goods_no) {
              this.$set(c, 'daihuo_goods_no', '')
              this.$message({
                type: 'error',
                message: '带货商品已清空，请重新选择',
                duration: 5000
              })
            }
          })
        } else if (!val) {
          this.list[cIndex].common_record.forEach((c, i) => {
            if (i === index && c.daihuo_goods_no) {
              this.$set(c, 'daihuo_goods_no', '')
              this.$message({
                type: 'error',
                message: '带货商品已清空',
                duration: 5000
              })
            }
          })
        }
      }
      if (e === 'promote_type') {
        this.$set(item, 'has_link', null)
      }
      if (e === 'cost') {
        if (cItem.settlement_type === 8 && val > this.yunSingleAmount) {
          this.$message.warning(
            `博主云账户月度合作金额累计大于${this.yunSingleAmount}，该月无法继续发起云账户推广审批`
          )
          this.$set(item, 'cost', null)
        }
      }
      if (source == 'list') {
        checkIsNullList.forEach((element) => {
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
        checkIsEmptyList.forEach((element) => {
          // 选择推广类型为软硬广，商品列表必填项
          if (item[element] && (item.promote_type === '1' || item.promote_type === '2') && item[element].length <= 0) {
            this.$set(item, element + '_isError', true)
          } else {
            this.$set(item, element + '_isError', false)
          }
        })
      }
      this.oldValue = val
    },
    // end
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
    // 编辑回显数据
    async getEdit() {
      this.pageLoading = true
      await Api.GetPromoteEditData({
        project_id: this.project_id
      }).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.pageLoading = false
          const data = res.data.res_content
          const length = data.promote_product.length // 推广方案列表得长度
          // 方案的时间可以被修改,只有当前创建人可以修改
          this.timeFlag = data.create_user_id !== data.current_user_id
          //! 改动逻辑当当前时间在推广结束时间内则可以进行编辑
          const promote_date_end = new Date((data.promote_date_end + ' 23:59:59').replace(/\-/g, '/')).getTime()
          this.draftFlag = +data.status === 1 || Date.now() <= promote_date_end
          // 如果记录状态有草稿和已驳回时候（1和20）则可以编辑，否则不能进行编辑
          const list = data.promote_common.map(item => {
            if (!item.settlement_type) {
              item.settlement_type = null
            }
            return item
          })
          const liveList = data.promote_live
          this.project_type = data.project_type
          // this.schemeStatus = !list.some(
          //   item => item.status == 1 || item.status == 20
          // );
          this.$set(this.ruleForm, 'project_id', data.project_id) // 推广方案id
          this.$set(this.ruleForm, 'project_no', data.project_no) // 推广方案号
          this.$set(this.ruleForm, 'biz_customer_id', data.biz_customer_id) // 公司主体
          this.$set(this.ruleForm, 'pay_company_name', data.pay_company_name) // 公司主体名称
          this.$set(this.ruleForm, 'promote_product', data.promote_product) // 选择方案列表
          this.$set(this.ruleForm, 'brand_code', data.brand_code) // 推广品牌
          this.$set(
            this.ruleForm,
            'promote_product_str',
            length <= 0 ? '' : length
          ) // 选择方案列表
          this.$set(this.ruleForm, 'project_name', data.project_name) // 自定义方案名称
          this.$set(this.ruleForm, 'promotetimeValue', [
            data.promote_date,
            data.promote_date_end
          ]) // 推广时间
          this.$set(this.ruleForm, 'remark', data.remark) // remark
          this.$set(this.ruleForm, 'attach', data.attach) // attach 文件
          this.$set(this.ruleForm, 'attach_name', data.attach_name) // attach 文件
          // 推广时间的处理
          this.pickerOptions0 = {
            disabledDate: (time) => {
              return (
                new Date(this.ruleForm.promotetimeValue[1]).getTime() - 8.64e6 <
                  time.getTime() ||
                time.getTime() <
                  new Date(this.ruleForm.promotetimeValue[0]).getTime() - 8.64e7
              )
            }
          }
          this.list = JSON.parse(JSON.stringify(list))
          this.liveList = JSON.parse(JSON.stringify(liveList))
          // 预计花费和品牌剩余预算计算
          this.handleBudgetCalc()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    settlementTypeChange(data, val) {
      // if (data.settlement_type) {
      //   this.getPlateformCode(data.settlement_type)
      // }

      data.common_record.forEach((c) => {
        if (val === 8 && c.cost && +c.cost > this.yunSingleAmount) {
          this.$message.warning(
            `博主云账户月度合作金额累计大于${this.yunSingleAmount}，该月无法继续发起云账户推广审批`
          )
          this.$set(c, 'cost', null)
        }
      })
    },
    handleContractCostChange(prop, data, val) {
      if (prop == 'contract_cost') {
        if (
          +data.cost < +val ||
          (!Number(data.cost) && Number(data.cost) != 0)
        ) {
          this.$set(data, 'contract_cost', null)
          return this.$message.warning(
            '广告公司费用金额不能超过推广总金额，录入有误请及时更正'
          )
        }
      }
      if (prop == 'cost') {
        if (+data.contract_cost > +val) {
          this.$set(data, 'contract_cost', null)
          return this.$message.warning(
            '广告公司费用金额不能超过推广总金额，录入有误请及时更正'
          )
        }
      }
    },
    // 品牌切换，获取相应公司主体
    handleChangeBrandCode(brand_code) {
      let goods_list = []
      this.list.forEach(item => {
        goods_list = item.common_record.filter((a) => a.record_product.length > 0)
      })
      // 品牌变化时，确认下方明细列表如果选择推广商品则不可删除品牌
      if (goods_list && goods_list.length > 0) {
        return this.$message({
          type: 'error',
          message:
            '该品牌下的商品在下方列表商品选项中有选择,请先取消下方列表中选择再进行操作！'
        })
      }
      if (brand_code) {
        this.brandCodeList.forEach(element => {
          if (element.brand_code === brand_code) {
            this.$set(this.ruleForm, 'pay_company_name', element.pay_company_name)
            this.$set(this.ruleForm, 'biz_customer_id', element.biz_customer_id)
          }
        })
      } else {
        this.$set(this.ruleForm, 'pay_company_name', '')
        this.$set(this.ruleForm, 'biz_customer_id', '')
      }
      this.$set(this.ruleForm, 'promote_product', [])
    },
    getGbTypeName(item, aline) {
      // 团购类型 回显
      const gbTypeDataSource = JSON.parse(sessionStorage.getItem('celeb_promote_adunit_type'))
      const filterObj = gbTypeDataSource.filter(item => +item.value === aline.group_purchase_type)[0]
      return filterObj && `${filterObj['name']}>` || (item.can_edit === 1 && '设置团购类型>') || ''
    }
  }
}
</script>
<style lang="scss" scoped>
.all {
  width: 100%;
  height: 100%;
  padding: 20px;
  // background: #f1f2f5;
}
.errTitle {
  font-weight: 700;
}
.errcontent {
  margin-top: 10px;
}
.promotionBox {
  min-height: 102px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  .boxitem {
    float: left;
    padding: 5px 8px;
    background: #f2f2f2;
    font-size: 12px;
    margin: 5px 5px 0px 5px;
    .xdelete {
      margin-left: 10px;
      cursor: pointer;
    }
    &:last-child {
      margin-bottom: 5px;
    }
  }
}
.container {
  .top {
    padding: 20px 30px;
    background: #fff;
    border-bottom: 1px solid #f1f2f5;
  }
  .bottom {
    .generalTitle {
      padding: 10px 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .generalpro {
      min-height: 200px;
      margin-bottom: 80px;
      //一般推广内容
      .content {
        .everycon {
          display: flex;
          align-items: center;
          border-bottom: 1px solid #ededf4;
        }
        .redPart {
          width: 90px;
          padding: 2px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          div {
            text-align: center;
            width: 90px;
          }
        }
        .settlementPart {
          width: 120px;
          padding: 2px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          div {
            text-align: center;
            width: 120px;
          }
        }
        .dataPart {
          flex: 1;
          .lineEvery {
            display: flex;
            align-items: center;
            .part2,
            .part3,
            .part4,
            .part5,
            .part6,
            .part8 {
              flex: 1;
            }
            .part7 {
              width: 110px;
            }
            .part9 {
              flex: 2;
              .textEmphasis {
                max-width: 200px;
                font-size: 12px;
                display: inline-block;
                white-space: nowrap;
                text-overflow: ellipsis;
                overflow: hidden;
                margin: 0 0 0 5px;
              }
            }
            .part10 {
              width: 90px;
            }
          }
        }
      }
    }
    font-size: 14px;
    background: #fff;
    .title {
      padding: 20px 30px;
      border-bottom: 1px solid #f2f2f2;
    }
    .con {
      padding: 10px 30px;
      .large {
        padding-bottom: 10px;
        border-bottom: 1px solid #f2f2f2;
      }
      .small {
        margin-top: 10px;
      }
    }
  }
}
.bomcon {
  border-top: 1px solid #f2f2f2;
  width: 100%;
  background: #fff;
  .flexCon {
    padding-left: 260px;
    padding-right: 180px;
  }
}

.red {
  color: red;
}
.a-c {
  text-align: center;
}
.seleText {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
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
  font-size: 12px;
}
.operationBtn {
  display: flex;
  justify-content: center;
  div {
    margin-right: 10px;
    //   width:60px;
    text-align: center;
  }
}
.f20 {
  font-size: 20px;
  cursor: pointer;
}
.line28 {
  line-height: 28px;
  margin-right: 10px;
}
// 关联n条数据
.activeLink {
  color: #67a0eb;
}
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
//一般推广表头
.tableTitle {
  color: #909399;
  font-size: 12px;
  display: flex;
  padding: 6px 2px 8px 2px;
  border-bottom: 1px solid #ecedf4;
  .t1,
  .t10 {
    width: 90px;
  }
  .t2,
  .t3,
  .t4,
  .t5,
  .t6,
  .t8 {
    flex: 1;
  }
  .t7 {
    width: 110px;
  }
  .t9 {
    flex: 2;
  }
}
// 直播高度
.livepro {
  min-height: 200px;
  margin-bottom: 80px;
  position: relative;
  border-top: 1px solid #ededf4;
  .liveempty {
    position: absolute;
    top: 50%;
    left: 50%;
    color: #909399;
    font-size: 12px;
    transform: translateX(-50%);
  }
}
.preWrap {
  white-space: pre-wrap;
}
.UploadFile {
  display: flex;
  align-items: flex-end;
  color:#6e8af9;
  cursor: pointer;
  text-decoration: underline;
}
.template_url {
  margin-bottom: 5px;
  font-size: 14px;
}
</style>
