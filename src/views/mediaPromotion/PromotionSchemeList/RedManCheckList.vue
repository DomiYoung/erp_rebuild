<template>
  <!-- // 按红人审核 todo 克帅 -->
  <div class="allmeadia">
    <div class="filter-container  redManCheck">
      <AdvancedSearch ref="advancedSearch" :is-show-more="true" class="filter-item" @clearQuery="clearQuery">
        <div slot="searchHeader" class="promotion-date">
          <el-select v-trim v-model="listQuery.approve_status" clearable filterable placeholder="审批状态" style="width: 130px;" class="filter-item">
            <el-option v-for="item in statusList" :key="item.key" :label="item.value" :value="item.key" />
          </el-select>
          <el-select v-trim v-model="listQuery.cele_plateform_code" clearable filterable placeholder="推广平台" class="wth_100 filter-item">
            <el-option v-for="item in platformList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
          <el-select v-trim v-model="listQuery.brand_code" clearable filterable placeholder="品牌" class="wth_150 filter-item">
            <el-option v-for="item in brandList" :key="item.brand_code" :label="item.brand_name" :value="item.brand_code" />
          </el-select>
          <el-input v-trim v-model="listQuery.product_name" clearable placeholder="商品" class="wth_150 filter-item" @keyup.enter.native="handleFilter" />
          <el-date-picker v-model="listQuery.start_time" value-format="yyyy-MM-dd" type="date" placeholder="推广日期起" class="promotion-date filter-item"/>
          <el-date-picker v-model="listQuery.end_time" value-format="yyyy-MM-dd" type="date" placeholder="推广日期止" class="promotion-date filter-item"/>
          <el-input v-trim v-model="listQuery.create_user" placeholder="处理人" clearable class="wth_100 filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.celeb_nickname" placeholder="红人名" clearable class="wth_100 filter-item" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="listQuery.work_no" placeholder="推广号" clearable class="wth_150 filter-item" @keyup.enter.native="handleFilter" />
          <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.cost_lower" placeholder="推广金额" class="wth_100 filter-item" clearable filterable />
          <span class="wth_50 separator">至</span>
          <el-input-number v-trim :controls="false" :min="0" v-model="listQuery.cost_upper" placeholder="推广金额" class="wth_100 filter-item" clearable filterable />
          <el-select v-trim v-model="listQuery.cele_work_type" clearable filterable placeholder="推广形式" class="wth_150 filter-item" >
            <el-option v-for="item in workTypeList" :key="item.value" :label="item.name" :value="item.value"/>
          </el-select>

        </div>
        <div slot="searchButton" class="ml_10">
          <div class="filter-item">
            <el-checkbox v-trim v-model="checkedAll" style="margin-right:8px;" @change="handleSelectionAll()" />
            <span class="checked">全选</span>
          </div>
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter">搜索</el-button>
          <el-button v-waves class="filter-item" type="primary" @click="handleCreate">新建推广方案</el-button>
          <span class="numberPieces">共 {{ total_count }} 条</span>
          <!-- 批量审批通过 -->
          <el-dropdown v-if="checkPermissionByMeta('batchApproval_agree',this.$route.meta.page_functions)==='9'" trigger="click" >
            <el-button v-waves :disabled="selectedList.length < 1" :loading="agreenLoading" class="filter-item" type="primary" @click="!batchThroughTextList.length &&batchApproval('agree','符合预算')">批量审批通过</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="t in batchThroughTextList" :key="t.vlaue" @click.native="batchApproval('agree',t.name)">{{ t.name }}</el-dropdown-item>
              <el-dropdown-item v-if="batchThroughTextList.length" @click.native="handleBatchApproval('agree')">其他备注</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <!-- 批量审批驳回 -->
          <el-dropdown v-if="checkPermissionByMeta('batchApproval_refuse',this.$route.meta.page_functions)==='9'" trigger="click">
            <el-button v-waves :disabled="selectedList.length < 1" :loading="refuseLoading" class="filter-item" type="danger" @click="!batchTejectTextList.length && batchApproval('refuse','不符合预算')">批量审批驳回</el-button>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item v-for="t in batchTejectTextList" :key="t.vlaue" @click.native="batchApproval('refuse',t.name)">{{ t.name }}</el-dropdown-item>
              <el-dropdown-item v-if="batchTejectTextList.length" @click.native="handleBatchApproval('refuse')">其他备注</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
          <Budget ref="Budget" :brand_code="listQuery.brand_code" />
        </div>

        <div slot="searchList" class="searchList">
          <el-form ref="searchForm" :model="listQuery" label-position="right" label-width="120px">
            <el-row>
              <el-col :span="12">
                <el-form-item label="方案名称">
                  <el-input v-trim v-model="listQuery.project_name" placeholder="方案名称" clearable style="width: 100%;" class="filter-item" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="驳回人">
                  <el-input v-trim v-model="listQuery.rejected_user_name" placeholder="驳回人" clearable class=" filter-item" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="12">
                <el-form-item label="提交审批时间" class="approval-time">
                  <el-col :span="11">
                    <el-date-picker v-model="listQuery.approval_start_time" value-format="yyyy-MM-dd" type="date" placeholder="提交审批起" style="width: 100%;"/>
                  </el-col>
                  <el-col :span="11" :offset="2">
                    <el-date-picker v-model="listQuery.approval_end_time" value-format="yyyy-MM-dd" type="date" placeholder="提交审批止" style="width: 100%;"/>
                  </el-col>
                </el-form-item>
              </el-col>

            </el-row>
          </el-form>
        </div>
      </AdvancedSearch>
    </div>
    <!-- 下方操作 -->
    <div class="box">
      <div v-infinite-scroll="loadMore" ref="table" :style="{height:tableHeight+'px',overflow:'auto'}" :infinite-scroll-immediate="true" infinite-scroll-distance="10" infinite-scroll-disabled="disabled">
        <!-- 最外面需要循环的内容标题+内容大块 -->
        <div>
          <div v-for="(item,it) in list" :key="it" class="con">
            <div class="title">
              <div class="titl clearfix">
                <!-- 头像 -->
                <div class="avatar mr10 floatleft">
                  <RedHead :is-under-line="true" :celebrity_id="item.celebrity_id" :name="item.celeb_summary.celeb_nickname" :type="item.celeb_summary.celeb_type" :type-name="item.celeb_summary.celeb_type_name" :avatar-url="item.celeb_summary.celeb_pic" @handleClickTo="handleClickTo" />
                </div>
                <!-- 粉丝数 -->
                <div class="titfans mr10 floatleft">
                  <div v-for="(plateform,plat) in item.celeb_summary.platform_info" :key="plat" class="evefans">
                    <img :src="BASE_CDN_API+plateform.plateform_icon" class="image" alt="" />
                    <div class="evefanscount">
                      <span class="fz-s">{{ plateform.fans_count | capitalize }}</span><br />
                      <span v-if="plateform.platform_type === 'wb'" class="fz-s">可投粉丝数</span>
                      <span v-else class="fz-s">粉丝数</span>
                    </div>
                    <!-- 带货口碑 -->
                    <div v-if="plateform.ecom_live_score" class="inline-block pointer" @click="handleOpenDhEffect(plateform)">
                      <span class="fz-s">内容带货:<span class="bluepro"> {{ plateform.ecom_content_score ? plateform.ecom_content_score : '-' }}</span></span><br />
                      <span class="fz-s">直播带货:<span class="bluepro"> {{ plateform.ecom_live_score ? plateform.ecom_live_score : '-' }}</span></span>
                    </div>
                  </div>
                </div>
                <!-- 合作次数 -->
                <div class="coopTime floatleft">
                  <div @click="handleClickTo({celebrity_id:item.celebrity_id,nick_name:item.celeb_summary.celeb_nickname})">
                    <span class="fz-s">{{ item.celeb_summary.cooperate_count }}</span><br />
                    <span class="fz-s">合作次数</span>
                  </div>
                </div>
              </div>
              <!-- 审核 -->
              <div v-if="item.celeb_summary.can_approve" class="titr">
                <div class="titcheck">
                  <el-dropdown trigger="click">
                    <span class="el-icon-circle-check"></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-for="t in throughTextList" :key="t.vlaue" @click.native="handleBatchAudit(item.celeb_summary.package_list,item.celebrity_id,t.name,it)">{{ t.name }}</el-dropdown-item>
                      <el-dropdown-item @click.native="handleBatchOtherAudit(item.celeb_summary.package_list,item.celebrity_id,1,it)">其他备注</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>
                  <el-dropdown trigger="click">
                    <span class="el-icon-circle-close"></span>
                    <el-dropdown-menu slot="dropdown">
                      <el-dropdown-item v-for="t in rejectTextList" :key="t.vlaue" @click.native="handleBatchReject(item.celeb_summary.package_list,item.celebrity_id,t.name,it)">{{ t.name }}</el-dropdown-item>
                      <el-dropdown-item @click.native="handleBatchOtherAudit(item.celeb_summary.package_list,item.celebrity_id,2,it)">其他备注</el-dropdown-item>
                    </el-dropdown-menu>
                  </el-dropdown>

                </div>
              </div>
            </div>
            <!-- 主内容 -->
            <div class="bomcon">
              <!-- 一般推广每一个包 -->
              <div v-for="(a,ai) in item.celeb_summary.package_list" :class="{package:true}" :key="ai" @contextmenu.prevent="openMenu(item.celeb_summary.celeb_nickname,item.celeb_summary.package_list,a,'',it,$event)">
                <!-- 左侧黑色字体复审，打包 -->
                <el-checkbox v-trim :disabled="!a.can_approve" :class="{leftcon:true}" v-model="a.checked" style="margin-right:8px;" @change="handleSelectionChange(a)" />
                <div :class="{leftcon:true,activeLeft:a.is_review}">
                  <span v-if="a.is_review === 1">复审</span>
                </div>
                <!-- 右侧内容分区域分块 -->
                <div class="bigMain">
                  <!-- 第一块 -->
                  <div class="firstCol">
                    <div class="firstBox">
                      <!-- 循环每一条记录数据 -->
                      <div v-for="(b,bi) in a.work_list" :key="bi" class="workLog">
                        <!-- 一般推广 -->
                        <div v-if="b.work_type !== 1" class="general">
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
                          <div class="program">
                            <span>
                              <span class="cp" @click="handleCheck(b)">{{ b.project_name }}</span><br />
                              {{ b.create_user }}
                            </span>
                          </div>
                          <div class="priceCommisson">
                            <div class="commiseMark">
                              <div>
                                <el-popover v-if="b.original_display" :open-delay="500" placement="bottom" width="350" trigger="click">
                                  <div class="bold" style="color:#000">复审条件变更</div>
                                  <div v-for="(item,index) in reviewWorkList" :key="index" style="color:#000">
                                    <span>
                                      <span class="bold">【{{ item.name }}】</span>："
                                      <span v-if="item.type=='decimal'">{{ number_format(item.old_value) }}</span>
                                      <span v-else-if="item.type=='percent'">{{ rideClac(+item.old_value,100) }}%</span>
                                      <span v-else>{{ item.old_value }}</span>
                                      <span style="color:#606266">"&nbsp;变更为&nbsp;"</span>
                                      <span v-if="item.type=='decimal'">{{ number_format(item.new_value) }}</span>
                                      <span v-else-if="item.type=='percent'">{{ rideClac(+item.new_value,100) }}%</span>
                                      <span v-else>{{ item.new_value }}</span>
                                      "
                                    </span>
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
                                <el-tooltip :disabled="a.settlement_type != '5' || ! b.can_watch_cost" class="item" effect="light" placement="top">
                                  <div slot="content">
                                    <span>平台金额:</span> <span>{{ b.platform_cost>=0&&amountFormat(b.platform_cost) }}</span>
                                    <br />
                                    <span>广告公司金额:</span> <span>{{ b.contract_cost>=0&&amountFormat(b.contract_cost) }}</span>
                                  </div>
                                  <span class="red94 fz-l bold pointer">
                                    <span v-if="b.can_watch_cost">¥{{ amountFormat(b.cost) }}</span>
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
                              <p v-if="b.stay_platform_link"  :class="SettledCom(b.commission_rate,b.rebate)">入驻平台:<span class="canClick underline cp" @click="settledLinkHandle(b.stay_platform_link)">点击打开</span></p>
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
                            <div class="liveUser">
                              <span>
                                {{ b.project_name }}<br />
                                {{ b.create_user }}
                              </span>
                            </div>
                            <div class="liveCost">
                              <span class="red94 fz-l bold">
                                <span v-if="b.can_watch_cost">¥{{ amountFormat(b.cost) }}</span>
                                <span v-else>****</span>
                              </span>
                              <div>
                                <span class="red94 bold">{{ b.pay_type_name }}</span>
                                {{ b.commission_is_invoice_name }}
                              </div>
                            </div>
                          </div>
                          <div class="liveBom">
                            <!-- 每一条产品循环-->
                            <div v-for="(c,ic) in b.product" :key="ic" class="everyProduce">
                              <div class="e1">
                                <div class="bold">{{ c.goods_name }}</div>
                                <div class="mechanism">{{ c.price_system }}</div>
                              </div>
                              <div class="e2"> </div>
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
                  <!-- 第二块 -->
                  <div class="fiveCol">
                    <div :class="a.work_list &&a.work_list[0].calculate_url ? 'fiveBox_margin' : 'fiveBox_align'" class="fiveBox" >
                      <span>{{ a.settlement_type_name }}</span>
                      <span v-if="+a.work_type === 1 && a.work_list &&a.work_list[0].calculate_url" class="calculation_table" @click="templateDown(a.work_list[0].calculate_url)">直播测算表</span>
                    </div>
                  </div>
                  <!-- 第二块 -->
                  <div class="secondCol">
                    <div class="secondBox">
                      <span>{{ a.remark }}</span>
                    </div>
                  </div>
                  <!-- 第三块 -->
                  <div class="thirdCol">
                    <div class="thirdBox">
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
                  <!-- 第四块 -->
                  <div class="fourCol">
                    <div class="fourBox">
                      <el-dropdown v-if="a.can_approve" trigger="click">
                        <span class="el-icon-circle-check circle reclick"></span>
                        <el-dropdown-menu slot="dropdown">
                          <el-dropdown-item v-for="t in throughTextList" :key="t.vlaue" @click.native="handleThrough(item.celeb_summary.package_list,a.package_id,t.name,it)">{{ t.name }}</el-dropdown-item>
                          <el-dropdown-item @click.native="handleOtherRemark(item.celeb_summary.package_list,a.package_id,1,it)">其他备注</el-dropdown-item>
                        </el-dropdown-menu>
                      </el-dropdown>
                      <el-dropdown v-if="a.can_approve" trigger="click">
                        <span class="el-icon-circle-close circle reclick"></span>
                        <el-dropdown-menu slot="dropdown">
                          <el-dropdown-item v-for="t in rejectTextList" :key="t.vlaue" @click.native="handleReject(item.celeb_summary.package_list,a.package_id,t.name,it)">{{ t.name }}</el-dropdown-item>
                          <el-dropdown-item @click.native="handleOtherRemark(item.celeb_summary.package_list,a.package_id,2,it)">其他备注</el-dropdown-item>
                        </el-dropdown-menu>
                      </el-dropdown>
                      <!-- 显示文字  && !a.can_cancel-->
                      <div v-if="!a.can_approve" style="text-align:center;" class="fz-s">{{ a.status_remark }}</div><br />
                      <!-- 不可点击 -->
                      <div v-if="a.can_cancel" class="spantext" @click="handleCancellAdopt(item.celeb_summary.package_list,a.package_id,it)">撤销</div>
                      <div v-if="a.can_start" class="spantext" @click="handleInitiateApproval(a)">发起审批</div>
                      <div v-if="a.can_back_to_start" class="spantext" @click="handleRecall(1,a,'','cancel',it)">撤回</div>
                      <div v-if="a.can_review_cancel" class="spantext" @click="handleRecall(1,a,'','review_cancel',it)">撤回复审</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p v-if="scrollLoading" style="width:100%;height:30px;text-align: center;line-height: 30px;">加载中...</p>
        <p v-if="noMore" style="width:100%;height:30px;text-align: center;line-height: 30px;">没有更多了</p>
      </div>

    </div>
    <!-- 打开右侧抽屉相关信息 -->
    <!-- <Drawer :wrapperClosable="true" :visible.sync="visible" :title="nick_name" :size="'75%'"  :appendToBody="true" :isShowTab="true">
            <div slot="body">
                <WebCelebrityInformation :height="height" :celebrity_id="celebrity_id" :nick_name="nick_name" ref="WebCelebrityInformation"></WebCelebrityInformation>
            </div>
        </Drawer> -->
    <el-drawer :visible.sync="visible" :append-to-body="true" title="红人合作信息" size="75%">
      <WebCelebrityInformation ref="WebCelebrityInformation" :height="height" :celebrity_id="celebrity_id" :nick_name="nick_name" />
    </el-drawer>
    <!-- 右击操作 -->
    <Contextmenu ref="menu" :offset-y="75">
      <div slot="menuList">
        <el-dropdown-item v-if="activeTableRow.can_approve" size="mini" icon="el-icon-circle-check" @click.native="handleOtherRemark(package_listCopy,activeTableRow.package_id,1,index)">
          <span>通过</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_approve" size="mini" icon="el-icon-circle-close" @click.native="handleOtherRemark(package_listCopy,activeTableRow.package_id,2,index)">
          <span>驳回</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_delete" size="mini" icon="el-icon-circle-close" @click.native="handleToVoid(activeTableRow)">
          <span>作废</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_edit" size="mini" icon="el-icon-edit-outline" @click.native="handleToEdit(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="checkPermissionByMeta('to_comment',this.$route.meta.page_functions)==='9'" size="mini" icon="el-icon-chat-line-round" @click.native="handleComment(package_listCopy,activeTableRow)">
          <span>评论</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="activeTableRow.can_cancel" size="mini" icon="el-icon-refresh-left" @click.native="handleCancellAdopt(package_listCopy,activeTableRow.package_id,index)">
          <span>撤销审批</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.can_back_to_start?false:true" size="mini" icon="el-icon-refresh-left" @click.native="handleRecall(1,activeTableRow,'','cancel')">
          <span>撤回</span>
        </el-dropdown-item>
        <el-dropdown-item :disabled="activeTableRow.can_review_cancel?false:true" size="mini" icon="el-icon-refresh-left" @click.native="handleRecall(1,activeTableRow,'','review_cancel')">
          <span>撤回复审</span>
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
    <!-- 审核日志 -->
    <OperationLog ref="OperationLog" :package_id="activeTableRow.package_id" />
    <!-- 打开抽屉方案的抽屉 -->
    <Drawer :wrapper-closable="true" :visible.sync="visiblePro" :title="title" :size="'80%'" :is-show-tab="true" :tab-list="tabList" :modal-append-to-body="true" :append-to-body="true" :active-tab-item.sync="activeTabItem">
      <div slot="append">
        <el-button type="text" @click.native="handleEdit(workObj)">编辑</el-button>
      </div>
      <div slot="body">
        <!-- <div v-if="activeTabItem=='info'">
                <PromotionCheckListForDetail :id="workObj.project_id" :height="height" />
            </div> -->
        <div v-show="activeTabItem=='check'">
          <PromotionCheckListForRedCheck :id="workObj.project_id" :height="height" />
        </div>
        <div v-show="activeTabItem=='course'">
          <PromotionCheckListForCourse :id="workObj.project_id" :height="height" />
        </div>
        <!-- <div v-show="activeTabItem=='data'">
                <DataStatistics :id="workObj.project_id" :height="height" />
            </div> -->
      </div>
    </Drawer>
    <!-- 老板评论 -->
    <BossComment ref="BossComment" :celeb_id="activeTableRow.celebrity_id" :package_list="package_list" :package_id="activeTableRow.package_id" @handleUpdateList="handleUpdateList" />
    <!-- 编辑一般推广 -->
    <GeneralEditCooper ref="GeneralEditCooper" :package_id="activeTableRow.package_id" :celeb_nickname="nick_name" @handleUpdateList="handleUpdateList" />
    <!-- 编辑直播推广 -->
    <LiveEditCooper ref="LiveEditCooper" :package_id="activeTableRow.package_id" :celeb_nickname="nick_name" @handleUpdateList="handleUpdateList" />
    <!-- 带货效果 -->
    <DaiHuoEffect ref="DaiHuoEffect" :celebrity_id="platformInfo.celeb_id" :work_type="0" />
    <!-- 校验红人平台信息 -->
    <CelePlateformWarning ref="CelePlateformWarning" :cele-info="celeInfo" />
    <!-- 红人合作信息 -->
    <CelebrityCooperationList ref="CelebrityCooperationList" :celeb_id="celebrity_id" />
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="请选择推广方案类型" width="450px">
      <el-radio v-model="project_type" :label="0">一般推广</el-radio>
      <el-radio v-model="project_type" :label="1">直播推广</el-radio>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitApply">确认</el-button>
      </div>
    </el-dialog>
  </div>

</template>

<script>
import { GetBaseDataByCodetype, GetBrandList } from '@/api/common' // 公用接口
import Api from '@/api/mediaPromotion/promotionSchemeList'
import { GetBrandBaseInfo, GetPlateFollows } from '@/api/media' // 获取品牌
import waves from '@/directive/waves' // Waves directive
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import {
  parseTime,
  amountFormat,
  rideClac,
  deepClone,
  number_format
} from '@/utils/index'
import AdvancedSearch from '@/components/AdvancedSearch'
import RedHead from '../components/RedHead'
import WebCelebrityInformation from '../components/WebCelebrityInformation'
import Drawer from '@/components/Drawer'
import PromotionCheckListForDetail from './PromotionCheckListForDetail'
import PromotionCheckListForCourse from './PromotionCheckListForCourse'
import PromotionCheckListForRedCheck from './PromotionCheckListForRedCheck'
import DataStatistics from '../components/DataStatistics'
import Contextmenu from '@/components/Contextmenu'
import OperationLog from '../components/OperationLog' // 审核日志
import LiveRoomInfo from '../components/LiveRoomInfo' // 直播间信息
import BossComment from '../components/BossComment' // 老板评论
import GeneralEditCooper from '../components/GeneralEditCooper' // 编辑一般推广
import LiveEditCooper from '../components/LiveEditCooper' // 编辑直播推广
import Log from '@/components/Log'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import DaiHuoEffect from '../components/DaiHuoEffect' // 带货效果弹窗
import CelePlateformWarning from '../components/CelePlateformWarning'
import CelebrityCooperationList from './CelebrityCooperationList'
import { GetAllCelebPromoteBrand } from '@/api/mediaPromotion/promotionDataStatistics' // 获取品牌
import Budget from './Budget'
export default {
  name: 'RedManCheckList',
  components: {
    Pagination,
    RedHead,
    WebCelebrityInformation,
    Drawer,
    Contextmenu,
    OperationLog,
    Log,
    LiveRoomInfo,
    PromotionCheckListForDetail,
    PromotionCheckListForCourse,
    PromotionCheckListForRedCheck,
    DataStatistics,
    BossComment,
    GeneralEditCooper,
    LiveEditCooper,
    DaiHuoEffect,
    CelePlateformWarning,
    CelebrityCooperationList,
    AdvancedSearch,
    Budget
  },
  directives: { waves },
  filters: {
    capitalize(val) {
      if (val >= 10000) {
        return val / 10000 + 'w'
      } else {
        return val
      }
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },

  data() {
    return {
      tableHeight: 0, // 初始高度
      BASE_CDN_API: process.env.BASE_CDN_API,
      // todos无线滚动的操作
      scrollLoading: false, // 滚动加载中显示
      scrollbarPage: 0, // 滚动的当前页数
      scrollbarTotal: null, // 滚动的总条数
      // todos结束
      activeTableRow: {},
      total_count: 0, // 总条数
      my_count: 0, // 待我审核的条数
      visible: false,
      celebrity_id: '', // 红人id
      nick_name: '', // 红人名称
      listQuery: {
        type: 1,
        create_user: '',
        celeb_nickname: '',
        project_name: '',
        promote_time: '',
        approve_status: '-1',
        work_no: '' // 推广号
      },
      typeList: [
        {
          name: '处理人',
          value: 1
        },
        {
          name: '红人名',
          value: 2
        },
        {
          name: '方案名',
          value: 3
        },
        {
          name: '推广号',
          value: 4
        }
      ],
      platformList: [], // 平台
      statusList: [], // 状态
      workTypeList: [], // 推广类型
      list: [], // 返回的list列表
      //! 备注
      dialogVisibleRemark: false,
      ruleForm: {
        remark: ''
      },
      throughTextList: [], // 通过的list
      rejectTextList: [], // 驳回的list
      batchTejectTextList: [], // 批量驳回的list
      batchThroughTextList: [], // 批量通过的list
      batchApprovalStatus: null, // 批量审核通过 1、驳回 0
      batchApprovalremark: null,
      typeRemark: 1, // 审核通过驳回的remark
      index: '', // 记录当前操作的index数据
      package_id: '', // 当前包的id
      bulkSingleFlag: null, // 批量标记为2和单个标记为1
      package_list: [], //! 当前红人下所有的包id
      package_listCopy: [], //! 记录当前idlist
      workIdstr: '', // 记录得idstr
      // 右侧抽屉方案记录数据
      title: '',
      visiblePro: false,
      tabList: [
        // { icon: "el-icon-info", title: "概览", name: "info" },
        { icon: 'el-icon-s-check', title: '审批', name: 'check' },
        { icon: 'el-icon-data-line', title: '过程', name: 'course' }
        // { icon: "el-icon-document", title: "数据", name: "data" }
      ],
      activeTabItem: 'check',
      workObj: {}, // 记录的值
      commonListMarkScrollToTop: 0,
      platformInfo: {},
      celeInfo: {},
      dialogVisible: false,
      project_type: 0,
      reviewWorkList: [], // 复审list
      brandList: [],
      queryLoading: false,
      selectedList: [],
      checkedAll: false,
      agreenLoading: false,
      refuseLoading: false

    }
  },
  computed: {
    noMore() {
      return this.list.length > this.scrollbarTotal || this.scrollbarTotal === 0 // 如果当前条数大于等于总条数则没有更多
    },
    disabled() {
      return this.scrollLoading || this.noMore
    },
    SettledCom (){
      return function(commission_rate,rebate) {
        return commission_rate||rebate ? 'mg_bom_0' : 'Settled'
      }
    }
  },
  created() {
    this.getInfo()
    this.handleGetApproveCount() // 统计条数
    const { work_no = '', fromToDoList = false, fromDetail = false } = this.$route.query
    if (fromToDoList) {
      this.listQuery.work_no = work_no
      if (fromDetail) {
        this.listQuery.approve_status = ''
      }
      if (work_no) {
        this.handleFilter()
      }
    }
  },
  // // 进入缓存组件时监听滚动事件
  // activated() {
  //   if (this.$refs.redsTable) {
  //     this.$refs.redsTable.addEventListener('scroll', this.commonListScrollToTop11)
  //   }
  // },
  // // 离开缓存组件时监听滚动事件
  // deactivated() {
  //   if (this.$refs.redsTable) {
  //     this.$refs.redsTable.removeEventListener('scroll', this.commonListScrollToTop11)
  //   }
  // },
  mounted() {
    this.$nextTick(() => {
      this.$refs.table &&
        this.$refs.table.addEventListener(
          'scroll',
          this.commonListScrollToTop11
        )
    })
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

  methods: {
    checkPermissionByMeta,
    amountFormat,
    parseTime,
    deepClone,
    rideClac, // 精度计算乘法
    number_format,

    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$el
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 125
    },

    // 概览
    // handleInfo(row) {
    //     this.workObj = row;
    //     this.open("info", row.project_name);
    // },

    // 入驻平台跳转
    settledLinkHandle(url){
      window.open(url)
    },
    // 审核
    handleCheck(row) {
      this.workObj = row
      this.open('check', row.project_name)
    },
    // 清空数据
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.$set(this.listQuery, 'project_name', '')
      this.$set(this.listQuery, 'rejected_user_name', '')
      this.$set(this.listQuery, 'approval_start_time', '')
      this.$set(this.listQuery, 'approval_end_time', '')
      this.$set(this.listQuery, 'promote_type', '')
      this.$set(this.listQuery, 'cost_lower', undefined)
      this.$set(this.listQuery, 'cost_upper', undefined)
      this.handleFilter()
    },
    // 过程
    // handleLine(row) {
    //     this.workObj = row;
    //     this.open("course", row.project_name);
    // },
    // 投后数据
    // handleData(row) {
    //     this.open("data", row.project_name);
    // },
    // 打开抽屉,
    open(val, title) {
      this.visiblePro = true
      this.activeTabItem = val
      this.title = title
    },
    handleEdit(row) {
      this.visiblePro = false
      this.$router.push({
        name: 'newPromotionPlan',
        query: {
          project_id: row.project_id,
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'RedManCheckList'
        }
      })
    },
    // 批量审批或驳回
    batchApproval(action_name, remark) {
      action_name === 'agree' ? this.agreenLoading = true : this.refuseLoading = true
      const params = {
        source: 5,
        package_id: null,
        remark,
        action_name: action_name,
        package_list: this.selectedList
      }
      this.dialogVisibleRemark = false
      Api.OperatePackageForApprove(params).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '操作成功'
          })

          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        action_name === 'agree' ? this.agreenLoading = false : this.refuseLoading = false
      })
    },
    // 审批文案处理
    handleBatchApproval(type) {
      this.dialogVisibleRemark = true
      this.batchApprovalStatus = type
      this.batchApprovalremark = true
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
      })
    },
    // 切换搜索条件
    handleChangeFilter() {
      this.listQuery.create_user = ''
      this.listQuery.celeb_nickname = ''
      this.listQuery.project_name = ''
      this.listQuery.work_no = ''
    },
    //! 加载更多
    loadMore() {
      this.scrollbarPage += 1
      // 请求相机列表
      this.scrollLoading = true
      setTimeout(() => {
        Api.GetApproveListByCeleb({
          page_size: 6,
          page_no: this.scrollbarPage,
          ...this.listQuery
        }).then((res) => {
          if (res.data.res_status_code == 0) {
            const data = res.data.res_content.data_list
            this.list = [...this.list, ...data]
            this.selectedList = []
            this.checkedAll = false
            this.list.forEach((item) => {
              item.checked = false
            })
            this.scrollbarTotal = res.data.res_content.total_count
            this.scrollLoading = false
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }, 1000)
    },
    handleFilter() {
      this.list = [] // 查询清空列表
      this.scrollbarTotal = null
      this.scrollLoading = false
      this.scrollbarPage = 0
      this.loadMore()
      this.handleGetApproveCount() // 统计条数
    },
    // 统计条数接口
    handleGetApproveCount() {
      Api.GetApproveCount(this.listQuery).then((res) => {
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          this.total_count = data.total_count
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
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
      // this.handleCommonReauest('celeb_promote_agree', 'throughTextList') // 审核通过的base
      // this.handleCommonReauest('celeb_promote_refuse', 'rejectTextList') // 审核驳回的base
      this.GetCelebThroughTextList('agree', 0, 'throughTextList')
      this.GetCelebThroughTextList('refuse', 0, 'rejectTextList')
      this.GetCelebThroughTextList('agree', 1, 'batchThroughTextList')
      this.GetCelebThroughTextList('refuse', 1, 'batchTejectTextList')
      this.handleCommonReauest('cele_plateform_code', 'platformList') // 平台
      this.handleCommonReauest('cele_work_type', 'workTypeList') // 形式list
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
    // 多选操作
    handleSelectionChange(record) {
      this.selectedList = []
      // 第一层
      this.list.forEach((item) => {
        // 第二层
        item.celeb_summary.package_list.forEach(val => {
          if (val.checked) {
            this.selectedList.push(val.package_id)
          }
        })
      })
    },
    // 点击全选
    handleSelectionAll() {
      this.selectedList = []
      // 第一层
      this.list.forEach((item) => {
        // 第二层
        item.celeb_summary.package_list.forEach(val => {
          if (this.checkedAll) {
            if (val.can_approve) {
              this.$set(val, 'checked', this.checkedAll)
              this.selectedList.push(val.package_id)
            }
          } else {
            this.selectedList = []
          }
        })
      })
    },
    // 点击红人头像
    handleClickTo(obj) {
      this.celebrity_id = obj.celebrity_id
      this.nick_name = obj.nick_name
      this.$refs.CelebrityCooperationList.handleOpen()
    },
    // 新建推广方案
    handleCreate() {
      this.dialogVisible = true
      this.project_type = 0
    },
    // 直播数据
    // 直播测试模板下载
    templateDown(url) {
      window.open(url)
    },
    submitApply() {
      this.dialogVisible = false
      this.$router.push({
        name: 'newPromotionPlan',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          activeName: 'PromotionCheckList',
          project_type: this.project_type
        }
      })
    },
    //! 点击单条通过按钮
    handleThrough(list, package_id, remark, index) {
      this.handlePackageList(list) // package_list[]
      this.index = index
      this.package_id = package_id
      this.handleThroughReject(1, remark, 'agree')
    },
    //! 点击单条驳回按钮
    handleReject(list, package_id, remark, index) {
      this.handlePackageList(list) // package_list[]
      this.index = index
      this.package_id = package_id
      this.handleThroughReject(1, remark, 'refuse')
    },
    // index 获取当前红人的index
    handleThroughReject(source, remark, action_name) {
      // 1,代表包的审核 2,代表红人批量审核
      let celeb_id = null
      let package_id = null
      if (source == 1) {
        celeb_id = null
        package_id = this.package_id
      } else {
        celeb_id = this.celebrity_id
        package_id = null
      }
      const loading = this.$loading({
        lock: true,
        text: '正在处理中…',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)'
      })
      Api[
        action_name == 'review_cancel'
          ? 'ReviewCancel'
          : 'OperatePackageForApprove'
      ]({
        celeb_id,
        source,
        package_id,
        remark,
        action_name,
        package_list: this.package_list // 所有的list
      }).then((res) => {
        loading.close()
        if (res.data.res_status_code == 0) {
          const data = res.data.res_content
          if (action_name == 'agree') {
            this.$message({
              type: 'success',
              message: '推广已通过'
            })
          } else if (action_name == 'refuse') {
            this.$message({
              type: 'success',
              message: '推广已驳回'
            })
          } else {
            this.$message({
              type: 'success',
              message: '操作成功'
            })
          }
          // 后端返回当前的红人，替换当前的红人
          this.list.splice(this.index, 1, data)
          this.dialogVisibleRemark = false
          this.handleGetApproveCount() // 统计条数
          // this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    //! 撤销审核
    handleCancellAdopt(list, package_id, index) {
      this.handlePackageList(list) // package_list[]
      this.index = index
      this.package_id = package_id
      this.handleThroughReject(1, '', 'back')
    },
    //! 审核记录
    handleAdoptLog() {
      this.$nextTick(() => {
        this.$refs.OperationLog.handleOpen()
      })
    },
    //! 点击其他备注
    handleOtherRemark(list, package_id, type, index) {
      this.handlePackageList(list) // package_list[]
      this.bulkSingleFlag = 1 // 单个其他备注
      this.dialogVisibleRemark = true
      this.batchApprovalremark = false
      this.index = index
      this.package_id = package_id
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
          if (this.batchApprovalremark) {
            this.batchApproval(this.batchApprovalStatus, this.ruleForm.remark)
          } else {
            // 区分批量还是单个 1是单个，2是批量
            if (this.bulkSingleFlag === 1) {
            // 区分通过1和驳回2
              if (this.typeRemark === 1) {
                this.handleThroughReject(1, this.ruleForm.remark, 'agree')
              } else if (this.typeRemark === 2) {
                this.handleThroughReject(1, this.ruleForm.remark, 'refuse')
              }
            } else {
              if (this.typeRemark === 1) {
                this.handleThroughReject(2, this.ruleForm.remark, 'agree')
              } else if (this.typeRemark === 2) {
                this.handleThroughReject(2, this.ruleForm.remark, 'refuse')
              }
            }
          }
        } else {
          return false
        }
      })
    },
    //! 批量审核通过
    handleBatchAudit(list, celebrity_id, remark, index) {
      this.handlePackageList(list) // package_list[]
      this.celebrity_id = celebrity_id
      this.index = index
      this.handleThroughReject(2, remark, 'agree')
    },
    //! 批量审核驳回
    handleBatchReject(list, celebrity_id, remark, index) {
      this.handlePackageList(list) // package_list[]
      this.celebrity_id = celebrity_id
      this.index = index
      this.handleThroughReject(2, remark, 'refuse')
    },
    //! 批量点击其他备注
    handleBatchOtherAudit(list, celebrity_id, type, index) {
      this.handlePackageList(list) // package_list[]
      this.bulkSingleFlag = 2 // 批量点击其他备注
      this.celebrity_id = celebrity_id
      this.index = index
      this.typeRemark = type
      this.dialogVisibleRemark = true
      this.batchApprovalremark = false
      this.$nextTick(() => {
        this.$refs['ruleForm'].resetFields()
      })
    },
    // 根据当前的红人获取下面的包package_list
    handlePackageList(list) {
      this.package_list = list.map((item) => item.package_id)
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
              this.handleFilter()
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
    // 评论
    handleComment(list, obj) {
      this.handlePackageList(list)
      this.$nextTick(() => {
        this.$refs.BossComment.handleOpen()
      })
    },
    // 评论完成刷新页面
    handleUpdateList(data) {
      if (data) {
        // 后端返回当前的红人，替换当前的红人
        this.list.splice(this.index, 1, data)
      } else {
        this.handleFilter()
      }
    },
    // 一般推广编辑和直播推广编辑
    handleToEdit(obj) {
      if (obj.work_type != 1) {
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
          this.handleFilter()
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
    openMenu(nick_name, list, row, column, index, event) {
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
      this.nick_name = nick_name
      this.index = index
      // 记录id
      this.package_listCopy = list
      // workIdstr
      const workList = row.work_list.map((item) => {
        return item.work_id
      })
      this.workIdstr = workList.join(',')
    },
    handleOpenDhEffect(item) {
      this.platformInfo = {}
      this.platformInfo = deepClone(item)
      this.$refs.DaiHuoEffect.handleOpen()
    },
    // 推广详情
    handleOpenDetail(obj) {
      let toPath = ''
      if (obj.work_type !== 1) {
        toPath = 'promotionDetail'
      } else {
        toPath = 'livePromotionDetail'
      }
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
    /**
     * @description: 获取距顶部滚动高度的方法
     * @param {*}
     * @return {*}
     */
    commonListScrollToTop11() {
      if (this.$refs.table) {
        const scrollTop = this.$refs.table.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
        this.commonListMarkScrollToTop = scrollTop // 赋值给 this.scrollTop 用于下次进入时调用
      }
    },
    setScrollToTop() {
      if (this.commonListMarkScrollToTop > 0) {
        setTimeout(() => {
          this.$refs.table.scrollTo(0, this.commonListMarkScrollToTop)
        }, 0)
      }
    },
    handleRecall(source, item, remark, action_name, index) {
      this.index = index
      this.package_id = item.package_id
      this.handleThroughReject(source, remark, action_name)
    }
  }
}
</script>

<style lang="scss" scoped>
.promotion-date {
  /deep/.el-date-editor.el-input {
    width: 150px;
  }
}

/deep/.el-range-separator {
  width: 50px;
}
.con {
  margin-top: 5px;
  &:first-child {
    margin-top: 0;
  }
}
.vm {
  vertical-align: middle;
}
.mr10 {
  margin-right: 10px;
}
.mt10 {
  margin-top: 10px;
}
.filterHeader {
  display: flex;
  justify-content: space-between;
  padding-bottom: 0;
}
.numberPieces {
  line-height: 40px;
  position: absolute;
  right: 30px;
  span {
    font-size: 14px;
  }
}
.box {
  background: #f0f2f5;
}
.title {
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-top: 1px solid #eee;
  border-left: 1px solid #eee;
  .titl {
    padding-left: 37px;
  }
  .avatar {
    width: 140px;
    margin-top: 5px;
    height: 50px;
  }
  .titfans {
    height: 70px;
    display: flex;
    align-items: center;
    .evefans {
      margin-right: 20px;
      .image {
        width: 28px;
        height: 28px;
        vertical-align: inherit;
      }
    }
    .evefanscount {
      text-align: center;
      display: inline-block;
    }
  }
  // 合作次数
  .coopTime {
    height: 70px;
    display: flex;
    align-items: center;
    margin-left: 30px;
    text-align: center;
    cursor: pointer;
  }
  .titr {
    width: 200px;
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    margin-right: 30px;
    .titcheck {
      span {
        margin-left: 10px;
        font-size: 30px;
        cursor: pointer;
      }
      .duicircle {
        color: #5a7c1b;
      }
      .cuocircle {
        color: #f56c6c;
      }
    }
  }
}
.bomcon {
  .activesign {
    background: #f1f2f5;
  }
  .package:hover {
    border-bottom: 1px solid #7f7f7f;
    border-top: 1px solid #7f7f7f;
    border-left: 1px solid #7f7f7f;
    transition: all 0.5s;
  }
  .package {
    -webkit-box-shadow: 0px 3px 3px #e7e7e7;
    -moz-box-shadow: 0px 3px 3px #e7e7e7;
    box-shadow: 0px 3px 3px #e7e7e7;
    background: #fff;
    display: flex;
    align-items: stretch;
    margin-top: 5px;
    border-bottom: 1px solid #eeeeee;
    border-top: 1px solid #eeeeee;
    border-left: 1px solid #eeeeee;
    &:first-child {
      margin-top: 0;
    }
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
      //第一块
      .firstCol {
        flex: 5;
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
            padding: 8px 20px;
            box-sizing: border-box;
            .goodsDisplay {
              flex: 5;
              display: flex;
              align-items: center;
              .goodsdistop {
                .goodsdistopLeft {
                  padding: 2px 8px;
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
            .program {
              flex: 2;
              display: flex;
              align-items: center;
              text-align: right;
              justify-content: flex-end;
              color: #9a9a9a;
            }
            .priceCommisson {
              flex: 3;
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
            padding: 8px 20px;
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
                  padding: 2px 8px;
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
                  margin-left: 20px;
                  display: inline-block;
                }
              }
              .liveUser {
                flex: 2;
                display: flex;
                align-items: center;
                text-align: right;
                justify-content: flex-end;
                color: #9a9a9a;
              }
              .liveCost {
                flex: 3;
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
                .e2 {
                  flex: 2;
                }
                .e3 {
                  flex: 3;
                  display: flex;
                  justify-content: flex-end;
                  text-align: right;
                }
              }
            }
          }
        }
      }
      // 第二块
      .secondCol {
        flex: 4;
        border-left: 1px solid #eeeeee;
        display: flex;
        align-items: center;
        .secondBox {
          padding: 10px 20px;
          box-sizing: border-box;
          line-height: 1.5;
          span {
            white-space: pre-wrap;
          }
        }
      }
      // 第三块
      .thirdCol {
        flex: 2;
        border-left: 1px solid #eeeeee;
        display: flex;
        align-items: center;
        .thirdBox {
          padding: 10px 20px;
          box-sizing: border-box;
        }
      }
      // 第四块
      .fourCol {
        flex: 1;
        border-left: 1px solid #eeeeee;
        display: flex;
        align-items: center;
        justify-content: center;
        .fourBox {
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
      }
      //第五块 结算方式
      .fiveCol {
        padding: 10px 20px;
        flex: 1;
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
}
.redManCheck {
  margin-top: 10px;
  /deep/.advancedBtn:hover {
    color: #000;
  }
}
.checked {
  margin: 0 10px 0 -5px;
}
.mgT{
  margin-top: 5px;
}
.separator{
  display: inline-block;
  vertical-align: middle;
  margin-bottom: 8px;
}
.Settled {
  margin-bottom: -25px;
}
</style>
