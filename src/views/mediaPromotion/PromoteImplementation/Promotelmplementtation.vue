<!-- 推广执行计划 -->
<template>
  <div class="allmeadia promotiontation">
    <div class="filter-container">
      <AdvancedSearch ref="advancedSearch" :is-show-more="true" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader">

          <!-- 验收状态 -1：待我验收，10未发布，15已发布，20验收中，30验收完成 @change="handleFilter"-->
          <el-select v-trim v-model="listQuery.check_status" clearable filterable placeholder="验收状态" style="width: 100px;" class="filter-item" @change="handleFilter">
            <el-option v-for="item in acceptanceList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>

          <el-date-picker v-trim :clearable="true" v-model="listQuery.start_time" type="date" placeholder="发布时间起" value-format="yyyy-MM-dd" format="yyyy-MM-dd" class="filter-item" style="width:140px;" />
          <el-date-picker v-trim :clearable="true" v-model="listQuery.end_time" type="date" placeholder="发布时间止" value-format="yyyy-MM-dd" format="yyyy-MM-dd" class="filter-item" style="width:140px;" />
          <el-input v-trim v-model="listQuery.celeb_nickname" placeholder="红人昵称" clearable style="width: 120px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.create_user" placeholder="处理人" clearable style="width: 90px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-model="listQuery.cele_plateform_code" clearable filterable placeholder="推广平台" style="width:150px;" class="filter-item">
            <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" style="width: 150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
          </el-select>
          <el-input v-trim v-model="listQuery.product_name" placeholder="商品名称" clearable class="filter-item" style="width: 150px;" @keyup.enter.native="handleFilter" />
          <el-select v-trim v-if="activeName!='SmallLiveBroad'" v-model="listQuery.cele_work_type" clearable filterable placeholder="推广形式" style="width:150px;" class="filter-item" @keyup.enter.native="handleFilter">
            <el-option v-for="item in worktypeList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </div>
        <div slot="searchButton" class="ml_10">
          <div>
            <el-button v-waves class="filter-item" type="primary" :loading="listLoading" :disabled="listLoading" icon="el-icon-search" @click="handleFilter">搜索</el-button>
            <el-button v-waves :disabled="selectedList.length === 0" class="filter-item" type="primary" icon="el-icon-plus" @click="handleMultipleApplyContract">发起合同申请</el-button>
            <!-- <el-button v-waves v-if="listQuery.check_status === '-1'" :disabled="selectedList.length <= 0" class="filter-item" type="primary" @click="handleBatchComfirm">验收确认</el-button> -->
            <el-button v-waves :disabled="selectedList.length <= 0" class="filter-item" type="primary" @click="handleHandoverWork(selectedList,0)">工作移交</el-button>
            <el-button v-waves v-if="isCanBusinessExport" :loading="businessExportLoading" class="filter-item" type="primary" icon="el-icon-download" @click.native="handleExport(0)">业务报表导出</el-button>
            <el-button v-waves v-if="isCanFinanceExport" class="filter-item" type="primary" icon="el-icon-download" @click.native="handleExport(1)">财务报表导出</el-button>
          </div>
        </div>
        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
            <el-row>
              <el-col :span="12">
                <el-form-item v-if="activeName!='SmallLiveBroad'" label="是否挂链" prop="has_link">
                  <el-select v-trim v-model="listQuery.has_link" clearable filterable placeholder="是否挂链" style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter">
                    <el-option v-for="item in promoteHasLink" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="合作状态" prop="status">
                  <!-- 合作状态 30：待确认，35：执行中，80：完成,70：合作已取消-->
                  <el-select v-trim v-model="listQuery.status" clearable filterable placeholder="合作状态" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in statusList" :key="item.key" :label="item.value" :value="item.key" />
                  </el-select>
                </el-form-item>
                <!-- <el-form-item label="方案名" prop="project_name">
                  <el-input v-trim v-model="listQuery.project_name" placeholder="方案名" clearable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item> -->
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="合同状态" prop="contract_status">
                  <!-- 合同状态 10：未关联，20已关联-->
                  <el-select v-trim v-model="listQuery.contract_status" clearable filterable placeholder="合同状态" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in contractStatusList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="付款主体" prop="biz_customer_id">
                  <el-select v-trim v-model="listQuery.biz_customer_id" clearable filterable placeholder="付款主体" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in celebPromoteUsCompany" :key="item.value_int" :label="item.name" :value="item.value_int" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <!-- <el-form-item label="结算公司" prop="cele_work_type">
                  <el-select v-trim v-model="listQuery.biz_customer_id" clearable filterable placeholder="结算公司" style="width: 100%;" class="filter-item" >
                    <el-option
                      v-for="item in companyList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    />
                  </el-select>
                </el-form-item> -->
                <el-form-item label="推广类型" prop="promote_type">
                  <el-select v-trim v-model="listQuery.promote_type" clearable filterable placeholder="推广类型" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in promoteTypeList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="商品编码" prop="goods_code">
                  <el-input v-trim v-model="listQuery.goods_code" placeholder="商品编码" clearable class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="合作方式" prop="settlement_type">
                  <el-select v-trim v-model="listQuery.settlement_type" clearable filterable placeholder="合作方式" style="width: 100%;" class="filter-item">
                    <el-option v-for="item in celebSettlementTypeList" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="合同编号" prop="contract_no">
                  <el-input v-trim v-model="listQuery.contract_no" placeholder="合同编号" clearable style="width: 100%;" class="filter-item" @keyup.enter.native="handleFilter" />
                </el-form-item>
              </el-col>
            </el-row>
            <!-- <el-row>
              <el-col :span="12">
                <el-form-item label="ROI">
                  <el-input v-trim v-model="listQuery.roi_lower" type="number" clearable filterable placeholder="ROI" style="width: 48%;" class="filter-item" />
                  <span class="separator">-</span>
                  <el-input v-trim v-model="listQuery.roi_upper" type="number" clearable filterable placeholder="ROI" style="width: 48%;" class="filter-item" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="CPE">
                  <el-input v-trim v-model="listQuery.cpe_lower" type="number" clearable filterable placeholder="ROI" style="width: 48%;" class="filter-item" />
                  <span class="separator">-</span>
                  <el-input v-trim v-model="listQuery.cpe_upper" type="number" clearable filterable placeholder="ROI" style="width: 48%;" class="filter-item" />
                </el-form-item>
              </el-col>
            </el-row> -->
            <el-row>
              <el-col :span="12">
                <el-form-item label="销售额">
                  <el-input v-trim v-model="listQuery.sales_amount_lower" type="number" clearable filterable placeholder="销售额" style="width: 46%;" class="filter-item" />
                  <span class="separator">-</span>
                  <el-input v-trim v-model="listQuery.sales_amount_upper" type="number" clearable filterable placeholder="销售额" style="width: 46%;" class="filter-item" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="佣金比例%">
                  <el-input v-trim v-model="listQuery.commission_rate_lower" type="number" clearable filterable placeholder="佣金比例" style="width: 46%;" class="filter-item" />
                  <span class="separator">-</span>
                  <el-input v-trim v-model="listQuery.commission_rate_upper" type="number" clearable filterable placeholder="佣金比例" style="width: 46%;" class="filter-item" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="推广金额">
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.cost_lower" placeholder="推广金额" class="inputNum" style="width: 46%;" clearable filterable />
                  <span class="separator">-</span>
                  <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.cost_upper" placeholder="推广金额" class="inputNum" style="width: 46%;" clearable filterable />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="是否为拆分推广" >
                  <el-select v-trim v-model="listQuery.is_split" clearable filterable placeholder="是否为拆分推广" class="w100 filter-item">
                    <el-option v-for="item in splitList" :key="item. value" :label="item.name" :value="item. value" />
                  </el-select>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 推广执行列表样式重构 -->
    <div class="tableHead">
      <div class="t1">
        <el-checkbox v-trim v-model="checkedAll" style="margin-right:8px;" @change="handleSelectionAll()" />
        <span>红人</span>
      </div>
      <div class="t2">
        <div class="ww plr10">
          <div class="tall">
            <div class="t2l">推广形式/商品/投放日期</div>
            <div class="t2c">处理人</div>
            <!-- <div class="t2c">归属方案/处理人</div> -->
            <div class="t2r">推广金额/佣金/返利</div>
          </div>
          <div class="t2r">销售额</div>
          <div class="t2r">加热费用</div>
          <div class="t2r">ROI</div>
          <div class="t2e">转(藏)/赞/评</div>
          <div class="t2r">CPE</div>
          <div class="t2e">验收状态</div>
        </div>
      </div>
      <div class="t3 plr10 tc">合同状态</div>
      <div class="t4 plr10 tc">合作状态</div>
    </div>
    <!-- 内容 -->
    <div v-loading="listLoading" id="con" ref="redsTable" :style="{height:tableHeight+'px',overflow:'auto'}" class="box">
      <div v-for="a in list" :key="a.package_id" class="package" @contextmenu.prevent="openMenu(a,'',$event)">
        <div class="con1 plr10">
          <el-checkbox v-trim v-model="a.checked" style="margin-right:8px;" @change="handleSelectionChange(a)" />
          <RedHead :is-under-line="true" :celebrity_id="a.celeb_id" :name="a.celeb_nickname" :type="a.celeb_type" :type-name="a.celeb_type_name" :avatar-url="a.celeb_pic" :show-avatar="false" @handleClickTo="handleClickTo" />
        </div>
        <div v-if="a.is_split===1" class="leftcon activeLeft8129">
          <span>拆分</span>
        </div>
        <div class="con2">
          <div v-for="(b,bi) in a.work_list" :key="bi" class="workLog">
            <div v-if="(b.reject_type||b.whether_extended||b.commission_settle_type)" :style="{margin:a.is_split===1?'0 10px 0 -10px':'0 10px 0 0'}" class="flex">
              <div v-if="b.reject_type" class="leftcon activeLeft670">
                <span>驳回</span>
              </div>
              <div v-if="b.whether_extended" class="leftcon activeLeft8129">
                <span>超期</span>
              </div>
              <div v-if="b.commission_settle_type" class="leftcon activeLeft8129">
                <span>佣金待结算</span>
              </div>

            </div>
            <!-- 一般推广 -->
            <div v-if="b.work_type === 0" :class="{generalPromotion:true,colord9:b.whether_extended}">
              <div class="con2l">
                <div class="goodsDisplay">
                  <div>
                    <div class="goodsdistop">
                      <div :class="{canClick:!b.whether_extended,underline:true,colord9:b.whether_extended,bold:b.whether_extended,pointer:b.whether_extended}" @click="handleOpenDetail(b)">{{ b.work_no }}</div>
                      <div class="goodsdistopLeft">
                        <img :src="BASE_CDN_API+b.plateform_icon" class="image" alt="" />
                        <span class="bold vm">{{ b.work_type_name }}—{{ b.promote_type_name }}{{ b.has_link ? '/'+b.has_link : '' }}</span>
                      </div>
                      <div class="goodsdistopRight">
                        <span :class="{pubTime:!b.whether_extended,colord9:b.whether_extended}">{{ b.publish_time }}</span>
                      </div>
                    </div>
                    <div class="goodsdisbom">
                      <span v-for="(c,ic) in b.product" :key="ic">
                        {{ c.goods_name }} <span v-if="ic !== b.product.length - 1">&nbsp;|&nbsp;</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="con2c pd0_10">
                <!-- <div>{{ b.project_name }}</div> -->
                <div>{{ b.create_user }}</div>
              </div>
              <div class="con2r">
                <el-tooltip :disabled="b.settlement_type != 5 || !b.can_watch_cost" class="item" effect="light" placement="top">
                  <div slot="content">
                    <span>平台金额:</span> <span>{{ b.platform_cost>=0&&amountFormat(b.platform_cost) }}</span>
                    <br />
                    <span>广告公司金额:</span> <span>{{ b.contract_cost>=0&&amountFormat(b.contract_cost) }}</span>
                  </div>
                  <div class="fz-l bold red94 pointer">
                    <span v-if="b.can_watch_cost">¥{{ amountFormat(b.cost) }}</span>
                    <span v-else>****</span>
                  </div>
                </el-tooltip>
                <div v-if="b.commission_rate">
                  佣金<span :class="{yellow3c:!b.whether_extended,colord9:b.whether_extended}">{{ rideClac(b.commission_rate,100) }}%</span>
                </div>
                <div v-if="b.rebate">
                  返利<span :class="{yellow3c:!b.whether_extended,colord9:b.whether_extended}">¥{{ amountFormat(b.rebate) }}</span>
                </div>
                <div>
                  {{ b.commission_is_invoice_name }}
                </div>
              </div>
            </div>
            <!-- 直播推广 -->
            <div v-else :class="{livePromotion:true,colord9:b.whether_extended}">
              <div class="livetop">
                <div class="liveInfo">
                  <div :class="{canClick:!b.whether_extended,underline:true,colord9:b.whether_extended,bold:true,pointer:true}" @click="handleOpenDetail(b)">{{ b.work_no }}</div>
                  <div class="infoLeft">
                    <img :src="BASE_CDN_API+b.plateform_icon" class="image" alt="" />
                    <span class="bold vm">{{ b.work_type_name }}</span>
                  </div>
                  <div class="infoMiddle">
                    <span :class="{pubTime:!b.whether_extended,colord9:b.whether_extended}">{{ b.publish_time }}</span>
                  </div>
                  <div class="infoRight">
                    <!-- 直播间信息 -->
                    <LiveRoomInfo :work_id="b.work_id" :whether_extended="b.whether_extended" />
                  </div>
                </div>
                <div class="liveUser pd0_10">
                  <!-- <div>{{ b.project_name }}</div> -->
                  <div>{{ b.create_user }}</div>
                </div>
                <div class="liveCost">
                  <span class="red94 fz-l bold">
                    <span v-if="b.can_watch_cost">¥{{ amountFormat(b.cost) }}</span>
                    <span v-else>****</span>
                  </span>
                  <div>
                    <span class="red94 bold">{{ b.pay_type_name }}</span>
                    <span>{{ b.commission_is_invoice_name }}</span>
                  </div>
                </div>
              </div>

              <div class="liveBom">
                <div v-for="(c,ic) in b.product" :key="ic" class="everyProduce">
                  <div class="e1">
                    <div class="bold">{{ c.goods_name }}</div>
                    <div class="mechanism">{{ c.price_system }}</div>
                  </div>
                  <div class="e2"></div>
                  <div class="e3">
                    <div>
                      <div class="fz-s">
                        佣金<span :class="{yellow3c:!b.whether_extended,colord9:b.whether_extended,bold:true}">{{ Number(rideClac(c.celeb_charges,100)) }}%</span>
                        <span v-if="c.ensure_roi">保ROI：<span :class="{yellow3c:!b.whether_extended,colord9:b.whether_extended,bold:true}">{{ c.ensure_roi }}</span></span>
                        <span v-else>不保ROI</span>
                      </div>
                      <div style="margin-top:3px" class="fz-s">
                        保本数：<span :class="{yellow3c:!b.whether_extended,colord9:b.whether_extended,bold:true}">{{ c.ensure_sale_number }}</span>
                        <span class="red94 bold">{{ c.is_lose_money == 1 ? '纯佣亏本' : '纯佣不亏本' }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </span>
            </div>
            <!-- 销售额 -->
            <div class="tr_br">
              <div v-if="b.alipayamt>=0" :class="{colord9:b.whether_extended}">{{ number_format(b.alipayamt,2) }}</div>
            </div>
            <!-- 加热费用 -->
            <div class="tr_br">
              <el-tooltip class="item" effect="light" content="Top Center 提示文字" placement="top">
                <div slot="content">
                  &nbsp;&nbsp;&nbsp; DOU+: {{ b.heat_cost_dou>=0&&number_format(b.heat_cost_dou,2) }}
                  <br />
                  内容服务: {{ b.heat_cost_content>=0&&number_format(b.heat_cost_content,2) }}
                </div>
                <div v-if="b.heat_cost>=0" class="underline bluepro pointer">{{ number_format(b.heat_cost,2) }}</div>
              </el-tooltip>
            </div>
            <!-- ROI -->
            <div class="tr_br">
              <div v-if="b.roi>=0" :class="{colord9:b.whether_extended}">{{ number_format(b.roi,2,'.','') }}</div>
            </div>
            <!-- 转发(收藏)/点赞/评论 -->
            <div class="tc_br">
              <div :class="{colord9:b.whether_extended}">
                <span v-if="b.share_num>=0">{{ b.share_num }}</span>
                <span v-if="b.digg_num>=0">/{{ b.digg_num }}</span>
                <span v-if="b.comment_num>=0">/{{ b.comment_num }}</span>
              </div>
            </div>
            <!-- CPE -->
            <div class="tr_br">
              <div v-if="b.cpe>=0" :class="{colord9:b.whether_extended}">{{ number_format(b.cpe,4,'.','') }}</div>
            </div>
            <!-- 验收状态 -->
            <div class="acceptStatus">
              <div>
                <p>{{ b.check_status_name }}</p>
                <div v-if="(b.check_status == '25'||b.check_status == '27')" class="canClick cp">
                  <!-- <p v-if="b.show_commission_button == 1" @click="handleConfirmCommissionBtn(b)">确认佣金</p> -->
                  <p v-if="a.status != '70'" @click="handlePromotionAccept(b)">{{ b.check_status=='25'?"业务验收":"财务验收" }}</p>
                </div>
                <div v-else class="canClick cp" @click="handlePromotionAccept(b)">
                  <p v-if="b.check_status == '10' && b.show_publish_confirm==1">确认发布</p>
                  <p v-if="b.check_status == '15'||b.check_status == '23'">发起验收</p>
                  <p v-if="b.check_status == '30'&&a.status != '70'">详情</p>
                </div>
                <p v-if="b.can_splite===1" class="canClick cp" @click="clickSplitWork(b)">拆分</p>
              </div>
            </div>
          </div>
        </div>
        <div class="con3 plr10">
          <!-- 合同状态 -->
          <div>
            <div v-if="a.contract_status == '20'">
              <span v-if="a.contract_no && a.contract_no.includes('VHT')" >{{ a.contract_no }}</span>
              <span v-else style="text-decoration:underline;cursor:pointer;" @click="handleOpenContractPdf(a.contract_url)">{{ a.contract_no }}</span>
              <span class="success_color">已签署</span>
            </div>
            <!-- 如果推广状态执行中35且合同状态为未关联 -->
            <div v-else-if="a.contract_status == '12'">
              <span class="info_color">采买合同待签署</span>
            </div>
            <div v-else-if="a.contract_status == '15'">
              <span class="warning_color">采买合同签署中</span>
            </div>
            <div v-else-if="a.contract_status == '16'">
              <span class="info_color">补充协议待签署</span>
            </div>
            <div v-else-if="a.contract_status == '17'">
              <span style="text-decoration:underline;cursor:pointer;" @click="handleOpenContractPdf(a.contract_url)">{{ a.contract_no }}</span> <span class="warning_color">补充协议签署中</span>
            </div>
            <div v-else-if="a.contract_status == '10'">
              <div>未发起</div>
              <div v-if="a.status !== 70&&a.settlement_type" class="canClick" @click="handleApplyContract(a)">发起申请</div>
            </div>
            <span v-if="a.contract_count!==0" class="canClick" @click="handleApplyContractDetail(a,true)">详情</span>
            <div>
              <span v-if="a.can_change_contractNo===1 || a.can_change_virtualNo===1" class="canClick" @click="handlechangeContractNo(a,true)">合同变更</span>
            </div>
          </div>
        </div>
        <div class="con4 plr10">
          <div>
            <!-- can_cancel 1.取消合作 2. 财务确认 3. 详情 -->
            <div>
              <span>{{ a.show_status }}</span>
            </div>
            <div>
              <span v-if="a.can_cancel == 1" class="canClick" @click="handleSimpleCencel(a, 'create')">取消合作</span>
              <span v-if="a.can_cancel == 2" class="canClick" @click="handleSimpleCencel(a, 'check')">取消确认</span>
              <span v-if="a.can_cancel == 3" class="canClick" @click="handleSimpleCencel(a, 'detail')">详情</span>
            </div>
          </div>
        </div>
      </div>
    </div>
    <pagination v-show="total>0" :total="total" :page.sync="listQuery.page_no" :limit.sync="listQuery.page_size" @pagination="getList" />
    <Contextmenu ref="menu" :offset-y="60">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.can_edit_publish_time && checkPermissionByMeta('edit_publish_time',this.$route.meta.page_functions) == '9'" size="mini" icon="el-icon-date" @click.native="handleEditPublishTime(activeTableRow)">
          <span>{{ activeTableRow.work_type===0?'修改预计推广日期':'修改预计直播日期' }}</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_edit" size="mini" icon="el-icon-edit-outline" @click.native="handleToEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="!activeTableRow.is_it_transferable" size="mini" icon="el-icon-user" @click.native="handleHandoverWork(activeTableRow,1)">
          <span>工作移交</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleSimpleLog(activeTableRow)">
          <span>审批记录</span>
        </el-dropdown-item>
        <!-- 操作日志 -->
        <!-- <el-dropdown-item size="mini" icon="el-icon-document">
                    <Log title='操作日志' showType="text" type="celeb_promote_work_tbl" :id="workIdstr" :height="500" />
                </el-dropdown-item> -->
      </div>
    </Contextmenu>
    <HeaderContextmenu ref="headerMenu" :offset-y="70" :method="field_conf.function_method" @refresh="getList" />
    <!-- 取消合作 -->
    <!-- <CencelCoop
      ref="CencelCoop"
      @handleEmitList="handleEmitList"
      :arrList="arrList"
      :height="height"
    ></CencelCoop> -->
    <!-- 取消合作新 -->
    <ApplyCancelCooperation ref="ApplyCancelCooperation" :can_cancel="can_cancel" :cancel-type="cancelType" :package_ids="package_ids" @getList="getList" />
    <!-- 关联合同 -->
    <AssocContract ref="AssocContract" :hr_ids="hr_ids" :package_ids="package_ids" :contract-elink-flag="contractELinkFlag" @handleEmitList="handleEmitList" />
    <!-- 一般推广验收 -->
    <PromotionAccept ref="PromotionAccept" :flag-detail="flagDetail" :accept-obj="acceptObj" @handleEmitList="handleEmitList" />
    <!-- 直播推广验收 -->
    <LiveAccept ref="LiveAccept" :flag-detail="flagDetail" :accept-obj="acceptObj" @handleEmitList="handleEmitList" />
    <!-- 操作日志 -->
    <OperationLog ref="OperationLog" :package_id="package_id" />
    <!-- 编辑一般推广 推广执行进入显示红色提示-->
    <GeneralEditCooper
      ref="GeneralEditCooper"
      :is-show-tip="1"
      :package_id="activeTableRow.package_id"
      :celeb_nickname="activeTableRow.celeb_nickname"
      @handleUpdateList="handleUpdateList" />
    <!-- 编辑直播推广 推广执行进入显示红色提示-->
    <LiveEditCooper ref="LiveEditCooper" :is-show-tip="1" :package_id="activeTableRow.package_id" :celeb_nickname="activeTableRow.celeb_nickname" @handleUpdateList="handleUpdateList" />
    <!-- 发起合同申请 -->
    <ApplyContract ref="ApplyContract" :action-type="actionType" :package_ids="package_ids" @getList="getList" />
    <!-- 发起合同申请详情 -->
    <ApplyContractDetail ref="ApplyContractDetail" :package_ids="package_ids" @getList="getList" />
    <EditPublishTime ref="EditPublishTime" :work_type="activeTableRow.work_type" :work_list="activeTableRow.work_list" @handleUpdateList="handleUpdateList" />
    <!-- <el-dialog :close-on-click-modal="false" :append-to-body="true" :visible.sync="dialogVisible" title="选择日期" width="360px">
      <el-date-picker v-trim :clearable="false" v-model="export_date" type="daterange" style="width:100%;vertical-align: middle;" value-format="yyyy-MM-dd" range-separator="-" start-placeholder="开始日期" end-placeholder="结束日期" />
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取 消</el-button>
        <el-button :loading="exportLoading" type="primary" @click="handleChooseExportDate">确 定</el-button>
      </span>
    </el-dialog> -->
    <HandoverWork ref="HandoverWork" :package_ids="package_ids" :create_user_ids="create_user_ids" @handoverSuccess="handoverSuccess" />
    <!-- 红人合作信息 -->
    <CelebrityCooperationList ref="CelebrityCooperationList" :celeb_id="celebrity_id" />
    <!-- 变更合同号 -->
    <el-dialog :visible.sync="dialogVisibleContractNo" :append-to-body="true" :close-on-click-modal="false" :title="contractNotitle" width="500px">
      <el-form ref="noRuleForm" :rules="noRules" :model="noFormdata" label-position="right" label-width="80px" >
        <el-col>
          <el-form-item label="合同号" prop="contract_no">
            <el-input v-trim v-model="noFormdata.contract_no" placeholder="合同号" style="width: 100%;"/>
          </el-form-item>
        </el-col>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisibleContractNo = false">取消</el-button>
        <el-button :loading="submitBtnLoading" type="primary" @click="handleSubmitContractNo">确认</el-button>
      </div>
    </el-dialog>
    <!-- 下载报表 -->
    <el-dialog :visible.sync="financeExportVisble" :append-to-body="true" :close-on-click-modal="false" title="下载报表" width="450px">
      <el-form ref="formdata" :rules="rules" :model="formdata" label-position="right" label-width="80px" >

        <el-form-item label="费用类型" prop="type">
          <el-select v-model="formdata.type" :disabled="!financeExportType" filterable style="width:88%" placeholder="选择费用类型">
            <el-option v-for="item in baseInfo.celeb_promote_finance_report_type" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>
        </el-form-item>
        <el-form-item label="时间" required>
          <el-col :span="11">
            <el-form-item prop="begin_date">
              <el-date-picker :clearable="true" v-model="formdata.begin_date" type="date" placeholder="开始时间" value-format="yyyy-MM-dd" format="yyyy-MM-dd" class="filter-item" style="width:140px;" />
            </el-form-item>
          </el-col>
          <el-col :span="11">
            <el-form-item prop="end_date">
              <el-date-picker :clearable="true" :picker-options="pickerOptions" v-model="formdata.end_date" type="date" placeholder="结束时间" value-format="yyyy-MM-dd" format="yyyy-MM-dd" class="filter-item" style="width:140px;" />
            </el-form-item>
          </el-col>
        </el-form-item>

      </el-form>
      <div v-if="financeExportType" class="content">
        <i class="el-icon-warning" type="warning"></i>
        <div>
          <span>费用类型为推广费，时间维度为发布时间</span>
          <span>费用类型为佣金，时间维度为佣金确认时间</span>
        </div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closedHandle">取消</el-button>
        <el-button :loading="exportLoading" type="primary" @click="handleSubmitExport">确认</el-button>
      </div>
    </el-dialog>
  </div>

</template>
<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promoteImplementation'
import { GetBaseDataByCodetype, GetBaseDataInt } from '@/api/common'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import { parseTime, amountFormat, rideClac, number_format } from '@/utils/index'
import Contextmenu from '@/components/Contextmenu'
import HeaderContextmenu from '@/components/HeaderContextmenu'
import RedHead from '../components/RedHead'
import CencelCoop from './CencelCoop' // 取消合作
import AssocContract from './AssocContract' // 关联合同
import OperationLog from '../components/OperationLog' // 操作日志
import PromotionAccept from './PromotionAccept' // 一般推广验收
import LiveAccept from './LiveAccept' // 直播推广验收
import EditPublishTime from '../components/EditPublishTime' // 修改预计预计推广/直播日期
import LiveRoomInfo from '../components/LiveRoomInfo' // 直播间信息
import GeneralEditCooper from '../components/GeneralEditCooper' // 编辑合作
import LiveEditCooper from '../components/LiveEditCooper' // 编辑直播推广
import AdvancedSearch from '@/components/AdvancedSearch'
import ApplyContract from './ApplyContract'
import ApplyContractDetail from './ApplyContractDetail'
import ApplyCancelCooperation from './ApplyCancelCooperation'
import HandoverWork from '../components/HandoverWork'
import Log from '@/components/Log' // 操作日志
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import CelebrityCooperationList from '../PromotionSchemeList/CelebrityCooperationList'
import { CheckContractNo } from '@/api/media'// 校验合同号
import { exportBlob } from '@/utils/index'
export default {
  name: 'Promotelmplementtation',
  directives: { waves },
  components: {
    Pagination,
    Contextmenu,
    HeaderContextmenu,
    RedHead,
    CencelCoop,
    OperationLog,
    AssocContract,
    PromotionAccept,
    LiveAccept,
    EditPublishTime,
    LiveRoomInfo,
    GeneralEditCooper,
    LiveEditCooper,
    Log,
    AdvancedSearch,
    ApplyContract,
    ApplyContractDetail,
    ApplyCancelCooperation,
    HandoverWork,
    CelebrityCooperationList
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    },
    activeName: {
      type: String,
      default: ''
    }
  },
  data() {
    var validatecontract = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入合同号'))
      } else {
        CheckContractNo({ contract_no: value }).then(response => {
          if (response.data.res_status_code === '0') {
            callback()
          } else {
            callback(new Error(response.data.res_message))
          }
        })
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      promoteTypeList: [], // 推广类型
      contractStatusList: [], // 合同状态
      acceptanceList: [], // 验收状态
      statusList: [], // 状态
      companyList: [],
      platformList: [], // 平台
      worktypeList: [], // 形式
      activeTableRow: {},
      listLoading: false,
      summary: false,
      summaryHeight: 0,
      total: 0,
      sum_data: 0,
      field_conf: {},
      selectedList: [],
      package_ids: '',
      listQuery: {
        page_size: 50,
        page_no: 1,
        type: 2,
        celeb_nickname: '',
        create_user: '',
        work_no: '',
        project_name: '',
        product_name: '',
        contract_no: '',
        start_time: parseTime(new Date(), '{y}-{m}-{d}'),
        end_time: parseTime(new Date(), '{y}-{m}-{d}'),
        cele_plateform_code: '',
        cele_work_type: '',
        goods_code: '',
        promote_type: '',
        is_xzb: 0
      },
      // time1: [],
      brandList: [], // 品牌list
      list: [],
      arrList: [], // 传入右侧抽屉的值
      baseCDNUrl: process.env.BASE_CDN_API,
      package_id: undefined, // 操作记录传入包id
      flag1: false, // 是否可以批量取消合作
      flag2: false, // 是否可以批量关联合同
      flag3: false, // 是否可以批量关联合同
      flag4: false, // 是否可以批量关联合同
      acceptObj: {}, // 验收的对象
      baseInfo: {},
      flagDetail: false, // 推广验收，看是否是详情点击的
      export_date: [], // 导出日期
      month: '',
      hr_ids: '', // 红人ids
      contractELinkFlag: false, // 关联合同还是编辑合同
      actionType: 'create',
      cancelType: 'create',
      checkedAll: false,
      can_cancel: null,
      dialogVisible: false,
      dialogVisibleContractNo: false,
      financeExportVisble: false,
      financeExportType: null,
      exportLoading: false,
      exportType: null, // 0导出商品花费 1导出品牌花费
      celebPromoteUsCompany: [], // 付款主体
      celebSettlementTypeList: [], // 合作方式
      splitList: [], // 是否是拆分推广
      promoteHasLink: [], // 是否挂链
      canHandoverWork: false, // 是否可以点击工作移交
      create_user_ids: '',
      commonListMarkScrollToTop: 0,
      celebrity_id: '',
      is_xzb: 0,
      isCanBusinessExport:
        checkPermissionByMeta(
          'can_business_export',
          this.$route.meta.page_functions
        ) === '9',
      isCanFinanceExport:
        checkPermissionByMeta(
          'can_finance_export',
          this.$route.meta.page_functions
        ) === '9',
      businessExportLoading: false, // 业务报表导出按钮禁用
      noFormdata: {},
      formdata: {
        end_date: '',
        begin_date: '',
        type: ''
      },
      submitBtnLoading: false,
      contractNotitle: '',
      noRules: {
        contract_no: [
          { required: true, validator: validatecontract, trigger: 'blur' }
        ]
      },
      pickerOptions: {
        disabledDate: time => {
          const beginDateVal = this.formdata.begin_date
          if (beginDateVal) {
            return time.getTime() < new Date(beginDateVal).getTime() - 86400000
          }
        }
      },
      rules: {
        type: [
          { required: true, message: '请选择费用类型', trigger: 'change' }
        ],
        begin_date: [
          { required: true, message: '请选择开始时间', trigger: 'change' }
        ],
        end_date: [
          { required: true, message: '请选择结束时间', trigger: 'change' }
        ]
      },
      tableHeight: 0 // 初始高度
    }
  },
  watch: {
    $route(newVal, oldVal) {
      this.setScrollToTop()
    },
    activeName: {
      handler: function(newVal, oldVal) {
        if (newVal) {
          if (newVal !== oldVal) {
            this.$set(this, 'listQuery', {})
            this.$set(this, 'total', 0)
          }
          newVal === 'SmallLiveBroad'
            ? this.$set(this.listQuery, 'is_xzb', 1)
            : this.$set(this.listQuery, 'is_xzb', 0)
          const is_xzb = newVal === 'SmallLiveBroad' ? 1 : 0
          this.$set(this, 'is_xzb', is_xzb)
          this.getCurrentUserDispose()
        }
      },
      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.getInfo()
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
      this.$refs.redsTable.addEventListener(
        'scroll',
        this.commonListScrollToTop11
      )
      this.$nextTick(() => {
        this.resizeTable()
      })
      // 监听窗口调整大小事件
      window.addEventListener('resize', this.resizeTable)
    }
  },
  // 离开缓存组件时监听滚动事件
  deactivated() {
    if (this.$refs.redsTable) {
      this.$refs.redsTable.removeEventListener(
        'scroll',
        this.commonListScrollToTop11
      )
      // 移除窗口调整大小事件监听
      window.removeEventListener('resize', this.resizeTable)
    }
  },
  methods: {
    rideClac,
    parseTime,
    amountFormat,
    number_format,
    exportBlob,
    checkPermissionByMeta,
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const offsetTop = this.$refs.redsTable.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 60
    },

    getDay(day) {
      var today = new Date()
      var targetday_milliseconds = today.getTime() + 1000 * 60 * 60 * 24 * day
      today.setTime(targetday_milliseconds)
      var tYear = today.getFullYear()
      var tMonth = today.getMonth()
      var tDate = today.getDate()
      tMonth = this.doHandleMonth(tMonth + 1)
      tDate = this.doHandleMonth(tDate)
      return tYear + '-' + tMonth + '-' + tDate
    },
    doHandleMonth(month) {
      var m = month
      if (month.toString().length == 1) {
        m = '0' + month
      }
      return m
    },
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.celeb_nickname = '' // 红人昵称
      this.listQuery.create_user = '' // 处理人
      this.listQuery.project_name = '' // 方案名
      this.listQuery.brand_name = '' // 品牌名
      this.listQuery.product_name = '' // 商品名
      this.listQuery.contract_no = '' // 合同编号
      this.listQuery.work_no = '' // 推广号
    },
    // 搜索
    handleFilter() {
      this.listQuery.page_no = 1
      this.getList()
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'quantity', '')
      this.$set(this.listQuery, 'sales_amount_lower', '')
      this.$set(this.listQuery, 'sales_amount_upper', '')
      this.$set(this.listQuery, 'commission_rate_lower', '')
      this.$set(this.listQuery, 'commission_rate_upper', '')
      this.$set(this.listQuery, 'cost_lower', undefined)
      this.$set(this.listQuery, 'cost_upper', undefined)
      this.handleFilter()
    },
    // 编辑保存
    handleUpdateList() {
      this.getList()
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
    async getInfo() {
      // 默认获取处理人的信息
      /* await Api.GetCurrentUserWithRole().then((res) => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          if (data.should_set) {
            this.listQuery.type = 2
            this.$set(this.listQuery, 'create_user', data.user_name)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }) */
      // 状态的请求
      Api.GetCelebPromoteStatus({
        typeId: 32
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

      GetBaseDataInt({ codetypes: 'celeb_promote_finance_report_type' }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 结算公司
      // Api.GetCelebArchiveCompany().then(res => {
      //   if (res.data.res_status_code == 0) {
      //     this.companyList = res.data.res_content.company_list
      //   } else {
      //     this.$message({
      //       type: 'error',
      //       message: res.data.res_message
      //     })
      //   }
      // })
      // 品牌
      GetAllCelebPromoteBrand().then((response) => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.handleCommonReauest('cele_plateform_code', 'platformList') // 平台
      this.handleCommonReauest('cele_work_type', 'worktypeList') // 形式
      this.handleCommonReauest(
        'celeb_promote_contract_status',
        'contractStatusList'
      ) // 合同状态
      this.handleCommonReauest(
        'celeb_promote_check_status_implementation',
        'acceptanceList'
      ) // 验收状态
      this.handleCommonReauest('promote_type', 'promoteTypeList') // 推广类型
      this.handleCommonReauest(
        'celeb_promote_us_company',
        'celebPromoteUsCompany'
      ) // 付款主体
      this.handleCommonReauest(
        'celeb_settlement_type',
        'celebSettlementTypeList'
      ) // 合作方式
      this.handleCommonReauest('promote_has_link_search', 'promoteHasLink') // 是否挂链
      this.handleCommonReauest('celeb_promote_is_split', 'splitList') // 是否为拆分推广
      // this.getList()
    },
    getList() {
      /* if (this.time1 && this.time1.length > 0) {
        this.listQuery.start_time = this.time1[0]
        this.listQuery.end_time = this.time1[1]
      } else {
        this.listQuery.start_time = ''
        this.listQuery.end_time = ''
      } */
      this.$set(this, 'list', [])

      this.listLoading = true
      document.getElementById('con').scrollTop = 0
      Api.GetExecuteListV2(this.listQuery).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const data_list = res.data.res_content.data_list
          const total = res.data.res_content.total_count
          this.flag1 = false
          this.flag2 = false
          this.selectedList = []
          this.checkedAll = false
          data_list.forEach((item) => {
            item.checked = false
          })
          setTimeout(() => {
            this.$set(this, 'list', JSON.parse(JSON.stringify(data_list)))
            this.$set(this, 'total', total)
          }, 300)
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 批量发起合同申请
    async handleMultipleApplyContract() {
      this.flag2 = this.selectedList.every(
        (item) => item.contract_status == '10'
      )
      if (!this.flag2) {
        return this.$message({
          type: 'error',
          message: '请选择【未发起】合同状态的推广。'
        })
      }
      // 批量关联合同,合作方式相同
      this.flag3 = this.selectedList.every(
        (item) => item.settlement_type == this.selectedList[0].settlement_type
      )
      if (!this.flag3) {
        return this.$message({
          type: 'error',
          message: '没有合作方式或合作方式不同，请重新选择'
        })
      }
      // 批量关联合同,付款主体相同
      this.flag4 = this.selectedList.every(
        (item) => item.biz_customer_id == this.selectedList[0].biz_customer_id
      )
      if (!this.flag4) {
        return this.$message({
          type: 'error',
          message: '付款主体不同，请重新选择'
        })
      }
      this.actionType = 'create'
      const packageList = []
      this.selectedList.forEach((item) => {
        packageList.push(item.package_id)
      })
      this.package_ids = packageList.join(',')
      await this.$nextTick()
      this.$refs['ApplyContract'].handleOpen()
    },
    // 单条发起合同申请
    async handleApplyContract(record) {
      this.actionType = 'create'
      this.package_ids = record.package_id + ''
      await this.$nextTick()
      this.$refs['ApplyContract'].handleOpen()
    },
    // 发起合同详情
    async handleApplyContractDetail(record) {
      this.package_ids = record.package_id + ''
      await this.$nextTick()
      this.$refs['ApplyContractDetail'].handleOpen()
    },
    // 2022-09-16 取消确认佣金功能，产品陈中晟
    /* handleConfirmCommissionBtn(row) {
      const commission_time =
        row.publish_time.substring(0, 4) + row.publish_time.substring(4, 7)
      const work_no = row.work_no
      this.$router.push({
        name: 'promoteImplementation',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'RefundConfirm',
          commission_time: commission_time,
          work_no: work_no
        }
      })
    }, */
    // 变更合同号
    handlechangeContractNo(obj) {
      if (obj.can_change_virtualNo) {
        this.contractNotitle = '机构合作合同变更'
      } else {
        this.contractNotitle = '全款预付直播合同变更'
      }
      this.noFormdata.settlement_type = obj.settlement_type
      this.package_id = obj.package_id // 包id
      this.dialogVisibleContractNo = true
      const noRuleForm = this.$refs['noRuleForm']
      this.$set(this.noFormdata, 'contract_no', '')
      this.$nextTick(() => {
        noRuleForm && noRuleForm.clearValidate() // 清除验证
      })
    },
    // 保存合同号
    handleSubmitContractNo() {
      this.$refs['noRuleForm'].validate(valid => {
        if (valid) {
          this.submitBtnLoading = true
          Api.ChangeContractNo({
            id: this.package_id,
            contract_no: this.noFormdata.contract_no,
            settlement_type: this.noFormdata.settlement_type
          }).then((res) => {
            this.submitBtnLoading = false
            if (res.data.res_status_code === '0') {
              this.dialogVisibleContractNo = false
              this.getList()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    // 打开合同
    handleOpenContractPdf(str) {
      window.open(this.baseCDNUrl + str)
    },
    // 返回刷新页面
    handleEmitList() {
      this.getList()
    },
    // 全选
    handleSelectionAll() {
      this.selectedList = []
      this.list.forEach((item) => {
        this.$set(item, 'checked', this.checkedAll)
        if (this.checkedAll) {
          this.selectedList.push(item)
        } else {
          this.selectedList = []
        }
      })
    },
    // 多选操作
    handleSelectionChange(record) {
      this.selectedList = []
      this.list.forEach((item) => {
        if (item.checked) {
          this.selectedList.push(item)
        }
      })
      // 所有推广状态为执行中才能批量取消合作
      this.flag1 = this.selectedList.every((item) => item.status == '35')
      // 批量关联合同,合同状态为10
      this.flag2 = this.selectedList.every(
        (item) => item.contract_status == '10'
      )
      // 批量关联合同,合作方式相同
      this.flag3 = this.selectedList.every(
        (item) => item.settlement_type == this.list[0].settlement_type
      )
      // 批量关联合同,付款主体相同
      this.flag4 = this.selectedList.every(
        (item) => item.biz_customer_id == this.list[0].biz_customer_id
      )
    },
    //! 单个取消合作
    handleSimpleCencel(record, cancelType) {
      this.can_cancel = record.can_cancel
      this.cancelType = cancelType
      this.package_ids = record.package_id + ''
      this.$nextTick(() => {
        this.$refs.ApplyCancelCooperation.handleOpen()
      })
    },
    // 批量取消合作
    handleCencelCoop() {
      this.arrList = this.selectedList
      this.$nextTick(() => {
        this.$refs.CencelCoop.handleOpen()
      })
    },
    // 批量验收确认
    handleBatchComfirm() {
      // 批量验收确认,获取所有得勾选验收状态所有得记录id
      let work_ids = ''
      const arr = []
      this.selectedList.forEach((item) => {
        item.work_list.forEach((a) => {
          arr.push(a.work_id)
        })
      })
      work_ids = arr.join(',')
      Api.BatchCheck({
        work_ids
      }).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '验收成功！'
          })
          this.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 批量关联合同
    handleAssociated() {
      this.contractELinkFlag = false
      // 批量处理
      const packageList = []
      const hridList = []
      this.selectedList.forEach((item) => {
        packageList.push(item.package_id)
        hridList.push(item.celeb_id)
      })
      this.package_ids = packageList.join(',')
      this.hr_ids = hridList.join(',')
      this.$nextTick(() => {
        this.$refs.AssocContract.handleOpen()
      })
    },

    //! 单个关联合同
    handleSimpleAssociated(obj, flag) {
      this.contractELinkFlag = flag
      this.package_ids = obj.package_id // 包id
      this.hr_ids = obj.celeb_id // 红人id
      this.$nextTick(() => {
        this.$refs.AssocContract.handleOpen()
      })
    },
    //! 单个推广验收按钮
    handlePromotionAccept(obj, flag) {
      // 推广验收只有单个
      this.acceptObj = obj
      this.$set(this.acceptObj, 'type', 'promotelmplementtation')
      this.$nextTick(() => {
        this.flagDetail = false
        if (flag) {
          this.flagDetail = true
        }
        // 一般推广验收
        if (obj.work_type === 0) {
          this.$refs.PromotionAccept.handleOpen()
        } else {
          this.$refs.LiveAccept.handleOpen()
        }
      })
    },
    clickSplitWork(obj) {
      this.$confirm(`确定要把推广从打包合作中拆分出来吗？`, '推广拆分确认', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        customClass: 'confirmCls',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            Api.SplitWorkToNewPackage({
              id: obj.work_id
            }).then((res) => {
              done()
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '拆分成功！'
                })
                this.getList()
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
      }).catch(() => {})
    },
    // 审核记录
    handleSimpleLog(obj) {
      this.package_id = obj.package_id
      this.$nextTick(() => {
        this.$refs.OperationLog.handleOpen()
      })
    },
    // 修改预计发布时间
    handleEditPublishTime(obj) {
      this.$refs.EditPublishTime.handleOpen()
    },
    openMenu(row, column, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },
    // 导出
    handleExport(type) {
      this.financeExportVisble = true
      this.financeExportType = type
      this.formdata.type = type ? null : 0
      this.formdata.end_date = null
      this.formdata.begin_date = null
    },
    // 导出
    handleSubmitExport() {
      this.$refs['formdata'].validate(valid => {
        if (valid) {
          const date_param = {
            ...this.formdata,
            is_xzb: this.is_xzb
          }
          this.$set(date_param, 'is_xzb', this.is_xzb)
          this.exportLoading = true
          Api[this.financeExportType ? 'ExportList' : 'ExportCelebData']({
            ...date_param
          }).then((res) => {
            if (+res.data.res_status_code === 0) {
              window.open(res.data.res_content)
            } else {
              this.exportBlob(res)
            }
          }).finally(() => {
            this.closedHandle()
          })
        }
      })
    },
    // 取消
    closedHandle() {
      this.financeExportVisble = false
      this.exportLoading = false
      this.$refs['formdata'].resetFields()
    },
    // 财务报表导出
    handleFinanceExport() {
      this.financeExportVisble = true
    },
    // 一般推广编辑和直播推广编辑
    handleToEdit(obj) {
      if (obj.work_type === 0) {
        this.$nextTick(() => {
          this.$refs.GeneralEditCooper.handleOpen()
        })
      } else {
        this.$nextTick(() => {
          this.$refs.LiveEditCooper.handleOpen()
        })
      }
    },
    // 推广详情
    handleOpenDetail(obj) {
      let toPath = ''
      if (obj.work_type === 0) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
      this.$router.push({
        path: toPath,
        query: {
          work_no: obj.work_no,
          backUrl: 'promoteImplementation',
          parent_t: this.$route.query.t,
          t: +new Date()
        }
      })
    },
    // 工作移交
    handleHandoverWork(obj, type) {
      // type 0批量 1右键
      if (!type) {
        this.canHandoverWork = this.selectedList.every(
          (item) => item.is_it_transferable
        )
        if (!this.selectedList.every((item) => +item.check_status != 30)) {
          return this.$message({
            type: 'error',
            message: '此单据已验收完成，不允许进行工作移交'
          })
        }
        if (!this.canHandoverWork) {
          return this.$message({
            type: 'error',
            message: '无此权限'
          })
        }
        const packageList = []
        const createUserList = []
        this.selectedList.forEach((item) => {
          packageList.push(item.package_id)
          createUserList.push(item.create_user_id)
        })
        this.package_ids = packageList.join(',')
        this.create_user_ids = [...new Set(createUserList)].join(',')
      } else {
        if (obj.check_status == 30) {
          return this.$message({
            type: 'error',
            message: '此单据已验收完成，不允许进行工作移交'
          })
        }
        this.package_ids = obj.package_id + ''
        this.create_user_ids = obj.create_user_id + ''
      }
      this.$refs.HandoverWork.handleOpen()
    },
    handoverSuccess() {
      this.getList()
    },
    // 待我处理 清空发布时间；否则默认前30天
    getCurrentUserDispose() {
      Api.GetCurrentUserDispose({ is_xzb: this.is_xzb }).then((res) => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.should_set) {
            this.$set(this.listQuery, 'check_status', '-1')
            this.$set(this.listQuery, 'start_time', undefined)
            this.$set(this.listQuery, 'end_time', undefined)
          } else {
            this.$set(this.listQuery, 'check_status', '')
            this.$set(this.listQuery, 'start_time', this.getDay(-30))
            this.$set(
              this.listQuery,
              'end_time',
              parseTime(new Date(), '{y}-{m}-{d}')
            )
          }
          this.$set(this.listQuery, 'page_no', 1)
          this.$set(this.listQuery, 'page_size', 50)
          this.getList()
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
    commonListScrollToTop11() {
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
    },
    handleClickTo(obj) {
      this.celebrity_id = obj.celebrity_id
      this.nick_name = obj.nick_name
      this.$refs.CelebrityCooperationList.handleOpen()
    }
  }
}
</script>
<style lang="scss" scoped>
.flex{
  display: flex;
}
.promotiontation {
  padding-top: 10px;
}
.mr-10 {
  margin-right: 10px;
}
.canClick {
  color: #6e8af9;
  cursor: pointer;
  font-weight: 700;
}
.yellow3c {
  color: #e6a23c;
}
.red94 {
  color: #f56c6c;
}
.plr10 {
  padding: 0 10px;
}
.ptb10 {
  padding: 10px 0;
}
.tc {
  text-align: center;
}
.tableHead {
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 700;
  color: #606266;
  height: 50px;
  line-height: 50px;
  background: #f2f2f2;
  padding-left: 17px;
  .t1 {
    flex: 1;
  }
  .t2 {
    flex: 13;
    border-left: 1px solid #f2f2f2;
    .ww {
      display: flex;
    }
    .tall {
      flex: 5;
      display: flex;
      margin-left: 30px;
      .t2l {
        flex: 3;
      }
      .t2c {
        // flex: 1;
        text-align: right;
      }
      .t2r {
        flex: 2;
        text-align: right;
        padding-right: 10px;
      }
    }

    .t2e {
      flex: 1;
      text-align: center;
    }
    .t2r {
      flex: 1;
      text-align: right;
      padding-right: 10px;
    }
  }
  .t3 {
    border-left: 1px solid #f2f2f2;
    flex: 1;
  }
  .t4 {
    border-left: 1px solid #f2f2f2;
    flex: 1;
  }
}
.box {
  font-size: 12px;
  color: #606266;
  .package:hover {
    border: 1px solid #7f7f7f;
    transition: all 0.5s;
  }
  .package {
    display: flex;
    align-items: stretch;
    margin-top: 5px;
    -webkit-box-shadow: 0px 3px 3px #e7e7e7;
    -moz-box-shadow: 0px 3px 3px #e7e7e7;
    box-shadow: 0px 3px 3px #e7e7e7;
    border: 1px solid #eee;
    &:first-child {
      margin: 0;
    }
    .activeLeft670 {
      background: #67a0eb;
    }
    .activeLeft8129 {
      background: #b81c29;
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
    .con1 {
      flex: 1;
      display: flex;
      align-items: center;
    }
    .con2 {
      flex: 13;
      border-left: 1px solid #eee;
      .workLog {
        // 一般推广
        padding: 0 10px;
        border-bottom: 1px solid #eee;
        &:last-child {
          border-bottom: none;
        }
        display: flex;
        // align-items: center;
        .generalPromotion {
          padding-right: 10px;
          border-right: 1px solid #eee;
          min-height: 70px;
          flex: 5;
          display: flex;
          align-items: center;
          .con2l {
            flex: 3;
            .goodsDisplay {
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
          }
          .con2c {
            // flex: 1;
            text-align: right;
          }
          .con2r {
            flex: 2;
            text-align: right;
          }
        }
        //直播推广
        .livePromotion {
          padding-right: 10px;
          border-right: 1px solid #eee;
          flex: 5;
          // 直播上
          .livetop {
            display: flex;
            align-items: center;
            height: 60px;
            .liveInfo {
              flex: 3;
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
            .liveUser {
              // flex: 1;
              text-align: right;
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
                flex: 2;
                .mechanism {
                  margin-top: 3px;
                }
              }
              .e2 {
                flex: 1;
              }
              .e3 {
                flex: 1;
                display: flex;
                justify-content: flex-end;
                text-align: right;
              }
            }
          }
        }
        // 验收状态
        .acceptStatus {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          p {
            margin: 0;
          }
        }
        .tc_br {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          border-right: 1px solid #eee;
          // min-height: 70px;
        }
        .tr_br {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: end;
          text-align: right;
          border-right: 1px solid #eee;
          // min-height: 70px;
          padding-right: 10px;
        }
      }
    }
    .con3 {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border-left: 1px solid #eee;
      text-align: center;
    }
    .con4 {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      border-left: 1px solid #eee;
      text-align: center;
    }
  }
}
.info_color {
  color: #909399;
}
.dange_color {
  color: #f56c6c;
}
.warning_color {
  color: #e6a23c;
}
.success_color {
  color: #67c23a;
}
.content {
  margin-top: -15px;
    margin-left: 50px;
    div {
      display: flex;
    flex-direction: column;
    margin-left: 30px;
    margin-top: -15px;
    }
}
.filter-container
  .filter-item
  /deep/
  .el-button-group
  > .el-button:not(:last-child) {
  padding-bottom: 8px;
}
</style>
