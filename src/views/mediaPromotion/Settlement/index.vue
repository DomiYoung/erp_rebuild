<!-- 推广结算 -->
<template>
  <div>
    <div class="filter-container">
      <div>
        <el-select v-model="listQuery.settle_account_status" clearable filterable placeholder="结算状态" style="width: 100px;" class="filter-item">
          <el-option v-for="item in settleAccountList" :key="item.value" :label="item.name" :value="item.value"/>
        </el-select>
        <el-input v-trim v-model="listQuery.nick_name" placeholder="红人昵称" clearable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.company_name" placeholder="结算公司" clearable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-select v-model="listQuery.pay_company_id" clearable filterable placeholder="付款主体" style="width: 220px;" class="filter-item" >
          <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int"/>
        </el-select>
        <el-input v-trim v-model="listQuery.contract_no" placeholder="合同编号" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable style="width: 180px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-input v-trim v-model="listQuery.user_name" placeholder="创建人" clearable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
        <el-date-picker v-model="listQuery.start_time" placeholder="发布日期起" value-format="yyyy-MM-dd" class="filter-item" style="width: 140px;vertical-align: middle;" type="date"/>
        <el-date-picker v-model="listQuery.end_time" placeholder="发布日期止" value-format="yyyy-MM-dd" class="filter-item" style="width: 140px;vertical-align: middle;" type="date"/>
        <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
        <el-button v-waves :disabled="selectedList.length === 0" class="filter-item" type="primary" @click="handleBatchApplyPay">申请付款</el-button>
        <!-- <el-button v-waves class="filter-item" type="primary" :disabled="flag2" @click="handleLinkInvoice">关联发票</el-button> -->
        <el-popover placement="top" width="450" trigger="click">
          <div class="flex_start_center">
            <el-date-picker v-trim v-model="month" value-format="yyyy-MM" type="monthrange" range-separator="至" start-placeholder="开始月份" end-placeholder="结束月份" style="width:100%;"/>
            <el-button type="primary" size="mini" @click="handleDownload">导出</el-button>
          </div>
          <el-button v-waves slot="reference" class="filter-item" style="margin-left:10px;" type="primary" icon="el-icon-download">导出</el-button>
        </el-popover>
      </div>
      <div
        v-loading="listLoading"
        class="box">
        <div class="title flexC">
          <div class="t1 bold" style="text-align: left; padding-left: 20px;">
            <div class="t1f">
              <el-checkbox
                v-model="checkedAll"
                style="margin-right:8px;"
                @change="handleSelectionAll()"
              />
              <span>推广单号</span>
            </div>
            <div class="t1s">
              <div>推广信息</div>
              <div>推广金额/佣金</div>
            </div>
            <div class="t1e">
              <div>验收信息</div>
            </div>
          </div>
          <div class="t2 tc bold">合作应付</div>
          <div class="t3 tc bold">未付</div>
          <div class="t4 tc bold">结算信息</div>
          <div class="t5 tc bold">发票信息</div>
          <!-- 判断有无滚动条 -->
          <div style="width:15px;"></div>
        </div>
        <!-- 包，一次合作 -->
        <div id="con" ref="redsTable" :style="{height:tableHeight + 'px',overflow:'auto'}" class="con">
          <div v-for="(item,index) in list" :key="index" class="package">
            <!-- 上部分 -->
            <div class="ptop">
              <div class="ptopleft">
                <!-- 应付为0时不能发起付款申请以及开具发票申请 -->
                <el-checkbox
                  v-trim
                  v-model="item.checked"
                  :disabled="!item.is_show_applyBtn"
                  @change="handleChangeCheckBox"/>
                <div class="divlineBlock ml20">
                  合同编号:{{ item.contract_no }}
                </div>
                <div class="divlineBlock ml20">
                  红人:{{ item.nick_name }}
                  <el-tag v-if="item.celeb_type == 1" type="danger">{{ item.celeb_type_name }}</el-tag>
                  <el-tag v-if="item.celeb_type == 2" type="success">{{ item.celeb_type_name }}</el-tag>
                  <el-tag v-if="item.celeb_type == 3" type="warning">{{ item.celeb_type_name }}</el-tag>
                </div>
                <div class="divlineBlock ml20">
                  结算公司:{{ item.biz_customer_name }}
                </div>
                <div class="divlineBlock ml20">
                  付款主体:{{ item.pay_company_name }}
                </div>
              </div>
              <div class="ptopright">
                <div>创建人:{{ item.user_name }}</div>
              </div>
            </div>
            <!-- 下部分 -->
            <div class="pbom">
              <!-- 记录 -->
              <div class="c1">
                <!-- 记录 -->
                <div v-for="(a,ai) in item.workDetails" :key="ai" class="worklog">
                  <div class="c1f">
                    <span>{{ a.work_no }}</span>
                  </div>
                  <div class="c1s">
                    <div class="goods_left">
                      <div class="goodsdistop">
                        <div class="goodsdistopLeft">
                          <img :src="BASE_CDN_API+a.plateform_icon" class="image" alt=""/>
                          <span class="bold vm">{{ a.work_name }}—{{ a.promote_type_name }}</span>
                        </div>
                        <div class="goodsdistopRight">
                          <span class="pubTime">{{ a.publish_time }}</span>
                        </div>
                      </div>
                      <div class="goodsdisbom">
                        <span>{{ a.goods_name_list }}</span>
                      </div>
                    </div>
                    <div class="goods_right">
                      <div>
                        <div class="goodsrighttop">
                          <span v-if="a.can_watch_cost">￥{{ amountFormat(a.cost) }}</span>
                          <span v-else>****</span>
                        </div>
                        <div v-if="a.commission_rate" class="goodsrightbom">
                          佣金（{{ rideClac(a.commission_rate,100) }}%）
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="c1e">
                    <div>{{ a.status_name }}</div>
                  </div>
                </div>
              </div>
              <div class="c2">
                <div>
                  <div class="bold fz-m">
                    <span v-if="item.can_watch_cost">
                      <el-tooltip effect="light" placement="top">
                        <div slot="content">
                          {{ item.split_work_no }}拆分取消，合作应付变更:
                          "<span class="red bold">￥{{ amountFormat(item.origin_amount) }}</span>
                          "变更至"<span class="red bold">￥{{ amountFormat(item.payable) }}</span>"
                        </div>
                        <i v-show="item.split_work_no" class="red el-icon-info cp"></i>
                      </el-tooltip>
                      <span>￥{{ amountFormat(item.payable) }}</span>
                    </span>
                    <span v-else>****</span>
                  </div>
                  <div v-if="item.has_commission == 1" class="mt5">
                    <span v-if="item.commission_is_allSure == 1">包含佣金￥{{ amountFormat(item.commission_amount) }}</span>
                    <span v-else>佣金未确认</span>
                  </div>
                </div>
              </div>
              <div class="c3">
                <div>
                  <div class="bold fz-m red94">
                    <span v-if="item.can_watch_cost">￥{{ amountFormat(item.unpay_money) }} </span>
                    <span v-else>****</span>
                  </div>
                  <div v-if="item.has_commission == 1" class="mt5">
                    <span v-if="item.commission_is_allSure == 1">包含佣金￥{{ amountFormat(item.commission_amount) }}</span>
                    <span v-else>佣金未确认</span>
                  </div>
                </div>
              </div>
              <div class="c4">
                <div>
                  <div>
                    <span v-if="item.packagePay_status == '0'">未结算</span>
                    <span v-if="item.packagePay_status == '1'">首款审批中</span>
                    <span v-if="item.packagePay_status == '2'">首款已付款</span>
                    <span v-if="item.packagePay_status == '3'">首款申请驳回</span>
                    <span v-if="item.packagePay_status == '4'">尾款审批中</span>
                    <span v-if="item.packagePay_status == '5'">部分结算</span>
                    <span v-if="item.packagePay_status == '9'">已结算</span>
                  </div>
                  <!-- 2和5状态需要判断是否全部验收完成 0和3需要判断首款比例大于0并且验收已完成-->
                  <!-- (item.packagePay_status == '0' || item.packagePay_status == '5') && item.applying_amount<=0 -->
                  <div v-if="item.is_show_applyBtn" class="mt3">
                    <span class="canClick" @click="handleInitiateApply(item)">发起申请</span>
                  </div>
                  <div v-if="item.packagePay_status != '0' || item.applying_amount>0" class="mt3">
                    <el-popover
                      placement="bottom"
                      width="450"
                      trigger="click"
                      @show="handleShowDetail(item.package_id, item.contract_no)"
                    >
                      <div v-loading="payDetailLoading">
                        <div v-for="(bpay,bi) in payDetailList" :key="bi" class="payDetail">
                          <div class="payCon">
                            <span class="con1">
                              付款类型:
                              <!-- {{bpay.pay_type == 1 ? '推广费首款' : (bpay.pay_type == 2 ? '推广尾款+佣金' : '')}} -->
                              <span v-if="bpay.pay_type == 1">推广费首款</span>
                              <span v-if="bpay.pay_type == 2">推广尾款</span>
                              <span v-if="bpay.pay_type == 3">全款</span>
                              <span v-if="bpay.pay_type == 4">佣金</span>
                            </span>
                            <span class="con2">结算金额:<span class="fz-m bold red94">￥{{ amountFormat(bpay.settlement_money) }}</span></span>
                            <span class="con3">
                              <el-tag v-if="bpay.Approval_status == 2" type="success">通过</el-tag>
                              <el-tag v-else-if="bpay.Approval_status == 10" type="warning">审批中</el-tag>
                              <el-tag v-else type="info">待发起</el-tag>
                            </span>
                            <!-- 待发起状态有撤回功能 -->
                            <span v-if="bpay.Approval_status != 2 && bpay.Approval_status != 10" style="display: inline-block; margin-left: 10px;cursor:pointer;" @click="handleWithdraw(bpay.id)">
                              撤回
                            </span>
                          </div>
                          <div v-if="bpay.Approval_status == 2" class="payTitle">
                            <span>结算ID:{{ bpay.fk_no }}</span>
                            <span>通过时间:{{ bpay.adopt_time }}</span>
                          </div>
                        </div>
                      </div>
                      <span slot="reference" class="canClick">查看详情</span>
                    </el-popover>

                  </div>
                </div>
              </div>
              <div class="c5">
                <!-- <div>
                                    <div>
                                        <span v-if="item.bill_status == '1'">未关联</span>
                                        <span v-if="item.bill_status == '2'">部分关联</span>
                                        <span v-if="item.bill_status == '3'">已关联</span>
                                        <span v-if="item.bill_status == '4'">已驳回</span>
                                    </div>
                                    <div class="mt3"><span class="canClick" @click="handleSimpleLink(item)">{{item.bill_status != '3'?'关联发票':'查看详情'}}</span></div>
                                    <div class="mt3">
                                        <el-popover
                                        @show="handleLookReason()"
                                        placement="bottom"
                                        width="200"
                                        trigger="click"
                                        >
                                            <div>发票不可用</div>
                                            <div slot="reference" v-if="item.bill_status == '4'" class="canClick">查看原因</div>
                                        </el-popover>
                                    </div>
                                </div> -->
              </div>
            </div>
          </div>
        </div>
      </div>
      <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    </div>
    <!-- 付款申请 -->
    <PaymentApply ref="PaymentApply" :settlement_ids="settlement_ids" :celeb_id="celeb_id" @handleUpdateList="handleUpdateList"/>
    <!-- 关联发票 -->
    <RelatedInvoice ref="RelatedInvoice" :bill_status="bill_status" :package_ids="package_ids" @handleUpdateList="handleUpdateList"/>
  </div>
</template>

<script>
import { RevokeCelebritySettlement } from '@/api/mediaPromotion/PromotionSettlementApply'
import { GetBaseDataByCodetype } from '@/api/common' // 公用接口
import Api from '@/api/mediaPromotion/settlement'
import roleApi from '@/api/mediaPromotion/promoteImplementation'
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat, rideClac } from '@/utils/index'
import PaymentApply from './PaymentApply' // 付款申请
import RelatedInvoice from './RelatedInvoice' // 关联发票
import { debounce } from '@/utils/index'
import '@/styles/mediaPromotion/index.css'

export default {
  name: 'RedManCheckList',
  components: {
    Pagination,
    PaymentApply,
    RelatedInvoice
  },
  directives: { waves },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      selectedList: [],
      package_ids: '', // 包id
      settlement_ids: '',
      celeb_id: '',
      flag1: true, // 批量付款按钮禁用启用
      flag2: true,
      total: 0,
      bill_status: '', // 发票状态
      listLoading: false,
      listQuery: {
        page_size: 50,
        page_no: 1,
        type: 1,
        nick_name: '', // 红人昵称
        company_name: '', // 结算公司名称
        contract_no: '', // 合同号
        work_no: '', // 推广记录编号
        user_name: '' // 创建人名称
      },
      list: [],
      typeList: [
        {
          name: '红人昵称',
          value: 1
        },
        {
          name: '结算公司',
          value: 2
        },
        {
          name: '合同编号',
          value: 3
        },
        {
          name: '推广号',
          value: 4
        },
        {
          name: '创建人',
          value: 5
        }
      ], // 更换搜索条件
      settleAccountList: [], // 结算状态
      billStatusList: [], // 发票状态
      payDetailList: [], // 付款申请详情list
      payDetailLoading: false, // 付款申请详情loading
      month: [], // 月份
      checkedAll: false,
      flagc: true,
      flagContractType: true,
      celebPromoteUsCompany: [],
      commonListMarkScrollToTop: 0,
      tableHeight: 0 // 初始高度
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    // 监听窗口调整大小事件
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    // 移除窗口调整大小事件监听
    window.removeEventListener('resize', this.resizeTable)
  },

  // 进入缓存组件时监听滚动事件
  activated() {
    if (this.$refs.redsTable) {
      console.log('this.$refs.redsTable', this.$refs.redsTable)
      this.$refs.redsTable.addEventListener('scroll', debounce(this.commonListScrollToTop, 500))
    }
  },
  // 离开缓存组件时监听滚动事件
  deactivated() {
    if (this.$refs.redsTable) {
      this.$refs.redsTable.removeEventListener('scroll', debounce(this.commonListScrollToTop, 500))
    }
  },
  methods: {
    parseTime,
    amountFormat,
    rideClac,
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 150
    },

    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then(response => {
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
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.nick_name = ''
      this.listQuery.company_name = ''
      this.listQuery.contract_no = ''
      this.listQuery.work_no = ''
      this.listQuery.user_name = ''
    },
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    handleUpdateList() {
      this.getList()
    },
    async getInfo() {
      // 默认获取创建人的信息
      await roleApi.GetCurrentUserWithRole().then((res) => {
        if (res.data.res_status_code === '0') {
          const data = res.data.res_content
          if (data.should_set) {
            this.$set(this.listQuery, 'user_name', data.user_name)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
      this.handleCommonReauest('celeb_promote_settlementPay_status', 'settleAccountList') // 结算状态base
      this.handleCommonReauest('celeb_promote_bill_status', 'billStatusList') // 发票状态base
      this.handleCommonReauest('celeb_promote_us_company', 'celebPromoteUsCompany') // 付款主体
      this.getList()
    },
    getList() {
      this.listLoading = true
      document.getElementById('con').scrollTop = 0
      Api.GetSettleAccountList(this.listQuery).then(res => {
        if (res.data.res_status_code == 0) {
          this.listLoading = false
          const data = res.data.res_content
          this.flag1 = true
          this.flag2 = true
          this.checkedAll = false
          this.list = data.data_list
          this.list.forEach(item => {
            this.$set(item, 'checked', false)
          })
          this.selectedList = []
          this.total = data.total_count
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 全选
    handleSelectionAll() {
      this.selectedList = []
      let arr = [], settlementArr = [], companyIds = [], contractTypes = []
      this.list.forEach((item) => {
        if (!item.is_show_applyBtn) {
          return false
        } else {
          this.$set(item, 'checked', this.checkedAll)
          arr.push(item.package_id)
          settlementArr.push(item.settlement_id)
          companyIds.push(item.biz_customer_id)
          contractTypes.push(item.contract_type)
          if (this.checkedAll) {
            this.selectedList.push(item)
          } else {
            this.selectedList = []
          }
        }
      })
      this.flagc = companyIds.every(item => {
        return item === companyIds[0]
      })
      this.flagContractType = contractTypes.every(item => {
        return item === contractTypes[0]
      })
      this.package_ids = arr.join(',')
      this.settlement_ids = settlementArr.join(',')
    },
    // 列表多选change
    handleChangeCheckBox() {
      // item.packagePay_status != '0' &&
      // item.packagePay_status != '2' &&
      // item.packagePay_status != '3' &&
      // item.packagePay_status != '5'"
      // 同一结算公司下可以进行结算
      this.selectedList = []
      const companyIds = []
      let arr = [], settlementArr = [], contractTypes = []
      const packagePayStatusList = []
      const invoiceStatus = [] // 发票状态判断
      this.list.forEach(item => {
        if (item.checked) {
          this.selectedList.push(item)
          arr.push(item.package_id)
          settlementArr.push(item.settlement_id)
          companyIds.push(item.biz_customer_id)
          contractTypes.push(item.contract_type)
          packagePayStatusList.push({
            packagePay_status: item.packagePay_status,
            is_all_check: item.is_all_check,
            first_pay_rate: item.first_pay_rate
          })
          invoiceStatus.push(item.bill_status) // 发票状态
        }
      })
      if (companyIds.length > 0) {
        // !付款申请
        // true
        this.flagc = companyIds.every(item => {
          return item === companyIds[0]
        })
        this.flagContractType = contractTypes.every(item => {
          return item === contractTypes[0]
        })
        // true
        const flagp = packagePayStatusList.every(item => {
          console.log(item.first_pay_rate > 0)
          return (item.packagePay_status == '0' && (item.first_pay_rate > 0 ? true : item.is_all_check)) || (item.packagePay_status == '3' && (item.first_pay_rate > 0 ? true : item.is_all_check)) || (item.is_all_check && item.packagePay_status == '2') || (item.is_all_check && item.packagePay_status == '5')
        })
        this.flag1 = !(this.flagc && flagp)
        // !发票状态的判断只要存在已关联的发票就不能批量查看,否则可以
        const flagI = invoiceStatus.every(item => {
          return item != '3'
        })
        this.flag2 = !(this.flagc && flagI)
        this.package_ids = arr.join(',')
        this.settlement_ids = settlementArr.join(',')
      } else {
        this.flag1 = true
        this.flag2 = true
      }
    },
    //! 发起申请item
    handleInitiateApply(item) {
      this.settlement_ids = String(item.settlement_id)
      this.celeb_id = String(item.celeb_id)
      this.list.forEach(item => {
        this.$set(item, 'checked', false)
      })
      this.flag1 = true
      this.flag2 = true
      this.$nextTick(() => {
        this.$refs.PaymentApply.handleOpen()
      })
    },
    // 查看付款申请详情
    handleShowDetail(package_id, contract_no) {
      this.payDetailLoading = true
      Api.GetAlreadySettlementDetail({
        package_id,
        contract_no
      }).then(res => {
        this.payDetailLoading = false
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.payDetailList = data
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 付款申请详情 撤回
    handleWithdraw(id) {
      this.$confirm('是否撤回申请?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            RevokeCelebritySettlement({ parameter: id }).then(res => {
              instance.confirmButtonLoading = false
              if (res.data.res_status_code == 0) {
                done()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
            })
          } else {
            instance.confirmButtonLoading = false
            done()
          }
        }
      })
    },
    //! 批量申请付款
    handleBatchApplyPay() {
      // 不同结算公司不能批量付款
      if (!this.flagc) {
        return this.$message({
          type: 'error',
          message: '请选择相同的结算公司发起付款申请'
        })
      }
      if (!this.flagContractType) {
        return this.$message({
          type: 'error',
          message: '请选择相同的合同类型发起付款申请'
        })
      }
      this.$refs.PaymentApply.handleOpen()
    },
    // 单个关联发票
    handleSimpleLink(item) {
      this.bill_status = item.bill_status
      this.package_ids = String(item.package_id)
      this.list.forEach(item => {
        this.$set(item, 'checked', false)
      })
      this.flag1 = true
      this.flag2 = true
      this.$nextTick(() => {
        this.$refs.RelatedInvoice.handleOpen()
      })
    },
    //! 批量关联发票
    handleLinkInvoice() {
      this.$refs.RelatedInvoice.handleOpen()
    },
    // 导出
    handleDownload() {
      let begin_date = ''
      let end_date = ''
      if (this.month.length > 0) {
        begin_date = this.month[0] || ''
        end_date = this.month[1] || ''
      } else {
        begin_date = ''
        end_date = ''
      }
      if (begin_date && end_date) {
        Api.ExportCelebSettlementData({
          begin_date,
          end_date
        }).then(res => {
          if (res.data.res_status_code == 0) {
            window.open(res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        return this.$message({
          type: 'error',
          message: '月份不能为空!'
        })
      }
    },
    // 驳回后查看原因
    handleLookReason() {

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
.flexC{
    display: flex;
    align-items: center;
}
.mt3{
    margin-top:3px;
}
.tc{
    text-align: center;
}
.divlineBlock{
    display: inline-block;
}
.ml20{
    margin-left:20px;
}
.mt5{
    margin-top:5px;
}
.vm{
    vertical-align: middle;
}
.box{
    background: #f2f2f2;
    font-size:12px;
    color:#606266;
    .title{
        height:50px;
        line-height: 50px;
        color:#909399;
        .t1{
            flex:26;
            display: flex;
            .t1f{
                flex:6;
            }
            .t1s{
                flex:15;
                display: flex;
                justify-content: space-between;
                padding:0 20px;
            }
            .t1e{
                flex:6;
            }
        }

        .t2,.t3,.t4,.t5{
            flex:6;
        }
    }
    .package:hover{
        border:1px solid #7f7f7f;
        transition: all .5s;
    }
    .package{
        -webkit-box-shadow:0px 3px 3px #e7e7e7;
        -moz-box-shadow:0px 3px 3px #e7e7e7;
        box-shadow:0px 3px 3px #e7e7e7;
        border:1px solid #eee;
        margin-top:5px;
        &:first-child{
            margin-top:0;
        }
        .ptop{
            height:40px;
            line-height: 40px;
            padding:0 20px;
            display: flex;
            justify-content: space-between;
        }
        .pbom{
            background: #fff;
            display: flex;
            align-items: stretch;
            .c1{
                flex:26;
                .worklog{
                    display: flex;
                    align-items: center;
                    border-bottom:1px solid #eee;
                    &:last-child{
                       border-bottom:none;
                    }
                    .c1f{
                        flex:6;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    .c1s{
                        flex:15;
                        min-height:55px;
                        display: flex;
                        align-items: center;
                        padding:10px 20px;
                        border-left: 1px solid #eee;
                        border-right:1px solid #eee;
                        .goods_left{
                            flex:5;
                            .goodsdistop{
                               .goodsdistopLeft{
                                   padding:2px 8px;
                                   display: inline-block;
                                   background:#f2f2f2;
                                   border-radius:8px;
                                    .image{
                                        width:20px;
                                        height:20px;
                                        vertical-align: middle;
                                    }

                               }
                               .goodsdistopRight{
                                   margin-left:20px;
                                   display: inline-block;
                                   .pubTime{
                                        color:#9a9a9a;
                                    }
                               }
                            }
                            .goodsdisbom{
                                line-height: 18px;
                            }
                        }
                        .goods_right{
                            flex:2;
                            display: flex;
                            justify-content: flex-end;
                            text-align: right;
                        }
                    }
                    .c1e{
                        flex:6;
                        display: flex;
                        align-items: center;
                        justify-content: center;

                    }
                }
            }
            .c2,.c3,.c4,.c5{
                flex:6;
                display: flex;
                align-items: center;
                justify-content: center;
                border-left:1px solid #eee;
                text-align: center;
            }
        }
    }
}
.red94{
    color:#f56c6c;
}
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.payDetail{
    font-size: 12px;
    .payTitle{
        padding:10px 20px;
        display: flex;
        align-items: center;
        background: #f1f1f1;
        justify-content: space-between;
    }
    .payCon{
        display: flex;
        padding:10px 20px;
        line-height: 20px;
        .con1{
            flex:2;
        }
        .con2{
            flex:2;
            text-align: center;
        }
        .con3{
            flex:1;
            text-align: right;
        }
    }
}
</style>
