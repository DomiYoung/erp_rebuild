<!--
 * @Descripttion: 商品成本报价详情
 * @Author: etong
 * @Date: 2022-04-28 10:47:58
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-21 16:26:23
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="12">
                  <tag v-if="+flagType === 3 " :scene="formdata.status_style">
                    {{ formdata.status_name }}
                  </tag>
                  <el-button size="mini" class="hasIcon-btn color333" type="default" icon="el-icon-back" @click="closeCurrentPage">返回</el-button>
                  <el-button v-waves v-if="approvePermissionData.is_revoke" class="hasIcon-btn color333" size="mini" type="default" icon="el-icon-edit" @click="revokeCheck">撤回</el-button>
                  <el-button
                    v-if="+flagType === 3 && +formdata.status === 0"
                    :loading="checkLoading"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="onSubmitCheck">提交审核</el-button>
                  <el-button
                    v-if="+flagType == 3&&formdata.status===0"
                    icon="el-icon-edit"
                    size="mini"
                    class="hasIcon-btn primary-btn"
                    type="primary"
                    @click="handleEdit()">去编辑</el-button>
                  <el-button v-waves v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(1)">保存</el-button>
                  <el-button v-waves v-if="+flagType<3" :loading="saveLoading" size="mini" class="primary-btn" type="primary" @click="handleSave(2)">保存并提交审批</el-button>
                </el-col>
                <el-col v-if="+flagType === 3" :span="12">
                  <div class="flex_end_center pd0_5">
                    <span v-if="approvePermissionData.is_reciew" class="fz-13">待您审批：</span>
                    <ApproveBtnGroup v-if="detailId&&approvePermissionData.is_reciew" ref="ApproveBtnGroup" v-bind="$attrs" :id="detailId" :modular_key="modular_key" :is-show-btn-continue-approve="isShowContinueBtn" :back-btn-disable="true" :is-show-btn="approvePermissionData.is_reciew" parent-component-name="NewProductQuotationDetail" @spBtnOprFunc="spBtnOprFunc" />
                    <DetailPreNextBtn
                      v-if="+flagType === 3"
                      :btn-prev="btnPrev"
                      :btn-next="btnNext"
                      :cannot-tab-change="detailLoading"
                      @handleArrowDown="handleArrowDown"
                      @handleArrowUp="handleArrowUp" />
                  </div>
                </el-col>
              </el-row>
            </el-col>
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19" class="common-height pd10">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="110px">
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item label="货品名称" prop="goods_no">
                      <el-select
                        v-model="formdata.goods_no"
                        :loading="selectLoading1"
                        :disabled="+flagType == 3 || formdata.source_data === 1"
                        :remote-method="remoteMethod"
                        filterable
                        remote
                        reserve-keyword
                        clearable
                        placeholder="货品名称"
                        class="w100"
                        @change="changeGoods">
                        <el-option v-for="item in goodsList" :key="item.oak_spec_no" :label="item.material_name" :value="item.oak_spec_no"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item :rules="[{required: (formdata.source_data===0 && isOEMOrODM), message:'请选择BOM'}]" label="BOM编号" prop="bom_id">
                      <span v-if="+flagType == 3 || formdata.source_data === 1" class="spanbg">
                        {{ formdata.bom_code }}
                      </span>
                      <el-select v-else v-model="formdata.bom_id" filterable clearable placeholder="BOM" class="w100" @change="changeBom">
                        <el-option v-for="item in bomList" :key="item.id" :label="item.bom_code" :value="item.id"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="BOM版本">
                      <el-input v-trim v-model="formdata.version_no" disabled />
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="核价阶段" prop="product_step">
                      <el-select v-model="formdata.product_step" :disabled="+flagType == 3 || formdata.source_data === 1" clearable filterable placeholder="核价阶段" class="w100" @change="getDetailByBom">
                        <el-option v-for="item in baseInfo.product_step" :key="item.value" :label="item.name" :value="+item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="6">
                    <el-form-item :rules="[{required: (formdata.source_data===0 && purchaseWay==='1'), trigger: 'change', message:'请选择损耗率'}]" label="损耗率" prop="attrition_rate">
                      <el-select v-model="formdata.attrition_rate" :disabled="+flagType == 3 || formdata.source_data === 1" clearable filterable placeholder="损耗率" class="w100" @change="getDetailByBom">
                        <el-option v-for="item in baseInfo.NewProductAttrition" :key="item.value" :label="item.name" :value="+item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="6">
                    <el-form-item label="币种" prop="currency">
                      <el-select v-model="formdata.currency" :disabled="+flagType == 3 || formdata.source_data === 1" clearable filterable placeholder="币种" class="w100" @change="changeCurrency">
                        <el-option v-for="item in baseInfo.currency" :key="item.value" :label="item.name" :value="item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item label="备注">
                      <el-input v-trim v-model="formdata.remark" :rows="1" :disabled="+flagType == 3" type="textarea" clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <div v-if="formdata.product_step === 5">
                    <el-col :span="6">
                      <el-form-item label="生效开始时间" prop="activity_time_from">
                        <el-date-picker :disabled="+flagType == 3" v-model="formdata.activity_time_from" type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6">
                      <el-form-item label="生效结束时间" prop="activity_time_to">
                        <el-date-picker :disabled="+flagType == 3" v-model="formdata.activity_time_to" :picker-options="pickerOptions" type="date" placeholder="请选择" class="w100" clearable value-format="yyyy-MM-dd"/>
                      </el-form-item>
                    </el-col>
                  </div>
                  <el-col :span="12">
                    <el-form-item label="附件">
                      <UploadFile
                        :version="2"
                        :is-allow="flagType != 3"
                        :files="formdata.file_list"
                        :max-files="9999"
                        :disabled="flagType == 3"
                        @changeFileList="uploadFile"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <!-- 阶梯列表 -->
                  <div class="ladder_detail">
                    <p v-if="+flagType!==3" class="cp simpleGreen" @click="addLadder">添加阶梯</p>
                    <CommonTable
                      :list="formdata.ladder_detail"
                      :total="0"
                      :field-conf-method="ladder_function_method"
                      :table-key="'1'"
                      :cell-class-name="cellClassNameOldPrice"
                      :table-class-name="tableClassName"
                    >
                      <template slot-scope="scope" slot="remark" >
                        <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                        <el-form-item v-else ref="remark" :show-message="false" :label-width="'0'">
                          <el-input v-trim v-model="scope.row.remark" size="mini" @focus="focus($event)"/>
                        </el-form-item>
                      </template>
                      <template v-if="+flagType != 3" slot-scope="scope" slot="operation">
                        <el-button
                          v-if="scope.index === formdata.ladder_detail.length - 1"
                          class="colord9"
                          type="text"
                          size="small"
                          @click="delLadder(scope.row)"
                        >删除</el-button>
                      </template>
                    </CommonTable>
                  </div>
                  <el-collapse v-if="formdata.bom_id && formdata.attrition_rate" v-model="activeNames" class="production_collapse">
                    <el-collapse-item v-if="formdata.packing_cost_detail.length>0" :name="1">
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#包材成本</div>
                          <div v-if="+flagType !== 3">
                            <span v-if="isCanEditPackingDetail">
                              <el-button type="text" size="small" class="simpleGreen" @click.stop="getCgNewProductQuotationPrice('isCanEditPackingDetail','1')">保存</el-button>
                            </span>
                            <el-button v-else type="text" size="small" class="simpleGreen" @click.stop="isCanEditPackingDetail = true">修改</el-button>
                          </div>
                        </div>
                      </template>
                      <el-form ref="ruleListForm1" :model="formdata">
                        <CommonTable
                          v-loading="detailListLoading"
                          :list="formdata.packing_cost_detail"
                          :total="0"
                          :field-conf="packingFieldConf"
                          :table-key="'2'"
                          :cell-class-name="cellClassNameOldPrice"
                          :table-class-name="tableClassName"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span :class="[scope.row.provider_id&&!scope.row.change_flag? 'back_url_color underline cp':'']" @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id">
                            <span v-if="+flagType == 3">{{ scope.row.provider_name }}</span>
                            <el-form-item v-else ref="provider_id" :prop="'packing_cost_detail.'+scope.index+'.provider_id'" :rules="[{ required: true, trigger: 'change' },]" :show-message="false" :label-width="'0'">
                              <el-select
                                v-if="!scope.row.change_flag"
                                v-model="scope.row.provider_id"
                                :disabled="!isCanEditPackingDetail"
                                filterable
                                clearable
                                placeholder="请选择"
                                class="w100">
                                <el-option v-for="item in scope.row.provider_list" :key="item.provider_id+scope.row.wdt_spec_no" :label="item.provider_name" :value="item.provider_id"/>
                              </el-select>
                              <!-- 若未取到有效供货价的供应商信息，供应商远程搜索 -->
                              <el-select
                                v-else
                                v-model="scope.row.provider_id"
                                :remote-method="(query)=>{remoteMethodProviderList(query,scope.row)}"
                                :disabled="!isCanEditPackingDetail"
                                remote
                                filterable
                                clearable
                                placeholder="请选择"
                                class="w100"
                                @change="changeRemoteProviderId($event,scope.row)">
                                <el-option v-for="item in scope.row.this_provider_list" :key="item.provider_id+scope.row.wdt_spec_no" :label="item.provider_name" :value="item.provider_id"/>
                              </el-select>
                            </el-form-item>
                          </template>
                          <template slot-scope="scope" slot="attrition_rate">
                            <span v-if="+flagType == 3">{{ scope.row.attrition_rate }}%</span>
                            <el-form-item
                              v-else
                              :prop="'packing_cost_detail.'+scope.index+'.attrition_rate'"
                              :rules="[{ required: true, trigger:['change','blur' ]}]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.attrition_rate"
                                :disabled="!isCanEditPackingDetail"
                                :precision="4"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <!-- 原单价 -->
                          <template slot-scope="scope" slot="price">
                            <span v-if="cellChangeflag(scope.row)" >{{ number_format(scope.row.price,4) }}</span>
                            <el-form-item
                              v-else
                              ref="price"
                              :prop="'packing_cost_detail.' + scope.index +'.price'"
                              :rules="[{ required: true, trigger: ['blur','change'] },]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.price"
                                :disabled="!isCanEditPackingDetail"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <!-- 阶梯现单价 -->
                          <template
                            v-for="item in formdata.ladder_detail"
                            slot-scope="scope"
                            :slot="'price_' + item.ladder_value"
                          >
                            <div v-for="(costObj,costI) in scope.row.cost_details" :key="costI" >
                              <div v-if="costObj.ladder_value === item.ladder_value">
                                <span v-if="cellChangeflag(scope.row)">
                                  <span
                                    :style="{ color:costObj.price-scope.row.price!=0 && +flagType == 3?(costObj.price-scope.row.price>0?'#d9001b':'#70B603'):''}"
                                    class="mr_10">{{ number_format(costObj.price,4) }}</span>
                                  <span>{{ number_format( Math.abs(costObj.ratio)* 100) }} %</span>
                                </span>
                                <el-form-item
                                  v-else
                                  :ref="scope.row['price' + item.ladder_value]"
                                  :prop="'packing_cost_detail.' + scope.index + '.price' + item.ladder_value"
                                  :rules="[{ required: true, trigger: ['blur','change'] },]"
                                  :show-message="false"
                                  :label-width="'0'">
                                  <el-input-number
                                    v-trim
                                    v-model="costObj.price"
                                    :disabled="!isCanEditPackingDetail"
                                    :min="0"
                                    :controls="false"
                                    placeholder="请输入"
                                    clearable
                                    class="w100 text-right"
                                    @focus="focus($event)"
                                    @change="changeLadderprice($event,scope.row,costObj)"/>
                                </el-form-item>
                              </div>

                            </div>
                          </template>
                          <template slot-scope="scope" slot="remark">
                            <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                            <el-form-item
                              v-else
                              ref="remark"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input
                                v-trim
                                v-model="scope.row.remark"
                                :disabled="!isCanEditPackingDetail"
                                size="mini"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item v-if="formdata.inner_cost_detail.length>0" :name="2">
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#内料成本</div>
                          <div v-if="+flagType !== 3">
                            <span v-if="isCanEditInnerList">
                              <el-button
                                type="text"
                                size="small"
                                class="simpleGreen"
                                @click.stop="getCgNewProductQuotationPrice('isCanEditInnerList','2')">保存</el-button>
                            </span>
                            <el-button
                              v-else
                              type="text"
                              size="small"
                              class="simpleGreen"
                              @click.stop="isCanEditInnerList = true">修改</el-button>
                          </div>
                        </div>
                      </template>
                      <el-form ref="ruleListForm2" :model="formdata">
                        <CommonTable
                          v-loading="detailListLoading"
                          :list="formdata.inner_cost_detail"
                          :total="0"
                          :field-conf-method="inner_function_method"
                          :table-key="'3'"
                          :cell-class-name="cellClassNamePrice"
                          :table-class-name="tableClassName"
                        >
                          <template slot-scope="scope" slot="attrition_rate" >
                            <span v-if="+flagType == 3">{{ scope.row.attrition_rate }}%</span>
                            <el-form-item
                              v-else
                              :prop="'inner_cost_detail.'+scope.index+'.attrition_rate'"
                              :rules="[{ required: true, trigger:['change','blur' ]}]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.attrition_rate"
                                :disabled="!isCanEditInnerList"
                                :precision="4"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                            <el-form-item v-else :show-message="false" :label-width="'0'">
                              <el-input v-trim v-model="scope.row.remark" :disabled="!isCanEditInnerList" size="mini" @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item v-if="formdata.process_cost_detail.length>0" :name="3">
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#加工成本</div>
                          <div v-if="+flagType !== 3">
                            <span v-if="isCanEditprocessDetail">
                              <el-button
                                type="text"
                                size="small"
                                class="simpleGreen"
                                @click.stop="getCgNewProductQuotationPrice('isCanEditprocessDetail','3')">保存</el-button>
                            </span>
                            <el-button v-else type="text" size="small" class="simpleGreen" @click.stop="isCanEditprocessDetail = true">修改</el-button>
                          </div>
                        </div>
                      </template>
                      <el-form ref="ruleListForm3" :model="formdata">
                        <CommonTable
                          v-loading="detailListLoading"
                          :list="formdata.process_cost_detail"
                          :total="0"
                          :field-conf="processFieldConf"
                          :table-key="'4'"
                          :cell-class-name="cellClassNamePrice"
                          :table-class-name="tableClassName"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span
                              :class="[scope.row.provider_id? 'back_url_color underline cp':'']"
                              @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id" >
                            <span v-if="+flagType == 3">{{ scope.row.provider_name }}</span>
                            <el-form-item
                              v-else
                              ref="provider_id"
                              :prop="'process_cost_detail.'+scope.index+'.provider_id'"
                              :rules="[{ required: true, message: '请输入', trigger:'change' }]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-select v-model="scope.row.provider_id" :disabled="!isCanEditprocessDetail" filterable clearable placeholder="请选择" class="w100">
                                <el-option v-for="item in scope.row.provider_list" :key="item.provider_id+scope.row.wdt_spec_no" :label="item.provider_name" :value="item.provider_id"/>
                              </el-select>
                            </el-form-item>
                          </template>
                          <!-- 阶梯现单价 -->
                          <template
                            v-for="item in formdata.ladder_detail"
                            slot-scope="scope"
                            :slot="'price_' + item.ladder_value"
                          >
                            <div v-for="(costObj,costI) in scope.row.cost_details" :key="costI" >
                              <div v-if="costObj.ladder_value === item.ladder_value">
                                <span v-if="cellChangeflag(scope.row)">
                                  <span :style="{ color:costObj.price-scope.row.price!=0 && +flagType == 3?(costObj.price-scope.row.price>0?'#d9001b':'#70B603'):''}" class="mr_10">{{ number_format(costObj.price,4) }}</span>
                                  <span>{{ number_format( Math.abs(costObj.ratio)* 100) }} %</span>
                                </span>
                                <el-form-item
                                  v-else
                                  :ref="scope.row['price' + item.ladder_value]"
                                  :prop="'process_cost_detail.' + scope.index + '.price' + item.ladder_value"
                                  :rules="[{ required: true, trigger: ['blur','change'] },]"
                                  :show-message="false"
                                  :label-width="'0'">
                                  <el-input-number
                                    v-trim
                                    v-model="costObj.price"
                                    :disabled="!isCanEditprocessDetail"
                                    :min="0"
                                    :controls="false"
                                    placeholder="请输入"
                                    clearable
                                    class="w100 text-right"
                                    @focus="focus($event)"
                                    @change="changeLadderprice($event,scope.row,costObj)"/>
                                </el-form-item>
                              </div>
                            </div>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                            <el-form-item v-else ref="remark" :show-message="false" :label-width="'0'">
                              <el-input v-trim v-model="scope.row.remark" :disabled="!isCanEditprocessDetail" size="mini" @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item v-for="(item,innerDetailI) in formdata.inner_cost_detail" :key="innerDetailI" :name="innerDetailI+4">
                      <template slot="title">
                        <div class="w100 title">
                          <div>
                            <span class="colord9">#半成品</span>
                            <span class="mg_0_10">
                              <span>{{ item.goods_name }}</span>
                            </span>
                            <span>BOM编号：</span>
                            <span>{{ item.bom_code }}</span>
                          </div>
                          <div v-if="+flagType !== 3 && innerDetailI === 0">
                            <span v-if="isCanEditInnerDetail" >
                              <el-button type="text" size="small" class="simpleGreen" @click.stop="getCgNewProductQuotationPrice('isCanEditInnerDetail')">保存</el-button>
                            </span>
                            <el-button v-else type="text" size="small" class="simpleGreen" @click.stop="isCanEditInnerDetail = true">修改</el-button>
                          </div>
                        </div>
                      </template>
                      <el-form :model="item" :ref="'detailRuleForm'+innerDetailI">
                        <CommonTable
                          v-loading="detailListLoading"
                          :list="item.detail"
                          :total="0"
                          :field-conf-method="inner_detail_function_method"
                          :table-key="'5'"
                          :cell-class-name="cellClassNameInner"
                          :table-class-name="tableClassName"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span :class="[scope.row.provider_id&&!scope.row.change_flag? 'back_url_color underline cp':'']" @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id" >
                            <span v-if="+flagType == 3">{{ scope.row.provider_name }}</span>
                            <el-form-item
                              v-else
                              ref="provider_id"
                              :prop=" `detail.${scope.index}.provider_id`"
                              :rules="[{ required: excludegoodsNoList.indexOf(scope.row.goods_no) < 0 ?true:false,trigger: ['blur','change'] },]"
                              :show-message="false"
                              :label-width="'0'">
                              <!-- 若未取到有效供货价的供应商信息，供应商远程搜索 -->
                              <el-select
                                v-if="scope.row.change_flag"
                                v-model="scope.row.provider_id"
                                :remote-method="(query)=>{remoteMethodProviderList(query,scope.row)}"
                                :disabled="!isCanEditInnerDetail"
                                remote
                                filterable
                                clearable
                                placeholder="请选择"
                                class="w100"
                                @change="changeRemoteProviderId($event,scope.row)">
                                <el-option v-for="item in scope.row.this_provider_list" :key="item.provider_id+scope.row.wdt_spec_no" :label="item.provider_name" :value="item.provider_id"/>
                              </el-select>
                              <el-select
                                v-else
                                v-model="scope.row.provider_id"
                                :disabled="!isCanEditInnerDetail"
                                filterable
                                clearable
                                placeholder="请选择"
                                class="w100">
                                <el-option v-for="item in scope.row.provider_list" :key="item.provider_id+scope.row.wdt_spec_no" :label="item.provider_name" :value="item.provider_id"/>
                              </el-select>
                            </el-form-item>
                          </template>
                          <template slot-scope="scope" slot="attrition_rate" >
                            <span v-if="+flagType == 3">{{ scope.row.attrition_rate }}%</span>
                            <el-form-item
                              v-else
                              :prop=" `detail.${scope.index}.attrition_rate`"
                              :rules="[{ required: true, trigger:['change','blur' ]}]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.attrition_rate"
                                :disabled="!isCanEditInnerDetail"
                                :precision="4"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <!-- 原单价 -->
                          <template slot-scope="scope" slot="old_price" >
                            <span v-if="+flagType == 3 || !scope.row.change_flag" >{{ number_format(scope.row.old_price,4) }}</span>
                            <el-form-item
                              v-else
                              ref="old_price"
                              :prop="'detail.' + scope.index +'.old_price'"
                              :rules="[{ required: true, trigger: ['blur','change'] },]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.old_price"
                                :disabled="!isCanEditInnerDetail"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <!-- 现单价 -->
                          <template slot-scope="scope" slot="price">
                            <span v-if="cellChangeflag(scope.row)">
                              <span :style="{ color:scope.row.price-scope.row.old_price!=0 && +flagType == 3?(scope.row.price-scope.row.old_price>0?'#d9001b':'#70B603'):''}">{{ number_format(scope.row.price,4) }}</span>
                              <span class="ml_10">{{ number_format(Math.abs(scope.row.ratio)* 100) }}%</span>
                            </span>
                            <el-form-item
                              v-else
                              ref="price"
                              :prop="'detail.' + scope.index +'.price'"
                              :rules="[{ required: true, trigger: ['blur','change'] },]"
                              :show-message="false"
                              :label-width="'0'">
                              <el-input-number
                                v-trim
                                v-model="scope.row.price"
                                :disabled="!isCanEditInnerDetail"
                                :min="0"
                                :controls="false"
                                placeholder="请输入"
                                clearable
                                class="w100 text-right"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                            <el-form-item v-else ref="remark" :show-message="false" :label-width="'0'">
                              <el-input
                                v-trim
                                v-model="scope.row.remark"
                                :disabled="!isCanEditInnerDetail"
                                size="mini"
                                @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item v-if="formdata.product_cost_detail.length>0" :name="4">
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#单品成本</div>
                          <div v-if="+flagType !== 3">
                            <span v-if="isCanEditPriceList">
                              <el-button
                                type="text"
                                size="small"
                                class="simpleGreen"
                                @click.stop="getCgNewProductQuotationPrice('isCanEditPriceList')">保存</el-button>
                            </span>
                            <el-button
                              v-else
                              type="text"
                              size="small"
                              class="simpleGreen"
                              @click.stop="isCanEditPriceList = true">修改</el-button>
                          </div>
                        </div>
                      </template>
                      <el-form ref="ruleListForm4" :model="formdata">
                        <CommonTable
                          v-loading="detailListLoading"
                          :list="formdata.product_cost_detail"
                          :total="0"
                          :field-conf="priceFieldConf"
                          :table-key="'product_cost_detail'"
                          :cell-class-name="cellClassNameRemark"
                          :table-class-name="tableClassName"
                        >
                          <template
                            v-for="item in formdata.ladder_detail"
                            slot-scope="scope"
                            :slot="'price_' + item.ladder_value"
                          >
                            <div v-for="(costObj,costI) in scope.row.cost_details" :key="costI" >
                              <span v-if="costObj.ladder_value === item.ladder_value">
                                <span class="mr_10">{{ number_format(costObj.price,4) }}</span>
                                <span>{{ number_format( Math.abs(costObj.ratio)* 100) }} %</span>
                              </span>
                            </div>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span v-if="+flagType == 3">{{ scope.row.remark }}</span>
                            <el-form-item v-else :show-message="false" :label-width="'0'">
                              <el-input v-trim v-model="scope.row.remark" :disabled="!isCanEditPriceList" size="mini" @focus="focus($event)"/>
                            </el-form-item>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                  </el-collapse>
                </el-row>
              </el-form>
            </el-col>
            <el-col v-if="+flagType === 3" :xs="24" :sm="24" :md="24" :lg="5" :xl="5" class="common-height">
              <DetailMultiTabsContainer
                v-if="detailId"
                :is-show-btn-continue-approve="isShowContinueBtn"
                :id="detailId"
                :is-low-code-type="true"
                :is-custom="true"
                :log-data="logData"
                :modular_key="modular_key"
                :doc-model="docModel"
                :is-show-sp-btn="approvePermissionData.is_reciew"
                :back-btn-disable="true"
                :active-name="approveActiveName"
                :need-show-tab-name="needShowTabName"
                parent-component-name="NewProductQuotationDetail"
                @spBtnOprFunc="spBtnOprFunc"/>
            </el-col>
          </el-row>
        </el-card>
      </div>
    </div>
    <!-- 添加阶梯 -->
    <AddLadderModel ref="AddLadderModel" @handleSelectedLadder="addLadderModel" />
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>
    <!-- 点击物料编码查看详情 -->
    <CgSupplyPriceBySpecNo ref="CgSupplyPriceBySpecNo" />

  </div>
</template>
<script>
import Approvedepartment from '@/components/Approvedepartment'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import DetailMultiTabsContainer from '@/components/DetailMultiTabsContainer'
import DetailPreNextBtn from '@/components/DetailPreNextBtn'
import CommonTable from '@/components/CommonTable'
import FormApis from '@/api/commonPage/commonForm.js'
import { CheckUserPower, SendBack, ViewLog } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import { GetBaseData } from '@/api/common'
import Api from '@/api/purchaseSettlement/newProductQuotationDetail'
import AddLadderModel from '../AddLadderModel'
import { deepClone, number_format, rideClac, excClac } from '@/utils/index.js'
import { GetUserListField } from '@/api/erpCommon'
import CgSupplyPriceBySpecNo from './CgSupplyPriceBySpecNo'
import { debounce } from 'lodash'
import {
  GetLogisticsCompanyByCondition // 供应商
} from '@/api/stockcontrol'

export default {
  name: 'NewProductQuotationDetail',
  directives: { waves },
  components: {
    Approvedepartment,
    ApproveBtnGroup,
    DetailMultiTabsContainer,
    DetailPreNextBtn,
    CommonTable,
    UploadFile,
    AddLadderModel,
    CgSupplyPriceBySpecNo
  },
  data() {
    return {
      backPath: this.$route.query.backPath,
      detailId: this.$route.query.id,
      flagType: this.$route.query.type,
      detailLoading: false,
      btnPrev: false,
      btnNext: false,
      approvePermissionData: {},
      isShowSpModal: false, // 是否关闭审批按钮打开的弹框
      isRefreshJJflow: false, // 是否刷新审批流
      isRefreshBackNode: false, // 是否刷新退回节点列表
      approveActiveName: 'approveAndComment',
      needShowTabName: ['approveAndComment', 'reviewProcess', 'checkLog', 'operationLog'],
      formdata: {
        ladder_detail: [],
        process_cost_detail: [],
        packing_cost_detail: [],
        inner_cost_detail: []
      },
      logData: {},
      FlowForm: {},
      operateType: 1,
      modular_key: 'new_product_quotation_jjflow',
      docModel: 'NewProductQuotation',
      module: 'erp',
      ladder_function_method: 'GetNewProductPriceLadderCostList', // 阶梯
      inner_detail_function_method: 'GetNewProductPriceInnerDetailCostList', // 半成品
      inner_function_method: 'GetNewProductPriceInnerCostList', // 内料成本
      processFieldConf: {
        field_list: []
      }, // 加工成本
      packingFieldConf: {
        field_list: []
      }, // 包材成本
      priceFieldConf: {
        field_list: []
      }, // 单品成本
      isShowContinueBtn: true,
      selectLoading1: false,
      goodsList: [],
      bomList: [],
      baseInfo: {},
      saveLoading: false,
      detailListLoading: false,
      checkLoading: false,
      isCanEditPackingDetail: true, //  包材成本明细列表是否可编辑
      isCanEditInnerList: true, //  内料成本明细列表是否可编辑
      isCanEditprocessDetail: true, //  加工成本明细列表是否可编辑
      isCanEditInnerDetail: true, //  半成品明细列表是否可编辑
      isCanEditPriceList: true, //  单品成本列表是否可编辑
      excludegoodsNoList: [],
      detailList: ['inner_cost_detail', 'packing_cost_detail', 'process_cost_detail', 'ladder_detail', 'product_cost_detail'],
      purchaseWay: '',
      fieldConfList: [
        { 'fieldName': 'processFieldConf', 'fieldList': 'GetNewProductPriceProcessCostList' },
        { 'fieldName': 'packingFieldConf', 'fieldList': 'GetNewProductPricePackingCostList' },
        { 'fieldName': 'priceFieldConf', 'fieldList': 'GetNewProductPriceProductCostList' }
      ],
      pickerOptions: {
        disabledDate: date => {
          const { activity_time_from } = this.formdata
          if (activity_time_from) {
            return date.getTime() <= new Date(activity_time_from).getTime()
          }
        }
      },
      rules: {
        goods_no: [{ required: true, message: '请选择货品名称', trigger: 'change' }],
        product_step: [{ required: true, message: '请选择核价阶段', trigger: 'change' }],
        currency: [{ required: true, message: '请选择币种', trigger: 'change' }],
        activity_time_from: [{ required: true, message: '请选择生效开始时间', trigger: 'change' }],
        activity_time_to: [{ required: true, message: '请选择生效结束时间', trigger: 'change' }]
      }
    }
  },
  provide() {
    return {
      returnIsShowSpModal: () => this.isShowSpModal,
      returnIsRefreshJJflow: () => this.isRefreshJJflow,
      returnIsRefreshBackNode: () => this.isRefreshBackNode
    }
  },
  computed: {
    tableClassName() {
      return +this.flagType === 3 ? 'tableStyle2' : 'tableStyle3'
    },
    activeNames: {
      get() {
        const listLen = 4
        const list = []
        for (let i = 1; i <= listLen; i++) {
          list.push(i)
        }
        return list
      },
      set(val) {
        return val
      }
    },

    isODM() {
      return ['2', '3'].includes(this.purchaseWay) // 产品类型为ODM仓库加工/直采
    },

    isOEMOrODM() {
      return ['1', '3'].includes(this.purchaseWay) // 产品类型为OEM/ODM仓库加工
    }
  },
  watch: {

  },

  created() {
    this.getInfo()
    if (+this.flagType === 1) {
      this.formdata = {
        status: 0,
        attrition_rate: 1,
        currency: 'CNY',
        source_data: 0
      }
      this.clearDetailList()
      this.getInitFieldList()
    } else {
      this.getPriceDetail(this.detailId, 0)
    }
  },
  mounted() {
    // 初始化审批流属性
    this.$on('initJJflowPropData', (callbackData) => {
      const { isInit } = callbackData
      if (isInit) {
        this.isShowSpModal = false
        this.isRefreshJJflow = false
        this.isRefreshBackNode = false
      }
    })
  },
  methods: {
    deepClone,
    number_format,
    rideClac,
    excClac,
    getInfo() {
      GetBaseData({
        codetypes: 'NewProductAttrition,AllowWithoutSupplyPriceSku,product_step,currency'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          const { AllowWithoutSupplyPriceSku } = this.baseInfo
          this.excludegoodsNoList = AllowWithoutSupplyPriceSku.map(el => el.value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getPriceDetail() {
      const list = [
        this.getInitFieldList()
      ]
      Promise.all(list).then(res => {
        this.getDetail()
      })
    },

    // 获取详情数据
    getDetail() {
      this.detailLoading = true
      this.detailListLoading = true
      Api.GetCgNewProductQuotationPriceDetail({
        id: +this.detailId
      }).then(res => {
        if (res.data.res_status_code === '0') {
          let formdata = res.data.res_content;
          ['bom_id', 'attrition_rate'].map(key => this.formatPropParams(formdata, key, null))
          if (+this.flagType === 2) {
            formdata = this.formatPrice(formdata)
          }
          this.$set(this, 'formdata', formdata)
          this.getCostFieldList()
          this.detailList.forEach(key => {
            this.formatAllProvider(formdata, key, null, 'rideClac')
          })
          this.getGoodsList(formdata.goods_name, 'getDetail')
          if ((+this.flagType === 3 || +this.flagType === 2) && formdata.id) this.addViewLog() // 记录审批流查阅日志
          if (+this.flagType === 3) {
            this.checkUserPermission()
            this.GetPageTurningId(this.detailId, 0)
            this.logData = {
              listQuery: {
                key: this.formdata.id,
                table: 'cg_new_product_quotation_price_tbl',
                serviceCode: this.module
              }
            }
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.detailLoading = false
      })
    },

    // 根据bom/损耗率/核价阶段 查询物料明细
    getDetailByBom() {
      this.clearDetailList()
      const { bom_id, attrition_rate, product_step } = this.formdata
      if (!bom_id || attrition_rate === '' || !product_step) return false
      Api.GetCgNewProductQuotationGoods({
        bom_id,
        attrition_rate,
        product_step
      }).then(response => {
        this.selectLoading1 = false
        if (response.data.res_status_code === '0') {
          let data = response.data.res_content
          data = this.formatPrice(data)
          this.detailList.forEach(key => {
            this.formatAllProvider(data, key, null, 'rideClac')
          })
          this.getCostFieldList()
          product_step === 5 && this.getCgNewProductQuotationPrice('addLadder') //  核价阶段是标准成本状态下，实时获取成本报价数据
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 实时获取成本报价数据
    getCgNewProductQuotationPrice(detail, operateType) {
      if (detail === 'addLadder') {
        this.getDetailByLadder(detail)
      } else
      // 校验半成品多个明细列表
      if (detail === 'isCanEditInnerDetail') {
        Promise.all([this.validateDetailForm()]).then(res => {
          this.getDetailByLadder(detail)
        }).catch(err => {
          console.error('表单校验失败：', err)
        })
      } else {
        // 校验包材成本明细列表
        Promise.all([this.validateListForm(operateType)]).then(res => {
          this.getDetailByLadder(detail)
        }).catch(err => {
          console.error('表单校验失败：', err)
        })
      }
    },

    getDetailByLadder(type) {
      const formdata = deepClone(this.formdata)
      this.detailList.forEach(key => {
        formdata[key] = this.formatItemProvider(formdata, key, 0, 'excClac')
      });
      ['bom_id', 'attrition_rate'].map(key => this.formatPropParams(formdata, key, 0))
      Api.GetCgNewProductQuotationPrice({
        ...formdata
      }).then(response => {
        if (response.data.res_status_code === '0') {
          let formdata = response.data.res_content
          formdata = this.formatPrice(formdata)
          formdata.ladder_detail = formdata.ladder_detail.sort(this.compare()) // 阶梯价排序
          formdata.packing_cost_detail.forEach(obj1 => {
            formdata.ladder_detail.forEach(obj2 => {
              obj1['field_code'] = 'price_' + obj2.ladder_value
              obj1['ladder_value'] = obj2.ladder_value
            })
          })
          this.detailList.forEach(key => {
            this.formatAllProvider(formdata, key, null, 'rideClac')
          })
          this.getCostFieldList()
          if (['isCanEditInnerDetail', 'isCanEditPackingDetail', 'isCanEditprocessDetail', 'isCanEditInnerList', 'isCanEditPriceList'].includes(type)) {
            this.$set(this, [type], false)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 获取（默认）包材/加工/单品成本动态表头
    getInitFieldList() {
      this.fieldConfList.map(el => {
        this.getFieldConf(el.fieldName, el.fieldList)
      })
    },

    getFieldConf(fieldConf, function_method) {
      return new Promise((resolve, reject) => {
        GetUserListField({ function_method }).then(response => {
          if (response.data.res_status_code === '0') {
            const data = response.data.res_content
            this.$nextTick(() => {
              this.$set(this[fieldConf], 'field_list', data.field_list)
            })
            resolve()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
            reject()
          }
        })
      })
    },

    // 根据阶梯数量获取包材/加工/单品成本动态表头
    getCostFieldList() {
      this.fieldConfList.map(el => {
        this.getCostFieldConf(el.fieldName)
      })
      this.detailListLoading = false
    },

    getCostFieldConf(fieldConf) {
      let fieldList = this[fieldConf].field_list
      if (fieldList.length > 0) {
        const remarkTemp = fieldList.filter(i => i.field_code === 'remark')[0]
        const i = fieldList.findIndex(i => i.field_code === 'remark') // 获取备注index
        fieldList.splice(i, 1) // 删除备注列
        const list = []
        const type = fieldConf === 'priceFieldConf' ? '成本' : '现单价'
        if (this.formdata.ladder_detail.length > 0) {
          this.formdata.ladder_detail.forEach(item => {
            list.push({
              ladder_value: item.ladder_value,
              field_code: 'price_' + item.ladder_value,
              field_name: type + '_数量' + item.ladder_name,
              field_width: 125,
              text_align: 'right',
              field_sort: 0,
              field_type: 'string',
              is_show: 1,
              is_slot: 1
            })
          })
        } else {
          fieldList = fieldList.filter(item => !item.ladder_value) // 处理切换BOM时无阶梯列表，清空带有阶梯数量的列
        }
        fieldList = [...fieldList, ...list]
        const ladderFieldList = this.unique(fieldList.filter(item => item.ladder_value)).sort(this.compare()) // 带有阶梯数的列通过阶梯数量排序
        let newFieldList = fieldList.filter(item => !item.ladder_value) // 过滤带有阶梯数量的列
        newFieldList = this.unique2([...newFieldList, ...ladderFieldList]) // 无阶梯数量和有阶梯数量拼接动态表头列表
        newFieldList.push(remarkTemp) // 添加备注列
        this.$nextTick(() => {
          this.$set(this[fieldConf], 'field_list', newFieldList)
        })
      }
    },

    delCostFieldList(fieldConf, row) {
      const fieldList = this[fieldConf].field_list
      if (!fieldList) return false
      const newArr = fieldList.filter(item => item.field_code !== 'price_' + row.ladder_value) || []
      this[fieldConf].field_list = []
      this.$set(this[fieldConf], 'field_list', newArr)
    },

    // 获取审批权限
    checkUserPermission() {
      CheckUserPower({
        biz_order_id: this.detailId,
        modular_key: this.modular_key
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$set(this, 'approvePermissionData', response.data.res_content)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 添加查阅记录
    addViewLog() {
      ViewLog({
        biz_order_id: this.detailId,
        doc_model: 'OakPurchaseOrder'
      }).then(response => {
        if (response.data.res_status_code !== '0') {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    addLadder() {
      this.$refs.AddLadderModel.openDialog('EA')
    },

    delLadder(row) {
      this.$confirm('确认删除该阶梯数量?', '操作提示', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        const newArr = this.formdata.ladder_detail.filter(item => item.ladder_value !== row.ladder_value) || []
        this.formdata.ladder_detail = []
        this.$set(this.formdata, 'ladder_detail', [...newArr])
        // 更新包材/加工/单品成本动态表头
        this.delCostFieldList('processFieldConf', row)
        this.delCostFieldList('packingFieldConf', row)
        this.delCostFieldList('priceFieldConf', row)
        this.$forceUpdate()
      }).catch(() => {})
    },

    // 选择阶梯后
    addLadderModel(selectLadderArr) {
      const formdata = deepClone(this.formdata)
      if (selectLadderArr && selectLadderArr.length > 0) {
        const newArr = []
        selectLadderArr.forEach(item => {
          newArr.push({
            ladder_value: item.tiered_num,
            ladder_name: item.tiered_name
          })
        })
        formdata.ladder_detail = formdata.ladder_detail || []
        formdata.ladder_detail = this.unique([...formdata.ladder_detail, ...newArr])
        this.$set(this.formdata, 'ladder_detail', formdata.ladder_detail)
        this.getCgNewProductQuotationPrice('addLadder')
      }
    },

    // 去重相同阶梯数量
    unique(arr1) {
      const res = new Map()
      return arr1 && arr1.filter((item) => !res.has(item.ladder_value) && res.set(item.ladder_value, 1))
    },

    // 去重相同列
    unique2(arr1) {
      const res = new Map()
      return arr1 && arr1.filter((item) => !res.has(item.field_code) && res.set(item.field_code, 1))
    },

    // 排序
    compare(obj1, obj2) {
      return function(obj1, obj2) {
        var value1 = obj1['ladder_value']
        var value2 = obj2['ladder_value']
        return value1 - value2 // 升序
      }
    },

    /**
     * 格式化主表数据：保存传0，回显为0的设为null
     * @param {number} data - 格式化主表数据
     * @param {number} key - 格式化的字段
     * @param {number} type - 0/null
     * @returns {number}
     */
    formatPropParams(formData, key, type) {
      if (!formData[key]) {
        formData[key] = type
      }
    },

    // 格式化并刷新明细列表
    formatAllProvider(data, key, fomartProvider, fomartRate) {
      this.$set(this.formdata, key, this.formatItemProvider(data, key, fomartProvider, fomartRate))
    },

    // 格式化供应商
    formatItemProvider(info, detail_list, fomartProvider, fomartRate) {
      // 明细列表数据
      const list = deepClone(info[detail_list])
      // 格式化供应商和损耗率
      const formatData = item => {
        // 取供应商下拉列表第一个供应商，赋值到供应商字段
        if (item.provider_list && item.provider_list.length > 0) {
          if (!item.provider_id) {
            item.provider_id = item.provider_list[0].provider_id
            item.provider_name = item.provider_list[0].provider_name
          }
        }
        // 供应商：保存时传0，页面展示是null
        else if (!item.provider_id) {
          item.provider_id = fomartProvider
        }
        // 损耗率：保存除以100，页面展示乘以100
        if (item.attrition_rate) {
          item.attrition_rate = this[fomartRate](item.attrition_rate, 100)
        }
        return item
      }
      if (list && list.length > 0) {
        // 全部明细列表
        list.forEach(item => {
          formatData(item)
        })
        // 内料成本明细列表内的半成品
        if (detail_list === 'inner_cost_detail') {
          list.forEach(element => {
            if (element.detail && element.detail.length > 0) {
              element.detail.forEach(j => formatData(j))
            }
          })
        }
      }
      return list
    },

    // 加工/包材成本明细列表，对可编辑的阶梯现单价进行赋值（以便表格校验必填项）
    formatPrice(formdata) {
      const ladderValueMap = Object.fromEntries(formdata.ladder_detail.map(i => [i.ladder_value, i]));
      [formdata.process_cost_detail, formdata.packing_cost_detail].forEach(details => {
        details.forEach(item => {
          item.cost_details && item.cost_details.forEach(({ ladder_value, price }) => {
            if (ladderValueMap[ladder_value]) {
              item[`price${ladder_value}`] = price
            }
          })
        })
      })
      return formdata
    },

    handleLookDetail(row) {
      if (!row.provider_id || row.change_flag) return
      this.$refs.CgSupplyPriceBySpecNo.handleOpenDialog(row)
    },

    remoteMethod(query) {
      if (query) {
        this.getGoodsList(query)
      } else {
        this.goodsList = []
      }
    },

    getGoodsList: debounce(async function(query, type) {
      try {
        const res = await Api.GetMaterialSkuDrop({
          name: query,
          material_category: '001,002'
        })
        if (+res.data.res_status_code === 0) {
          this.goodsList = res.data.res_content
          if (type && this.formdata.goods_no) {
            this.changeGoods(this.formdata.goods_no, type)
          }
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    remoteMethodProviderList(query, item) {
      if (query) {
        this.getProvidersList(query, item)
      } else {
        item.this_provider_list = []
      }
    },

    getProvidersList: debounce(async function(query, item) {
      try {
        const res = await GetLogisticsCompanyByCondition({
          provider_name: query,
          is_purchase: 1
        })
        if (+res.data.res_status_code === 0) {
          this.$set(item, 'this_provider_list', res.data.res_content.data_list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    changeRemoteProviderId(val, currentRow) {
      if (val && currentRow.this_provider_list) {
        const provider_name = currentRow.this_provider_list.filter(el => el.provider_id === val)[0].provider_name
        this.$set(currentRow, 'provider_name', provider_name)
      }
    },

    changeGoods(val, type) {
      if (!type) {
        this.$set(this.formdata, 'bom_id', '')
        this.$set(this.formdata, 'version_no', '')
        this.clearDetailList()
        this.$nextTick(() => {
          this.$refs['ruleForm'].clearValidate('bom_id') // ODM直采不需要校验bom
        })
      }
      this.getBomList(val, type)
      this.getPurchaseWay(val)
    },

    changeBom(val) {
      this.getBomVersion(val)
      this.getDetailByBom()
    },

    changeCurrency() {
      const { ladder_detail } = this.formdata
      if (ladder_detail.length > 0) {
        this.getCgNewProductQuotationPrice('addLadder')
      }
    },

    getPurchaseWay(goods_no) {
      Api.GetProductPuchaseType({
        goods_no
      }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$set(this, 'purchaseWay', res.data.res_content.code)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    getBomList(oak_spec_no, type) {
      Api.GetBom({
        oak_spec_no
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.bomList = response.data.res_content
          if (this.bomList.length && !type) {
            this.$set(this.formdata, 'bom_id', this.bomList[0].id)
            this.changeBom(this.bomList[0].id)
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    getBomVersion(id) {
      if (!id) return false
      const queryData = {
        DocModel: this.docModel,
        queryName: 'GetBomVersion',
        id
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      FormApis.GetDocumentById({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          const { version_no } = res.data.res_content.info
          this.$set(this.formdata, 'version_no', version_no)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
    },

    // 判断当前单元格是否可编辑
    cellChangeflag(row) {
      return +this.flagType === 3 || !row.change_flag
    },

    changeLadderprice(val, row, costObj) {
      this.$set(row, 'price' + costObj.ladder_value, val) // 为当前行校验字段“price+阶梯价”赋值，以便实时校验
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
        this.getDetail()
        this.isRefreshJJflow = true // 是否刷新审批流程
        this.isRefreshBackNode = true // 是否刷新退回节点列表
        return
      }
      this.GetPageTurningId(this.detailId, -1)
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
        this.getDetail()
        this.isRefreshJJflow = true // 是否刷新审批流程
        this.isRefreshBackNode = true // 是否刷新退回节点列表
        return
      }
      this.GetPageTurningId(this.detailId, 1)
    },

    // 翻页
    GetPageTurningId(Id, offset) {
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id: +Id,
        offset,
        queryName: 'GetNewProductPricePageList'
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.GetPageTurningId({
        ...paramsData
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code === '0') {
          // 不为0时更新detailId和路由
          const res_content = response.data.res_content
          this.btnNext = res_content.enable_forward
          this.btnPrev = res_content.enable_backforward
          if (offset !== 0) {
            this.detailId = res_content.info
            this.getPriceDetail()
            this.editRoute(this.detailId) // 改变地址栏
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 翻页时替换路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      route.query = {
        backPath: this.backPath,
        type: this.flagType,
        id: Id,
        parent_t: this.$route.query.parent_t,
        t: this.$route.query.t
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },

    /**
     * @description: 获取部门id后，再次调用提交审批或保存并提交接口
     * @param {*}
     * @return {*}
     */
    DepIdFunc(data) {
      if (data) {
        this.$set(this.FlowForm, 'department_id', data)
      }
      this.operateType === 1 ? this.onSubmitCheck() : this.handleSave(2)
    },

    // 操作：同意/驳回/退回
    spBtnOprFunc(data) {
      const { spType, spBtnFormData } = data
      let temp = null
      temp = spBtnFormData
      this.flowOperationData = { ...temp, docModel: this.docModel, id: this.detailId }
      spType === '100' ? this.sendBack() : spType === '99' ? this.successCheck() : this.rejectCheck()
    },

    onSubmitCheck() {
      this.operateType = 1
      let params = {}
      params = {
        docModel: this.docModel,
        id: this.detailId
      }
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      this.checkLoading = true
      FormApis.CreateJJFlow({
        ...paramsData
      }).then(res => {
        this.checkLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 退回到某一节点
     * @param {*}
     * @return {*}
     */
    sendBack() {
      SendBack({
        biz_order_id: this.detailId.toString(),
        modular_key: this.modular_key,
        node_id: this.flowOperationData.node_id,
        remark: this.flowOperationData.reason
      }).then(async(response) => {
        if (response.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '退回成功！'
          })
          this.getStatusContinueChecked('100')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 审核通过
     * @param {*}
     * @return {*}
     */
    successCheck() {
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.commonApprove(
        { ...paramsData }
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '审核成功！'
          })
          this.getStatusContinueChecked('99')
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
      let params = {}
      params = Object.assign({}, {
        ...this.flowOperationData
      })
      const paramsData = {
        module: this.module,
        params: { ...params }
      }
      FormApis.commonReject({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '驳回成功！'
          })
          this.getStatusContinueChecked('10')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    // 撤回
    revokeCheck() {
      this.$confirm('确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            this.flowOperationData = { }
            instance.confirmButtonLoading = true
            const params = {
              module: this.module,
              params: {
                docModel: this.docModel,
                id: this.detailId
              }
            }
            FormApis.commonReCall({
              ...params
            }).then(res => {
              if (res.data.res_status_code === '0') {
                this.$message({
                  type: 'success',
                  message: '撤回成功！'
                })
                this.closeCurrentPage()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              done()
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).then(() => {})
        .catch(err => {
          console.log('撤回', err)
        })
    },

    getStatusContinueChecked(status) {
      this.isShowSpModal = true
      this.$refs.ApproveBtnGroup && this.$refs.ApproveBtnGroup.closeModal()
      const pathKey = this.$route && this.$route.path || ''
      // 点击确定之后 根据当前状态 保存当前状态下之后是否继续
      const isBool = sessionStorage.getItem(pathKey + status) === 'true'
      this.isShowContinueBtn ? isBool ? this.handleArrowDown()
        : (() => {
          this.getDetail(this.detailId, 0)
          this.isRefreshJJflow = true // 是否刷新审批流程
          this.isRefreshBackNode = true // 是否刷新退回节点列表
        })() : this.getDetail(this.detailId, 0)
    },

    handleSave(type) {
      const formdata = deepClone(this.formdata)
      const validateList = ['1', '2', '3', '4']
      const promises = validateList.map(num => this.validateListForm(num))
      promises.push(this.validateForm('All'))
      promises.push(this.validateDetailForm())
      Promise.all(promises).then(() => {
        this.saveLoading = true
        this.detailList.forEach(key => {
          formdata[key] = this.formatItemProvider(formdata, key, 0, 'excClac')
        });
        ['bom_id', 'attrition_rate'].map(key => this.formatPropParams(formdata, key, 0))
        if (formdata.product_step !== 5) {
          formdata.activity_time_from = undefined
          formdata.activity_time_to = undefined
        }
        const formData = {
          'DocModel': this.docModel,
          'FormData': JSON.stringify({ ...formdata })
        }
        // 若其他参数为空则不传递
        Object.keys(this.FlowForm).length > 0 && this.$set(formData, 'FlowForm', this.FlowForm)
        const params = {
          module: this.module,
          params: { ...formData }
        }
        FormApis[type === 1 ? 'SaveDocument' : 'SaveDocumentAndSubmitApproval']({ ...params }).then(res => {
          this.saveLoading = false
          if (+res.data.res_status_code === 0) {
            this.closeCurrentPage()
          } else if (+res.data.res_status_code === 99099) {
            this.operateType = 2
            this.$refs.approvedepartment.getDepartmentList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(err => {
        return err
      })
    },

    // 选中输入框内容
    focus(event) {
      event.currentTarget.select()
    },

    // 加工成本 有阶梯的现单价可编辑
    cellClassNamePrice({ row, column }) {
      const properties = ['provider_id', 'attrition_rate', 'remark', 'operation']
      const className = this.formatCellClassName(row, column, properties)
      return className
    },

    // 包材成本 原单价、有阶梯的现单价可编辑
    cellClassNameOldPrice({ row, column }) {
      const properties = ['provider_id', 'attrition_rate', 'remark', 'operation']
      const flag = 'canEditOldPrice'
      const className = this.formatCellClassName(row, column, properties, flag)
      return className
    },

    // 半成品 (原单价和无阶梯单价可编辑)
    cellClassNameInner({ row, column }) {
      const properties = ['provider_id', 'attrition_rate', 'remark', 'operation']
      if (this.flagType < 3 && (
        properties.includes(column.property) ||
        ((['old_price', 'price'].includes(column.property)) && row.change_flag)
      )) {
        return 'inputCell'
      }
    },

    // 单品成本 (备注可编辑)
    cellClassNameRemark({ row, column }) {
      const properties = ['remark']
      const className = this.formatCellClassName(row, column, properties)
      return className
    },

    formatCellClassName(row, column, properties, flag) {
      if (this.flagType < 3 && (
        properties.includes(column.property) ||
       ((flag && ['old_price', 'price'].includes(column.property) ||
       column.property.indexOf('price_') > -1) && row.change_flag)
      )) {
        return 'inputCell'
      }
    },

    handleEdit() {
      const { path, query: { backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id: this.detailId,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },

    clearDetailList() {
      this.detailList.forEach(list => {
        this.$set(this.formdata, list, [])
      })
    },

    // 校验表单
    validateForm() {
      return new Promise((resolve, reject) => {
        this.$refs.ruleForm.validate((valid) => {
          if (valid) {
            const { ladder_detail, product_step } = this.formdata
            // 核价阶段是标准成本状态下 不校验阶梯明细列表
            if (product_step !== 5 && ladder_detail.length < 1) {
              reject({
                valid: false,
                message: '请添加阶梯'
              })
              this.$message.error('请添加阶梯')
            } else {
              resolve()
            }
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
            this.$message.error('表单校验不通过')
          }
        })
      })
    },

    // 校验明细列表
    validateListForm(operateType) {
      return new Promise((resolve, reject) => {
        const ruleListForm = this.$refs['ruleListForm' + operateType]
        const { product_cost_detail } = this.formdata
        if (ruleListForm) {
          ruleListForm.validate(valid => {
            if (valid) {
              let flag = false
              if (product_cost_detail.length > 0) {
                product_cost_detail.forEach(item => {
                  item.cost_details.forEach(j => {
                    if (!j.price) {
                      flag = true
                    }
                  })
                })
              }
              if (flag) {
                reject({
                  valid: false,
                  message: '单品成本不可为0，请完善对应的单品成本信息'
                })
                this.$message.error('单品成本不可为0，请完善对应的单品成本信息')
              } else {
                resolve()
              }
            } else {
              reject({
                valid: false,
                message: '表格校验不通过'
              })
              this.$message.error('表格校验不通过')
            }
          })
        } else {
          resolve()
        }
      })
    },

    // 校验循环的本成品明细列表
    validateDetailForm() {
      return new Promise((resolve, reject) => {
        const { inner_cost_detail } = this.formdata
        let flag = true
        inner_cost_detail.forEach((i, index) => {
          i.detail.forEach(j => {
            if (this.excludegoodsNoList.indexOf(j.goods_no) < 0 && (!j.provider_id || (j.old_price === '' || j.old_price === undefined || j.old_price === null))) {
              flag = false
            }
          })
        })
        if (!flag) {
          reject({
            valid: false,
            message: '表格校验不通过'
          })
          this.$message.error('半成品明细列表校验不通过')
        } else {
          resolve()
        }
      })
    },

    // 关闭页面
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        path: this.$route.query.backPath,
        query: {
          t: +new Date()
        }
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.production_collapse{
  /deep/.el-collapse-item__content {
    padding-bottom: 0;
  }
}
.ladder_detail{
  /deep/.el-button--text:hover,/deep/.el-button--text:focus{
    color:#d9001b
  }
}
.title{
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 97%;
}
</style>
