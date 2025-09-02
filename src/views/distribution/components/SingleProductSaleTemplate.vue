<template>
  <div>
    <el-form
      class="ruleForm"
      :model="ruleForm"
      ref="ruleForm"
      :rules="rules"
      label-position="right"
      label-width="100px"
    >
      <el-row>
        <el-divider content-position="left">活动规则</el-divider>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="活动名称" prop="activity_name">
            <span v-if="+flag === 3">{{ ruleForm.activity_name }}</span>
            <el-input
              v-else
              v-trim v-model="ruleForm.activity_name"
              style="width: 200px"
              clearable
              @input="forceChange($event)"
            ></el-input>
            <el-tag v-if="ruleForm.activity_approval_state" type="primary">
              {{
              stateConvertWord(ruleForm.activity_approval_state).word
              }}
            </el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="16">
          <el-form-item label="活动时间" prop="activity_begin_time" :label-width="+flag === 3?'120px':'100px'">
            <div v-if="+flag === 3">
              <span>
                {{
                parseTime(ruleForm.activity_begin_time, "{y}-{m}-{d}")
                }}
                00:00:00
              </span>
              ~
              <span>
                {{
                parseTime(ruleForm.activity_end_time, "{y}-{m}-{d}")
                }}
                23:59:59
              </span>
            </div>
            <div style="display:inline-block;" v-else>
              <el-date-picker
                :clearable="false"
                type="date"
                placeholder="活动时间始"
                v-trim v-model="ruleForm.activity_begin_time"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                class="filter-item"
                style="width: 160px;"
              ></el-date-picker>~
              <el-date-picker
                :clearable="false"
                type="date"
                placeholder="活动时间止"
                v-trim v-model="ruleForm.activity_end_time"
                format="yyyy-MM-dd"
                value-format="yyyy-MM-dd"
                class="filter-item"
                style="width: 160px;"
              ></el-date-picker>
            </div>
            <div v-if="+flag !== 3" style="display:inline-block;">
              <el-radio-group
                v-trim v-model="afterDaysNumWord"
                @change.native="changeAfterDaysNum"
                size="mini"
              >
                <el-radio-button label="7天"></el-radio-button>
                <el-radio-button label="15天"></el-radio-button>
                <el-radio-button label="30天"></el-radio-button>
              </el-radio-group>
              <el-input
                clearable
                placeholder=""
                maxlength="4"
                v-input-rule="{ min: 0, max: 999, precision: 0 }"
                v-trim v-model="afterDaysNum"
                style="width:152px"
              >
                <template slot="append">天</template>
              </el-input>
          </div>
          </el-form-item>

        </el-col>

      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="渠道店铺" prop="shop_detail">
            <div v-if="+flag === 3">
              <span v-if="shopDetail.length > 0">
                {{
                shopDetail.toString()
                }}
              </span>
            </div>
            <!-- <el-select v-show="+flag!==3" v-trim v-model="shopDetail"
                        value-key="shop_no"
                        multiple
                        filterable
                        remote
                        collapse-tags
                        :loading="selectLoading"
                        clearable  
                        @clear="setValueNull"
                        @change="selectGetItem(1,$event)"
                        placeholder="全部" 
                        style="width:90%;">
                            <el-option 
                                v-for="( item, index ) in channelShopList" 
                                :key="item.shop_no" 
                                :label="item.shop_name" 
                                :value="item">
                            </el-option>
            </el-select>-->
            <el-select
              v-if="+flag !== 3"
              v-trim v-model="ruleForm.shop_detail"
              multiple
              class="filter-item"
              value-key="shop_no"
              clearable
              style="width: 200px;"
              collapse-tags
              placeholder="活动店铺"
              filterable
            >
              <el-option
                v-for="item in channelShopList"
                :key="item.shop_no"
                :label="item.shop_name"
                :value="item"
              ></el-option>
            </el-select>
            <!-- <el-input readonly v-show="+flag!==3" placeholder="全部" v-popover:shoppopover v-trim v-model="shopNumWord" /> -->
          </el-form-item>
        </el-col>
        <el-col :span="8" v-if="+flag !== 3">
          <el-form-item label="活动对象" prop="customer_detail">
            <span v-if="+flag !== 3">
              <el-tooltip content="促销设置完成后所选所有客户，新增加的客户会参与该促销!" placement="top">
              <i class="el-icon-info"></i>
              </el-tooltip>
            </span>
            <el-input
              readonly
              v-show="+flag !== 3"
              placeholder="全部"
              v-popover:popover
              style="width:88%;"
              v-trim v-model="activityObjectNumWord"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="最低混批金额" prop="min_mixed_batch_amount" label-width="120px">
            <div v-if="+flag === 3">
              <span>{{ amountFormat(ruleForm.min_mixed_batch_amount) }}</span>
            </div>
            <span v-if="+flag !== 3">
              <el-tooltip content="活动金额默认人民币金额" placement="top">
              <i class="el-icon-info"></i>
              </el-tooltip>
            </span>
            <!-- <el-input
              v-else
              v-input-rule="{ min: 1, max: 1000000000, precision: 2 }"
              v-trim v-model="ruleForm.min_mixed_batch_amount"
              placeholder="金额不能为0，最小值为1"
            ></el-input> -->
            <el-input style="width:92%;" v-if="+flag !== 3" type="number" :step="0.01" placeholder="金额不能为0，最小值为1" v-trim v-model="ruleForm.min_mixed_batch_amount" autocomplete="off"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row v-if="+flag === 3">
        <el-col :span="24">
          <el-form-item label="活动对象" prop="customer_detail">
            <div v-if="+flag === 3">
              <span v-if="customerDetail.length > 0">
                {{
                customerDetail.toString()
                }}
              </span>
              <!-- <UnfoldText v-if="customerDetail.length > 0" :data="customerDetail.toString()" :maxLen="20"/>-->
              <span v-else>全部</span> 
            </div>
          </el-form-item>

        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="活动备注" prop="activity_note">
            <div v-if="+flag === 3">
              <span>{{ ruleForm.activity_note }}</span>
            </div>
            <el-input
              v-else
              type="textarea"
              placeholder="请输入活动备注"
              :rows="1"
              v-trim v-model="ruleForm.activity_note"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="24">
          <el-form-item label="附件" prop="file_list">
            <UploadFile :files="ruleForm.file_list" id="logo" :disabled='true' :isAllow='flag !== 3' :acceptedFiles="'.jpg,.png'" :maxFiles="9999" @changeFile="changeFile"></UploadFile>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-divider content-position="left">
          {{
          +flag !== 3 ? "关联商品" : "关联商品"
          }}
        </el-divider>
        <el-alert
          v-if="+flag !== 3"
          title="* 促销设置完成后所选品牌下新增加的SKU不会参与该促销！"
          type="error"
          :closable="true"
          effect="light"
          style="margin-bottom:10px;"
        ></el-alert>
      </el-row>
      <el-row style="margin:0 0 10px 0">
        <el-col>
          <el-button v-if="+flag !== 3" v-waves type="default" round @click="handleImportProduct">
            <svg-icon class-name="excel" icon-class="excel" style="margin:0 10px 0 0" />导入商品
          </el-button>
        </el-col>
      </el-row>
      <el-table
        id="goodDetail"
        v-loading="listLoading"
        :key="tableKey2"
        ref="table2"
        :data="ruleForm.productDataList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        :height="300"
        header-cell-class-name="headerstyle"
      >
        <el-table-column label="序号" align="left" width="40" type="index"></el-table-column>
        <el-table-column label="操作" align="center" width="40" v-if="+flag !== 3">
          <template slot-scope="scope">
            <i
              class="el-icon-delete"
              v-if="flag !== 3"
              @click.prevent="listRowDel(scope.row.wdt_spec_no)"
            ></i>
          </template>
        </el-table-column>
        <el-table-column label="商品编码" prop="wdt_spec_no" align="left" width="100">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column label="商品名称" prop="goods_name" align="left">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="品牌" prop="brand_name" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.brand_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="仓库" prop="warehouse_name" align="left" width="120">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="指导价" prop="guide_price" align="right" width="100">
          <template slot-scope="scope">
            <span>{{ amountFormat(scope.row.guide_price) }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="activity_price" :formatter="amountFormat" align="right" width="100">
          <template slot="header" slot-scope="scope">
            <span>
              活动价
              <i
                class="el-icon-edit cursorPointer"
                v-if="flag !== 3"
                style="font-size:16px;"
                @click.prevent="setGoodDetailInfo(1)"
              ></i>
            </span>
          </template>
          <template slot-scope="scope">
            <span v-if="+flag === 3">
              {{
              scope.row && amountFormat(scope.row.activity_price)
              }}
            </span>
            <el-form-item
              v-else
              label-width="0"
              :prop="'productDataList.' + scope.$index + '.activity_price'"
              :rules="rules['activity_price']"
            >
              <!-- <el-input placeholder="价格" v-input-rule="{ min: 0, max: 1000000000, precision: 2 }"  @input="changeCurRowGoods(scope.$index)" v-trim v-model="scope.row.activity_price"></el-input> -->
              <el-input-number
                placeholder="价格"
                :ref='"input"+scope.row.uniqueCode'
                :step="0.01"
                :controls="false"
                v-trim v-model="scope.row.activity_price"
                size="mini"
                :min="0"
                :max="100000000"
                @input="changeCurRowGoods(scope.$index)"
                step-strictly
                style="width:100%"
                class="cursorPointer"
              ></el-input-number>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="起购量" prop="min_purchase_num" align="right" width="100">
          <template slot="header" slot-scope="scope">
            <span>
              起购量
              <i
                class="el-icon-edit"
                v-if="flag !== 3"
                style="font-size:16px;"
                @click.prevent="setGoodDetailInfo(2)"
              ></i>
            </span>
          </template>
          <template slot-scope="scope">
            <span v-if="+flag === 3">{{ scope.row.min_purchase_num }}</span>
            <el-form-item
              v-else
              label-width="0"
              :prop="'productDataList.' + scope.$index + '.min_purchase_num'"
              :rules="rules['min_purchase_num']"
            >
              <!-- <el-input placeholder="数量" @input="changeCurRowGoods(scope.$index)" v-input-rule="{ min: 1, max: 1000000000, precision: 0 }" v-trim v-model="scope.row.min_purchase_num"></el-input> -->
              <el-input-number
                placeholder="起购量"
                v-trim v-model="scope.row.min_purchase_num"
                :controls="false"
                :min="1"
                :max="100000000"
                size="mini"
                :step="1"
                @input="changeCurRowGoods(scope.$index)"
                step-strictly
                style="width:100%"
              ></el-input-number>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="note" align="left" width="160">
          <template slot-scope="scope">
            <div class="textOverFlow">
              <el-popover
                @show="handleShowRemark(scope.row.note)"
                placement="right"
                v-trim v-model="scope.row.visibleRemark"
                width="400"
                trigger="click"
              >
                <div style="margin-bottom:10px;">请填写备注</div>
                <el-form
                  :model="ruleFormRemark"
                  ref="ruleFormRemark"
                  label-width="70px"
                  class="demo-ruleForm"
                >
                  <el-form-item label="备注" prop="remark">
                    <el-input type="textarea" :rows="3" v-trim v-model="ruleFormRemark.note"></el-input>
                  </el-form-item>
                  <el-form-item>
                    <el-button size="mini" @click="scope.row.visibleRemark = false">取消</el-button>
                    <el-button type="primary" size="mini" @click="handleSaveRemark(scope.row)">确定</el-button>
                  </el-form-item>
                </el-form>
                <i class="el-icon-edit" v-if="flag !== 3" slot="reference"></i>
              </el-popover>
              <span :title="scope.row.note" class="">
                {{
                scope.row.note
                }}
              </span>
            </div>
          </template>
        </el-table-column>
      </el-table>
      <el-table
        v-if="flag !== 3"
        empty-text
        ref="2"
        :data="opratorDataList"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%;"
        :show-header="false"
        header-cell-class-name="headerstyle"
      >
        <el-table-column label="序号" align="left" width="40"></el-table-column>
        <el-table-column align="left" width="40"></el-table-column>
        <el-table-column align="left" width="100"></el-table-column>
        <el-table-column label="操作" align="left" prop="goods_no">
          <template slot-scope="scope">
            <!-- 模板特殊处理 -->
            <div v-if="cpSpecialFlag === 1">
              <el-input disabled="disabled" readonly placeholder="请选择商品/编码" style="width:82%"></el-input>
              <el-button
                style="padding: 6px 6px;"
                icon="el-icon-more"
                @click.native="handlePurchaseNo"
              ></el-button>
            </div>
          </template>
        </el-table-column>
        <el-table-column align="left" width="120"></el-table-column>
        <el-table-column align="left" width="120"></el-table-column>
        <el-table-column align="left" width="100"></el-table-column>
        <el-table-column align="left" width="100"></el-table-column>
        <el-table-column label align="left" width="100" prop>
          <template></template>
        </el-table-column>
        <el-table-column align="left" width="240"></el-table-column>
      </el-table>
      <el-row v-if="flag === 3" style="margin-top:10px;">
        <el-col :span="8">
          <span>创建人： {{ruleForm.create_user_name}}</span>
          <span>{{parseTime(ruleForm.create_time)}}</span>
        </el-col>
        <el-col v-if="flag !== 1&&ruleForm.approver_name" :span="8">
          <span>审批人： {{ruleForm.approver_name}}</span>
          <span>{{parseTime(ruleForm.approval_time)}}</span>
        </el-col>
      </el-row>
      <el-row v-if="flag === 1" style="margin-top:10px;">
        <el-checkbox v-trim v-model="saveAfterCheck">保存后继续创建下一条</el-checkbox>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="text" v-if="flag !== 3" @click="clearForm('ruleForm')">清 空</el-button>
      <el-button icon="el-icon-circle-close" @click="handlerClose">取 消</el-button>
      <el-button icon="el-icon-edit" v-if="isAllowEdit && flag === 3&&(+ruleForm.activity_approval_state === 10 ||
              +ruleForm.activity_approval_state === 40)" @click="gotoEditActivity">去修改</el-button>
      <el-button :loading="saveDraftLoading" v-if="flag !== 3" icon="el-icon-edit" type="primary" @click="handlerSaveDraft">保存草稿</el-button>
      <el-button
      icon="el-icon-check"
        :loading="approveLoading"
        v-if="
        +ruleForm.HasPower!==0&&
          checkPermissionByMeta(
            'busOperation',
            this.$route.meta.page_functions
          ) == '9' &&
            +flag !== 1 &&
            +ruleForm.activity_approval_state === 20
        "
        type="primary"
        @click="handleAudit(ruleForm)"
      >审批</el-button>
    <el-button
    icon="el-icon-check"
        :loading="approveLoading"
        v-if="
        +ruleForm.HasPower!==0&&
          checkPermissionByMeta(
            'busOperation',
            this.$route.meta.page_functions
          ) == '9' &&
            +flag !== 1 &&
            +ruleForm.activity_approval_state === 20
        "
        type="primary"
        @click="handleCencelAudit(ruleForm)"
      >撤销审核</el-button>
      <el-button
      icon="el-icon-position"
        :loading="submitApproveLoading"
        v-if="
          checkPermissionByMeta(
            'busOperation',
            this.$route.meta.page_functions
          ) == '9' &&
            +flag !== 1 &&
            (+ruleForm.activity_approval_state === 10 ||
              +ruleForm.activity_approval_state === 40)
        "
        type="primary"
        @click="handlerSaveDraft(1)"
      >提交审核</el-button>
    </span>
    <el-dialog
      :visible.sync="listDialogVisible"
      width="30%"
      append-to-body
      class="listDialogSetModal"
    >
      <el-form label-width="120px" :model="formLabelAlign">
        <el-form-item :label="popupOptions.get(popupOptionsType).lable">
          <el-input-number
          v-trim v-model="formLabelAlign[popupOptions.get(popupOptionsType).prop]" 
          size="mini"
          :placeholder="popupOptions.get(popupOptionsType).placeholder"
          :max="popupOptions.get(popupOptionsType).max"
          :min="popupOptions.get(popupOptionsType).min"
          :step="popupOptions.get(popupOptionsType).step"
          :controls="false"
          step-strictly>
          </el-input-number>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="listDialogVisible = false">取 消</el-button>
        <el-button type="primary" @click="handlerListSubmit(popupOptionsType)">确 定</el-button>
      </span>
    </el-dialog>
    <choose-product
      v-if="chooseDiglogVisible"
      :chooseDiglogVisible.sync="chooseDiglogVisible"
      :parentChooseData.sync="chooseData"
    ></choose-product>
    <el-popover ref="popover" placement="bottom" title="选择活动对象" width="600" trigger="click">
      <el-container class="popoverContainer" style="height: 360px; border: 1px solid #eee">
        <el-aside class="popoverAside" style="width:280px;">
          <el-select
            v-trim v-model="customerDetail"
            value-key="customer_id"
            multiple
            filterable
            remote
            collapse-tags
            reserve-keyword
            ref="selectDom"
            :remote-method="remoteMethod"
            :loading="selectLoading"
            clearable
            @clear="setValueNull"
            @change="selectGetItem(2, $event)"
            placeholder="全部"
            style="width:90%;"
          >
            <el-option
              v-for="(item, index) in activityObjectList"
              :key="item.customer_id"
              :label="item.customer_name"
              :value="item">
              <span style="float: left; width:240px; overflow: hidden; text-overflow:ellipsis" :title="item.customer_name">{{ item.customer_name }}</span>
            </el-option>
          </el-select>
        </el-aside>
        <!-- <div class="split"></div> -->
        <el-container class="chooseContainer">
          <el-header class="chooseHeaderTip" height="20">
            <span>已选择{{activityObjectNum}}个，最多选择20个客户</span>
          </el-header>
          <el-main>
            <span
              class="chooseDataTag"
              v-for="(item, index) in popoverChooseActivityObject"
              :key="index"
            >
              <el-tag closable @close="closeTag(3, item)">
                {{
                item.customer_name
                }}
              </el-tag>
            </span>
          </el-main>
        </el-container>
      </el-container>
    </el-popover>

    <!-- <el-popover
            ref="shoppopover"
            placement="bottom"
            title="选择渠道店铺"
            width="600"
            trigger="click"
            >
            <el-container class="popoverContainer" style="height: 500px; border: 1px solid #eee">
                <el-aside class="popoverAside">
                    <el-select v-trim v-model="shopDetail"
                    value-key="shop_no"
                    multiple
                    filterable
                    remote
                    collapse-tags
                    :loading="selectLoading"
                    clearable  
                    @clear="setValueNull"
                    @change="selectGetItem(1,$event)"
                    placeholder="全部" 
                    style="width:90%;">
                        <el-option 
                            v-for="( item, index ) in channelShopList" 
                            :key="item.shop_no" 
                            :label="item.shop_name" 
                            :value="item">
                        </el-option>
                    </el-select>
                </el-aside>
                <div class="split"></div>
                <el-container>
                <el-main>
                    <span class="chooseDataTag" v-for="(item,index) in popoverChooseshop" :key="index"><el-tag closable @close="closeTag(1,item)">{{ item.shop_name }}</el-tag></span>
                </el-main>
                 <el-footer>
                     <span>已选择 </span>
                    </el-footer>
                </el-container>
            </el-container>    
    </el-popover>-->
    <!-- 审核驳回原因 -->
    <!-- <el-dialog
      title="审核与驳回"
      :visible.sync="dialogVisible"
      width="800px"
      :close-on-click-modal="false"
      :append-to-body="true"
    >
      <el-form
        class="ruleForm"
        :model="aduitruleForm"
        ref="aduitruleForm"
        label-position="right"
        label-width="120px"
      >
        <el-form-item label="原因" prop="reason">
          <el-input
            v-trim v-model="aduitruleForm.reason"
            type="textarea"
            :rows="3"
            style="width:90%"
            placeholder="请输入原因"
          ></el-input>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :disabled="adoptLoading||rejectLoading" :loading="adoptLoading" @click="handleSaveAdopt">审核</el-button>
        <el-button type="primary" :disabled="adoptLoading||rejectLoading" :loading="rejectLoading" @click="handleSaveReject">驳回</el-button>
      </span>
    </el-dialog> -->
    <el-dialog title="审核" v-if="dialogVisible" :visible.sync="dialogVisible" :close-on-click-modal="false" :append-to-body="true" width="600px">
      <el-form ref="ruleForm" :model="ruleForm" label-position="right" label-width="120px">
          <el-form-item label="审核状态" prop="approval_result">
          <el-radio-group v-trim v-model="approval_state">
          <el-radio label="1">通过</el-radio>
          <el-radio label="2">驳回</el-radio>
          </el-radio-group>
          </el-form-item>
          <el-form-item label="原因" prop="reason">
          <el-input type="textarea" :rows="4" placeholder="请输入原因" v-trim v-model="ruleForm.reason">
          </el-input>
          </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="adoptLoading" @click="handleApprove(approval_state)">确认</el-button>
      </div>
    </el-dialog>
        <!-- 导入商品清单 -->
    <el-dialog title="导入" :visible.sync="dialogUploadVisible" :append-to-body="true">
      <el-form ref="send" :model="uploadFormdata" :rules="uploadFormRules" label-position="left" label-width="180px">
        <el-form-item label="下载模板">
          <a target="view_window" :href="exampleFile">
            <i class="el-icon-document"></i>活动商品导入模板下载</a>
        </el-form-item>
        <el-form-item label="上传文件" prop='file_path'>
          <UploadFile :files="uploadFormdata.file_path"  id="logo" :acceptedFiles="'.xlsx,.xls'" :maxFiles="1" :disabled='true' @changeFile="changeFile1"></UploadFile>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogUploadVisible = false">取消</el-button>
        <el-button type="primary" @click="submitFile()">确认</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import waves from "@/directive/waves"; // Waves directive
// document.addEventListener("keydown", function (event) {
//   console.log(event)
//     var key = event.keyCode;
//     //便于说明，下面代码使用多个if，应用时可使用"||"合并
//     if (key == 27) {
//         //禁用esc键
//         return false;
//     }
// })
// api
import {
  GetActivityObjectList,
  GetActivityShopList,
  GetActivityDetail,
  SaveDraft,
  SubmitActivityState, // 修改活动状态
  ImportActivityGoodsExcel, // 创建活动导入商品模板
} from "@/api/distribution";
// methods
import {
  parseTime,
  amountFormat,
  validateIsEmpty,
  debounce,
} from "@/utils/index";
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
import ChooseProduct from "./ChooseProduct";
import UnfoldText from "./UnfoldText";
import UploadFile from "@/components/UploadFile";
export default {
  name: "SingleProductSaleTemplate",
  inject: {
    parentVm: {
      default: () => ({}),
    },
  },
  directives: { waves },
  props: {
    flag: {
      type: Number,
      default: 1, // 区分新增修改查看 3 查看
    },
    objData: {
      type: Object,
      default: () => {},
    },
    
  },
  data() {
    /**
     * @description: 活动对象校验规则 activity object validate
     * @param {type}
     * @return:
     */
    let validateActiveObject = (rule, value, callback) => {
      callback();
    };
    let validateActiveShop = (rule, value, callback) => {
      if (validateIsEmpty(value)) {
        callback(new Error("请选择店铺"));
      } else {
        callback();
      }
    };
    return {
      afterDaysNum: "",
      aduitruleForm: {
        reason: "", // 审核/驳回原因
      },
      ruleForm: {
        activity_name: "",
        time: "",
        activity_begin_time: new Date(),
        activity_end_time: "",
        activity_note: "",
        min_mixed_batch_amount: 1.0,
        productDataList: [],
        shop_detail: [
          {
            shop_no: "033",
            shop_name: "FX|线下转账",
            type: "10",
          },
        ],
      },
      ruleFormRemark: {
        note: "", // 备注
      }, // 添加备注
      rules: {
        activity_name: [
          { required: true, message: "请填写活动名称", trigger: "blur" },
        ],
        activity_begin_time: [
          { required: true, message: "请选择开始时间", trigger: "change" },
        ],
        activity_end_time: [
          { required: true, message: "请选择结束时间", trigger: "change" },
        ],
        min_mixed_batch_amount: [
          { required: true, message: "请填写最低混批金额",},
           { required: true, message: '请填写正确的金额,保留两位小数',pattern: /(^[\d]|^[1-9][\d]*)($|[\.][\d]{0,2}$)/}
        ],
        customer_detail: [
          {
            required: true,
            validator: validateActiveObject,
            trigger: "change",
          },
        ],
        shop_detail: [
          { required: true, validator: validateActiveShop, trigger: "change" },
        ],
        activity_price: [
          { required: true, message: "请填写活动价", trigger: "blur" },
        ],
        min_purchase_num: [
          { required: true, message: "请填写起购量", trigger: "blur" },
        ],
        file_list: [
          {
            required: true,
            message: "请上传附件",
            trigger: "change"
          }
        ],
      },
      channelShopList: [
        {
          shop_no: "033",
          shop_name: "FX|线下转账",
          type: "10",
        },
      ], // channel shop list
      activityObjectList: [], // active object
      dialogVisible: false, // choose product popup show option
      listDialogVisible: false, // list price amount set dialog
      chooseDiglogVisible: false, // choose product popup show option
      formLabelAlign: {
        discount: undefined,
        count: undefined
      },
      selectLoading: false,
      listLoading: false,
      tableKey2: "",
      productDataList: [],
      opratorDataList: [
        {
          id: 1,
          brand_name: "123",
        },
      ],
      cpSpecialFlag: 1, // choose product special flag
      saveAfterCheck: false,
      afterDaysNumWord: "",
      popupOptionsType: 1,
      popupOptions: new Map([
        [
          1,
          {
            lable: "设置折扣",
            prop: "discount",
            api: "",
            handler: "setDicount",
            isOnlyNumber: true, // type number
            rule: { min: 0, max: 1, precision: 1 },
            placeholder: "请输入折扣，如0.9",
            min: 0,
            max: 1,
            step: 0.01,
          },
        ],
        [
          2,
          {
            lable: "设置起购量",
            prop: "count",
            api: "",
            handler: "setCount",
            isOnlyNumber: true, // type number
            rule: { min: 1, precision: 0 },
            placeholder: "请输入起购量，如10",
            min: 1,
            step: 1,
          },
        ],
        [
          3,
          {
            lable: "设置备注",
            prop: "remark",
            api: "",
            handler: "setRemark",
            type: "textarea",
            rule: {},
            placeholder: "请输入备注",
          },
        ],
      ]),
      chooseData: [], // multiple data
      popoverChooseActivityObject: [], // popover choose activity object
      popoverChooseshop: [],
      activityObjectNumWord: "",
      shopNumWord: "",
      customerDetail: [],
      shopDetail: [],
      isNullGoods: false, // 初始是否有关联商品
      pickerOptions: {
        disabledDate: (time) => {
          let endTime = this.ruleForm.activity_end_time;
          console.log(endTime);
          if (endTime) {
            return (
              time.getTime() < Date.now() - 8.64e7 ||
              time.getTime() > new Date(endTime).getTime()
            );
          }
          return time.getTime() < Date.now() - 8.64e7;
        },
      },
      pickerOptionsEnd: {
        disabledDate: (time) => {
          let beginTime = this.ruleForm.activity_begin_time;
          if (beginTime) {
            // 让用户可以选择开始结束同一天
            var startTime = new Date(beginTime).valueOf() - 8.64e7 + 1;
          } else {
            var startTime = Date.now() - 8.64e7;
          }
          return time && time.valueOf() < startTime;
        },
      },
      submitApproveLoading: false, // 提交审核
      approveLoading: false, //
      saveDraftLoading: false, // 保存草稿
      adoptLoading: false, // 审核
      rejectLoading: false, // 驳回
      approval_state: '', // 审批状态
      dialogUploadVisible: false, // 导入商品清单
      uploadFormdata: {
        file_path: '',
      }, // 导入form
      uploadFormRules: {
        file_path: [{required: true, message: '请上传文件', trigger: 'change'}],
      }, // 导入formrules
      exampleFile:
        process.env.BASE_Download_API + "Templates/活动商品导入模板.xlsx",
    };
  },
  components: {
    ChooseProduct,
    UnfoldText,
    UploadFile
  },
  computed: {
    middleDateTemp: {
      get() {
        let dd =
          (this.ruleForm.activity_begin_time &&
            new Date(this.ruleForm.activity_begin_time)) ||
          new Date();
        dd.setDate(dd.getDate() + +this.afterDaysNum);

        let y = dd.getFullYear();
        let m =
          dd.getMonth() + 1 < 10
            ? "0" + (dd.getMonth() + 1)
            : dd.getMonth() + 1; //获取当前月份的日期，不足10补0
        let d = dd.getDate() < 10 ? "0" + dd.getDate() : dd.getDate(); //获取当前几号，不足10补0
        let temp = y + "-" + m + "-" + d;
        return temp;
      },
      set: function (newVal) {},
    },
    // parent component close status
    parentIsClose: function () {
      return this.parentVm.isClose;
    },
    // after edit discount
    setDiscount: function () {
      // proxy variable
      return this.formLabelAlign._discount;
    },
    // after edit amount
    setMinAmount: function () {
      // proxy variable
      return this.formLabelAlign._count;
    },
    childChooseData: function () {
      return this.chooseData;
    },
    activityObjectNum() {
      return this.popoverChooseActivityObject.length;
    },
    shopNum() {
      return this.popoverChooseshop.length;
    },
    isAllowEdit() {
      // 查看详情是否允许 修改 只有在 10 草稿 40 驳回状态可以
      return (
        this.ruleForm.activity_approval_state === "10" ||
        this.ruleForm.activity_approval_state === "40"
      );
    },
  },
  watch: {
    afterDaysNum: function (newVal, oldVal) {
      let isIncludeDays = [7, 15, 30].some((item) => +item === +newVal);
      if (!isIncludeDays) {
        this.afterDaysNumWord = "";
        return;
      }
      this.afterDaysNumWord = newVal + "天";
    },
    middleDateTemp: function (newVal, oldVal) {
      if( newVal ) {
        this.$set(this.ruleForm, "activity_end_time", newVal);
      }
    },
    parentIsClose: function (newVal, oldVal) {
      if (newVal) {
        this.clearForm("ruleForm");
      }
    },
    // childChooseData 子组件选择的数据
    childChooseData: function (newVal, oldVal) {
      console.log('newVal',newVal)
      if (newVal) {
        // 合并对象
        // 判断 如果关联商品已存在 不需要合并
        let mergeObject = this.isNullGoods
          ? this.mergeObjectArray(this.ruleForm["productDataList"], newVal)
          : newVal;
        // let mergeObject = this.isNullGoods ? this.mergeObjectArray( this.productDataList, newVal ) : newVal;
        let hash = {};
        let uniqueArr = mergeObject.reduce((cur, item) => {
          // 根据仓库编码和商品编码 确定唯一编码
          let uniqueCode = item.goods_no + "-" + item.warehouse_no;
          // 赋默认值 将指导价赋值给活动价 最低购买量设置为1
          !item['activity_price'] && (item['activity_price'] = item.guide_price);
          !item['min_purchase_num'] && (item['min_purchase_num'] = 1);
          hash[uniqueCode] ? "" : (hash[uniqueCode] = true && cur.push(item));
          return cur;
        }, []);
        // this.productDataList = [];
        this.ruleForm["productDataList"] = [];
        // this.productDataList = uniqueArr;
        console.log("uniqueArr", uniqueArr);
        this.$set(this.ruleForm, "productDataList", uniqueArr);
        this.$nextTick(()=>{
          this.ruleForm["productDataList"][0]&&this.$refs['input'+this.ruleForm["productDataList"][0].uniqueCode].focus();
        })
      }
    },
    // set activity price
    setDiscount: function (newVal, oldVal) {
      // let temp = this.productDataList;
      let temp = this.ruleForm["productDataList"];
      let arr = [];
      arr = temp.reduce(function (cur, item) {
        item.activity_price = item.guide_price * ( +newVal);
        cur.push(item);
        return cur;
      }, []);
      this.ruleForm["productDataList"] = [];
      this.$set(this.ruleForm, "productDataList", arr);
    },
    // set activity amount
    setMinAmount: function (newVal, oldVal) {
      // let temp = this.productDataList;
      let temp = this.ruleForm["productDataList"];
      let arr = [];
      arr = temp.reduce(function (cur, item) {
        item.min_purchase_num = newVal;
        cur.push(item);
        return cur;
      }, []);
      this.ruleForm["productDataList"] = [];
      this.$set(this.ruleForm, "productDataList", arr);
    },
    objData: {
      handler: function (newValue, oldValue) {
        this.getInitInfo(id);

        let { id } = newValue;
        if (id) {
          console.log(newValue);
          let {
            customer_detail,
            shop_detail,
            goods_detail,
            ...data
          } = newValue;
          // multi-select shop id
          // 多选店铺NAME
          let shopNameList = [];
          // multi-select object id
          // 多选对象NAME
          let customerNameList = [];
          this.ruleForm = data;
          console.log(goods_detail);
          let _file_list = data.file_list&&data.file_list.join(',');
          this.$set(this.ruleForm, 'file_list', _file_list);
          // this.productDataList = goods_detail;
          // 复制
          if (+this.flag === 4) {
            this.$set(this.ruleForm, "activity_name", ""); // 活动名称
            this.$set(this.ruleForm, "activity_approval_state", ""); // 活动状态
          }
          this.$set(this.ruleForm, "shop_detail", shop_detail);

          this.$set(this.ruleForm, "productDataList", goods_detail);
          this.isNullGoods = goods_detail.length > 0;
          shopNameList = shop_detail.map((item) => item.shop_name);
          customerNameList = customer_detail.map((item) => item.customer_name);
          // 当查看的时候 赋值
          if (+this.flag === 3) {
            this.shopDetail = shopNameList;
            this.customerDetail = customerNameList;
          }

          this.popoverChooseActivityObject = customer_detail;
          this.popoverChooseshop = shop_detail;
          let dateEnd = new Date(newValue.activity_end_time.split('T')[0]);
          let dateStart = new Date(newValue.activity_begin_time.split('T')[0]);
          this.afterDaysNum = (dateEnd - dateStart) / (1000 * 60 * 60 * 24);
          console.log('afterDaysNum',this.afterDaysNum)
        }
      },
      deep: true,
      immediate: true,
    },
    flag: {
      handler: function (newVal, oldVal) {
        // init data when it is not added
        // 不是新增的情况 执行初始化
        if (+newVal === 1) {
          this.$nextTick(() => {
            this.clearForm("ruleForm");
          });
          return;
        }else{
          this.$refs.ruleForm && this.$refs.ruleForm.resetFields();
        }
        if (+newVal === 4) {
          this.$set(this.ruleForm, "activity_name", ""); // 活动名称
          this.$set(this.ruleForm, "activity_approval_state", ""); // 活动状态
        }
      },
      deep: true,
      immediate: true,
    },
    shopNum: function (newVal, oldVal) {
      if (newVal === 0) {
        this.shopNumWord = "";
        return;
      }
      if (newVal > 20) {
        this.$message({
          message: "最多选择20个店铺！",
        });
        let len = this.shopDetail.length;
        this.shopDetail.splice(len - 1, 1);
        return;
      }
      this.shopNumWord = `已选择${newVal}个店铺`;
    },
    activityObjectNum: function (newVal, oldVal) {
      if (newVal === 0) {
        this.activityObjectNumWord = "";
        return;
      }
        console.log(this.customerDetail)

      if (newVal > 20) {
        this.$message({
          message: "最多选择20个活动对象！",
        });
        let len = this.customerDetail.length;
        this.customerDetail.splice(len - 1, 1);
        return;
      }

      this.activityObjectNumWord = `已选择${newVal}个活动对象`;
    },
    isAllowEdit(newVal, oldVal) {
      if (+newVal === 10 || +newVal === 40) {
        return true;
      }
    },
  },
  created() {},
  mounted() {
    this.$nextTick(() => {
      this.$refs.ruleForm && this.$refs.ruleForm.resetFields();
      this.$refs.ruleForm && this.clearForm("ruleForm");
    });
  },
  methods: {
    checkPermissionByMeta,
    parseTime,
    amountFormat,
    validateIsEmpty,
    /**
     * choose seven days to assign number
     * eg: 7天=>>>7
     * @val 回调参数 选中的值
     */
    changeAfterDaysNum: function (val) {
      let choosedDaysWord = this.afterDaysNumWord;
      this.afterDaysNum = choosedDaysWord.replace(/[^0-9]/gi, "");
    },
    /**
     * @description: get init data
     * @param {type}
     * @return:
     */
    async getInitInfo(type) {
      await this.getActivityShopList();
    },
    /**
     * @description: clear form
     * @param formRef {type}
     * @param excludeFields
     * @return:
     */
    clearForm: function (formRef, ...excludeFields) {
      this.$refs[formRef].resetFields();
      let obj1 = this.$data;
      let obj2 = this.$options.data.call(this);
      if (!excludeFields || excludeFields.length === 0) {
        excludeFields = ["rules"];
      }
      for (let attrName in obj1) {
        if (excludeFields && excludeFields.includes(attrName)) {
          continue;
        }
        obj1[attrName] = obj2[attrName];
      }
      this.$set(this.ruleForm,'productDataList',[]) // 表单商品数据清空
    },
    /**
     * @description: delete the row due to the goods_no
     * @param {type}
     * @return:
     */
    listRowDel(no) {
      // let temp = JSON.parse(JSON.stringify(this.productDataList));
      let temp = JSON.parse(JSON.stringify(this.ruleForm["productDataList"]));
      this.$confirm("确认删除?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let tempArr =
            temp.length > 0 &&
            temp.filter((item) => {
              return item.goods_no !== no;
            });
          // this.productDataList = tempArr;
          this.$set(this.ruleForm, "productDataList", tempArr);
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消",
          });
        });
    },
    /**
     * @description: close the modal 关闭窗口
     * @param {type}
     * @return:
     */
    handlerClose() {
      this.$refs.ruleForm && this.$refs.ruleForm.resetFields();
      this.$emit("handleCloseThat", true);
    },
    /**
     * @description: 提交草稿 save draft
     * @param type {String} 1 审批
     * @return:
     */
    handlerSaveDraft: function (type = "") {

      this.$refs["ruleForm"].validate((valid) => {
        if (!valid) return;
        if(!this.ruleForm.activity_end_time) {
          this.$message({
            message: "请选择活动结束时间",
          });
          return;
        };
        if(this.ruleForm.activity_approval_state && this.ruleForm.activity_approval_state !== '10') {
          if(this.ruleForm["productDataList"].length<=0) {
            this.$message({
              message: "请选择活动商品",
            });
            return;
          }
        };
        let formdata = JSON.parse(JSON.stringify(this.ruleForm));
        let _file_list = formdata.file_list;
        formdata.file_list = _file_list.split(',');
        let state = formdata.activity_approval_state;
        // when state is 10 or 40
        // 10 草稿 40 已驳回
        let stateIsAllowChange = +state === 10 || +state === 40;
        if (+state === 10 || +state === 40) {
          if (+type === 1) {
            // 20 审批中
            formdata.activity_approval_state = "20";
          }
        }
        // 全部客户 1 部分客户
        formdata.activity_all_customer = validateIsEmpty(this.customer_detail)
          ? 1
          : 0;
        // 活动类型 单品10 满赠20
        formdata.activity_type = this.objData["type"] || "10";
        console.log('this.popoverChooseActivityObject',this.popoverChooseActivityObject)
        console.log("formdata", formdata);
        let params = {
          ...formdata,
          // goods_detail: this.productDataList,
          goods_detail: this.ruleForm["productDataList"],
          customer_detail: this.popoverChooseActivityObject,
          // shop_detail: this.popoverChooseshop
          shop_detail: this.ruleForm["shop_detail"],
        };
        delete params.productDataList;
        // 如果是复制清空id
        +this.flag === 4 ? (params.id = "") : "";
        if(+type===1) {
            this.submitApproveLoading = true;
        }else{
            this.saveDraftLoading = true;
        }
        SaveDraft(params).then((response) => {
          this.saveDraftLoading = false;
          this.submitApproveLoading = false;
          if (response.data.res_status_code == 0) {
            this.$message({
              type: "success",
              message: "提交成功！",
            });
            // 如果选择了保存创建下一条
            if (this.saveAfterCheck) {
              this.clearForm("ruleForm");
            } else {
              this.handlerClose();
            }
          } else {
            this.$message({
              type: "error",
              message: response.data.res_message,
            });
          }
        });
      });
    },
    /**
     * @description: dialog submit methods
     * @param {type}
     * @return:
     */
    handlerSubmit: function () {
      if(this.ruleForm.activity_approval_state === '10') {
        if(this.ruleForm["productDataList"].length<=0) {
          this.$message({
            message: "请选择活动商品",
          });
          return;
        }
      };
      this.handlerSaveDraft(1);
    },
    /**
     * @description: list dialog submit methods
     * @param {type}
     * @return:
     */
    handlerListSubmit: function (type) {
      this.listDialogVisible = false;
      // because the computed function is real-time calculation
      // need new variable to proxy,  used after clicking the button
      +type === 1 &&
        this.$set(
          this.formLabelAlign,
          "_discount",
          this.formLabelAlign.discount
        );
      +type === 2 &&
        this.$set(this.formLabelAlign, "_count", this.formLabelAlign.count);
    },
    /**
     * @description: click show the choose product popup
     * @param {type}
     * @return:
     */
    handlePurchaseNo: function () {
      this.chooseDiglogVisible = true;
      // this.chooseData = this.productDataList;
      this.chooseData = this.ruleForm["productDataList"];
    },
    /**
     * @description: see the id detail
     * @param {type}
     * @return:
     */
    // getActivityDetail() {
    //     let {id} = this.objData;
    //     GetActivityDetail({ id: id }).then(response => {
    //         if (response.data.res_status_code == 0) {
    //             let res_content = response.data.res_content;
    //             let { customer_detail, shop_detail, goods_detail, ...data } = res_content;
    //             // multi-select shop id
    //             // 多选店铺NAME
    //             let shopNameList = [];
    //             // multi-select object id
    //             // 多选对象NAME
    //             let customerNameList = [];
    //             this.ruleForm = data;
    //             this.productDataList = goods_detail;
    //             this.isNullGoods = goods_detail.length>0;

    //             shopNameList = shop_detail.map((item) => item.shop_name);
    //             customerNameList = customer_detail.map(item=>item.customer_name);
    //             // 当查看的时候 赋值
    //             if(+this.flag===3) {
    //                 this.shopDetail = shopNameList;
    //                 this.customerDetail = customerNameList;
    //             }

    //             this.popoverChooseActivityObject = customer_detail;
    //             this.popoverChooseshop = shop_detail;
    //         } else {
    //             this.$message({
    //             type: "error",
    //             message: response.data.res_message
    //             });
    //         }
    //     });
    // },
    /**
     * @description: activity object 获取活动对象
     * @param data {Object[]} 请求参数
     * @return:
     */
    getActivityObjectList: function (data) {
      let params = data;
      GetActivityObjectList(params).then((response) => {
        if (response.data.res_status_code == 0) {
          this.loading = false;
          let res_content = response.data.res_content;
          if (validateIsEmpty(res_content)) return;
          this.activityObjectList = JSON.parse(JSON.stringify(res_content));
          this.customerDetail.forEach(item => {
            this.$refs.selectDom.cachedOptions.push({
              currentLabel: item.customer_name,
              currentValue: {
                customer_id: item.customer_id,
                customer_name: item.customer_name
              },
              label: item.customer_name,
              value: {
                customer_id: item.customer_id,
                customer_name: item.customer_name
              },
            })
          })
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    /**
     * @description: activity shopList
     * @param {type}
     * @return:
     */
    getActivityShopList() {
      GetActivityShopList({}).then((response) => {
        if (response.data.res_status_code == 0) {
          let res_content = response.data.res_content;
          if (validateIsEmpty(res_content)) return;
          this.channelShopList = JSON.parse(JSON.stringify(res_content));
        } else {
          this.$message({
            type: "error",
            message: response.data.res_message,
          });
        }
      });
    },
    /**
     * @description: convert statuscode to word and class 将状态码转换成文字和class
     * @param {type}
     * @return:
     */
    stateConvertWord(code) {
      let obj = Object.create({});
      let numberCode = parseInt(code);
      switch (numberCode) {
        case 10:
          obj = {
            word: "草稿",
            type: "primary",
          };
          break;
        case 20:
          obj = {
            word: "审批中",
            type: "warning",
          };
          break;
        case 30:
          obj = {
            word: "已取消",
            type: "success",
          };
          break;
        case 40:
          obj = {
            word: "已驳回",
            type: "danger",
          };
          break;
        case 50:
          obj = {
            word: "未开始",
            type: "danger",
          };
          break;
        case 60:
          obj = {
            word: "活动中",
            type: "danger",
          };
          break;
        case 70:
          obj = {
            word: "已暂停",
            type: "info",
          };
          break;
        case 80:
          obj = {
            word: "已结束",
            type: "info",
          };
          break;
        default:
          break;
      }
      return obj;
    },
    /**
     * @description: 更新remark
     * @param {type}
     * @return:
     */
    handleSaveRemark(row) {
      this.$set(row, "note", this.ruleFormRemark.note);
      row.visibleRemark = false;
    },
    /**
     * @description: 显示触发
     * @param {type}
     * @return:
     */
    handleShowRemark(note) {
      this.ruleFormRemark.note = note;
    },
    /**
     * @description: 远程搜索
     * @param query {String} query 搜索条件
     * @return:
     */
    remoteMethod(query) {
      if (query === "") return;
      this.loading = true;
      let queryObj = {
        keyword: query,
        pagesize: 50,
      };
      // this.getActivityObjectList(queryObj)
      debounce(this.getActivityObjectList(queryObj), 500);
    },
    /**
     * @description: // 清空值 clear the input field
     * @param {type}
     * @return:
     */
    setValueNull() {
      this.activityObjectList = [];
    },
    /**
     * @description: 合并数组对象 merge two array objects
     * @param arr {Array} 需要重写的数组 array to be rewritten
     * @param overWriteArr {Array} 重写数组 rewritten array
     * @return: result 合并后的数组 rewritten array
     * @eg: const arr1 = [{'id':'1' 'value':'1'}, {'id':'2', 'value':'1'}]; const arr2 = [{'id':'2', 'value':'2'}];
     * @expect： result = [{'id':'1', 'value':'1'}, {'id':'2', 'value':'2'}];
     */
    mergeObjectArray(arr, overWriteArr, ...params) {
      // let { filterField } = params;
      if (validateIsEmpty(overWriteArr)) {
        return arr;
      }
      let newArr = [];
      newArr = arr
        .map(
          (s) =>
            overWriteArr.find(
              (t) =>
                t.goods_no == s.goods_no && t.warehouse_no == s.warehouse_no
            ) || s
        )
        .concat(
          overWriteArr.filter(
            (s) =>
              !arr.find(
                (t) =>
                  t.goods_no == s.goods_no && t.warehouse_no == s.warehouse_no
              )
          )
        );
      return newArr;
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    selectGetItem(type, item) {
      if (+type === 1) {
        this.popoverChooseshop = item;
      } else {
        this.popoverChooseActivityObject = item;
      }
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    closeTag(type, val) {
      if (+type === 3) {
        let { customer_id } = val;
        let filterIdArr = this.popoverChooseActivityObject.filter(
          (item) => item.customer_id !== customer_id
        );
        this.popoverChooseActivityObject = filterIdArr;
        this.customerDetail = filterIdArr;
      } else {
        let { shop_no } = val;
        let filterIdArr = this.popoverChooseshop.filter(
          (item) => item.shop_no !== shop_no
        );
        this.popoverChooseshop = filterIdArr;
        this.shopDetail = filterIdArr;
      }
    },
    /**
     * @description: 强制更新
     * @param {type}
     * @return {type}
     */
    forceChange(e) {
      console.log(e);
      this.$forceUpdate();
    },
    /**
     * @description: 设置起购量 设置活动价
     * @param type {String|number} 1 活动价 2 起购量
     * @return {type}
     */
    setGoodDetailInfo(type) {
      if (validateIsEmpty(this.ruleForm.productDataList)) {
        this.$message({
          message: "请先选择单品",
          type: "warning",
        });
        return;
      }
      this.listDialogVisible = true;
      this.popupOptionsType = type;
      // this.formLabelAlign[this.popupOptions.get(type).prop] = null;
      // 折扣
      this.$set(this.formLabelAlign, 'discount', undefined);
      // 数量
      this.$set(this.formLabelAlign, 'count', undefined)
    },
    /**
     * @description:
     * @param {type}
     * @return {type}
     */
    changeCurRowGoods(index) {
      let temp = this.ruleForm["productDataList"][index];
      console.log("temp", temp);
      this.$set(this.ruleForm["productDataList"], index, temp);
    },
    /**
     * @description: 修改活动 点击去修改按钮
     * @param {type}
     * @return {type}
     */
    gotoEditActivity() {
      this.$emit("update:flag", 2);
      // this.$refs.ruleForm && this.$refs.ruleForm.clearValidate();
    },
    //!提交审核
    handleSubmitAudit(row) {
      this.handleCommonUpdateType("提交审核", {
        id: this.ruleForm.id,
        state: 20,
      });
    },
    //!审核
    handleAudit(row) {
      this.dialogVisible = true;
      this.$nextTick(() => {
        this.$refs["aduitruleForm"].resetFields();
      });
    },
    //!撤销审核
    handleCencelAudit(){
        this.handleCommonUpdateType('撤销审核',{id:this.ruleForm.id,state:10});
    },
    //审核确定
    handleApprove(type){
        if(+type>1) {
            this.handleSaveReject();
        }else{  
            this.adoptLoading = true;
            this.handleSaveAdopt();
        }
    },
    //审核确定
    handleSaveAdopt() {
      this.handleCommonUpdateType("审核", {
        id: this.ruleForm.id,
        state: 100,
        reason: this.aduitruleForm.reason,
      });
    },
    // 驳回确定
    handleSaveReject() {
      if (!this.aduitruleForm.reason) {
        return this.$message({
          type: "error",
          message: "请输入驳回原因",
        });
      }
      this.adoptLoading = true;
      this.handleCommonUpdateType("驳回", {
        id: this.ruleForm.id,
        state: 100,
        reason: this.aduitruleForm.reason,
      });
    },
    // 修改活动状态公用
    handleCommonUpdateType(text, obj) {
      this.$confirm(`确定${text}活动?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          if (text + "" === "提交审核") {
            this.submitApproveLoading = true;
          } else if (text + "" === "审核") {
            this.adoptLoading = true;
          } else if (text + "" === "驳回") {
            this.rejectLoading = true;
          }
          SubmitActivityState(obj).then((res) => {
            if (res.data.res_status_code == 0) {
              this.$message({
                type: "success",
                message: `${text}成功!`,
              });
              this.dialogVisible = false;
              this.submitApproveLoading = false;
              this.adoptLoading = false;
              this.rejectLoading = false;
              this.handlerClose();
            } else {
              this.$message({
                type: "error",
                message: res.data.res_message,
              });
              this.submitApproveLoading = false;
              this.adoptLoading = false;
              this.rejectLoading = false;
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: `已取消${text}`,
          });
          this.submitApproveLoading = false;
          this.adoptLoading = false;
          this.rejectLoading = false;
        });
    },
    // 导入商品清单
    handleImportProduct() {
      this.dialogUploadVisible = true;
      // this.formdata.filepath = "";
    },
    // 上传附件
    changeFile(i) {
        this.$set(this.ruleForm, 'file_list', i);
    },
    // 导入商品清单
    changeFile1(i) {
      this.uploadFormdata.file_path = i;
    },
    // 提交导入商品清单
    submitFile() {
      this.$refs["send"].validate(valid => {
        if (valid) {
          ImportActivityGoodsExcel(this.uploadFormdata).then(response => {
            if (response.data.res_status_code == "0") {
              let { goods_list, exception_list } = response.data.res_content;
              // 合并对象
              // 判断 如果关联商品已存在 不需要合并
              let mergeObject = this.isNullGoods
                ? this.mergeObjectArray(this.ruleForm["productDataList"], goods_list)
                : goods_list;
              // let mergeObject = this.isNullGoods ? this.mergeObjectArray( this.productDataList, newVal ) : newVal;
              let hash = {};
              let uniqueArr = mergeObject.reduce((cur, item) => {
                // 根据仓库编码和商品编码 确定唯一编码
                let uniqueCode = item.goods_no + "-" + item.warehouse_no;
                // 赋默认值 将指导价赋值给活动价 最低购买量设置为1
                // 导入活动的商品 传递的是活动价 不需要默认赋值为指导价
                // !item['activity_price'] && (item['activity_price'] = item.guide_price);
                !item['min_purchase_num'] && (item['min_purchase_num'] = 1);
                hash[uniqueCode] ? "" : (hash[uniqueCode] = true && cur.push(item));
                return cur;
              }, []);
              this.ruleForm["productDataList"] = [];
              this.$set(this.ruleForm, "productDataList", uniqueArr);
              this.dialogUploadVisible = false;

              let str = '';
              // 没有异常信息
              if( exception_list.length<=0 ) {
                return;
              }
              str = exception_list.map(item=>item.exception_message).join(';');
              this.$message({
                type: 'error',
                message: str
              })
            } else {
              this.$message({
                type: "error",
                message: response.data.res_message
              });
            }
          });
        } else {
          return false;
        }
      });
    },
    // // 上传打款截图
    // changeFile(i) {
    //   this.formdata.pay_image_url = i;
    // },
  },
  destroyed() {},
};
</script>
<style lang="scss" scoped>
.dialog-footer {
  // 解决高度塌陷
  // float: right;
  margin-top: 10px;
}

.recombination .recombination_left .dialog-footer {
  float: right;
}

/deep/ .el-form-item--mini .el-form-item__label,
/deep/ .el-form-item--mini .el-form-item__content {
  line-height: 28px;
}
.popoverContainer {
  padding: 14px;
}
.split {
  position: relative;
  vertical-align: middle;
  &::after {
    content: "";
    width: 1px;
    height: 80%;
    position: absolute;
    background: -webkit-linear-gradient(right, #666, #eee);
    background: -o-linear-gradient(left, #666, #eee);
    background: -moz-linear-gradient(left, #666, #eee);
    background: linear-gradient(to left, #666, #eee);
  }
}
.chooseDataTag {
  display: block;
  padding: 4px;
}
#goodDetail {
  .el-form-item {
    margin-bottom: 0;
  }
}
.listDialogSetModal {
  /deep/ .el-dialog {
    height: 170px;
    box-sizing: border-box;
    input {
      width: 160px;
      text-align: left;
    }
  }

}
.textOverFlow {
  width: 140px;
  white-space: nowrap; /* 使文本不可换行 */
  overflow: hidden; /* 隐藏溢出部分 */
  text-overflow: ellipsis; /* 显示省略符号来代表被隐藏的文本 */
  display: inline-block;
  vertical-align: middle;
}
/deep/.el-dialog {
    /deep/ .el-dialog__footer{
        overflow: hidden;
    }
}
.cursorPointer {
    cursor: pointer;
}
/deep/ .activity_state {
  vertical-align: top;
}
.chooseHeaderTip {
  padding: 6px 0;
  box-sizing: border-box;
}
.chooseContainer {
  margin-left: 20px;
  /deep/ .el-main {
    border: 1px solid #dbe9ec;
    padding: 0 10px;
  }
}

.el-popper[x-placement^="bottom"] {
  max-width: 40%;
}

// .popoverContainer {
//   .popoverAside {
//     /deep/ .el-select-dropdown{
//       max-width: 40%;
//     }
//     /deep/ .el-select-dropdown__item{
//       display: inline-block;
//     }
//     /deep/ .el-select-dropdown__item span {
//       min-width: 205px;
//       display: inline-block;
//     }
//   }

// }


.el-select-dropdown__item{
  overflow: visible;
}

</style>
