<template>
  <div class="w100">
    <div class="allmeadia">
      <div class="allmeadiafilter whitebg filter-container flex_between_center">
        <div>
          <el-select v-trim v-model="listQuery.approve_status" clearable filterable placeholder="状态" style="width: 160px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.key" :label="item.value" :value="item.key" />
          </el-select>
          <el-select v-trim v-model="listQuery.product_id_list" multiple clearable filterable placeholder="商品" style="width: 180px;" class="filter-item">
            <el-option v-for="item in productList" :key="item.product_id" :label="item.goods_name" :value="item.product_id" />
          </el-select>
          <el-select v-trim v-model="listQuery.cele_plateform_code" clearable filterable placeholder="平台" style="width: 160px;" class="filter-item">
            <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.cele_work_type" clearable filterable placeholder="形式" style="width: 160px;" class="filter-item">
            <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-input v-trim v-model="listQuery.celeb_nickname" class="filter-item" placeholder="红人昵称" clearable style="width:130px;" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user" class="filter-item" placeholder="处理人" clearable style="width:85px;" @keyup.enter.native="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-dropdown trigger="click">
            <el-button v-waves :disabled="package_list.length <= 0" class="filter-item" type="primary" @click="!batchThroughTextList.length &&handleBatchThrough('符合预算')">批量审批通过</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="t in batchThroughTextList" :key="t.vlaue" @click.native="handleBatchThrough(t.name)">{{ t.name }}</el-dropdown-item>
              <el-dropdown-item v-if="batchThroughTextList.length" @click.native="handleBatchOtherRemark(1)">其他备注</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>

          <el-dropdown trigger="click">
            <el-button v-waves :disabled="package_list.length <= 0" class="filter-item" type="danger" @click="!batchTejectTextList.length && handleBatchReject('不符合预算')">批量审批驳回</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="t in batchTejectTextList" :key="t.vlaue" @click.native="handleBatchReject(t.name)">{{ t.name }}</el-dropdown-item>
              <el-dropdown-item v-if="batchTejectTextList.length" @click.native="handleBatchOtherRemark(2)">其他备注</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <Budget ref="Budget" :project_id="id" />
        </div>
        <span class="fz-m">
          当前筛选共 <strong>{{ cooperation_count }}</strong> 条合作，预计花费共 <strong>{{ amountFormat(will_cost) }}</strong> 元
        </span>
      </div>
      <!-- 方案审核红人信息 -->
      <div class="con">
        <div class="title">
          <div class="lefttitle"></div>
          <div class="righttitle">
            <div class="t1">
              <el-checkbox v-trim v-model="checkedAll" @change="handleAllCheck" />
              <span style="margin-left:5px;">红人信息</span>
            </div>
            <div class="t2">
              <div>
                <span>推广形式/商品/预计投放日期</span>
                <span>金额/佣金/返利</span>
              </div>

            </div>
            <div class="t5">
              <div>合作方式</div>
            </div>
            <div class="t3">
              <div>推荐理由</div>
            </div>
            <div class="t4">
              <div>审核过程</div>
            </div>
            <div class="t5">
              <div>操作及状态</div>
            </div>
          </div>
        </div>
        <div v-loading="listLoading" ref="redsTable" :style="{height:'70vh',overflow:'auto'}" class="box">
          <!-- 每一个包 -->
          <div v-for="(a,ai) in list" :key="ai" :class="{package:true,current_package:a.package_id===activeTableRow.package_id?true:false}" @contextmenu.prevent="openMenu(a,'',$event)" @click="addCurrentClass(a)">
            <!-- 左侧黑色字体复审，打包  ,-->
            <div :class="{leftcon:true,activeLeft:a.is_review}">
              <span v-if="a.is_review === 1">复审</span>
            </div>
            <!-- 右侧内容区域分块 -->
            <div class="bigMain">
              <!-- 第一块 -->
              <div class="con1">
                <el-checkbox v-trim :disabled="!a.can_approve" v-model="a.checked" style="margin-right:5px;" @change="handleSimpleCheck" />
                <div>
                  <RedHead :is-under-line="true" :celebrity_id="a.celebrity_id" :name="a.celeb_nickname" :type="a.celeb_type" :type-name="a.celeb_type_name" :avatar-url="a.celeb_pic" @handleClickTo="handleClickTo" />
                </div>
              </div>
              <!-- 第二块 -->
              <div class="con2">
                <div class="firstBox">
                  <!-- 循环每一条记录数据 -->
                  <div v-for="(b,bi) in a.work_list" :key="bi" class="workLog">
                    <!-- 一般推广 -->
                    <div v-if="b.work_type === 0" class="general">
                      <div class="goodsDisplay">
                        <div>
                          <div class="goodsdistop">
                            <div class="canClick underline" @click="handleOpenDetail(b)">{{ b.work_no }}</div>
                            <div class="goodsdistopLeft">
                              <img :src="BASE_CDN_API+b.plateform_icon" class="image" width="20" alt="" />
                              <span class="bold vm">{{ b.work_type_name }}—{{ b.promote_type_name }}{{ b.has_link ? '/'+b.has_link : '' }}</span>
                            </div>
                            <div class="goodsdistopRight">
                              <span class="pubTime">{{ b.publish_time }}</span>
                            </div>
                          </div>
                          <div class="goodsdisbom">
                            <span v-for="(c,ic) in b.product" :key="ic">
                              {{ c.goods_name }} <span v-if="ic !== b.product.length - 1">&nbsp;|&nbsp;</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="priceCommisson">
                        <div class="commiseMark">
                          <div>
                            <el-popover v-if="b.original_display" placement="bottom" width="350" trigger="click">
                              <div class="bold" style="color:#000">复审条件变更</div>
                              <div v-for="(item,index) in reviewWorkList" :key="index" style="color:#000">
                                <span class="bold">【{{ item.name }}】</span>："
                                <span v-if="item.type=='decimal'">{{ number_format(item.old_value) }}</span>
                                <span v-else-if="item.type=='percent'">{{ rideClac(+item.old_value,100) }}%</span>
                                <span v-else>{{ item.old_value }}</span>
                                <span style="color:#606266">"&nbsp;变更为&nbsp;"</span>
                                <span v-if="item.type=='decimal'">{{ number_format(item.new_value) }}</span>
                                <span v-else-if="item.type=='percent'">{{ rideClac(+item.new_value,100) }}%</span>
                                <span v-else>{{ item.new_value }}</span>"

                                <!-- <div class="first">
                                  <div class="imageDiv">
                                    <img :src="BASE_CDN_API+b.plateform_icon_before" width="20" alt=""/>
                                    <span class="popworkType">{{ b.work_type_name_before }}—{{ b.promote_type_before == 1 ? '软广' : '硬广' }}{{ b.has_link ? '/'+b.has_link : '' }}</span>
                                  </div>
                                  <div style="text-align:left;" class="fz-s">
                                    {{ b.product_before }}
                                  </div>
                                </div>
                                <div class="second">
                                  <div class="costBefore">
                                    ¥{{ amountFormat(b.cost_before) }}
                                  </div>
                                  <div class="commBefore">
                                    <span v-if="b.commission_rate_before">佣金<span class="commColor">{{ rideClac(b.commission_rate_before,100) }}%</span></span>
                                  </div>
                                  <div class="commBefore">
                                    <span v-if="b.rebate">返利<span class="commColor">¥{{ amountFormat(b.rebate) }}</span></span>
                                  </div>
                                </div> -->
                              </div>
                              <span slot="reference" class="el-icon-warning isReview" @click="getBeforeReviewWorkLog(b.work_id)"></span>
                            </el-popover>
                            <el-tooltip :disabled="a.settlement_type != '5' || !b.can_watch_cost" class="item" effect="light" placement="top">
                              <div slot="content">
                                <span>平台金额:</span> <span>{{ b.platform_cost>=0&&amountFormat(b.platform_cost) }}</span>
                                <br />
                                <span>广告公司金额:</span> <span>{{ b.contract_cost>=0&&amountFormat(b.contract_cost) }}</span>
                              </div>
                              <span class="red94 fz-l bold pointer">
                                <span v-if="b.can_watch_cost"> ¥{{ amountFormat(b.cost) }}</span>
                                <span v-else>****</span>
                              </span>
                            </el-tooltip>
                          </div>
                          <div v-if="b.commission_rate">
                            佣金<span class="yellow3c">{{ rideClac(b.commission_rate,100) }}%</span>
                          </div>
                          <div v-if="b.rebate">
                            返利<span class="yellow3c">¥{{ amountFormat(b.rebate) }}</span>
                          </div>
                          <div>
                            {{ b.commission_is_invoice_name }}
                          </div>
                          <p v-if="b.stay_platform_link" :class="SettledCom(b.commission_rate,b.rebate)">入驻平台:<span class="canClick underline cp" @click="settledLinkHandle(b.stay_platform_link)">点击打开</span></p>
                        </div>
                      </div>
                    </div>
                    <!-- 直播推广 -->
                    <div v-else class="livePage">
                      <div class="livetop">
                        <div class="liveInfo">
                          <div class="canClick underline" @click="handleOpenDetail(b)">{{ b.work_no }}</div>
                          <div class="infoLeft">
                            <img :src="BASE_CDN_API+b.plateform_icon" class="image" alt="" />
                            <span class="bold vm">{{ b.work_type_name }}</span>
                          </div>
                          <div class="infoMiddle">
                            <span class="pubTime">{{ b.publish_time }}</span>
                          </div>
                          <div class="infoRight">
                            <!-- 直播间信息 -->
                            <LiveRoomInfo :work_id="b.work_id" />
                          </div>
                        </div>
                        <div class="liveCost">
                          <span class="red94 fz-l bold">
                            <span v-if="b.can_watch_cost"> ¥{{ amountFormat(b.cost) }}</span>
                            <span v-else>****</span>
                          </span>
                          <div><span class="red94 bold">{{ b.pay_type_name }}</span></div>
                          <div><span>{{ b.commission_is_invoice_name }}</span></div>
                        </div>
                      </div>
                      <div class="liveBom">
                        <!-- 每一条产品循环-->
                        <div v-for="(c,ic) in b.product" :key="ic" class="everyProduce">
                          <div class="e1">
                            <div class="bold">{{ c.goods_name }}</div>
                            <div class="mechanism">{{ c.price_system }}</div>
                          </div>
                          <!-- <div class="e2"> </div> -->
                          <div class="e3">
                            <div>
                              <div class="fz-s">
                                佣金<span class="yellow3c bold">{{ Number(rideClac(c.celeb_charges,100)) }}%</span>
                                <span v-if="c.ensure_roi">保ROI：<span class="yellow3c bold">{{ c.ensure_roi }}</span></span>
                                <span v-else>不保ROI</span>
                              </div>
                              <div style="margin-top:3px" class="fz-s">
                                保本数：<span class="yellow3c bold">{{ c.ensure_sale_number }}</span>
                                <span class="red94 bold">{{ c.is_lose_money == 1 ? '纯佣亏本' : '纯佣不亏本' }}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <!-- 合作方式 -->
              <div class="fiveCol">
                <div :class="a.work_list &&a.work_list[0].calculate_url ? 'fiveBox_margin' : 'fiveBox_align'" class="fiveBox" >
                  <span>{{ a.settlement_type_name }}</span>
                  <span v-if="a.work_list &&a.work_list[0].calculate_url" class="calculation_table" @click="templateDown(a.work_list[0].calculate_url)">直播测算表</span>
                </div>
              </div>
              <!-- 第三块 -->
              <div class="con3">
                <div class="con3Box">
                  <span>{{ a.remark }}</span>
                </div>
              </div>
              <!-- 第四块 -->
              <div class="con4">
                <div class="con4Box">
                  <el-popover placement="right" title="审批过程" width="200" trigger="click">
                    <div class="fz-s" style="line-height:1.5;">
                      <span v-for="(op,opindex) in a.operate_record" :key="opindex">
                        <span :style="{fontWeight:op.is_comment ? '700':'normal',whiteSpace:'pre-wrap'}">{{ op.text }}</span><br />
                      </span>
                    </div>
                    <div slot="reference" style="line-height:1.5;" class="ellipsis3 fz-s">
                      <span v-for="(op,opindex) in a.operate_record" :key="opindex">
                        <span :style="{fontWeight:op.is_comment ? '700':'normal',whiteSpace:'pre-wrap'}">{{ op.text }}</span><br />
                      </span>
                    </div>
                  </el-popover>
                </div>
              </div>
              <!-- 第五块 -->
              <div class="con5">
                <div class="con5Box">
                  <el-dropdown v-if="a.can_approve" ref="agree" trigger="click">
                    <i class="el-icon-circle-check circle reclick"></i>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-for="t in throughTextList" :key="t.vlaue" @click.native="handleThrough(a,t.name)">{{ t.name }}</el-dropdown-item>
                      <el-dropdown-item @click.native="handleOtherRemark(a,1)">其他备注</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                  <el-dropdown v-if="a.can_approve" ref="refuse" trigger="click">
                    <i class="el-icon-circle-close circle reclick"></i>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-for="t in rejectTextList" :key="t.vlaue" @click.native="handleReject(a,t.name)">{{ t.name }}</el-dropdown-item>
                      <el-dropdown-item @click.native="handleOtherRemark(a,2)">其他备注</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                  <!--不可操作时显示文字  -->
                  <div v-if="!a.can_approve" style="text-align:center;">{{ a.status_remark }}</div>
                  <div v-if="a.can_cancel" class="spantext" @click="handleThroughReject(3,a,'','back')">撤销</div>
                  <div v-if="a.can_back_to_start" class="spantext" @click="handleThroughReject(3,a,'','cancel')">撤回</div>
                  <div v-if="a.can_review_cancel" class="spantext" @click="handleThroughReject(3,a,'','review_cancel')">撤回复审</div>
                  <div v-if="a.can_start" class="spantext" @click="handleInitiateApproval(a)">发起审批</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Contextmenu ref="menu" :offset-y="80" append="dialog">
        <div slot="menuList">
          <el-dropdown-item :disabled="activeTableRow.can_approve?false:true" size="mini" icon="el-icon-circle-check" @click.native="handleOtherRemark(activeTableRow,1)">
            <span>通过</span>
          </el-dropdown-item>
          <el-dropdown-item :disabled="activeTableRow.can_approve?false:true" size="mini" icon="el-icon-circle-close" @click.native="handleOtherRemark(activeTableRow,2)">
            <span>驳回</span>
          </el-dropdown-item>
          <el-dropdown-item :disabled="activeTableRow.can_cancel?false:true" size="mini" icon="el-icon-refresh-left" @click.native="handleThroughReject(3,activeTableRow,'','back')">
            <span>撤销审批</span>
          </el-dropdown-item>
          <el-dropdown-item :disabled="activeTableRow.can_back_to_start?false:true" size="mini" icon="el-icon-refresh-left" @click.native="handleThroughReject(3,activeTableRow,'','cancel')">
            <span>撤回</span>
          </el-dropdown-item>
          <el-dropdown-item :disabled="activeTableRow.can_review_cancel?false:true" size="mini" icon="el-icon-refresh-left" @click.native="handleThroughReject(3,activeTableRow,'','review_cancel')">
            <span>撤回复审</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="activeTableRow.can_edit" size="mini" icon="el-icon-edit-outline" @click.native="handleToEdit(activeTableRow)">
            <span>编辑</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="activeTableRow.can_delete" size="mini" icon="el-icon-circle-close" @click.native="handleToVoid(activeTableRow)">
            <span>作废</span>
          </el-dropdown-item>
          <el-dropdown-item v-if="checkPermissionByMeta('to_comment',this.$route.meta.page_functions)==='9'" size="mini" icon="el-icon-chat-line-round" @click.native="handleComment(activeTableRow)">
            <span>评论</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleAdoptLog(activeTableRow)">
            <span>审批记录</span>
          </el-dropdown-item>
          <!-- 操作日志 -->
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log :id="workIdstr" :height="500" title="操作日志" show-type="text" type="celeb_promote_work_tbl" />
          </el-dropdown-item>
        </div>
      </Contextmenu>
    </div>
    <!-- 填写备注信息 -->
    <el-dialog :visible.sync="dialogVisibleRemark" :append-to-body="true" title="添加备注" width="600px">
      <el-form ref="ruleForm" :model="ruleForm" label-width="100px">
        <el-form-item :rules="typeRemark == 2 ? [{ required: true, message: '请填写备注', trigger: 'blur' }] : []" label="备注" prop="remark">
          <el-input v-model="ruleForm.remark" :rows="3" type="textarea" />
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleRemark = false">取 消</el-button>
        <el-button type="primary" @click="handleRemark">确 定</el-button>
      </span>
    </el-dialog>
    <el-dialog :visible.sync="dialogVisibleRedInfo" :append-to-body="true" title="红人合作信息" top="2vh" width="75%">
      <WebCelebrityInformation ref="WebCelebrityInformation" :height="height" :celebrity_id="celebrity_id" :nick_name="nick_name" />
    </el-dialog>
    <!-- 审核日志 -->
    <OperationLog ref="OperationLog" :package_id="activeTableRow.package_id" />
    <!-- 评论 -->
    <BossComment ref="BossComment" :package_id="activeTableRow.package_id" :celeb_id="activeTableRow.celebrity_id" @handleUpdateList="handleUpdateList" />
    <!-- 编辑一般推广 -->
    <GeneralEditCooper ref="GeneralEditCooper" :package_id="activeTableRow.package_id" :celeb_nickname="activeTableRow.celeb_nickname" @handleUpdateList="handleUpdateList" />
    <!-- 编辑直播推广 -->
    <LiveEditCooper ref="LiveEditCooper" :package_id="activeTableRow.package_id" :celeb_nickname="activeTableRow.celeb_nickname" @handleUpdateList="handleUpdateList" />
    <!-- 校验红人平台信息 -->
    <CelePlateformWarning ref="CelePlateformWarning" :cele-info="celeInfo" />
    <!-- 红人合作信息 -->
    <CelebrityCooperationList ref="CelebrityCooperationList" :celeb_id="celebrity_id" />
  </div>

</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { GetBaseDataByCodetype } from '@/api/common'
import { GetBrandBaseInfo } from '@/api/media' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import Contextmenu from '@/components/Contextmenu'
import { parseTime, amountFormat, rideClac, number_format } from '@/utils/index'
import RedHead from '../components/RedHead'
import LiveRoomInfo from '../components/LiveRoomInfo'
import WebCelebrityInformation from '../components/WebCelebrityInformation'
import OperationLog from '../components/OperationLog' // 审核日志
import BossComment from '../components/BossComment' // 评论
import GeneralEditCooper from '../components/GeneralEditCooper' // 编辑一般推广
import LiveEditCooper from '../components/LiveEditCooper' // 编辑直播推广
import Log from '@/components/Log' // 操作日志
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CelePlateformWarning from '../components/CelePlateformWarning'
import { debounce } from '@/utils/index'
import CelebrityCooperationList from './CelebrityCooperationList'
import Budget from './Budget'

export default {
  name: 'PromotionCheckListForRedCheck',
  directives: { waves },
  components: {
    Pagination,
    Contextmenu,
    RedHead,
    LiveRoomInfo,
    WebCelebrityInformation,
    OperationLog,
    Log,
    BossComment,
    GeneralEditCooper,
    LiveEditCooper,
    CelePlateformWarning,
    CelebrityCooperationList,
    Budget
  },
  props: {
    id: {
      type: Number
    },
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    currentTableRow: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      checkedAll: false, // 全选
      dialogVisibleRedInfo: false,
      package_list: [], // 包list
      batchFlag: 1, // 区分批量2和单个1
      celebrity_id: '',
      nick_name: '', // 红人名称
      statusList: [], // 状态
      platformList: [], // 平台
      worktypeList: [], // 形式
      brandList: [], // 品牌
      activeTableRow: {},
      listLoading: false,
      summary: false,
      summaryHeight: 0,
      selectedList: [],
      listQuery: {
        project_id: this.id,
        product_name: '',
        celeb_nickname: '',
        approve_status: '-1',
        product_id_list: []
      },
      list: [],
      spanArr: [],
      position: '',
      baseCDNUrl: process.env.BASE_CDN_API,
      throughTextList: [],
      rejectTextList: [],
      dialogVisibleRemark: false, // 备注
      typeRemark: '', // 操作类型 1 通过 2 驳回
      ruleForm: { remark: '' }, // 审核对象
      workIdstr: '', // 多条记录id
      cooperation_count: '', // 合作数
      will_cost: '', // 预计花费
      productList: [], // 商品
      commonListMarkScrollToTop: 0,
      celeInfo: {},
      reviewWorkList: [], // 复审list
      batchTejectTextList: [], // 批量驳回的list
      batchThroughTextList: [] // 批量通过的list
    }
  },
  watch: {
    id: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          this.$set(this.listQuery, 'project_id', newVal)
          if (this.currentTableRow && Object.keys(this.currentTableRow).length > 0) {
            this.$set(this.listQuery, 'is_xzb', this.currentTableRow.project_type == 2 ? 1 : 0)
          }
          this.getList()
        }
      },
      immediate: true,
      deep: true
    }

  },
  mounted() {
    if (this.$refs.redsTable) {
      this.$refs.redsTable.addEventListener(
        'scroll',
        debounce(this.commonListScrollToTop, 500)
      )
    }
  },
  computed: {
    SettledCom (){
      return function(commission_rate,rebate) {
        return commission_rate||rebate ? 'mg_bom_0' : 'Settled'
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    rideClac,
    number_format,

    // 入驻平台跳转
    settledLinkHandle(url){
      window.open(url)
    },
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.celeb_nickname = '' // 红人昵称
      this.listQuery.create_user = '' // 创建人
      this.listQuery.work_no = '' // 推广号
    },
    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    // 直播测试模板下载
    templateDown(url) {
      window.open(url)
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then((response) => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      GetBrandBaseInfo().then((res) => {
        if (res.data.res_status_code == 0) {
          this.brandList = res.data.res_content.data_list
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      // 状态的请求
      Api.GetCelebPromoteStatus({
        typeId: 31
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.statusList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.handleCommonReauest('cele_plateform_code', 'platformList') // 平台
      this.handleCommonReauest('cele_work_type', 'worktypeList') // 形式
      this.GetCelebThroughTextList('agree', 0, 'throughTextList')
      this.GetCelebThroughTextList('refuse', 0, 'rejectTextList')
      this.GetCelebThroughTextList('agree', 1, 'batchThroughTextList')
      this.GetCelebThroughTextList('refuse', 1, 'batchTejectTextList')
      // 获取商品的list
      Api.GetProductListOfProject({
        project_id: this.id
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.productList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 审核按钮选择文案
    GetCelebThroughTextList(type, is_batch, strList) {
      // 根据角色获取审批通过文案
      const params = {
        type,
        is_batch
      }
      Api.GetCelebThroughTextList(params).then((res) => {
        if (res.data.res_status_code == 0) {
          this[strList] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getList() {
      this.listLoading = true
      const listQuery = JSON.parse(JSON.stringify(this.listQuery))
      listQuery.product_id_list = listQuery.product_id_list.join(',')
      Api.GetApproveListByProject(listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.list = res.data.res_content.package_list
          this.cooperation_count = res.data.res_content.cooperation_count
          this.will_cost = res.data.res_content.will_cost
          this.list.forEach((item) => {
            this.$set(item, 'checked', false)
          })
          this.checkedAll = false
          this.package_list = []
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 点击其他备注
    handleOtherRemark(item, type) {
      this.batchFlag = 1
      this.dialogVisibleRemark = true
      this.typeRemark = type
      this.activeTableRow = item
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
      })
    },
    //! 点击其他备注批量
    handleBatchOtherRemark(type) {
      this.batchFlag = 2
      this.dialogVisibleRemark = true
      this.typeRemark = type
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
      })
    },
    //! 点击备注确定
    handleRemark() {
      // 通过进行校验
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          // 区分通过1和驳回2
          if (this.typeRemark === 1) {
            if (this.batchFlag === 1) {
              this.handleThroughReject(
                3,
                this.activeTableRow,
                this.ruleForm.remark,
                'agree'
              )
            } else {
              this.handleThroughReject(4, {}, this.ruleForm.remark, 'agree')
            }
          } else if (this.typeRemark === 2) {
            if (this.batchFlag === 1) {
              this.handleThroughReject(
                3,
                this.activeTableRow,
                this.ruleForm.remark,
                'refuse'
              )
            } else {
              this.handleThroughReject(4, {}, this.ruleForm.remark, 'refuse')
            }
          }
        } else {
          return false
        }
      })
    },

    //! 点击单条通过按钮
    handleThrough(item, remark) {
      this.handleThroughReject(3, item, remark, 'agree')
    },
    //! 点击单条驳回按钮
    handleReject(item, remark) {
      this.handleThroughReject(3, item, remark, 'refuse')
    },
    //! 点击批量审批
    handleBatchThrough(remark) {
      this.handleThroughReject(4, {}, remark, 'agree')
    },
    //! 点击批量驳回
    handleBatchReject(remark) {
      this.handleThroughReject(4, {}, remark, 'refuse')
    },
    // 单条点击公用
    handleThroughReject(source, item, remark, action_name) {
      const loading = this.$loading({
        lock: true,
        text: '正在处理中…',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      let package_id = null
      const package_list = []
      if (source === 3) {
        // 单个审核
        package_id = item.package_id
      } else if (source === 4) {
        // 批量审核
        this.list.forEach((item) => {
          if (item.checked) {
            package_list.push(item.package_id)
          }
        })
      }
      Api[
        action_name == 'review_cancel'
          ? 'ReviewCancel'
          : 'OperatePackageForApprove'
      ]({
        source, // 来源
        package_id,
        remark,
        action_name,
        package_list,
        project_id: this.id
      }).then((res) => {
        loading.close()
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })
          this.dialogVisibleRemark = false
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 审批记录
    handleAdoptLog() {
      this.$nextTick(() => {
        this.$refs.OperationLog.handleOpen()
      })
    },
    // 打开右键
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      const workList = row.work_list.map((item) => {
        return item.work_id
      })
      this.workIdstr = workList.join(',')
    },
    // 点击头像弹出框
    handleClickTo(obj) {
      this.celebrity_id = obj.celebrity_id
      this.nick_name = obj.nick_name
      // this.$emit('handleOpenDetailspCallBack')
      this.$refs.CelebrityCooperationList.handleOpen()
    },
    //! 单个选择
    handleSimpleCheck(val) {
      this.package_list = []
      let sum1 = 0 // 记录所有勾上得数据如果两者相等则总选勾上
      let sum2 = 0 // 记录所有可审核得值
      this.list.forEach((item) => {
        if (item.can_approve) {
          sum1 += 1
        }
        if (item.checked) {
          sum2 += 1
          this.package_list.push(item.package_id)
        }
      })
      if (sum1 === sum2) {
        this.checkedAll = true
      } else {
        this.checkedAll = false
      }
    },
    //! 批量选择
    handleAllCheck(val) {
      this.package_list = []
      if (val) {
        this.list.forEach((item) => {
          if (item.can_approve) {
            this.$set(item, 'checked', true)
          }
        })
      } else {
        this.list.forEach((item) => {
          if (item.can_approve) {
            this.$set(item, 'checked', false)
          }
        })
      }
      this.list.forEach((item) => {
        if (item.checked) {
          this.package_list.push(item.package_id)
        }
      })
    },
    // 合作作废
    handleToVoid(obj) {
      this.$confirm('作废后不可恢复，确定作废么？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const package_id = obj.package_id
          Api.PackageCancel({
            package_id
          }).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '操作成功!'
              })
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    // 老板合作评论
    handleComment(obj) {
      this.$nextTick(() => {
        this.$refs.BossComment.handleOpen()
      })
    },
    // 评论成功刷新列别
    handleUpdateList(data) {
      this.getList()
    },
    // 一般推广编辑和直播推广编辑
    handleToEdit(obj) {
      if (obj.work_type == 0) {
        this.$nextTick(() => {
          this.$refs.GeneralEditCooper.handleOpen()
        })
      } else {
        // 直播推广
        this.$nextTick(() => {
          this.$refs.LiveEditCooper.handleOpen()
        })
      }
    },
    // 发起审批
    handleInitiateApproval(row) {
      const loading = this.$loading({
        lock: true,
        text: '正在处理中…',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      Api.SinglePackageStart({
        package_id: row.package_id
      }).then((res) => {
        loading.close()
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '发起成功！'
          })
          this.getList()
        } else if (+res.data.res_status_code === 50004) {
          this.celeInfo = res.data.res_content
          this.$refs.CelePlateformWarning.handleOpen()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 推广详情
    handleOpenDetail(obj) {
      let toPath = ''
      if (obj.work_type == 0) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
      // this.$emit('handleOpenDetailspCallBack')
      this.$router.push({
        path: toPath,
        query: {
          work_no: obj.work_no,
          backUrl: 'promotionSchemeList',
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    addCurrentClass(row) {
      this.activeTableRow = row
    },
    // 获取复审信息
    getBeforeReviewWorkLog(work_id) {
      Api.GetBeforeReviewWorkLog({
        work_id: work_id
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.$set(this, 'reviewWorkList', res.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取距顶部滚动高度的方法
     * @param {*}
     * @return {*}
     */
    commonListScrollToTop() {
      if (this.$refs.redsTable) {
        const scrollTop = this.$refs.redsTable.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
        this.commonListMarkScrollToTop = scrollTop // 赋值给 this.scrollTop 用于下次进入时调用
      }
    },
    setScrollToTop() {
      if (this.commonListMarkScrollToTop > 0) {
        setTimeout(() => {
          this.$refs.redsTable.scrollTo(0, this.commonListMarkScrollToTop)
        }, 0)
      }
    }
  }
}
</script>
<style lang="scss" scoped>
.con {
  font-size: 12px;
  .title {
    display: flex;
    align-items: stretch;
    .lefttitle {
      width: 17px;
    }
    .righttitle {
      width: 100%;
      height: 45px;
      line-height: 45px;
      display: flex;
      .t1 {
        flex: 5;
        text-align: left;
        padding: 0 5px;
        box-sizing: border-box;
      }
      .t2 {
        flex: 13;
        div {
          display: flex;
          justify-content: space-between;
          padding: 0 20px;
        }
      }
      .t3 {
        flex: 13;
        div {
          padding: 0 20px;
        }
      }
      .t4 {
        flex: 5;
        div {
          padding: 0 20px;
        }
      }
      .t5 {
        flex: 4;
        div {
          text-align: center;
          // padding:0 20px;
        }
      }
    }
  }
  .box {
    .package:hover {
      border: 1px solid #7f7f7f;
      transition: all 0.5s;
      background: #e0e7fb;
    }
    .current_package {
      // border: 1px solid #7f7f7f!important;
      // transition: all .5s;
      background: #e7f9f5 !important;
    }
    .package {
      &:first-child {
        margin-top: 0;
      }
      -webkit-box-shadow: 0px 3px 3px #e7e7e7;
      -moz-box-shadow: 0px 3px 3px #e7e7e7;
      box-shadow: 0px 3px 3px #e7e7e7;
      background: #fff;
      display: flex;
      align-items: stretch;
      margin-top: 5px;
      border: 1px solid #eee;
      .activeLeft {
        background: #4d939f;
      }
      .leftcon {
        width: 17px;
        text-align: center;
        letter-spacing: 2px;
        font-size: 13px;
        margin: 0 auto;
        writing-mode: vertical-lr; /*从左向右 从右向左是 writing-mode: vertical-rl;*/
        color: #fff;
      }
      .bigMain {
        width: 100%;
        font-size: 12px;
        display: flex;
        align-items: stretch;
        .con1 {
          flex: 5;
          display: flex;
          align-items: center;
          padding: 10px 5px;
        }
        //第一块
        .con2 {
          flex: 13;
          border-left: 1px solid #eeeeee;
          .firstBox {
            // 一般推广
            .workLog {
              border-bottom: 1px solid #eeeeee;
              &:last-child {
                border-bottom: none;
              }
            }
            .general {
              display: flex;
              align-items: center;
              min-height: 90px;
              padding: 8px 10px;
              box-sizing: border-box;
              .goodsDisplay {
                flex: 5;
                display: flex;
                align-items: center;
                .goodsdistop {
                  .goodsdistopLeft {
                    padding: 2px 5px;
                    display: inline-block;
                    background: #f2f2f2;
                    border-radius: 8px;
                    .image {
                      width: 20px;
                      height: 20px;
                      vertical-align: middle;
                    }
                  }
                  .goodsdistopRight {
                    margin-left: 20px;
                    display: inline-block;
                    .pubTime {
                      color: #9a9a9a;
                    }
                  }
                }
                .goodsdisbom {
                  line-height: 18px;
                }
              }
              .priceCommisson {
                flex: 2;
                display: flex;
                align-items: center;
                justify-content: flex-end;
                .commiseMark {
                  text-align: right;
                  .isReview {
                    cursor: pointer;
                    color: #f56c6c;
                    vertical-align: top;
                    margin-right: 8px;
                    font-size: 16px;
                  }
                }
              }
            }
            // 直播推广
            .livePage {
              padding: 8px 10px;
              min-height: 95px;
              // 直播上
              .livetop {
                display: flex;
                align-items: center;
                height: 60px;
                .liveInfo {
                  flex: 5;
                  .infoLeft {
                    .image {
                      width: 20px;
                      height: 20px;
                      vertical-align: middle;
                    }
                    padding: 2px 5px;
                    display: inline-block;
                    border-radius: 8px;
                    background: #f2f2f2;
                  }
                  .infoMiddle {
                    margin-left: 20px;
                    display: inline-block;
                    .pubTime {
                      color: #9a9a9a;
                    }
                  }
                  .infoRight {
                    margin-left: 10px;
                    display: inline-block;
                  }
                }
                .liveCost {
                  flex: 2;
                  text-align: right;
                }
              }
              // 直播下
              .liveBom {
                .everyProduce {
                  display: flex;
                  align-items: center;
                  padding: 10px 0;
                  border-top: 1px solid #eee;
                  .e1 {
                    flex: 5;
                    .mechanism {
                      margin-top: 3px;
                    }
                  }
                  .e3 {
                    flex: 2;
                    display: flex;
                    justify-content: flex-end;
                    text-align: right;
                  }
                }
              }
            }
          }
        }
        .con3 {
          flex: 13;
          border-left: 1px solid #eeeeee;
          display: flex;
          align-items: center;
          .con3Box {
            padding: 10px 20px;
            box-sizing: border-box;
            line-height: 1.5;
            span {
              white-space: pre-wrap;
            }
          }
        }
        .con4 {
          flex: 5;
          border-left: 1px solid #eeeeee;
          display: flex;
          align-items: center;
          .con4Box {
            padding: 10px 20px;
            box-sizing: border-box;
          }
        }
        .con5 {
          flex: 4;
          border-left: 1px solid #eeeeee;
          display: flex;
          align-items: center;
          justify-content: center;
          .con5Box {
            padding: 10px 20px;
            box-sizing: border-box;
            .circle {
              margin-left: 5px;
              font-size: 24px;
            }
            .reclick {
              cursor: pointer;
            }
            .spantext {
              color: #027db4;
              font-size: 12px;
              cursor: pointer;
              text-align: center;
            }
          }
          .fiveBox {
          box-sizing: border-box;
          line-height: 1.5;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .calculation_table {
            color:#6e8af9;
            cursor: pointer;
            text-decoration: underline;
          }
        }
        .fiveBox_align {
          align-self: center;
        }
        .fiveBox_margin {
          margin: 15px 0px
        }
        }

      .fiveCol {
        padding: 10px 20px;
        flex: 3;
          border-left: 1px solid #eeeeee;
        display: flex;
        text-align: center;
        .fiveBox {
          box-sizing: border-box;
          line-height: 1.5;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;

          .calculation_table {
            color:#6e8af9;
            cursor: pointer;
            text-decoration: underline;
            // align-items: ap;
          }
        }
        .fiveBox_align {
          align-self: center;
        }
        .fiveBox_margin {
          margin: 15px 0px
        }
      }
      }
    }
  }
}
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.ellipsis3 {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
.yellow3c {
  color: #e6a23c;
}
.red94 {
  color: #f56c6c;
}
.Settled {
  margin-bottom: -25px;
}
</style>

