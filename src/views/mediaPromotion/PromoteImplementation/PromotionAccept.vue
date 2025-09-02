<!-- 个性推广验收 -->
<template>
  <el-drawer
    :title="title"
    :append-to-body="true"
    :wrapper-closable="false"
    :visible.sync="drawerVisible"
    size="1000px"
    direction="rtl"
    style="height: calc(100vh)">
    <div v-if="formdata.acceptObj" class="app-container">
      <el-form
        v-loading="loading"
        ref="formsend"
        :model="formdata"
        :rules="rules"
        label-position="top"
        label-width="100px">
        <div class="title_wrapper">
          <div class="topcon">
            <div class="tleft">
              <RedHead
                :name="formdata.acceptObj.celeb_nickname"
                :type="formdata.acceptObj.celeb_type"
                :type-name="formdata.acceptObj.celeb_type_name"
                :avatar-url="formdata.acceptObj.celeb_pic" />
            </div>
            <div class="tcon">
              <div>
                <div class="pictureText">
                  <img
                    :src="BASE_CDN_API+formdata.acceptObj.plateform_icon"
                    :title="formdata.acceptObj.plateform_name"
                    class="image" />
                  <span
                    style="font-size: 12px;font-weight: bold;">{{ formdata.acceptObj.work_type_name }}—{{ formdata.acceptObj.promote_type_name }}/{{ formdata.acceptObj.has_link }}</span>
                  <span style="font-size:12px;color:#585858;">{{ formdata.acceptObj.create_user }}</span>
                </div>
                <div class="more_goods">
                  <el-popover :open-delay="500" placement="top-start" title="商品信息" width="320" trigger="hover">
                    <div class="fz-s">
                      <div v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1}，${a.goods_name}` }}</div>
                    </div>
                    <div slot="reference" class="goods_info ellipsis2 fz-s">
                      <span v-for="(a,i) in formdata.acceptObj.product">{{ `${i+1},${a.goods_name}` }} </span>
                    </div>
                  </el-popover>
                </div>
              </div>
            </div>
            <div class="tright">
              <div class="flex_center_end flex_column">
                <div class="bold">
                  <span class="red94 fz-l bold">
                    <span v-if="formdata.acceptObj.can_watch_cost">¥{{ number_format(formdata.acceptObj.cost) }}</span>
                    <span v-else>****</span>
                  </span>
                </div>
                <div style="text-align:right">
                  <span v-if="formdata.acceptObj.commission_rate" class="fz-m">佣金<span
                    style="color:#E6A23C;">{{ rideClac(Number(formdata.acceptObj.commission_rate),100) }}%</span></span>
                    <!-- <span class="fz-s">{{formdata.acceptObj.publish_time}}</span> -->
                </div>
                <div>
                  <span v-if="formdata.acceptObj.rebate" class="fz-m">返利
                    <span style="color:#E6A23C;">¥{{ number_format(Number(formdata.acceptObj.rebate)) }}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div ref="container" class="container">
          <div v-for="(item,index) in formdata.launch_list" class="launch_wrapper">
            <div class="title flex_between_center">
              <el-divider content-position="left">投放({{ index + 1 }})
                <span style="padding-left: 20px;">
                  <el-button type="text" icon="el-icon-plus" size="mini" @click="handleAddLaunch">新增</el-button>
                  <el-button
                    v-if="index>0"
                    type="text"
                    icon="el-icon-delete"
                    size="mini"
                    style="color: red;"
                    @click="handleDelLaunch(item,index)">删除</el-button>
                </span>
              </el-divider>
            </div>
            <el-row :gutter="5">
              <el-col :span="8">
                <el-form-item
                  :prop="'launch_list.'+ index +'.publish_link'"
                  :rules="rules.publish_link"
                  label-width="80px">
                  <span slot="label">
                    <span>发布链接</span>
                    <a
                      v-if="item.publish_link"
                      :href="item.publish_link"
                      validate-event
                      target="_blank"
                      style="cursor:pointer;color:#409EFF;">点击跳转</a>
                  </span>
                  <el-input
                    v-trim
                    v-model="item.publish_link"
                    :validate-event="false"
                    :disabled="item.disabled"
                    placeholder="发布链接"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item
                  :prop="'launch_list.'+ index +'.launch_date_actual'"
                  :rules="rules.launch_date_actual"
                  label="实际投放日期"
                  label-width="110px">
                  <el-date-picker
                    v-trim
                    v-model="item.launch_date_actual"
                    :disabled="item.disabled"
                    type="date"
                    value-format="yyyy-MM-dd"
                    placeholder="选择日期"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item
                  :prop="'launch_list.'+ index +'.remark'"
                  :rules="rules.remark"
                  label="备注"
                  label-width="80px">
                  <el-input
                    v-trim
                    v-model="item.remark"
                    :disabled="item.disabled"
                    type="textarea"
                    rows="1"
                    placeholder="备注"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
              <!-- <el-col :span="4">
                <el-form-item :prop="'launch_list.'+ index +'.hot_cost'" :rules="rules.hot_cost" label="热门费用" label-width="80px">
                  <el-input v-trim v-model="item.hot_cost" placeholder="热门费用" @keyup.native="handleKeyUp($event)" style="width:100%;" :disabled="item.disabled"/>
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item :prop="'launch_list.'+ index +'.platform_simple_cost'" :rules="rules.platform_simple_cost" label="商单费用" label-width="80px">
                  <el-input v-trim v-model="item.platform_simple_cost" placeholder="商单费用" @keyup.native="handleKeyUp($event)" style="width:100%;" :disabled="item.disabled"/>
                </el-form-item>
              </el-col> -->
            </el-row>
            <!-- 带货信息 -->
            <el-row v-if="formdata.dhshow_flag" :gutter="5">
              <el-col :span="4">
                <el-form-item
                  :prop="'launch_list.'+ index +'.platform'"
                  :rules="rules.platform"
                  label="店铺平台"
                  label-width="80px">
                  <el-select
                    v-trim
                    :disabled="item.disabled"
                    v-model="item.platform"
                    placeholder="店铺平台"
                    style="width:100%;"
                    @change="handlePlatformChange($event,item)" >
                    <el-option v-for="item in baseInfo.CelebrPromotePlatform" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="6">
                <el-form-item
                  :prop="'launch_list.'+ index +'.daihuo_id'"
                  :rules="rules.daihuo_id"
                  label="带货账号"
                  label-width="80px">
                  <span slot="label" class="w100">
                    <span>带货账号</span>
                    <span
                      v-if="!item.disabled"
                      style="cursor:pointer;color:#409EFF;"
                      class="fr"
                      @click="handleAddAccount(item)">直接创建</span>
                  </span>
                  <el-select
                    v-trim
                    :disabled="item.disabled&&!checkPermissionByMeta('media_dhAccountManage',$route.meta.page_functions)=='9'"
                    v-model="item.daihuo_id"
                    :placeholder="formdata.launch_list[index].cargoPlatform&&formdata.launch_list[index].cargoPlatform.length>1?'请选择平台带货账号':'创建或关联匹配带货账号'"
                    style="width:87%;" >
                    <el-option
                      v-for="item in formdata.launch_list[index].cargoPlatform"
                      :key="item.daihuo_id"
                      :label="`${item.daihuo_nickname}(${item.daihuo_account})`"
                      :value="item.daihuo_id" />
                  </el-select>
                  <el-button
                    :disabled="item.disabled&&!checkPermissionByMeta('media_dhAccountManage',$route.meta.page_functions)=='9'"
                    style="padding: 6px 6px;"
                    icon="el-icon-more"
                    @click="handleChangeMore(item)"/>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :prop="'launch_list.'+ index +'.sore_platform_link'"
                  :rules="rules.sore_platform_link"
                  label="店铺平台商品链接"
                  label-width="80px">
                  <el-input
                    v-trim
                    :disabled="item.disabled&&!checkPermissionByMeta('media_dhAccountManage',$route.meta.page_functions)=='9'"
                    v-model="item.sore_platform_link"
                    placeholder="店铺平台商品链接"
                    style="width:100%;"
                    @blur="handlePlatformLinkBlur($event,item)" />
                </el-form-item>
              </el-col>
              <el-col :span="4">
                <el-form-item
                  :prop="'launch_list.'+ index +'.itemid'"
                  :rules="rules.itemid"
                  label="店铺平台商品ID"
                  label-width="80px">
                  <el-input
                    v-trim
                    v-model="item.itemid"
                    disabled
                    placeholder="店铺平台商品ID"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="5">
              <!-- <el-col v-if="formdata.acceptObj.plateform_code=='dy'||formdata.acceptObj.plateform_code=='ks'||formdata.acceptObj.plateform_code=='xhs'" :span="4">
                <el-form-item
                  :rules="rules.is_platform_reported"
                  :prop="'launch_list.'+ index +'.is_platform_reported'"
                  label="是否平台下单"
                  label-width="80px">
                  <el-select
                    v-trim v-model="item.is_platform_reported"
                    placeholder="是否平台下单"
                    style="width:100%;">
                    <el-option v-for="item in baseInfo.PlatformReportedStatus" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col> -->
              <el-col
                v-if="formdata.acceptObj.plateform_code=='dy'||formdata.acceptObj.plateform_code=='ks'||formdata.acceptObj.plateform_code=='xhs'"
                :span="4">
                <el-form-item
                  :rules="rules.put_demand"
                  :prop="'launch_list.'+ index +'.put_demand'"
                  label="投放需求"
                  label-width="80px">
                  <el-select
                    v-trim
                    v-model="item.put_demand"
                    :disabled="item.disabled"
                    placeholder="投放需求"
                    style="width:100%;" >
                    <el-option v-for="item in baseInfo.Put_DemandType" :key="item.value" :label="item.name" :value="item.value" />
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col v-if="formdata.acceptObj.plateform_code=='wb'" :span="4">
                <el-form-item
                  :prop="'launch_list.'+ index +'.hot_cost'"
                  label="热门费"
                  label-width="80px">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :precision="2"
                    :min="0"
                    v-model="item.hot_cost"
                    :disabled="item.disabled"
                    placeholder="热门费"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
              <el-col :span="5">
                <el-form-item
                  :prop="'launch_list.'+ index +'.authorize_type'"
                  label="是否视频授权"
                  label-width="80px">
                  <el-select
                    v-trim
                    v-model="item.authorize_type"
                    :disabled="item.disabled"
                    placeholder="投放需求"
                    style="width:100%;" >
                    <el-option v-for="item in baseInfo.celeb_promote_authorize_type" :key="+item.value" :label="item.name" :value="+item.value" />
                  </el-select>
                  <el-row
                    v-if="+item.authorize_type === 2"
                    style="cursor:pointer;color:#409EFF;margin-top:8px;"
                    class="fr"
                    @click.native="gotoPomoteAuthorizeInfo()"
                  >付费视频授权须提交授权申请</el-row>
                </el-form-item>
              </el-col>
              <el-col :span="8">
                <el-form-item
                  :prop="'launch_list.'+ index +'.remedial_measure'"
                  label="补救措施"
                  label-width="80px">
                  <el-input
                    v-trim
                    v-model="item.remedial_measure"
                    :disabled="item.disabled"
                    placeholder="补救措施"
                    style="width:100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="5">
              <el-col :span="24">
                <el-form-item
                  :prop="'launch_list.'+ index +'.img_urls'"
                  :rules="rules.img_urls"
                  label="发布截图"
                  label-width="80px">
                  <UploadFile
                    :is-allow="!item.disabled"
                    :files="item.img_urls"
                    :accepted-files="'.jpg,.gif,.png,'"
                    :max-files="9999"
                    :disabled="true"
                    @changeFile="changeFile($event,item)" />
                </el-form-item>
              </el-col>
            </el-row>
            <div v-if="formdata.dismissed_suggestions&&index===0" class="fz-m" style="color:#df293f">{{ formdata.dismissed_suggestions }}</div>
            <div v-if="item.id">
              <!-- 推荐理由 -->
              <el-collapse class="mg_10_0">
                <el-collapse-item name="1">
                  <template slot="title">
                    <div class="bold">推荐理由</div>
                  </template>
                  <div>{{ formdata.remark }}</div>
                </el-collapse-item>
              </el-collapse>
              <!-- 转赞评数据 -->
              <el-row v-if="acceptObj.check_status>10&&+acceptObj.check_status===23" :gutter="5" class="mg_10_0">
                <el-col>
                  <div class="title flex_between_center">
                    <span class="bold">验收时转赞评数据</span>
                  </div>
                  <div class="pd10 border">
                    <div v-if="!item.can_edit" class="colord9 fz-s mg_bom_05">今日爬取异常，请输入数据</div>
                    <el-row :gutter="5">
                      <el-col :span="4">
                        <el-form-item
                          :rules="formdata.settlement_type==1&&formdata.acceptObj.cost>0?rules.read_count:rules.read_count1"
                          :prop="'launch_list.'+ index +'.read_count'"
                          label="曝光/阅读量"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            v-model="item.read_count"
                            :disabled="item.disabled"
                            placeholder="曝光/阅读量" />
                        </el-form-item>
                      </el-col>
                      <el-col v-if="formdata.acceptObj.plateform_code != 'wx'" :span="4">
                        <el-form-item
                          :rules="rules.comment_count"
                          :prop="'launch_list.'+ index +'.comment_count'"
                          label="评论"
                          label-width="110px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.comment_count"
                            placeholder="评论"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                      <el-col :span="4">
                        <el-form-item
                          :rules="rules.agree_count"
                          :prop="'launch_list.'+ index +'.agree_count'"
                          label="点赞"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.agree_count"
                            placeholder="点赞"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                      <el-col
                        v-if="formdata.acceptObj.plateform_code != 'xhs' && formdata.acceptObj.plateform_code != 'wx' && formdata.acceptObj.plateform_code != 'ks'"
                        :span="4">
                        <el-form-item
                          :rules="rules.forward_count"
                          :prop="'launch_list.'+ index +'.forward_count'"
                          label="转发"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.forward_count"
                            placeholder="转发"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                      <el-col v-if="formdata.acceptObj.plateform_code == 'xhs'" :span="4">
                        <el-form-item
                          :rules="rules.collect_count"
                          :prop="'launch_list.'+ index +'.collect_count'"
                          label="收藏"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.collect_count"
                            placeholder="收藏"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                      <el-col v-if="formdata.acceptObj.plateform_code == 'bz'" :span="4">
                        <el-form-item
                          :rules="rules.barrage_count"
                          :prop="'launch_list.'+ index +'.barrage_count'"
                          label="弹幕"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.barrage_count"
                            placeholder="弹幕"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                      <el-col v-if="formdata.acceptObj.plateform_code == 'wx'" :span="4">
                        <el-form-item
                          :rules="rules.see_count"
                          :prop="'launch_list.'+ index +'.see_count'"
                          label="在看"
                          label-width="80px">
                          <el-input-number
                            v-trim
                            :controls="false"
                            :min="0"
                            :disabled="item.disabled"
                            v-model="item.see_count"
                            placeholder="在看"
                            style="width:100%;" />
                        </el-form-item>
                      </el-col>
                    </el-row>
                  </div>
                </el-col>
              </el-row>
              <!-- 爬取数据 转赞评 -->
              <el-row v-if="acceptObj.check_status>10" :gutter="5" class="mg_10_0">
                <el-col :span="24">
                  <div class="title flex_between_center">
                    <span class="bold">转赞评数据</span>
                    <span v-if="item.crawl_time" class="fz-s">最近爬取时间：{{ parseTime(item.crawl_time, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
                  </div>
                  <CommonTable
                    ref="commonTable"
                    :key="`commonTable${item.id}`"
                    :total="0"
                    :list="item.launchList"
                    :field-conf="item.launchFieldConf"
                    :list-loading="item.launchListLoading"
                  >
                    <template slot="day_index" slot-scope="scope">
                      <span v-if="scope.row.day_index&&scope.row.is_check!=1">第{{ scope.row.day_index }}天</span>
                      <span v-if="scope.row.is_check==1">验收时</span>
                    </template>
                  </CommonTable>
                </el-col>
              </el-row>
              <!-- 效果数据 -->
              <el-row v-if="acceptObj.check_status>10&&formdata.dhshow_flag" :gutter="5" class="mg_10_0">
                <el-col>
                  <div class="title flex_between_center">
                    <span class="bold">效果数据(展示15天数据)</span>
                    <span v-if="item.get_time" class="fz-s">最后更新时间：{{ parseTime(item.get_time, '{y}-{m}-{d} {h}:{i}:{s}') }}</span>
                  </div>
                  <CommonTable
                    ref="promoteTable"
                    :key="item.id"
                    :total="0"
                    :list="item.list"
                    :field-conf="item.fieldConf"
                    :list-loading="item.listLoading"
                  >
                    <template slot="enterShopPvTk" slot-scope="scope">
                      <span>{{ item.platform==='1'&&(!scope.row.enterShopPvTk || scope.row.enterShopPvTk ==='0')? '-': scope.row.enterShopPvTk }}</span>
                    </template>
                    <template slot="cvrPercent" slot-scope="scope">
                      <span>{{ item.platform==='1'&&(!scope.row.cvrPercent || ['0.00%','0%'].includes(scope.row.cvrPercent))? '-': scope.row.cvrPercent }}</span>
                    </template>
                  </CommonTable>
                </el-col>
              </el-row>
              <!-- 补录数据 -->
              <el-row v-if="formdata.is_show_daihuo_add">
                <el-divider content-position="left">推广带货金额补录</el-divider>
                <el-form-item
                  :prop="'launch_list.'+ index +'.daihuo_add_amount'"
                  :rules="rules.daihuo_add_amount"
                  label="带货金额"
                  label-width="80px">
                  <el-input-number
                    v-trim
                    :controls="false"
                    :precision="2"
                    :min="0"
                    v-model="item.daihuo_add_amount"
                    :disabled="isNotCreateUserId || item.disabled"
                    placeholder="请输入推广带货金额"
                    class="wth_200" />
                </el-form-item>
                <el-col :span="24">
                  <el-form-item
                    :prop="'launch_list.'+ index +'.file_list'"
                    :rules="rules.file_list"
                    label="带货截图"
                    label-width="80px">
                    <UploadFile
                      id="file_list"
                      :version="2"
                      :is-allow="!item.disabled"
                      :files="item.file_list"
                      :max-files="9999"
                      :disabled="isNotCreateUserId || item.disabled"
                      @changeFileList="uploadFile($event,item)"/>
                  </el-form-item>
                </el-col>
              </el-row>
            </div>
          </div>
          <!-- 优惠券 -->
          <div v-if="acceptObj.check_status > 10 && formdata.is_show_coupon>0" class="coupon_wrapper">
            <div class="title flex_between_center">
              <el-divider content-position="left">优惠券</el-divider>
            </div>
            <el-table
              ref="table"
              :key="1"
              :data="formdata.coupon_summary.coupon_detail_list"
              :summary-method="summaryMethod"
              class="tableStyle2"
              border
              stripe
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              show-summary
            >
              <el-table-column label="优惠券名称" prop="coupon_name" align="center" min-width="200">
                <template slot-scope="scope">
                  <el-select
                    v-trim
                    v-if="scope.row.type=='create'"
                    v-model="formdata.couponObj"
                    :remote-method="(query)=>{remoteMethod(query)}"
                    :loading-coupon="loadingCoupon"
                    style="width:100%"
                    value-key="id"
                    filterable
                    remote
                    reserve-keyword
                    placeholder="请输入优惠券名称"
                    @change="handleSelectCoupon">
                    <el-option v-for="item in couponList" :key="item.id" :label="item.coupon_name" :value="item" />
                  </el-select>
                  <span v-else>{{ scope.row.coupon_name }}</span>
                </template>
              </el-table-column>
              <el-table-column label="优惠券有效期" align="left" width="150">
                <template v-if="scope.row.type!=='create'" slot-scope="scope">
                  <div>
                    <span>{{ scope.row.coupon_validity_date }}</span>-
                  </div>
                  <span>{{ scope.row.coupon_validity_date_end }}</span>
                </template>
              </el-table-column>
              <el-table-column label="状态" prop="coupon_status" align="left" width="150">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='create'&&scope.row.coupon_status==10">待关联</span>
                  <span v-if="scope.row.type!=='create'&&scope.row.coupon_status==20">待确认</span>
                  <span v-if="scope.row.type!=='create'&&scope.row.coupon_status==30">已确认</span>
                </template>
              </el-table-column>
              <el-table-column label="返佣订单净额" prop="sale_money" align="right" width="150">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='create'">{{ number_format(scope.row.sale_money) }}</span>
                </template>
              </el-table-column>
              <el-table-column label="返佣金额" prop="back_commission_money" align="right" width="150">
                <template slot-scope="scope">
                  <span v-if="scope.row.type!=='create'">{{ number_format(scope.row.back_commission_money) }}</span>
                </template>
              </el-table-column>
              <el-table-column :show-overflow-tooltip="true" label="操作" prop="product" align="center" min-width="50">
                <template slot-scope="scope">
                  <span
                    v-if="scope.row.type!=='create'"
                    class="el-icon-delete"
                    style="color:#f56c6c;cursor:pointer;"
                    @click="handleDelCoupon(scope.row,scope.$index)"></span>
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div v-if="acceptObj.check_status > 10" class="comment_wrapper">
            <div class="title flex_between_center">
              <el-divider content-position="left">合作评价</el-divider>
            </div>
            <el-row style="padding-bottom: 10px;">
              <el-col :span="5" class="fz-m">媒介专员评价</el-col>
              <el-col :span="5">
                <el-rate
                  v-trim
                  v-model="formdata.media_person_score"
                  :disabled="!formdata.check_power.has_mediaGroup_power" />
              </el-col>
              <el-col :span="14">
                <el-input
                  v-trim
                  v-model="formdata.media_person_comment"
                  :disabled="!formdata.check_power.has_mediaGroup_power"
                  type="textarea"
                  rows="1" />
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="5" class="fz-m">店长/品牌经理评价</el-col>
              <el-col :span="5">
                <el-rate v-trim v-model="formdata.manager_score" :disabled="!formdata.check_power.has_shopowner_power" />
              </el-col>
              <el-col :span="14">
                <el-input
                  v-trim
                  v-model="formdata.manager_comment"
                  :disabled="!formdata.check_power.has_shopowner_power"
                  type="textarea"
                  rows="1" />
              </el-col>
            </el-row>
          </div>

          <div v-if="acceptObj.check_status != 10 && acceptObj.check_status != 15" class="confirm_wrapper">

            <div class="title flex_between_center">
              <el-divider content-position="left">验收确认</el-divider>
            </div>
            <el-row style="margin-bottom: 10px;height: 30px;">
              <el-col :span="5" class="fz-m">验收人</el-col>
              <el-col :span="5" class="fz-s">{{ formdata.accepter_name }}</el-col>
            </el-row>
            <el-row style="padding-bottom: 10px">
              <el-col :span="5" class="fz-m">业务主管</el-col>
              <el-col :span="5">
                <!-- 更改验收确认逻辑 ---来自2024/1/22 陈中晟的需求 -->
                <span v-if="formdata.director_confirm !== 0" class="fz-s">{{ formdata.director_name }}</span>
                <el-button
                  v-else
                  :disabled="!formdata.has_check_power"
                  type="primary"
                  @click="handleDirector">验收确认</el-button>
              </el-col>
              <el-col :span="14">
                <el-input
                  v-trim
                  :disabled="!formdata.check_power.has_leader_power"
                  v-model="formdata.director_person_comment"
                  type="textarea"
                  rows="1" />
              </el-col>
            </el-row>
            <!-- <el-row>
              <el-col :span="5" class="fz-m">财务主管</el-col>
              <el-col :span="5">
                <el-button
                  v-if="formdata.data_confirm === 0 && formdata.media_person_score>0 && formdata.director_confirm >0"
                  :disabled="!formdata.check_power.has_finance_power"
                  type="primary"
                  @click="handleDataConfirm">验收确认</el-button>
                <span v-else class="fz-s">{{ formdata.data_person_name }}</span>
              </el-col>
              <el-col :span="14">
                <el-input
                  v-trim
                  :disabled="!formdata.check_power.has_finance_power"
                  v-model="formdata.data_person_comment"
                  type="textarea"
                  rows="1" />
              </el-col>
            </el-row> -->
          </div>
        </div>
      </el-form>
      <div class="footer">
        <div></div>
        <div >
          <el-button :disabled="false" @click="drawerVisible = false">取 消</el-button>
          <span v-if="acceptObj.type==='promotelmplementtation'" class="ml_10">
            <el-button v-if="acceptObj.check_status==25&&(formdata.check_power.has_leader_power||formdata.check_power.has_finance_power)" type="primary" @click="handleReject">驳 回</el-button>
            <el-button :loading="sureLoading?true:false" :disabled="sureLoading?true:false" type="primary" @click="handleSubmit('save')">
              {{ acceptObj.check_status == 10 ? "确认发布":"保 存" }}</el-button>
            <el-button v-if="acceptObj.check_status == 23" :loading="sureLoading?true:false" :disabled="sureLoading?true:false" type="primary" @click="handleSubmit('approve')">保存并发起验收</el-button>
            <el-button
              v-if="formdata.check_power.is_creator && formdata.acceptObj.check_status < 30 && formdata.acceptObj.check_status > 10"
              :loading="revokeLoading"
              type="primary"
              @click="handleRevoke">撤回</el-button>
          </span>
        </div>
      </div>
    </div>
    <AddTakeGoodsAccount ref="AddTakeGoodsAccount" :opr-type="0" :accept-obj="acceptObj" :daihuo-info="daihuoInfo" title-name="添加带货账号" @saveCeleAccount="saveCeleAccount" />
    <TakeGoodsAccountList ref="TakeGoodsAccountList" :accept-obj="acceptObj" :daihuo-info="daihuoInfo" :check-power="formdata.check_power" @associationCele="saveCeleAccount" />
    <!-- 驳回弹窗 -->
    <el-dialog
      :visible.sync="dialogRejectVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="450px">
      <el-form ref="rejectForm" :model="rejectFormdata" class="coupon" label-width="80px" label-position="top">
        <el-form-item
          :rules="[
            { required: true, message: '请输入驳回意见', trigger: 'change' }
          ]"
          prop="dismissed_suggestions"
          label="驳回意见">
          <el-input v-trim v-model="rejectFormdata.dismissed_suggestions" type="textarea" rows="2" placeholder="驳回意见"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogRejectVisible = false">取消</el-button>
        <el-button :loading="rejectLoading" type="primary" @click="submitApply('rejectForm')">确认</el-button>
      </div>
    </el-dialog>
  </el-drawer>
</template>

<script>
import {
  GetBaseData
} from '@/api/common'
import Api from '@/api/mediaPromotion/promoteImplementation'
import RedHead from '../components/RedHead'
import UploadFile from '@/components/UploadFile'
import DiscountCoupon from '../components/DiscountCoupon'
import AddTakeGoodsAccount from '../components/AddTakeGoodsAccount'
import TakeGoodsAccountList from '../components/TakeGoodsAccountList'
import {
  rideClac,
  parseTime,
  addClac,
  number_format
} from '@/utils/index'
import checkPermission from '@/utils/permission' // 开发权限判断函数
import _ from 'lodash'
import CommonTable from '@/components/CommonTable'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { mapGetters } from 'vuex'

export default {
  name: 'PromotionAccept',
  components: {
    RedHead,
    UploadFile,
    DiscountCoupon,
    AddTakeGoodsAccount,
    TakeGoodsAccountList,
    CommonTable
  },
  props: {
    acceptObj: {
      type: Object,
      default: () => {}
    }, // check_status = 20 验收中才能进行业务主管和财务主管进行操作
    flagDetail: {
      // 是否是详情
      type: Boolean,
      default: false
    }
  },
  data() {
    var validateLink = (rule, value, callback) => {
      // 区分发布和验收：发布时只校验格式，验收时再获取爬取数据
      const launch = this.formdata.launch_list.find(l => l.publish_link === value)
      if (this.acceptObj.check_status === 10) {
        Api[this.checkUrlList[0]]({
          url: value,
          plateform_code: this.acceptObj.plateform_code,
          launch_id: launch.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            if (res.data.res_content) {
              callback()
            } else {
              callback(new Error(res.data.res_message))
            }
          } else {
            this.sureLoading = false
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        callback()
      }
    }
    return {
      BASE_CDN_API: process.env.BASE_CDN_API,
      loading: false,
      sureLoading: false,
      drawerVisible: false,
      formdata: {
        launch_list: [],
        acceptObj: {},
        check_power: {},
        coupon_summary: {},
        delete_launch_id: []
      },
      rules: {
        publish_link: [{
          required: true,
          message: '发布链接不能为空',
          trigger: 'blur'
        },
        {
          validator: validateLink,
          trigger: 'blur'
        }
        ],
        launch_date_actual: {
          required: true,
          message: '请选择实际投放日期',
          trigger: 'change'
        },
        img_urls: {
          required: true,
          message: '请上传发布截图',
          trigger: 'change'
        },
        platform: {
          required: true,
          message: '请选择店铺平台',
          trigger: 'change'
        },
        daihuo_id: {
          required: true,
          message: '请选择带货账号',
          trigger: 'change'
        },
        sore_platform_link: {
          required: true,
          message: '请输入店铺平台商品链接',
          trigger: 'change'
        },
        itemid: {
          required: true,
          message: '请输入店铺平台商品ID',
          trigger: 'change'
        },
        is_platform_reported: {
          required: true,
          message: '是否平台报备',
          trigger: 'change'
        },
        put_demand: {
          required: true,
          message: '请输入投放需求',
          trigger: 'change'
        },
        authorize_type: {
          required: true,
          message: '请选择是否视频授权',
          trigger: 'change'
        },
        read_count: {
          required: true,
          message: '请输入曝光/阅读量',
          trigger: 'change'
        },
        read_count1: {
          required: false
        },
        comment_count: {
          required: true,
          message: '请输入评论数',
          trigger: 'change'
        },
        agree_count: {
          required: true,
          message: '请输入点赞数',
          trigger: 'change'
        },
        forward_count: {
          required: true,
          message: '请输入转发数',
          trigger: 'change'
        },
        collect_count: {
          required: true,
          message: '请输入收藏数',
          trigger: 'change'
        },
        barrage_count: {
          required: true,
          message: '请输入弹幕数',
          trigger: 'change'
        },
        see_count: {
          required: true,
          message: '请输入在看',
          trigger: 'change'
        },
        file_list: {
          required: true,
          message: '请上传带货截图',
          trigger: 'change'
        },
        daihuo_add_amount: {
          required: true,
          message: '请输入带货金额',
          trigger: ['change', 'blur']
        }
      },
      title: '',
      initialLaunchData: { // 暂时不用，后端反默认值
        publish_link: '',
        launch_date_actual: '',
        platform_hot_cost: '',
        platform_simple_cost: '',
        store_count: '',
        see_count: '',
        img_uri_list: [],
        img_uris: '',
        onlyId: Math.random().toString(36).substr(2),
        platform: '0',
        is_platform_reported: '0',
        put_demand: '0'
      },
      loadingCoupon: false, // 优惠券loading
      couponList: [], // 优惠券list
      revokeLoading: false, // 撤回loading
      checkUrlList: [
        'CheckUrlIsCorrect',
        'CheckUrlHasData'
      ],
      baseInfo: {},
      daihuoInfo: {},
      listQuery: {
        page_size: 15,
        page_no: 1
      },
      dialogRejectVisible: false,
      rejectFormdata: {
        dismissed_suggestions: ''
      },
      rejectLoading: false
    }
  },
  computed: {
    ...mapGetters(['userinfo']),
    isNotCreateUserId() {
      return this.userinfo.id !== this.acceptObj.create_user_id
    }
  },
  methods: {
    number_format,
    rideClac,
    addClac,
    parseTime,
    checkPermission,
    checkPermissionByMeta,
    gotoPomoteAuthorizeInfo() {
      this.drawerVisible = false
      this.$router.push({
        name: 'promoteVidoAuthorizeApplyModule',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
        }
      })
    },
    async getInfo() {
      await GetBaseData({
        codetypes:
          'CelebrPromotePlatform,PlatformReportedStatus,Put_DemandType,celeb_promote_authorize_switch,celeb_promote_authorize_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    handleOpen() {
      this.drawerVisible = true
      this.getInfo()
      this.handleGetDetail()
    },
    handleGetDetail() {
      this.loading = true
      Api.GetWorkComment({
        work_id: this.acceptObj.work_id
      }).then((res) => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          this.formdata.acceptObj = this.acceptObj

          // 投放信息已经验收确认的不允许改，但允许新增
          if (this.formdata.work_status == 60) {
            this.formdata.launch_list.forEach(record => {
              record.disabled = true
            })
          }
          if (this.formdata.dhshow_flag) {
            this.formdata.launch_list.forEach(record => {
              this.$set(record, 'onlyId', Math.random()
                .toString(36)
                .substr(2))
              record.platform = record.platform ? record.platform : '0'
              record.daihuo_id = record.daihuo_id ? record.daihuo_id : null
              this.handleGetCelebPromoteDHInfo(record)
            })
          }
          if (this.acceptObj.check_status > 10) {
            this.formdata.launch_list.forEach(record => {
              if (record.id) {
                this.$set(record, 'list', [])
                this.$set(record, 'fieldConf', {})
                this.$set(record, 'listLoading', true)
                this.$set(record, 'launchList', [])
                this.$set(record, 'launchFieldConf', {})
                this.$set(record, 'launchListLoading', true)
                this.$set(record, 'daihuo_add_amount', record.daihuo_add_amount === null ? undefined : record.daihuo_add_amount)
                this.$set(record, 'initFileList', _.cloneDeep(record.file_list) || []) // 记录原始文件列表，方便保存时传参删除文件id列表：del_id_list
                if (this.formdata.dhshow_flag) {
                  this.getGoodsList(record)
                }
                this.getLaunchHistory(record)
              }
            })
          }
          const initialCouponData = {
            type: 'create'
          }
          this.formdata.coupon_summary.coupon_detail_list.push(initialCouponData) // 优惠券

          this.title = `推广验收—${this.formdata.work_no}`
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.$nextTick(() => {
          this.$refs['formsend'].clearValidate()
        })
      })
    },
    // 效果数据
    getGoodsList(record) {
      Api.GetTg_Alimama_Media_Promotion({ ...this.listQuery, work_id: this.formdata.acceptObj.work_id, work_launch_id: record.id }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$set(record, 'list', res.data.res_content.data_list)
          this.$set(record, 'fieldConf', res.data.res_content.field_conf)
          this.$set(record, 'listLoading', false)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
      })
    },
    // 失去焦点后获取店铺平台商品ID
    handlePlatformLinkBlur(e, record) {
      if (e.target.value) {
        Api.CheckItemUrlIsCorrect({ url: e.target.value }).then(res => {
          if (+res.data.res_status_code === 0) {
            this.$set(record, 'itemid', res.data.res_content)
          } else {
            this.$set(record, 'itemid', null)
            this.$message({
              type: 'error',
              message: res.data.res_message, duration: '5000'
            })
          }
        })
      }
    },
    // 获取投后数据
    getLaunchHistory(record) {
      Api.GetLaunchHistoryByLanunchId({ ...this.listQuery, launch_id: record.id }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$set(record, 'launchList', res.data.res_content.data_list)
          this.$set(record, 'launchFieldConf', res.data.res_content.field_conf)
          this.$set(record, 'launchListLoading', false)
          if (record.launchList && record.launchList.length) {
            this.$set(record, 'read_count', record.launchList[0].read_count) // 曝光阅读量
            this.$set(record, 'agree_count', record.launchList[0].digg_num) // 点赞
            this.$set(record, 'forward_count', record.launchList[0].share_num) // 转发
            this.$set(record, 'can_edit', record.launchList[0].can_edit) // 是否可以编辑
            this.$set(record, 'collect_count', record.launchList[0].collect_num) // 收藏
            this.$set(record, 'barrage_count', record.launchList[0].danmu_num) // 弹幕
            this.$set(record, 'comment_count', record.launchList[0].comment_num) // 评论
            this.$set(record, 'see_count', record.launchList[0].see_count) // 在看
            this.$set(record, 'crawl_time', record.launchList[0].create_time) // 爬取时间
          } else {
            this.$set(record, 'read_count', 0) // 曝光阅读量
            this.$set(record, 'agree_count', 0) // 点赞
            this.$set(record, 'forward_count', 0) // 转发
            this.$set(record, 'can_edit', 0) // 是否可以编辑
            this.$set(record, 'collect_count', 0) // 收藏
            this.$set(record, 'barrage_count', 0) // 弹幕
            this.$set(record, 'comment_count', 0) // 评论
            this.$set(record, 'see_count', 0) // 在看
            this.$set(record, 'crawl_time', 0) // 爬取时间
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message, duration: '5000'
          })
        }
        this.$nextTick(() => {
          this.$refs['formsend'].clearValidate()
        })
      })
    },
    /**
     * 带货账号下拉数据随店铺平台而变
     */
    handlePlatformChange(val, item) {
      this.$set(item, 'daihuo_id', null)
      this.handleGetCelebPromoteDHInfo(item)
    },
    /**
     * 获取带货账号下拉数据
     * celeb_id 红人id
     * platform 店铺平台
     */
    handleGetCelebPromoteDHInfo(record) {
      return new Promise(resolve => {
        Api.GetCeleb_Promote_DHInfo({
          celeb_id: this.acceptObj.celeb_id,
          platform: record.platform
        }).then((res) => {
          if (+res.data.res_status_code === 0) {
            resolve()
            this.$set(record, 'cargoPlatform', res.data.res_content)
            if (record.cargoPlatform && record.cargoPlatform.length === 1) {
              this.$set(record, 'daihuo_id', record.cargoPlatform[0].daihuo_id)
            }
            record.cargoPlatform.find(c => c.id == record.daihuo_id) ? '' : this.$set(record, 'daihuo_id', undefined)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    },
    // 直接创建
    handleAddAccount(item) {
      this.daihuoInfo = item
      this.$refs.AddTakeGoodsAccount.handleOpen()
    },
    async saveCeleAccount(data) {
      if (data) {
        // 获取当前投放info
        const obj = this.formdata.launch_list.find(item => item.onlyId === this.daihuoInfo.onlyId)
        await this.handleGetCelebPromoteDHInfo(obj)
        // 获取最新的投放info
        const obj1 = this.formdata.launch_list.find(item => item.onlyId === this.daihuoInfo.onlyId)
        const account = obj1.cargoPlatform.find(item => item.daihuo_account === data.row.daihuo_account)
        if (!data.type && account) {
          // type=0 关联 1取消关联 2新增、修改   确认关联 带货账号为已关联的账号
          this.$set(obj1, 'daihuo_id', account.daihuo_id)
        } else if (data.type) {
          !account && obj1.daihuo_id === data.row.id && this.$set(obj1, 'daihuo_id', null)
        }
      }
    },
    // 新增投放info
    handleAddLaunch() {
      const initialLaunchData = _.cloneDeep(this.initialLaunchData)
      this.formdata.launch_list.push(initialLaunchData)
      this.handleGetCelebPromoteDHInfo(this.formdata.launch_list[this.formdata.launch_list.length - 1])
    },
    // 删除投放info
    handleDelLaunch(item, index) {
      this.$confirm(
        '确认删除吗？',
        '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      ).then(() => {
        this.formdata.launch_list.splice(index, 1)
        if (!item.id) return
        this.formdata.delete_launch_id.push(item.id)
      })
        .catch(() => {

        })
    },
    handleSubmit(operation) {
      const { acceptObj, settlement_type, launch_list } = this.formdata
      if (+acceptObj.check_status === 23) {
        let arr = []
        let warnStr = ''
        if (+settlement_type === 1 && acceptObj.cost > 0) {
          // 平台下单并且花费大于0
          arr = launch_list.filter(item => item.read_count === 0)
          warnStr = '曝光/阅读量不可为0'
          if (arr && arr.length) {
            return this.$message({
              type: 'warning',
              message: warnStr,
              duration: 5000
            })
          }
        }
        // 根据不同平台验证评论、点赞、收藏等参数不可同时为0
        const platformMap = {
          xhs: ['comment_count', 'agree_count', 'collect_count'],
          bz: ['comment_count', 'agree_count', 'forward_count', 'barrage_count'],
          wx: ['agree_count', 'see_count'],
          ks: ['comment_count', 'agree_count'],
          default: ['comment_count', 'agree_count', 'forward_count']
        }
        const keyMap = {
          collect_count: '收藏',
          agree_count: '点赞',
          comment_count: '评论',
          forward_count: '转发',
          barrage_count: '弹幕',
          see_count: '在看'
        }
        const platformKeys = platformMap[acceptObj.plateform_code] || platformMap.default
        const zerolength = platformKeys.filter(key => launch_list.every(item => item[key] === 0))
        const zeroTipMsg = zerolength.map(key => keyMap[key])
        if (zerolength.length) {
          return this.$message({
            type: 'warning',
            message: zeroTipMsg.join(',') + '不可同时为0',
            duration: 5000
          })
        }
      }
      this.sureLoading = true
      this.$refs['formsend'].validate(valid => {
        if (valid) {
          const formdata = _.cloneDeep(this.formdata)
          formdata.coupon_summary.coupon_detail_list.pop() // 删除优惠券list中的type
          const work_type_name = formdata.acceptObj.work_type_name
          const celeb_id = formdata.acceptObj.celeb_id
          //! 媒介专员和合作评价与打分为必填
          if (operation === 'approve' && this.acceptObj.check_status > 10 && (!formdata.media_person_score || !formdata
            .media_person_comment)) {
            this.sureLoading = false
            return this.$message({
              type: 'error',
              message: '媒介专员打分与评论需必填！'
            })
          }
          /* 团购优惠券必填限制去掉 */
          // 如果是团购形式，优惠券必填项work_type_name =='团购'
          // if (work_type_name == "团购") {
          //   if (formdata.coupon_summary.coupon_detail_list.length===0) {
          //     return this.$message({
          //       type: "error",
          //       message: "团购形式优惠券需必填"
          //     });
          //   }
          // }
          //! 找出优惠券的所有红人id，是否与带出的红人id相同
          const couFlag = formdata.coupon_summary.coupon_detail_list.every(item => item.celeb_id == celeb_id)
          formdata.launch_list.forEach(Element => {
            if (Element.id) {
              if (!Element.initFileList.length < 1) return
              Element.del_id_list = []
              Element.initFileList.forEach(i => {
                if (!Element.file_list.some(j => j.id && i.id === j.id)) {
                  Element.del_id_list.push(i.id)
                }
              })
              delete Element.initFileList
            }
          })
          if (!couFlag) {
            this.$confirm(
              '优惠券红人昵称信息与推广不同，确认使用这张优惠券计算返佣或ROI？',
              '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }
            )
              .then(() => {
                this.handleSave(formdata, operation)
              })
              .catch(() => {
                this.sureLoading = false
                this.$message({
                  type: 'info',
                  message: '已取消'
                })
              })
          } else {
            this.handleSave(formdata, operation)
          }
        } else {
          this.sureLoading = false
          return false
        }
      })
    },
    // 点击确定验收的接口
    handleSave(formdata, operation) {
      const save_role = +this.acceptObj.check_status === 30
      Api.CheckCommentWork({
        ...formdata,
        operation,
        save_role
      }).then(res => {
        this.sureLoading = false
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
          this.drawerVisible = false
          this.$emit('handleEmitList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 上传截图
    changeFile(img, item) {
      this.$set(item, 'img_urls', img)
    },
    // 上传带货截图
    uploadFile(val, item) {
      this.$set(item, 'file_list', val)
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    //! 优惠券远程搜索
    remoteMethod(query) {
      if (query !== '') {
        this.loadingCoupon = true
        const work_id = this.formdata.acceptObj.work_id
        Api.GetCouponList({
          work_id,
          coupon_name: query
        }).then(res => {
          this.loadingCoupon = false
          if (res.data.res_status_code == 0) {
            this.couponList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.couponList = []
      }
    },
    // 選擇優惠券
    handleSelectCoupon(val) {
      this.$set(this.formdata, 'couponObj', {})
      const couponId = val.id
      const flag = this.formdata.coupon_summary.coupon_detail_list.some(item => item.id === couponId)
      if (flag) {
        return this.$message({
          type: 'error',
          message: '此优惠券已经选择'
        })
      }
      const data = {
        id: val.id,
        celeb_id: val.celeb_id,
        coupon_name: val.coupon_name,
        coupon_status: val.commission_status,
        sale_money: (val.actual_money - val.refund_money).toFixed(2),
        back_commission_money: val.back_commission_money,
        coupon_validity_date: val.coupon_validity_date,
        coupon_validity_date_end: val.coupon_validity_date_end
      }
      this.formdata.coupon_summary.coupon_detail_list.splice(-1, 0, data)

      this.$nextTick(() => {
        const scrollHeight = this.$refs['container'].scrollHeight
        this.$refs['container'].scrollTop = scrollHeight
      })
    },
    // 删除优惠券
    handleDelCoupon(record, index) {
      this.$confirm(
        '确认删除优惠券后，将不使用这张优惠券计算本次推广的返佣或ROI？',
        '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          this.formdata.coupon_summary.coupon_detail_list.splice(index, 1)
        })
        .catch(() => {})
    },
    //! 业务主管确认
    handleDirector() {
      this.handleTwoRoleCheck(1)
    },
    //! 财务主管确认需要判断是否全部优惠券已确认
    handleDataConfirm() {
      const flag = this.formdata.coupon_summary.coupon_detail_list.some(item => {
        return item.coupon_status == 10
      })
      if (flag) {
        return this.$message({
          type: 'error',
          message: '需要先确认返佣金额，才能完成验收确认'
        })
      }
      this.handleTwoRoleCheck(2)
    },
    //! 业务以及财务主管确认
    handleTwoRoleCheck(type) {
      // if (this.formdata.dhshow_flag && this.acceptObj.check_status > 10) {
      //   const res = this.formdata.launch_list.every(item => !item.list || (item.list && item.list.length < 1))
      //   if (res) {
      //     return this.$message({
      //       type: 'error',
      //       message: '带货数据异常，请检查淘客ID、商品ID是否录入有误!'
      //     })
      //   }
      // }
      Api.TwoRoleCheck({
        type,
        work_id: this.formdata.acceptObj.work_id
      }).then(res => {
        if (res.data.res_status_code == 0) {
          this.formdata.director_confirm = 1
          this.formdata.data_confirm = 1
          this.drawerVisible = false
          this.$emit('handleEmitList')
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 撤回
    handleRevoke() {
      this.revokeLoading = true
      Api.ReBack({
        work_id: this.formdata.acceptObj.work_id
      }).then(res => {
        this.revokeLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '撤回成功！'
          })
          this.drawerVisible = false
          this.$emit('handleEmitList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 点击更多按钮,进行选择
    handleChangeMore(item) {
      this.daihuoInfo = item
      this.$refs.TakeGoodsAccountList.handleOpen()
    },
    // 驳回
    handleReject() {
      this.dialogRejectVisible = true
      this.$nextTick(() => {
        this.$refs.rejectForm.clearValidate()
        this.$refs.rejectForm.resetFields()
      })
    },
    submitApply(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          this.rejectLoading = true
          Api.DismissAcceptance({
            work_id: this.formdata.acceptObj.work_id,
            ...this.rejectFormdata
          }).then(res => {
            this.rejectLoading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '驳回成功！'
              })
              this.dialogRejectVisible = false
              this.drawerVisible = false
              this.$emit('handleEmitList')
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        } else {
          return false
        }
      })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['sale_money'] = data.map(item => Number(item['sale_money']))
      values['back_commission_money'] = data.map(item => Number(item['back_commission_money']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'sale_money':
            sums[index] = this.sum(values['sale_money'])
            sums[index] = this.number_format(sums[index])
            break
          case 'back_commission_money':
            sums[index] = this.sum(values['back_commission_money'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    }

  }
}

</script>

<style lang="scss" scoped>
  .red94 {
    color: #f56c6c;
  }
  /deep/ .el-drawer__header {
    margin-bottom: 0;
  }

  .container {
    width: 100%;
    max-height: calc(100vh - 250px);
    position: relative;
    overflow-y: scroll;
    padding: 0 3px;
  }

  .footer {
    display: flex;
    justify-content: space-between;
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    padding: 20px;
  }

  .launch_title {
    margin-bottom: 5px;
  }

  .topcon {
    min-height: 70px;
    padding: 5px 15px;
    background: #f2f2f2;
    display: flex;
    border-radius: 10px;
  }

  .tleft,
  .tright {
    width: 200px;
  }

  .tright {
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }

  .tcon {
    flex: 1;
    width: 200px;
    display: flex;
    align-items: center;
  }

  .goods_info {
    max-width: 530px;
    padding-top: 6px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  // /deep/.el-form-item--mini .el-form-item__label {
  //   line-height: 28px;
  // }
  /deep/.el-form--label-top .el-form-item__label {
    padding: 0 0 2px 0;
    width: 100%;
  }

  /deep/.el-input-number.is-without-controls .el-input__inner {
    text-align: left;
  }

  /deep/.el-divider--horizontal {
    margin: 30px 0 15px 0;
  }

  .title {
    font-size: 14px;
    line-height: 29px;
  }
  .border{
    border: 1px solid #797979;
    border-radius: 5px;
  }

</style>
