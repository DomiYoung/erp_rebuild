<!-- 预调拨单-待审核/已结算编辑 -->
<template>
  <div>
    <!-- 编辑 -->
    <el-dialog
      :loading="listLoading"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="编辑"
      top="2vh"
      width="1500px"
    >
      <el-form
        v-loading="loading"
        ref="send"
        :rules="formrules"
        :model="formdata"
        label-position="right"
        label-width="120px"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item label="预调拨单号" prop="order_no">
              <span>{{ formdata.order_no }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="调入仓库" prop="stockin_warehouse_name">
              <span>{{ formdata.stockin_warehouse_name }}</span>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="调出仓库" prop="stockout_warehouse_name">
              <span>{{ formdata.stockout_warehouse_name }}</span>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-input
              v-trim
              v-model="commodityCode"
              placeholder="货品编码"
              clearable
              filterable
              class="filter-item"
              style="width: 100px;  "
              @keyup.enter.native="handleFilter"
            />

            <el-input
              v-trim
              v-model="commodityName"
              placeholder="货品名称"
              clearable
              filterable
              class="filter-item"
              style="width: 100px;"
              @keyup.enter.native="handleFilter"
            />
            <el-select
              v-model="commodityBrandCodes"
              filterable
              clearable
              multiple
              style="width: 200px;"
              class="filter-item"
              placeholder="请选择品牌名称"
            >
              <el-option
                v-for="item in brandDetailsList"
                :key="item.BrandCode"
                :label="item.BrandName"
                :value="item.BrandCode" />
            </el-select>

            <el-select
              v-model="commodityNeedReview"
              filterable
              clearable
              class="filter-item"
              style="width: 150px;"
              placeholder="数据范围"
            >
              <el-option
                v-for="item in baseInfo.TransferDetailNeedApproveFlag"
                :key="item.value"
                :label="item.name"
                :value="item.value" />
            </el-select>

            <el-select
              v-model="commodityIsApproved"
              filterable
              clearable
              class="filter-item"
              style="width: 150px;"
              placeholder="全部"
            >
              <el-option
                v-for="item in baseInfo.PreTransferOrderDetailApproveStatus"
                :key="item.value"
                :label="item.name"
                :value="item.value" />
            </el-select>

            <el-button
              icon="el-icon-search"
              class="filter-item"
              @click="handleFilter"
            >搜索</el-button
            >
            <el-button
              v-waves
              :disabled="!isDisabledSplitBill"
              class="filter-item"
              @click="handleSplitBill()"
            >拆至新预调拨单</el-button
            >
            <el-button
              v-waves
              :disabled="!isDisabledSplitBill"
              class="filter-item"
              @click="handleCombineBill()"
            >合并至已有预调拨单</el-button
            >
            <el-button
              v-waves
              class="filter-item"
              @click="handleAddGoods"
            >添加货品</el-button
            >
            <el-button
              v-waves
              :disabled="!isDisabledSplitBill"
              class="filter-item"
              @click="handleDelete()"
            >删除</el-button>
            <!-- (multipleSelection.length == 0 || formdata.detail_list.length == multipleSelection.length)  -->
            <el-button
              v-waves
              :disabled="!isDisabledMarkApproved"
              class="filter-item"
              @click="handleBatchMarkApproved(1)"
            >标记已审</el-button>
            <el-button
              v-waves
              :disabled="!isDisabledCancleApproved"
              class="filter-item"
              @click="handleBatchMarkApproved(0)"
            >取消已审</el-button>
          </el-col>
        </el-row>
        <el-table
          v-loading="loading"
          key="1"
          :data="editSearch"
          :cell-class-name="addclass"
          :header-cell-class-name="addclass"
          stripe
          fit
          highlight-current-row
          style="width: 100%;"
          height="400"
          @row-contextmenu="openMenu"
          @row-click="openMenu"
          @selection-change="handleSelectionChange"
        >
          <el-table-column type="selection" width="45" label=""/>
          <el-table-column
            label="货品编码"
            align="center"
            prop="wdt_spec_no"
            width="100"
          >
            <template slot-scope="scope">
              <el-tag v-if="scope.row.type == 1">手动添加</el-tag>
              <div>{{ scope.row.wdt_spec_no }}</div>
            </template>
          </el-table-column>
          <el-table-column
            label="货品名称"
            align="left"
            width="250"
            prop="goods_name"
          >
            <template slot-scope="scope">
              <div class="flex">
                <div v-if="scope.row.is_approved === 1" >
                  <i class="el-icon-s-check minuscolor iconclass" ></i>
                </div>
                <span>{{ scope.row.goods_name }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            label="分类"
            align="left"
            width="60"
            prop="class_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.class_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="品牌"
            align="left"
            width="120"
            prop="brand_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.brand_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="是否总代"
            align="left"
            width="60"
            prop="is_ZD"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.is_ZD }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="所属部门"
            align="left"
            width="60"
            prop="dept_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.dept_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="箱规" align="left" width="60" prop="quantity">
            <template slot-scope="scope">
              <span>{{ scope.row.quantity }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="调拨数量"
            align="center"
            width="90"
            prop="goods_count"
          >
            <template slot-scope="scope">
              <el-input-number
                v-trim
                v-if="scope.row.type == 1"
                v-model="scope.row.goods_count"
                :controls="false"
                :max="100000000"
                :min="0"
                :precision="0"
                :disabled="scope.row.is_approved === 1"
                style="width: 100%"
                @blur="Allocated"
              />

              <el-input-number
                v-trim
                v-else
                :controls="false"
                :max="100000000"
                :min="0"
                :precision="0"
                :disabled="scope.row.is_approved === 1"
                v-model="scope.row.goods_count"
                style="width: 100%"
                @blur="Allocated"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="需求数量"
            align="right"
            width="60"
            prop="demand_goods_count "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.demand_goods_count }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="安全库存"
            align="right"
            width="60"
            prop="stockin_safety_stock"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_safety_stock }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="剩余库存"
            align="right"
            width="90"
            prop="remainder_stock"
          >
            <template slot-scope="scope">
              <el-popover :open-delay="500" trigger="hover" placement="right">
                <p>可发库存:{{ scope.row.stockin_avaliable_stock }}</p>
                <p>采购在途:{{ scope.row.stockin_purchase_count }}</p>
                <p>调拨在途:{{ scope.row.stockin_transfer_count }}</p>
                <p>锁定库存:{{ scope.row.pretransfer_count }}</p>
                <div slot="reference" class="name-wrapper">
                  <span class="primarycolor cp">{{
                    scope.row.remainder_stock
                  }}</span>
                </div>
              </el-popover>
            </template>
          </el-table-column>
          <el-table-column
            label="可发库存"
            align="right"
            width="60"
            prop="stockin_avaliable_num "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="待审核量"
            align="right"
            width="60"
            prop="stockin_order_num "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_order_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="近7天销量"
            align="right"
            width="90"
            prop="stockin_seven_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_seven_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="近14天销量"
            align="right"
            width="90"
            prop="stockin_fourteen_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_fourteen_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            :render-header="renderHeader"
            label="可出库数量"
            align="right"
            width="90"
            prop="avaliable_stock"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.avaliable_stock }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="可发库存"
            align="right"
            width="60"
            prop="stockout_avaliable_num  "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_avaliable_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="待审核量"
            align="right"
            width="60"
            prop="stockout_order_num  "
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_order_num }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="近7天销量"
            align="right"
            width="90"
            prop="stockout_seven_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_seven_sales }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="近14天销量"
            align="right"
            width="90"
            prop="stockout_fourteen_sales"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_fourteen_sales }}</span>
            </template>
          </el-table-column>
        </el-table>
        <Contextmenu ref="menu">
          <div slot="menuList">
            <el-dropdown-item v-if="activeTableRow.is_approved === 0" size="mini" @click.native="handleMarkApproved(activeTableRow)">
              <span>标记已审</span>
            </el-dropdown-item>
            <el-dropdown-item v-if="activeTableRow.is_approved === 1" size="mini" @click.native="handleMarkApproved(activeTableRow)">
              <span>取消已审</span>
            </el-dropdown-item>
          </div>
        </Contextmenu>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="cancel">取消</el-button>
        <el-button
          v-show="
            formdata.status == 4 || formdata.status == 0 || formdata.status == 1
          "
          :loading="submitLoading"
          type="primary"
          @click="submitSave()"
        >保存</el-button
        >
        <el-button
          v-show="formdata.status == 0"
          :loading="submitLoading"
          type="primary"
          @click="submitSave(1)"
        >保存并结单</el-button
        >
        <!-- 待审核状态为0 重新推送 -->
        <el-button
          v-show="formdata.status == 4"
          type="primary"
          @click="pushAgain"
        >重新推送</el-button
        >
      </div>
    </el-dialog>
    <!-- 拆单 -->
    <!-- <el-dialog title="旧拆单" :visible.sync="dialogSplitBillVisible" :append-to-body="true" :close-on-click-modal="false" top="2vh" width="800px">
      <el-form ref="send" :model="splitBillFormdata"  label-position="right" label-width="120px">
        <el-row>
          <el-col :span="24" style="margin-bottom:10px;">
            <el-radio-group v-trim v-model="splitBillFormdata.radio" @change="handleRadioChange">
              <el-radio label="1">新调拨单</el-radio>
              <el-radio label="2">可选调拨单</el-radio>
            </el-radio-group>
          </el-col>
        </el-row>
        <el-row v-if="splitBillFormdata.radio==2">
          <el-table stripe key="2" ref="splitBilltable" v-loading="splitBillListLoading" :data="targetList" fit highlight-current-row  @row-click="chooseone" @current-change="handleCurrentChange" style="width: 100%;" height="400">
            <el-table-column label=" " width="50">
              <template scope="scope">
                  <el-radio v-trim v-model="formdata.target_id" :label="scope.row.id">
                    <span class="el-radio__label"></span>
                  </el-radio>
                </template>
            </el-table-column>
            <el-table-column
              label="预调拨单号"
              align="left"
              prop="order_no"
              width="120"
            >
              <template slot-scope="scope">
                <el-link type="primary" @click="handleGetDetail(scope.row)">{{ scope.row.order_no }}</el-link>
              </template>
            </el-table-column>
            <el-table-column
              label="调拨数量"
              align="right"
              prop="goods_count"
              width="90"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.goods_count }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="种类"
              align="right"
              prop="sku_nums"
              width="60"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.sku_nums }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="调入仓库"
              align="left"
              prop="stockin_warehouse_name"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.stockin_warehouse_name }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="调出仓库"
              align="left"
              prop="stockout_warehouse_name"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.stockout_warehouse_name }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="创建时间"
              align="left"
              prop="create_time_yyyymmdd"
              width="130"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.create_time_yyyymmdd }}</span>
              </template>
            </el-table-column>
            <el-table-column
              label="创建人"
              align="left"
              prop="create_user_name"
              width="80"
            >
              <template slot-scope="scope">
                <span>{{ scope.row.create_user_name }}</span>
              </template>
            </el-table-column>
          </el-table>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSplitBillVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitSplitBillLoading" @click="submitSplitBill()">拆单</el-button>
      </div>
    </el-dialog> -->
    <!-- 新拆单 -->
    <el-dialog
      :visible.sync="dialogSplitBillVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="拆单确认"
      top="2vh"
      width="800px"
    >
      <el-form
        v-loading="loading"
        ref="send"
        :model="splitBillFormdata"
        label-position="right"
        label-width="120px"
      >
        <el-alert
          :title="alertTitle"
          :description="description"
          type="warning"
          show-icon
        />
        <el-row>
          <h3>以下货品为本次拆单货品。</h3>
        </el-row>
        <el-table
          key="1"
          :data="splitBillFormdata.AlterDetail"
          stripe
          fit
          highlight-current-row
          header-cell-class-name="headerstyle2"
          style="width: 100%;"
          height="400"
        >
          <el-table-column label="操作" width="50" align="left">
            <template slot-scope="scope">
              <el-button
                :disabled="splitBillFormdata.AlterDetail.length <= 1"
                type="text"
                size="mini"
                icon="el-icon-delete"
                style="color:red;font-size: 15px;"
                @click="handleDeleteSplitBill(scope.$index)"
              />
            </template>
          </el-table-column>
          <el-table-column label="货品名称" align="left" prop="goods_name">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="调拨数量" align="left" prop="class_name">
            <template slot-scope="scope">
              <span>{{ scope.row.goods_count }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogSplitBillVisible = false">取消</el-button>
        <el-button
          :loading="submitSplitBillLoading"
          type="primary"
          @click="submitSplitBill()"
        >拆单</el-button
        >
      </div>
    </el-dialog>
    <!-- 合单 -->
    <el-dialog
      :visible.sync="dialogCombineBillVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="合单"
      top="2vh"
      width="800px"
    >
      <el-form
        ref="send"
        :model="combineBillFormdata"
        label-position="right"
        label-width="120px"
      >
        <el-table
          v-loading="combineBillListLoading"
          key="3"
          ref="splitBilltable"
          :data="targetList"
          stripe
          fit
          highlight-current-row
          style="width: 100%;"
          height="400"
          @row-click="chooseone"
          @current-change="handleCurrentChange"
        >
          <el-table-column label=" " width="50">
            <template slot-scope="scope">
              <el-radio v-trim v-model="formdata.target_id" :label="scope.row.id">
                <span class="el-radio__label"></span>
              </el-radio>
            </template>
          </el-table-column>
          <el-table-column
            label="预调拨单号"
            align="left"
            prop="order_no"
            width="120"
          >
            <template slot-scope="scope">
              <el-link type="primary" @click="handleGetDetail(scope.row)">{{
                scope.row.order_no
              }}</el-link>
            </template>
          </el-table-column>
          <el-table-column
            label="调拨数量"
            align="right"
            prop="goods_count"
            width="90"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.goods_count }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="种类"
            align="right"
            prop="sku_nums"
            width="60"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.sku_nums }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="调入仓库"
            align="left"
            prop="stockin_warehouse_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockin_warehouse_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="调出仓库"
            align="left"
            prop="stockout_warehouse_name"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.stockout_warehouse_name }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="创建时间"
            align="left"
            prop="create_time_yyyymmdd"
            width="130"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.create_time_yyyymmdd }}</span>
            </template>
          </el-table-column>
          <el-table-column
            label="创建人"
            align="left"
            prop="create_user_name"
            width="80"
          >
            <template slot-scope="scope">
              <span>{{ scope.row.create_user_name }}</span>
            </template>
          </el-table-column>
        </el-table>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogCombineBillVisible = false">取消</el-button>
        <el-button
          :loading="submitCombineBillLoading"
          type="primary"
          @click="submitCombineBill()"
        >合并</el-button
        >
      </div>
    </el-dialog>

    <!-- 拆合单详情 -->
    <SplitAndCombine
      ref="SplitAndCombine"
      :detail-rowdata="detailRowdata"
      :detail-type="detailType"
      :combine-bill-formdata="combineBillFormdata"
      :split-bill-formdata="splitBillFormdata"
      @handleCloseDialog="handleCloseDialog"
    />
    <!-- 添加货品 -->
    <AddGoods
      ref="AddGoods"
      :addformdata="formdata"
      @handleAddAllot="handleAddAllot"
    />

  </div>
</template>

<script>
import {
  SavePreTransfer,
  GetPreTransfer,
  SpiltPreTransfer,
  CombinePreTransfer,
  UpdateStatus,
  GetPreTransferDetail,
  GetUserRoleByUserId,
  GetDetailBrands,
  ApproveDetails
} from '@/api/intelligentAllocation/transferBillList'
import { GetBaseDataInt } from '@/api/common' // 请求公共base数据
import Contextmenu from '@/components/Contextmenu'

import waves from '@/directive/waves' // Waves directive
import { parseTime, deepClone } from '@/utils/index'
import Pagination from '@/components/Pagination' // Secondary package based on el-pagination
import _ from 'lodash'
import SplitAndCombine from './SplitAndCombine'
import AddGoods from './AddGoods'
export default {
  name: 'TransferBillEdit',
  components: { Pagination, SplitAndCombine, AddGoods, Contextmenu },
  directives: { waves },
  props: {
    rowdata: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      moreList: [],
      loading: false,
      listLoading: false,
      submitLoading: false,
      dialogVisible: false,
      dialogSplitBillVisible: false,
      dialogCombineBillVisible: false,
      splitBillListLoading: false,
      submitSplitBillLoading: false,
      submitCombineBillLoading: false,
      combineBillListLoading: false,
      statusList: [],
      formrules: {},
      formdata: {
        detail_list: []
      },
      multipleSelection: [],
      splitBillFormdata: {
        radio: '1'
      },
      combineBillFormdata: {},
      targetList: [],
      listQuery: {
        exclude_order_no: '',
        goods_no: '',
        goods_name: '', // 不确定
        page_size: 200,
        page_no: 1,
        order_by: '',
        direction: ''
      },
      currentSelectItem: {},
      detailRowdata: {},
      detailType: '',
      source_id: null,
      AlterDetail: [],
      alertTitle: '',
      description: '',
      addformdata: {},
      sta: '',
      commodityCode: '', // 货品编码
      commodityName: '', // 货品名称
      commodityBrandCodes: [], // 品牌名称
      commodityNeedReview: 1,
      commodityIsApproved: '',
      editSearch: [], // 编辑搜索
      brandDetailsList: [], // 预调拨明细品牌
      baseInfo: {},
      activeTableRow: {}
    }
  },
  computed: {
    // 标记已审禁用
    isDisabledMarkApproved() {
      return this.multipleSelection.length > 0 && this.multipleSelection.every(item => item.is_approved === 0)
    },
    // 取消已审禁用
    isDisabledCancleApproved() {
      return this.multipleSelection.length > 0 && this.multipleSelection.every(item => item.is_approved === 1)
    },
    // 拆单按钮禁用
    isDisabledSplitBill() {
      return this.multipleSelection.length > 0 && this.multipleSelection.every(item => item.is_approved === 0)
    }
  },

  mounted() {},
  created() {
    this.getPermissionState()
  },

  methods: {
    deepClone,
    // 取消
    cancel() {
      this.commodityCode = ''
      this.commodityName = ''
      this.dialogVisible = false
      // this.dialogCombineBillVisible = false;
    },

    // 获取状态
    getPermissionState() {
      this.listLoading = true
      GetUserRoleByUserId().then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          this.sta = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    pushAgain() {
      this.dialogVisible = false
      console.log(status)
      this.rowdata.status = 2
      const Arr = []
      Arr.push(this.rowdata)
      SavePreTransfer(this.formdata).then(console.log('成功'))
      UpdateStatus(Arr).then(response => {
        if (response.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '推送成功'
          })
          this.$parent.getList()
        } else if (response.data.res_status_code == 50000) {
          this.$alert(response.data.res_message, '推送失败', {
            confirmButtonText: '确定',
            callback: action => {
              this.$parent.getList()
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
          this.rowdata.status = 4
        }
      })
    },
    Allocated() {
      // for (var li = 0; li <= this.editSearch.length - 1; li++) {
      //   if(this.formdata.detail_list[li].id ==  this.editSearch[li].id){
      //   }
      //   this.formdata.detail_list[li].goods_count = this.editSearch[
      //     li
      //   ].goods_count
      // }

      this.formdata.detail_list.forEach(item => {
        this.editSearch.forEach(itemChild => {
          if (item.id === itemChild.id) {
            item.goods_count = itemChild.goods_count
          }
        })
      })
      console.log(this.formdata.detail_list)
    },

    //* 前端搜索 handleFilter commodityCode货品编码   commodityName货品名称
    handleFilter() {
      this.editSearch = deepClone(this.formdata.detail_list)
      // 过滤名称
      if (this.commodityName.length != 0) {
        this.editSearch = this.editSearch.filter(item => {
          if (item.goods_name.indexOf(this.commodityName) >= 0) {
            return item
          }
        })
      }
      // 过滤编码
      if (this.commodityCode.length != 0) {
        this.editSearch = this.editSearch.filter(item => {
          if (item.wdt_spec_no == this.commodityCode) {
            return item
          }
        })
      }

      if (this.commodityNeedReview !== '' && this.commodityNeedReview !== 0) {
        this.editSearch = this.editSearch.filter(item => {
          if (item.need_review == this.commodityNeedReview) {
            return item
          }
        })
      }

      if (this.commodityIsApproved !== '') {
        this.editSearch = this.editSearch.filter(item => {
          if (item.is_approved == this.commodityIsApproved) {
            return item
          }
        })
      }

      // 过滤品牌编码
      if (this.commodityBrandCodes.length !== 0) {
        this.editSearch = [...new Set(this.editSearch)].filter(item => new Set(this.commodityBrandCodes).has(item.brand_code))
      }

      console.log('this.editSearch', this.editSearch)
    },

    openMenu(row, column, event) {
      console.log(111)
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    /**
     * @description: 标记已审 / 取消已审
     * @param {*} activeTableRow
     * @return {*}
     */
    handleMarkApproved(activeTableRow) {
      const params = {
        ids: [activeTableRow.id],
        MasterId: this.formdata.id,
        ApproveOperate: activeTableRow.is_approved === 1 ? 0 : 1
      }
      ApproveDetails(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message.success('操作成功')
          this.formdata.detail_list.forEach(item => {
            if (item.id === activeTableRow.id) {
              if (activeTableRow.is_approved === 1) {
                this.$set(item, 'is_approved', 0)
              } else {
                this.$set(item, 'is_approved', 1)
              }
            }
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    /**
     * @description: 批量标记已审/ 取消已审
     * @return {*}
     */
    handleBatchMarkApproved(type) {
      const params = {
        ids: this.multipleSelection.map(item => item.id),
        MasterId: this.formdata.id,
        ApproveOperate: type
      }
      ApproveDetails(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.$message.success('操作成功')
          this.formdata.detail_list.forEach(item => {
            if (params.ids.indexOf(item.id) > -1) {
              if (type === 1) {
                this.$set(item, 'is_approved', 1)
              } else {
                this.$set(item, 'is_approved', 0)
              }
            }
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 编辑 GetPreTransferDetail
    PreTransferDetail(a) {
      this.loading = true
      GetPreTransferDetail(a).then(response => {
        if (+response.data.res_status_code === 0) {
          this.loading = false
          this.formdata.detail_list = response.data.res_content

          this.editSearch = [...response.data.res_content]
          for (var li = 0; li <= this.editSearch.length - 1; li++) {
            this.editSearch[li].goods_count = this.formdata.detail_list[li].goods_count
          }
          this.commodityCode = ''
          this.commodityName = ''
          this.commodityBrandCodes = []
          this.commodityNeedReview = 1
          this.commodityIsApproved = ''
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },
    getInfo() {},
    // 打开弹框
    async handleOpen() {
      this.loading = true
      this.submitLoading = false

      await this.getInfo()
      this.$nextTick(() => {
        this.formdata = _.cloneDeep(this.rowdata)
        this.multipleSelection = []
        this.loading = false
        this.PreTransferDetail(this.formdata)
        this.GetDetailBrands(this.rowdata)
      })
      if (this.sta == true) {
        this.dialogVisible = true
      }
    },

    GetDetailBrands(row) {
      // 获取调拨明细品牌
      GetDetailBrands({ masterId: row.id }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          this.brandDetailsList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })

      GetBaseDataInt({
        codetypes:
          'PreTransferOrderDetailApproveStatus,TransferDetailNeedApproveFlag'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message.error(response.data.res_message)
        }
      })
    },

    // 获取目标list
    async handleGetTargetBill() {
      this.listQuery.status = 0
      this.listQuery.stockin_warehouse_no = this.formdata.stockin_warehouse_no
      this.listQuery.stockout_warehouse_no = this.formdata.stockout_warehouse_no
      this.listQuery.exclude_order_no = this.formdata.order_no
      await GetPreTransfer(this.listQuery).then(response => {
        if (response.data.res_status_code == 0) {
          this.targetList = response.data.res_content.data_list
          if (this.targetList.length > 0) {
            this.handleCurrentChange(this.targetList[0])
            this.chooseone(this.targetList[0])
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
    // 拆单
    handleSplitBill() {
      const flag = this.checkSplitAllBill()
      if (flag) {
        return this.$message({
          type: 'error',
          message: '不可全部拆单',
          duration: '5000'
        })
      }
      this.detailType = 'split'
      this.dialogSplitBillVisible = true
      // this.$set(this.splitBillFormdata, 'radio', '1');
      this.splitBillFormdata.source_id = this.formdata.id
      this.splitBillFormdata.target_id = this.formdata.target_id
      this.splitBillFormdata.AlterDetail = _.cloneDeep(this.multipleSelection)
      this.alertTitle = `确定要对以下${
        this.splitBillFormdata.AlterDetail.length
      }个货品拆至新预调拨单嘛？`
      this.description = `确认后所选货品将从原预调拨单${
        this.formdata.order_no
      }移除至新预调拨单`
    },
    handleDeleteSplitBill(index) {
      this.splitBillFormdata.AlterDetail.splice(index, 1)
    },
    // 拆单提交
    submitSplitBill() {
      this.submitSplitBillLoading = true
      SpiltPreTransfer(this.splitBillFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功',
            duration: '5000'
          })
          this.dialogVisible = false
          this.dialogSplitBillVisible = false
          this.$emit('handleGetList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.submitSplitBillLoading = false
      })
    },
    // 合单
    async handleCombineBill() {
      const flag = this.checkSplitAllBill()
      // if(flag) {
      //   return this.$message({
      //     type: "error",
      //     message: '不可全部拆单',duration:"5000"
      //   });
      // }
      this.detailType = 'combine'
      this.dialogCombineBillVisible = true
      this.combineBillFormdata.source_id = this.formdata.id
      this.combineBillFormdata.target_id = this.formdata.target_id
      this.combineBillFormdata.AlterDetail = this.multipleSelection
      this.combineBillListLoading = true
      await this.handleGetTargetBill()
      this.combineBillListLoading = false
    },
    // 合单保存
    submitCombineBill() {
      if (!this.formdata.target_id) {
        return this.$message({
          type: 'error',
          message: '无可合并目标单',
          duration: '5000'
        })
      }
      this.submitCombineBillLoading = true
      CombinePreTransfer(this.combineBillFormdata).then(res => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功',
            duration: '5000'
          })
          this.dialogVisible = false
          this.dialogCombineBillVisible = false
          this.$emit('handleGetList')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
        this.submitCombineBillLoading = false
      })
    },
    handleGetDetail(row) {
      this.detailRowdata = row
      this.$refs.SplitAndCombine.handleOpen()
    },
    // 判断是不是全部拆单合单
    checkSplitAllBill() {
      let num = 0
      this.multipleSelection.forEach(item => {
        num += item.goods_count
      })
      if (this.formdata.goods_count <= num) {
        return true
      } else {
        return false
      }
    },
    // 添加货品
    handleAddGoods() {
      this.$refs.AddGoods.handleOpen()
    },
    // 添加货品emit
    handleAddAllot(row) {
      // this.editSearch.push(row);
      this.formdata.detail_list.push(row)
      this.handleFilter()
      this.$refs.AddGoods.getList()
    },

    submitSave(status) {
      if (this.editSearch.goods_count) {
      }
      this.$confirm(`确定保存吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.submitLoading = true
          if (status == 1) this.formdata.status = status // 保存并结单
          //  this.formdata.detail_list = [...this.editSearch];
          SavePreTransfer(this.formdata).then(response => {
            if (response.data.res_status_code == 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.submitLoading = false
              this.commodityCode = ''
              this.commodityName = ''
              this.dialogVisible = false
              this.$emit('handleGetList')
            } else {
              this.submitLoading = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },

    handleDelete() {
      this.$confirm(`确定删除吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const _multipleSelection = this.multipleSelection.slice(0)
          const indexArr = _multipleSelection.map((item, index) => item.wdt_spec_no)
          const list = this.formdata.detail_list
          const newList = []
          list.forEach((element, index) => {
            if (indexArr.indexOf(element.wdt_spec_no) < 0) {
              newList.push(element)
            }
          })
          this.$set(this.formdata, 'detail_list', newList)
          this.handleFilter()
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消操作'
          })
        })
    },
    handleCurrentChange(row) {
      this.currentSelectItem = row
    },
    chooseone(row) {
      this.formdata.target_id = row.id
      this.splitBillFormdata.target_id = row.id
      this.combineBillFormdata.target_id = row.id
    },
    async handleRadioChange() {
      if (this.splitBillFormdata.radio == 1) {
        this.formdata.target_id = ''
      } else {
        this.splitBillListLoading = true
        await this.handleGetTargetBill()
        this.splitBillListLoading = false
        this.$refs.splitBilltable.doLayout()
      }
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    handleCloseDialog() {
      this.dialogVisible = false
      this.dialogSplitBillVisible = false
      this.dialogCombineBillVisible = false
      this.$emit('handleGetList')
    },

    addclass(row) {
      if (
        row.column.property == 'goods_count' ||
        row.column.property == 'stockin_fourteen_sales'
      ) {
        return 'addBorder headerstyle2'
      }
    },
    renderHeader(h, { column, $index }, index) {
      const fieldCode = column.property
      const label = column.label
      const tip = (content, label) => {
        return (
          <el-tooltip
            class='item'
            effect='dark'
            content={content}
            placement='top-start'
          >
            <span>
              <span>{label}</span>
              <i class='el-icon-info' />
            </span>
          </el-tooltip>
        )
      }
      switch (fieldCode) {
        case 'goods_count':
          return tip('安全库存*储货天数-剩余库存', label)
          break

        case 'remainder_stock':
          return tip('调入仓实际有效库存+预调拨库存+在途库存', label)
          break

        case 'stockin_seven_sales':
          return tip('近7天支付单商品数量', label)
          break

        case 'stockin_fourteen_sales':
          return tip('近14天支付单商品数量', label)
          break

        case 'avaliable_stock':
          return tip('调出仓实际有效库存-调出仓安全库存', label)
          break

        default:
          return <span>{label}</span>
          break
      }
    },
    parseTime
  }
}
</script>

<style lang="scss" scoped>
/deep/.addBorder {
  border-right: 1px solid #c6c7c8;
}

.flex{
  display: flex
}
.iconclass{
  font-weight: bold;
  padding-right: 5px;
 }

</style>
