<!--
 * @Author: etong
 * @Date: 2021-04-07 16:10:32
 * @LastEditTime: 2023-07-03 14:30:50
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\stock\components\CreatePrototype.vue
 * Think first, Program later
-->
<template>
  <div v-loading="loading" class="padding-10-container app-container hlDetail-card-class">
    <!-- <el-dialog title="订单" top="2vh" :visible.sync="dialogTableVisible" :append-to-body="true" width="1200px"> -->
    <sticky :sticky-top="104" :z-index="10" :position="'fixed'" style="height: 36px; width:100%">
      <el-row :gutter="30" class="headInfo-container">
        <div class="w1440 opr-header-container">
          <el-col :span="16">
            <el-row type="flex" align="middle">
              <el-col :span="14">
                <!-- :loading="saveAndPushLoading" -->
                <el-button
                  v-waves
                  :loading="createLoading"
                  size="mini"
                  class="hasIcon-btn primary-btn"
                  type="primary"
                  icon="el-icon-s-promotion"
                  @click="submitApply(0)">生成样品订单</el-button>
                <el-button v-waves size="mini" type="default" class="hasIcon-btn color333" icon="el-icon-close" @click="closeCurrentPage">取消</el-button>
                <!-- <el-button v-waves size="mini" type="default" class="hasIcon-btn color333" icon="el-icon-refresh" @click="resetOpr">重置</el-button> -->
              </el-col>
            </el-row>
          </el-col>
        </div>
      </el-row>
    </sticky>
    <el-card class="w1440">
      <el-row :gutter="10">
        <el-col :span="18">
          <el-form ref="send" :rules="rules" :model="formdata" label-position="left" label-width="120px">
            <el-row v-if="receiverList.length>0">
              <div class="fr">
                <el-form-item>
                  <el-button v-waves size="mini" class="hasIcon-btn primary-btn" type="primary" icon="el-icon-set-up" @click="dialogFormVisible=true">选择已有收货信息</el-button>
                </el-form-item>
              </div>
            </el-row>
            <el-row>
              <el-col :span="11">
                <el-form-item label="收货人姓名" prop="receiver_name">
                  <!-- <el-input v-if="receiverList.length<=0" v-trim v-model="formdata.receiver_name" placeholder="收货人姓名" clearable style="width: 100%;" @change="changeReceivername" />
                  <el-select
                    v-else
                    v-trim v-model="personInfo"
                    :popper-append-to-body="false"
                    :filter-method="filterReceiverName"
                    value-key="id"
                    filterable
                    placeholder="收货人姓名"
                    allow-create
                    default-first-option
                    clearable
                    popper-class="receiver-class"
                    style="width: 100%;"
                    @change="changePerson">
                    <el-option
                      v-for="item in receiverListCopy"
                      :key="item.id"
                      :label="item.name"
                      :value="item">
                      <div>
                        <span class="receiver-name">{{ item.name }}</span> <span> {{ item.phone }}</span>
                      </div>
                      <div>{{ item.province_name }}{{ item.city_name }}{{ item.district_name }} {{ item.address }}</div>
                    </el-option>
                  </el-select> -->
                  <el-autocomplete
                    v-trim
                    v-model="formdata.receiver_name"
                    :fetch-suggestions="filterReceiverName"
                    :debounce="500"
                    value-key="id"
                    clearable
                    style="width: 100%;"
                    popper-class="receiver-class"
                    placeholder="请输入收货人姓名"
                    @change="changeReceivername"
                    @select="changePerson">
                    <template slot-scope="{ item }">
                      <div>
                        <span class="receiver-name">{{ item.name }}</span> <span> {{ item.phone }}</span>
                      </div>
                      <div>{{ item.province_name }}{{ item.city_name }}{{ item.district_name }} {{ item.address }}</div>
                    </template>
                  </el-autocomplete>
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>
              <el-col :span="11">
                <el-form-item label="收货人电话" prop="receiver_mobile">
                  <el-input v-trim v-model="formdata.receiver_mobile" placeholder="收货人电话" clearable style="width: 100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="11">
                <el-form-item label="收货人地址" prop="receiver_area">
                  <el-cascader
                    v-trim
                    ref="addressCascader"
                    :props="lazyProps"
                    :options="options_cascader"
                    v-model="formdata.receiver_area"
                    :disabled="dialogFormVisible"
                    :key="isResouceShow"
                    style="width: 100%"
                    @change="changeAddress"
                  />
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>
              <el-col :span="11">
                <el-form-item label="收货人详细地址" prop="receiver_address">
                  <el-input v-trim v-model="formdata.receiver_address" placeholder="收货人详细地址" clearable style="width: 100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="11">
                <el-form-item label="身份证姓名" prop="buyer_name">
                  <el-input v-trim v-model="formdata.buyer_name" placeholder="身份证姓名" clearable style="width: 100%;" />
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>
              <el-col :span="11">
                <el-form-item label="身份证号" prop="buyer_id_number">
                  <el-input v-trim v-model="formdata.buyer_id_number" placeholder="身份证号" clearable style="width: 100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="11">
                <el-form-item label="用途" prop="use_id">
                  <el-select
                    v-trim
                    v-model="formdata.use_id"
                    clearable
                    filterable
                    placeholder="选择用途"
                    style="width: 100%;"
                    @change="changeUseId">
                    <el-option v-for="item in useList" :key="item.id" :label="item.use" :value="item.id"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>

              <el-col :span="11">
                <el-row :gutter="10">
                  <el-col :span="12">
                    <el-form-item v-if="is_show_shop" label="店铺" prop="really_shop_no">
                      <el-select v-trim v-model="formdata.really_shop_no" clearable filterable placeholder="选择店铺" style="width: 100%;" @change="getShoptype()">
                        <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="12">
                    <el-form-item v-if="+client_type===1" label="分销商" prop="nick_name">
                      <el-select v-trim v-model="formdata.nick_name" :remote-method="remoteMethodF" clearable filterable remote placeholder="选择分销商" style="width: 100%;" @change="changeSales()">
                        <el-option v-for="item in WholeSales" :key="item" :label="item" :value="item"/>
                      </el-select>
                    </el-form-item>
                    <el-form-item v-if="+client_type===2" label="红人" prop="nick_name">
                      <el-select v-trim v-model="formdata.nick_name" :remote-method="remoteMethodN" clearable filterable remote placeholder="选择红人" style="width: 100%;">
                        <el-option v-for="item in hrList" :key="item.nick_name" :label="item.nick_name" :value="item.nick_name"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-col>
            </el-row>
            <el-row>
              <el-col :span="11">
                <el-form-item label="审核人" prop="audit">
                  <el-select v-trim v-model="formdata.audit" :disabled="!formdata.use_id" value-key="unique_id" clearable filterable placeholder="选择审核人" style="width: 100%;">
                    <el-option v-for="item in auditList" :key="item.unique_id" :label="item.audit_name" :value="item"/>
                  </el-select>
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>
              <el-col :span="11">
                <el-form-item label="备注" prop="buyer_message">
                  <el-input v-trim v-model="formdata.buyer_message" placeholder="备注" clearable style="width: 100%;" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row >
              <el-col :span="11">
                <el-form-item label="附件" prop="file_path">
                  <UploadFile id="logo" :files="formdata.file_path" :disabled="true" :accepted-files="'.jpg,.png'" :max-files="5" @changeFile="changeFile"/>
                </el-form-item>
              </el-col>
              <el-col :span="2">&nbsp;</el-col>
              <el-col :span="11">
                <el-form-item label="是否顺丰" prop="is_sf">
                  <el-radio v-model="formdata.is_sf" :label="1" disabled>是</el-radio>
                  <el-radio v-model="formdata.is_sf" :label="0" disabled>否</el-radio>
                </el-form-item>
              </el-col>
            </el-row>
          </el-form>
        </el-col>
        <el-col :span="6">
          <JjSmartParse @handleCb="handleCb" />
        </el-col>
      </el-row>

      <el-row class="import-opr-container">
        <!-- 查看状态 以及 完善状态时不可修改 -->
        <el-row>
          <el-col :span="14"/>
          <el-col :span="10">
            <el-button v-waves class="filter-item hasIcon-btn" round type="default" icon="el-icon-plus" @click="addMainProduct">添加商品</el-button>
          </el-col>
        </el-row>
      </el-row>
      <el-table key="1" :data="goodsList" border fit highlight-current-row style="width: 100%;" height="300">
        <el-table-column label="仓库" align="center" width="140" prop="warehouse_name">
          <template slot-scope="scope">
            <span>{{ scope.row.warehouse_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="旺店通编码" align="left" width="120" prop="wdt_spec_no">
          <template slot-scope="scope">
            <span>{{ scope.row.wdt_spec_no }}</span>
          </template>
        </el-table-column>
        <el-table-column :show-overflow-tooltip="true" label="商品名称" align="left" prop="goods_name">
          <template slot-scope="scope">
            <span>{{ scope.row.goods_name }}</span>
          </template>
        </el-table-column>
        <el-table-column label="申请数量" prop="num" width="180" align="left">
          <template slot-scope="scope">
            <el-input-number
              v-trim
              v-if="isBondedZone"
              v-model="scope.row.num"
              :min="1"
              :max="(scope.row.avaliable_num>3&&isBondedZone)?3:scope.row.avaliable_num"
              size="mini"/>
            <el-input-number v-trim v-else v-model="scope.row.num" :min="1" :max="scope.row.avaliable_num" size="mini"/>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right" align="center" width="120" class-name="small-padding">
          <template slot-scope="scope">
            <el-button v-waves size="mini" class="hasIcon-btn primary-btn" type="primary" icon="el-icon-delete" @click="handleDel(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <el-row style="margin-top:10px;">
        <el-checkbox v-trim v-model="saveAfterCheck">进入样品间</el-checkbox>
      </el-row>
    </el-card>
    <el-dialog v-if="dialogFormVisible" :visible.sync="dialogFormVisible" :append-to-body="true" title="选择地址" class="historyReceiverContainer" width="900px" >
      <el-radio-group v-trim v-model="formdata.receiver_id" @change="changeReceiver">
        <el-radio v-for="item in receiverList" :key="item.id" :label="item.id">
          收件人:{{ item.name }} &nbsp; 收件人手机号:{{ item.phone }} &nbsp; 地址:{{ item.province_name }}{{ item.city_name }}{{ item.district_name }} {{ item.address }}&nbsp; 身份证姓名:{{ item.id_card_name }} &nbsp; 身份证号:{{ item.id_card_no }} &nbsp;
        </el-radio>
      </el-radio-group>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormVisible1" :append-to-body="true" title="确认" width="1200px">
      <el-form ref="sendsure" :rules="rules1" :model="formdata" label-position="left" label-width="600px">
        <el-row>
          <el-col :span="24">
            <el-form-item label="确认提供的身份证信息是否与微信支付/支付宝支付对应的实际支付人信息一致" prop="need_transfer">
              <el-radio-group v-trim v-model="formdata.need_transfer">
                <el-radio-button label="0">一致</el-radio-button>
                <!-- <el-radio-button label="1">不一致</el-radio-button> -->
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible1 = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="submitSure()">确认</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="dialogFormInfo" :append-to-body="true" title="" width="500">
      <div class="bold text-center" style="color:red;font-size:20px">{{ message }}</div>
      <div>
        <p class="flex_center_center">张文杰:
          <a target="_blank" href="http://wpa.qq.com/msgrd?v=3&amp;uin=873765697&amp;site=qq&amp;menu=yes"><img border="0" src="http://wpa.qq.com/pa?p=2:1925802586:51" alt="点击这里给我发消息" title="点击这里给我发消息"/></a>
          <img style="width:200px" src="@/assets/word/zhangwenjie.png"/>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click=" dialogFormInfo= false ">我知道了</el-button>
      </div>
    </el-dialog>
    <el-dialog :visible.sync="isJoinYpRoomVisible" :append-to-body="true" title="确认" width="600px">
      <el-form ref="sendsure" :rules="isJoinYpRoomRules" :model="isJoinYpRoomFormdata" label-position="left" label-width="600px">
        <el-row>
          <el-col :span="24">
            <el-radio-group v-trim v-model="formdata.enter_the_sample_room">
              <el-radio-button label="1">进入样品间</el-radio-button>
              <el-radio-button label="0">不入样品间</el-radio-button>
            </el-radio-group>
          </el-col>
        </el-row>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="isJoinYpRoomVisible = false">取消</el-button>
        <el-button :loading="submitLoading" type="primary" @click="isJoinYpRoomConfirm()">确认</el-button>
      </div>
    </el-dialog>

    <Recombination
      ref="Recombination"
      key="reco1"
      :icon-flag="false"
      top="2vh"
      width="1200"
      height="620"
      title="添加商品"
      @handleBeforeClose="handleClose1">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <ProductList v-if="recombinationDialogVisible" :obj-data="detailData" @getGoodsData="getGoodsData" @handleCloseThat="handleCloseThat" />
        </transition>
      </div>
    </Recombination>
    <!--  flex_between_start -->
    <el-dialog v-if="repeatProductVisible" :visible.sync="repeatProductVisible" :close-on-click-modal="false" :append-to-body="true" title="提示" width="600px" top="2vh">
      <div class="tipsContainer flex_start_center filter-item">
        <div><i class="el-icon-warning" style="font-size:28px;" ></i></div>
        <div>
          <p class="explain bold">寄样商品重复</p>
          <p class="fz-s">以下商品寄样重复</p>
        </div>
      </div>
      <el-table :data="repeatProductList" header-cell-class-name="headerstyle2" class="tableStyle2" border fit stripe highlight-current-row style="width: 100%" height="500px">
        <el-table-column
          type="index"
          width="40"/>
        <el-table-column
          prop="wdt_spec_no"
          label="商品编码"
          width="80"/>
        <el-table-column
          prop="goods_name"
          label="商品名称"
        />
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="repeatProductVisible = false">取消</el-button>
        <el-button type="primary" @click="viewOrder">查看订单</el-button>
        <el-button :loading="filterLoading" :disabled="goodsList.length === repeatProductList.length " type="primary" @click="submitApply(1)">剔除重复并下单</el-button>
        <el-button :loading="continueLoading" type="primary" @click="submitApply(2)">继续下单</el-button>
      </div>
    </el-dialog>

    <el-dialog
      v-if="noSaleUseVisible"
      :visible.sync="noSaleUseVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="非卖品不可用"
      width="600px"
      top="2vh">
      <div class="tipsContainer flex_start_center filter-item">
        <div><i class="el-icon-warning" style="font-size:28px;" ></i></div>
        <div>
          <p class="explain bold">所选用途不可用以下非卖品发货</p>
        </div>
      </div>
      <el-table
        :data="noSaleGoodsList"
        header-cell-class-name="headerstyle2"
        class="tableStyle2"
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        height="500px">
        <el-table-column
          prop="wdt_spec_no"
          label="商品编码"
          width="80"/>
        <el-table-column
          prop="goods_name"
          label="商品名称"
        />
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button type="default" @click="noSaleChooseUse">选择用途</el-button>
        <el-button type="primary" @click="filterNoSaleGoods">剔除非卖品</el-button>
      </div>
    </el-dialog>
    <Recombination ref="RecombinationRepeat" key="reco2" :icon-flag="false" top="2vh" width="1300" height="620" title="寄样重复订单明细" @handleBeforeClose="handleCloseRepeat">
      <div slot="body">
        <transition name="animated" enter-active-class="animated fadeInLeft" leave-active-class="animated fadeOutRight">
          <RepeatYpOrderDetailList
            v-if="recombinationRepeatDialogVisible"
            :obj-data="repeatDetailData"
            @handleCloseRepeat="handleCloseRepeat" />
        </transition>
      </div>
    </Recombination>
    <el-dialog
      v-show="sampleVisible"
      :visible.sync="sampleVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="提示"
      width="1000px"
      top="2vh"
      @close="closeSampleModal"
    >
      <div class="tipsContainer flex_start_center filter-item">
        <div><i class="el-icon-warning" style="font-size:28px;" ></i></div>
        <div>
          <p class="explain bold">{{ sampleWarehouseNo == '007'?'保宏退货仓已有选中商品，确认是否可从保宏退货仓发出！':'上海样品间已有选中商品，请先和样品间管理员(戈丹红)确认是否可从上海样品间发出！' }}</p>
        </div>
      </div>
      <el-table
        :data="sampleGoodsList"
        header-cell-class-name="headerstyle2"
        class="tableStyle2"
        show-summary
        border
        fit
        stripe
        highlight-current-row
        style="width: 100%"
        height="500px">
        <el-table-column
          type="index"
          label="序号"
          width="50"/>
        <el-table-column
          prop="wdt_spec_no"
          label="商品编码"
          width="80"/>
        <el-table-column
          prop="goods_name"
          label="商品名称"
        />
        <el-table-column
          prop="num"
          align="right"
          width="100"
          label="下单数量"
        />
        <el-table-column
          :label="sampleWarehouseNo != '007'?'上海样品间实际库存':'保宏退货仓实际库存'"
          width="140"
          align="right"
          prop="actual_num"
        />
        <el-table-column
          v-if="sampleWarehouseNo != '007'"
          align="right"
          width="140"
          prop="avaliable_num"
          label="可从样品间发出库存"
        />
      </el-table>
      <el-row class="dialog-footer" type="flex" justify="end" align="middle" style="margin-top: 10px">
        <el-col :span="18" class="text-left">
          <el-radio v-model="is_replace_warehouse" :label="1">{{ sampleWarehouseNo == '007'?'替换保宏退货仓发货':'已和样品间管理员沟通，替换上海样品间发货' }}</el-radio>
          <el-radio v-model="is_replace_warehouse" :label="2">{{ sampleWarehouseNo == '007'?'不走保宏退货仓发货':'已和样品间管理员沟通，不走上海样品间发货' }}</el-radio>
        </el-col>
        <el-col :span="6" class="text-right">
          <el-button @click="closeSampleModal">取消</el-button>
          <el-button :loading="sampleContinueLoading" :disabled="is_replace_warehouse<=0" type="primary" @click="submitApply(3)">确定</el-button>
        </el-col>
      </el-row>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetAddresses,
  SaveOrderForOak,
  GetAuditors,
  GetPlatform,
  GetShopClientShowPermissions,
  GetWholeSalesNicks,
  GetWh,
  GetUseList,
  GetNotForSaleInfo
} from '@/api/stock'
import {
  GetRegionList,
  GetBrandList,
  GetShopByUser,
  GetBaseDataByCodetype,
  MultipleShortToLongUrl,
  IsBondedZone
} from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import Sticky from '@/components/Sticky'
import UploadFile from '@/components/UploadFile'
import Recombination from '@/components/Recombination'
import ProductList from '../components/ProductList' // 主商品
import JjSmartParse from '@/components/JjSmartParse'
import RepeatYpOrderDetailList from '../components/RepeatYpOrderDetailList.vue'

import {
  GetPromotionDetailPageTurning
} from '@/api/stock'
import {
  deepClone,
  determineVariableType
} from '@/utils/index'

export default {
  name: 'CreatePrototype',
  components: {
    Sticky,
    UploadFile,
    Recombination,
    ProductList,
    JjSmartParse,
    RepeatYpOrderDetailList
  },
  directives: {
    waves
  },
  props: {

  },
  data() {
    const self = this
    return {
      sampleVisible: false, // 样品下单弹框显示条件
      loading: false,
      WholeSales: [], //
      flag: this.$route.query.type, // 1 新增 2 修改 3 查看
      receiverList: [],
      dialogTableVisible: false, // 弹窗，
      dialogFormVisible: false,
      dialogFormVisible1: false,
      formdata: {
        receiver_id: '',
        receiver_province_id: '',
        receiver_city_id: '',
        receiver_district_id: '',
        receiver_province: '',
        receiver_city: '',
        receiver_district: '',
        receiver_area: [],
        enter_the_sample_room: '0',
        really_shop_no: '',
        is_sf: 0

      },
      warehouse_no: this.$route.query.warehouse_no, // 调拨单里的商品
      // saveAndPushLoading: false,
      goodsList: [], // 调拨单里的商品
      goodsNoList: [],
      dialogFormInfo: false,
      saveAfterCheck: false, // 进入样品间
      isJoinYpRoomVisible: false, // 是否加入样品间 二次提示
      isJoinYpRoomFormdata: {}, //
      isJoinYpRoomRules: {},
      shopList: [],
      formdata2: { file_path: '' },
      exampleFile:
                process.env.BASE_Download_API + 'Templates/样品下单模板.xlsx',
      disableFlag: false,
      provinceList: [],
      cityList: [],
      districtList: [],
      brandList: [],
      shopList: [],
      fchecker_id: [],
      WholeSales: [],
      DfShops: [],
      externalwhList: [],
      insidewhList: [],
      platformList: [],
      finance_type: [],
      message: '',
      shop_type: '',
      is_external: true, // 是否外部员工
      submitLoading: false, // 确认防重复点击
      lazyProps: {
        lazy: true,
        lazyLoad(node, resolve) {
          if (!self.firstNode || !self.firstResolve) {
            if (node.level === 0) {
              self.firstNode = node
              self.firstResolve = resolve
            }
            return
          }
          self.generateData(node, resolve)
        }
      },
      is_show_shop: true, // 是否显示店铺
      is_show_client: true, // 是否显示客商
      client_type: 1, // 1 分销代发 2 红人
      receiver_area: '',
      useList: [], // 用途
      auditList: [], // 部门
      hrList: [], //
      modular_key: 'goods_sample_trade_apply',
      detailId: this.$route.query.id,
      recombinationDialogVisible: false,
      filter_list: [], // 添加商品 去重
      isBondedZone: false, // 是否是保税仓
      save_type: 0, // 0 正常保存 1 剔除重复 2 继续下单
      repeatProductVisible: false,
      repeatProductList: [], // 重复商品列表
      continueLoading: false, //
      filterLoading: false, //
      createLoading: false, //
      options_cascader: [],
      isResouceShow: 0,
      personInfo: {},
      receiverListCopy: [], // 收货人地址副本
      recombinationRepeatDialogVisible: false,
      repeatDetailData: {},
      noSaleUseVisible: false, // 非卖品用途不适配显示
      noSaleGoodsList: [],
      initUse: '', // 初始用途
      warehouse_name: this.$route.query.warehouse_name, // 调拨单里的商品
      sampleGoodsList: [], // 样品弹框数据
      sampleContinueLoading: false,
      is_replace_warehouse: 0,
      sampleWarehouseNo: '',
      WdtPhoneNoRegexPattern: ''
    }
  },
  computed: {
    rules: function() {
      var checkphone = (rule, value, callback) => {
        setTimeout(() => {
          if (value.length < 3) {
            callback(new Error('至少有三个字符'))
          } else if (!new RegExp(this.WdtPhoneNoRegexPattern).test(value)) {
            callback(new Error('收件人手机号不符合旺店通规则'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkname = (rule, value, callback) => {
        setTimeout(() => {
          if (!value && this.isBondedZone) {
            callback(new Error('请填写身份证姓名'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkShopno = (rule, value, callback) => {
        setTimeout(() => {
          if (!this.formdata.really_shop_no && !this.formdata.nick_name) {
            callback(new Error('请选择'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkNickname = (rule, value, callback) => {
        setTimeout(() => {
          if (!this.formdata.nick_name && !this.formdata.really_shop_no) {
            callback(new Error('请选择'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkid = (rule, value, callback) => {
        setTimeout(() => {
          if (!value && this.isBondedZone) {
            callback(new Error('请填写身份证号'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkidcard = (rule, value, callback) => {
        setTimeout(() => {
          if (
            !/(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(value) &&
                    this.isBondedZone
          ) {
            callback(new Error('身份证号格式不对'))
          } else {
            callback()
          }
        }, 100)
      }
      var checkdistrict = (rule, value, callback) => {
        setTimeout(() => {
          if (!value || this.formdata.receiver_area.length == 0) {
            callback(new Error('请填写地址'))
          } else if (!value && this.districtList.length == 0) {
            callback()
          } else {
            callback()
          }
        }, 100)
      }
      const rules = {
        is_sf: [{
          required: true,
          message: '请选择',
          trigger: 'change'
        }],
        receiver_name: [
          {
            required: true,
            message: '请填写收货人姓名',
            trigger: 'blur'
          }
        ],
        receiver_mobile: [
          {
            required: true,
            message: '请填写收货人电话',
            trigger: 'blur'
          },
          { validator: checkphone, trigger: 'blur' }
        ],
        receiver_area: [
          { validator: checkdistrict, trigger: 'blur' }
        ],
        receiver_address: [
          {
            required: true,
            message: '请填写详细地址信息',
            trigger: 'blur'
          }
        ],
        buyer_name: [{ validator: checkname, trigger: 'blur' }],
        buyer_id_number: [
          { validator: checkid, trigger: 'blur' },
          { validator: checkidcard, trigger: 'blur' }
        ],
        really_shop_no: [
          {
            required: true,
            validator: checkShopno,
            message: '请选择',
            trigger: 'change'
          }
        ],
        nick_name: [
          {
            required: true,
            validator: checkNickname,
            message: '请选择',
            trigger: 'change'
          }
        ],
        use_id: [
          {
            required: true,
            message: '请选择用途',
            trigger: ['change', 'blur']
          }
        ],
        buyer_message: [
          {
            required: true,
            message: '请填写备注',
            trigger: 'blur'
          }
        ],
        audit: [
          {
            required: true,
            message: '请选择审核人',
            trigger: ['change', 'blur']
          }
        ],
        purpose_type: [
          {
            required: true,
            message: '请填写收货客户类型',
            trigger: 'blur'
          }
        ],
        purpose_id: [
          {
            required: true,
            message: '请选择',
            trigger: ['change', 'blur']
          }
        ],
        finance_type: [
          {
            required: true,
            message: '请选择',
            trigger: ['change', 'blur']
          }
        ]
      }
      return rules
    },
    rules1: function() {
      const rules = {
        need_transfer: [
          {
            required: true,
            message: '请选择是否一致',
            trigger: 'blur'
          }
        ]
      }
      return rules
    }
  },
  watch: {
    'formdata.receiver_area'(newVal, oldVal) {
      if (newVal && newVal !== oldVal) {
        this.generateData(this.firstNode, this.firstResolve)
      }
    }
  },
  created() {
    this.getInfo()
    this.detailId && this.getDetail(this.detailId, 0)
  },
  mounted() {
    if (+this.flag === 1) {
      const yp_goodsList = sessionStorage.getItem('yp_goodsList')
      this.goodsList = JSON.parse(yp_goodsList)
    }
    this.$nextTick(() => {
      this.$refs['send'].clearValidate()
    })
  },
  destroyed() {},
  methods: {
    deepClone,
    determineVariableType,
    /**
         * @description: 获取当前是否是保税仓
         * @param {*}
         * @return {*}
         */
    getIsBondedZone() {
      this.isBondedZone = false
      IsBondedZone({
        warehouse_no: this['warehouse_no']
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.isBondedZone = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    getInfo() {
      +this.flag === 1 && GetRegionList({ parent_id: '1' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.provinceList = response.data.res_content
          this.generateData(this.firstNode, this.firstResolve)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetAddresses().then(response => {
        if (response.data.res_status_code == 0) {
          this.receiverList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBrandList().then(response => {
        if (response.data.res_status_code == 0) {
          this.brandList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopByUser().then(response => {
        if (response.data.res_status_code == 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetPlatform().then(response => {
        if (response.data.res_status_code == 0) {
          this.platformList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'finance_type' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.finance_type = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({ codetype: 'WdtPhoneNoRegexPattern' }).then(response => {
        if (response.data.res_status_code === '0' && response.data.res_content.length > 0) {
          this.WdtPhoneNoRegexPattern = response.data.res_content[0].value
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetShopClientShowPermissions().then(response => {
        if (response.data.res_status_code == 0) {
          const { is_show_shop, client_type } = response.data.res_content
          this.is_show_shop = is_show_shop
          this.client_type = client_type
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      this.getUseList()
      this.getIsBondedZone()
      // this.$nextTick( () => {
      //     this.$refs.send && this.$refs.send.resetFields();
      // })
      //   新增赋初始值
      // +this.flag === 1 && this.resetOpr();
    },
    /**
         * @description: 短连接转长连接
         * @param {*}
         * @return {*}
         */
    shortToLongUrl(url) {
      // 查看截图
      // 如果是短链就转，不是就不转
      if (url && url.indexOf('http://ziggie.cn') > -1) {
        MultipleShortToLongUrl({
          shorturl: url
        }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$set(this.formdata, 'file_path', res.data.res_content)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      } else {
        this.$set(this.formdata, 'file_path', url)
      }
    },
    /**
         * @description: 获取用途
         * @param {*}
         * @return {*}
         */
    getUseList() {
      // 用途
      GetUseList({
      }).then(response => {
        this.listLoading = false
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          this.useList = res_content && res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: 0,
            showClose: true
          })
        }
      })
    },
    /**
     * @description: 分销商
     * @param {*} seller_shop
     * @return {*}
     */
    getWholeSalesNicks(seller_shop) {
      GetWholeSalesNicks({ page_size: 99999, page_no: 1, seller_shop: seller_shop }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.WholeSales = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 详情
     * @param {*} id
     * @param {*} offset
     * @return {*}
     */
    getDetail(id, offset = 0) {
      this.loading = true
      GetPromotionDetailPageTurning({
        id: this.detailId,
        offset,
        modular_key: this.modular_key
      }).then(response => {
        this.loading = false
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          const { info } = res_content

          this.formdata = { ...info }
          this.personInfo = { ...info, id: info.receiver_id }
          // this.filterReceiverName(info.receiver_name, cb)
          this.$set(this.formdata, 'is_sf', 0)
          this.warehouse_no = info.warehouse_no
          this.$set(this.formdata, 'receiver_area', [info.receiver_province_id, info.receiver_city_id, info.receiver_district_id])
          this.warehouse_no = info.warehouse_no
          this.receiver_area = info.receiver_area
          this.goodsList = info.detail_list.slice(0).map(item => {
            item['warehouse_name'] = info.warehouse_name
            return item
          })
          this.initUse = info.use_id
          if (this.$route.query.type == 4) {
            this.$set(this.formdata, 'use_id', '') // 清除用途
            this.$set(this.formdata, 'audit_id', '') // 清除审核人
            this.initUse = ''
          }
          this.shortToLongUrl(info.file_path)

          // this.generateData(this.firstNode, this.firstResolve);
          // this.getAudit();
          this.getUseList()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 网红list
     * @param {*} type
     * @param {*} celebrity_name
     * @return {*}
     */
    getWhList(celebrity_name) {
      GetWh({ page_size: 99999, page_no: 1, celebrity_name: celebrity_name }).then(response => {
        if (response.data.res_status_code == 0) {
          this.hrList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 删除
     * @param {*} item
     * @return {*}
     */
    handleDel(row) {
      const goodList = this.goodsList.filter(item => item.wdt_spec_no !== row.wdt_spec_no)
      this.goodsList = goodList
    },
    /**
     * @description: 确认提交
     * @param {*}
     * @return {*}
     */
    submitApply(type) {
      this.save_type = type
      if (this.goodsList.length == 0 || !this.goodsList) {
        this.$message({
          type: 'error',
          message: '商品不能为空'
        })
        return false
      }
      const goodsNo = new Set(Array.from(this.goodsList.map(item => item.wdt_spec_no)))
      if (this.isBondedZone && goodsNo.size > 5) {
        this.$message({
          type: 'error',
          message: '保税仓订单sku种类不可超过5个'
        })
        return false
      }
      this.$refs['send'].validate(valid => {
        if (valid) {
          var str = this.formdata.receiver_address
          if (
            str.indexOf('星峰企业园') >= 0 ||
                        str.indexOf('盛夏路500号') >= 0 ||
                        str.indexOf('盛夏路500弄') >= 0
          ) {
            if (str.indexOf('前台收') < 0) {
              this.formdata.receiver_address =
                            this.formdata.receiver_address + '(前台收)'
            }
          }
          if (+this.save_type === 0) {
            if (this.isBondedZone) {
              this.dialogFormVisible1 = true
            } else {
              if (this.saveAfterCheck) {
                this.createLoading = true
                this.submitCallback()
              } else {
                this.isJoinYpRoomVisible = true
              }
            }
          } else {
            this.submitCallback()
          }
        }
      })
    },
    /**
     * @description: 确认是否一致之后的提交
     * @param {*}
     * @return {*}
     */
    submitSure() {
      this.$refs['sendsure'].validate(valid => {
        if (valid) {
          if (this.saveAfterCheck) {
            this.submitCallback()
          } else {
            this.isJoinYpRoomVisible = true
          }
        }
      })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    submitCallback() {
      this.submitLoading = true
      this.shopList.forEach(element => {
        if (this.formdata.really_shop_no == element.shop_no) {
          this.$set(this.formdata, 'shop_name', element.shop_name)
        }
      })
      var form = {}
      form.modular_key = this.modular_key

      form.trade = { ...this.formdata }
      if (this.$route.query.type == 4) {
        form.trade.id = ''
      }
      form.trade.warehouse_no = this.warehouse_no
      form.need_transfer = this.formdata.need_transfer
      form.save_type = this.save_type
      this.save_type === 1 && (this.filterLoading = true)
      this.save_type === 2 && (this.continueLoading = true)
      this.save_type === 3 && (this.sampleContinueLoading = true)

      var details = []
      this.goodsList.forEach(element => {
        details.push({
          goods_no: element.goods_no,
          goods_name: element.goods_name,
          num: element.num,
          price: element.price,
          wdt_spec_no: element.wdt_spec_no,
          warehouse_name: element.warehouse_name
        })
      })
      form.trade.detail_list = details
      form.trade.receiver_area = this.receiver_area
      form.trade.shop_no = +this.client_type === 2 ? '' : this.formdata.really_shop_no
      form.trade.shop_name = +this.client_type === 2 ? '' : this.formdata.shop_name
      this.viewOrderQuery = Object.assign({}, form.trade)
      form.is_replace_warehouse = this.is_replace_warehouse
      form.trade.is_sf = 0 // 固定写死
      if (this.save_type === 3) {
        form.save_type = 0
      }
      SaveOrderForOak(form).then(response => {
        this.submitLoading = false
        this.filterLoading = false
        this.continueLoading = false
        this.createLoading = false
        this.sampleContinueLoading = false
        if (response.data.res_status_code == 0) {
          const res_content = response.data.res_content
          if (res_content && determineVariableType(res_content, 'array') && res_content.length > 0) {
            this.repeatProductList = res_content || []
            this.repeatProductVisible = true
            return
          }
          this.dialogTableVisible = false
          this.dialogFormVisible1 = false
          this.isJoinYpRoomVisible = false
          this.repeatProductVisible = false
          this.sampleVisible = false
          this.goodsList = []
          this.goodsNoList = []
          this.formdata = {}
          this.$message({
            type: 'success',
            message: '下单成功'
          })
          // this.$router.push({ name: "prototypeOrderList" });
          this.closeCurrentPage()
        } else if (response.data.res_status_code == '888888') {
          this.dialogFormInfo = true
          this.message = response.data.res_message
        } else if (response.data.res_status_code == '99999') {
          const { goods_list, warehouse_no } = response.data.res_content
          this.sampleVisible = true
          this.sampleGoodsList = []
          this.is_replace_warehouse = 0
          this.sampleGoodsList = goods_list
          this.sampleWarehouseNo = ''
          this.sampleWarehouseNo = warehouse_no
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(() => {
        this.submitLoading = false
        this.filterLoading = false
        this.continueLoading = false
        this.sampleContinueLoading = false
      })
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'prototypeList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'prototypeList'
        }
      })
    },
    /**
     * @description: 二次确认
     * @param {*}
     * @return {*}
     */
    isJoinYpRoomConfirm() {
      this.submitCallback()
    },

    changeReceivername(val) {
      this.$set(this.formdata, 'receiver_id', 0)
    },

    changeProvince() {
      this.formdata.receiver_city_id = ''
      this.formdata.receiver_district_id = ''
      this.formdata.receiver_city = ''
      this.formdata.receiver_district = ''
      this.provinceList.forEach(element => {
        if (this.formdata.receiver_province_id == element.region_id) {
          this.formdata.receiver_province = element.region_name
        }
      })
      GetRegionList({ parent_id: this.formdata.receiver_province_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.cityList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    changeFile(i) {
      this.$set(this.formdata, 'file_path', i)
    },
    changeCity() {
      this.formdata.receiver_district_id = ''
      this.formdata.receiver_district = ''
      this.cityList.forEach(element => {
        if (this.formdata.receiver_city_id == element.region_id) {
          this.formdata.receiver_city = element.region_name
        }
      })
      GetRegionList({ parent_id: this.formdata.receiver_city_id }).then(
        response => {
          if (response.data.res_status_code == 0) {
            this.districtList = response.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        }
      )
    },
    changeDistrict() {
      this.districtList.forEach(element => {
        if (this.formdata.receiver_district_id == element.region_id) {
          this.formdata.receiver_district = element.region_name
        }
      })
    },
    changePerson(element) {
      console.log(Object.prototype.toString.call(element))
      if (Object.prototype.toString.call(element) === '[object Object]') {
        this.personInfo = { ...element }
        this.$set(this.formdata, 'receiver_name', element.name)
        this.$set(this.formdata, 'receiver_id', element.id)
        this.$set(this.formdata, 'receiver_province_id', element.province)
        this.$set(this.formdata, 'receiver_province', element.province_name)
        this.$set(this.formdata, 'receiver_city_id', element.city)
        this.$set(this.formdata, 'receiver_city', element.city_name)
        this.$set(this.formdata, 'receiver_district_id', element.district)
        this.$set(this.formdata, 'receiver_district', element.district_name)
        this.$set(this.formdata, 'receiver_address', element.address)
        this.$set(this.formdata, 'receiver_mobile', element.phone)
        this.$set(this.formdata, 'buyer_name', element.id_card_name)
        this.$set(this.formdata, 'buyer_id_number', element.id_card_no)
        this.$set(this.formdata, 'receiver_area', [element.province, element.city, element.district])
        this.receiver_area = `${element.province_name} ${element.city_name} ${element.district_name}`
      } else {
        this.$set(this.formdata, 'receiver_name', '')
        this.$set(this.formdata, 'receiver_id', '')
        this.$set(this.formdata, 'receiver_province_id', '')
        this.$set(this.formdata, 'receiver_province', '')
        this.$set(this.formdata, 'receiver_city_id', '')
        this.$set(this.formdata, 'receiver_city', '')
        this.$set(this.formdata, 'receiver_district_id', '')
        this.$set(this.formdata, 'receiver_district', '')
        this.$set(this.formdata, 'receiver_address', '')
        this.$set(this.formdata, 'receiver_mobile', '')
        this.$set(this.formdata, 'buyer_name', '')
        this.$set(this.formdata, 'buyer_id_number', '')
        this.$set(this.formdata, 'receiver_area', [])

        this.$set(this.formdata, 'receiver_name', element)
        this.$set(this.formdata, 'receiver_id', '')
      }
      this.$refs['send'].clearValidate()
      ++this.isResouceShow
      this.options_cascader = []
      this.dialogFormVisible = false
    },
    changeReceiver(val) {
      this.receiverList.forEach(element => {
        if (element.id == val) {
          this.changePerson(element)
        }
      })
    },
    /**
     * @description:
     * @param {*} node
     * @param {*} resolve
     * @return {*}
     */
    generateData(node, resolve) {
      const { level, data = {}} = node
      const { value } = data
      GetRegionList({ parent_id: level >= 1 ? value : '1' }).then(response => {
        let nodes = []
        const res_content = response.data.res_content
        nodes = res_content.map(item => {
          return {
            label: item.region_name,
            value: item.region_id,
            leaf: level >= 2 // false 会展示拓展按钮
          }
        })
        // 通过调用resolve将子节点数据返回，通知组件数据加载完成
        resolve(nodes)
      })
    },
    getShoptype() {
      this.$set(this.formdata, 'nick_name', '')
      this.WholeSales = []
    },
    remoteMethodF(query) {
      if (query !== '') {
        this.getWholeSalesNicks(query)
      } else {
        this.WholeSales = []
      }
    },
    /**
     * @description: 网络红人
     * @param {*} query
     * @return {*}
     */
    remoteMethodN(query) {
      if (query !== '') {
        this.getWhList(query)
      } else {
        this.hrList = []
      }
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    changeAddress() {
      const address = this.$refs.addressCascader.getCheckedNodes()[0].pathLabels
      this.receiver_area = address.slice(0).join(' ')
      this.$set(this.formdata, 'receiver_province', address.slice(0)[0])
      this.$set(this.formdata, 'receiver_city', address.slice(0)[1])
      this.$set(this.formdata, 'receiver_district', address.slice(0)[2])
    },
    /**
     * @description: 切换用途
     * @param {*}
     * @return {*}
     */
    changeUseId() {
      this.$set(this.formdata, 'audit', '')
      this.auditList = []
      this.getAudit()
      this.getNotForSaleInfo()
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    getNotForSaleInfo() {
      if (!this.formdata.use_id || this.goodsList.length <= 0) {
        return false
      }
      const goodsList = []
      this.goodsList.forEach(element => {
        goodsList.push({
          goods_no: element.goods_no,
          goods_name: element.goods_name,
          num: element.num,
          price: element.price,
          wdt_spec_no: element.wdt_spec_no,
          warehouse_name: element.warehouse_name,
          avaliable_num: element.avaliable_num
        })
      })
      GetNotForSaleInfo({
        use_id: this.formdata.use_id,
        goods_list: goodsList,
        warehouse_no: this.warehouse_no
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.noSaleGoodsList = response.data.res_content || []
          this.noSaleGoodsConfirm(this.noSaleGoodsList)
        } else if (response.data.res_status_code == 99999) {
          this.noSaleUseVisible = true
          this.noSaleGoodsList = response.data.res_content || []
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 获取审核人列表
     * @param {*}
     * @return {*}
     */
    getAudit() {
      if (!this.formdata.use_id) {
        return false
      }
      GetAuditors({
        use_id: this.formdata.use_id
      }).then(response => {
        if (response.data.res_status_code == 0) {
          this.auditList = response.data.res_content.slice().map(item => {
            item['unique_id'] = `${item['dept_id']}_${item['audit_id']}`
            return item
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
     * @description: 切换分销商
     * @param {*}
     * @return {*}
     */
    changeSales() {
      this.$set(this.formdata, 'really_shop_no', '')
    },
    /**
     * @description: 添加商品
     * @param {*}
     * @return {*}
     */
    addMainProduct() {
      this.recombinationDialogVisible = true
      this.$refs.Recombination.handleOpenDialog()
      this.setFilterList()
    },
    /**
     * @description: 查看订单
     * @param {*}
     * @return {*}
     */
    viewOrder() {
      this.recombinationRepeatDialogVisible = true
      this.$refs.RecombinationRepeat.handleOpenDialog()
      this.repeatDetailData = this.viewOrderQuery

      if (this.flag > 3) {
        this.$set(this.repeatDetailData, 'trade_no', '')
      }
    },
    /**
     * @description: 获取子组件确定后的值
     * @param {*} data
     * @return {*}
     */
    getGoodsData(data) {
      let cpData = []
      cpData = this.goodsList ? [...deepClone(data), ...this.goodsList] : [...deepClone(data)]
      cpData = this.unique({
        code: 'wdt_spec_no',
        arr: cpData.slice(0)
      })
      this.goodsList = []
      this.goodsList = cpData
      this.goodsNoList = cpData.map(item => item.wdt_spec_no)
      this.setFilterList()
    },
    /**
     * @description: 设置过滤字段
     * @param {*}
     * @return {*}
     */
    setFilterList() {
      this.detailData = {}
      const filter_list = this.goodsList && this.goodsList.slice(0).map(item => {
        return {
          goods_no: item.goods_no,
          warehouse_no: this.warehouse_no
        }
      })
      this.detailData = {
        warehouse_no: this.warehouse_no,
        use_id: this.formdata['use_id'],
        filter_list
      }
    },
    /**
     * @description: 清除数组重复
     * @param {*}
     * @return {*}
     */
    unique({
      code,
      arr
    }) {
      let _arr = []
      const obj = {}
      _arr = arr.reduce((pre, cur) => {
        obj[cur[code]] ? '' : (obj[cur[code]] = true) && pre.push(cur)
        return pre
      }, [])
      return _arr
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseThat(val) {
      this.detailData = {}
      this.$refs.Recombination.handleClose()
      console.log('测试')
      this.recombinationDialogVisible = false
    },
    /**
     * @description: 取消按钮关闭模态框
     * @param {type}
     * @return {type}
     */
    handleCloseRepeat(val) {
      // this.repeatDetailData = {}
      this.$refs.RecombinationRepeat.handleClose()
      this.recombinationRepeatDialogVisible = false
    },
    /**
     * @description: 取消按钮弹框关闭模态框
     * @param {type}
     * @return {type}
     */
    handleClose1(val) {
      this.detailData = {}
      this.recombinationDialogVisible = false
      this.getNotForSaleInfo()
    },
    /**
     * @description: 地址智能解析回调
     * @param {*}
     * @return {*}
     */
    handleCb(data) {
      let cpData = null
      cpData = Object.assign({}, data)
      const {
        name, // 姓名
        phone, // 电话
        province, // 省
        city, // 市
        county, // 区
        province_id, // 省id
        city_id, // 市id
        county_id, // 区id
        address
      } = cpData
      // this.formdata = { ...this.formdata, ...cpData }
      // this.filterReceiverName(cpData.name)
      this.$set(this.formdata, 'receiver_area', [province_id, city_id, county_id])
      this.$set(this.formdata, 'receiver_mobile', phone)
      this.$set(this.formdata, 'receiver_name', name)
      this.$set(this.formdata, 'receiver_address', address)
      this.$set(this.formdata, 'receiver_province', province)
      this.$set(this.formdata, 'receiver_city', city)
      this.$set(this.formdata, 'receiver_district', county)
      this.receiver_area = `${province} ${city} ${county || '其他区'}`
      ++this.isResouceShow
      this.options_cascader = []
      this.dialogFormVisible = false
    },
    /**
     * @description: 过滤收货人
     * @param {*}
     * @return {*}
     */
    filterReceiverName(value, cb) {
      if (!value) this.receiverListCopy = [...this.receiverList]
      this.receiverListCopy = this.receiverList.filter(item => item.name.includes(value))
      cb(this.receiverListCopy)
    },
    /**
     * @description: 正装替换非卖品
     * @param {*}
     * @return {*}
     */
    noSaleGoodsConfirm(data) {
      const dataCp = data.slice(0)
      this.goodsList = dataCp
    },
    /**
     * @description: 选择用途
     * @param {*}
     * @return {*}
     */
    noSaleChooseUse() {
      this.noSaleUseVisible = false
      this.$set(this.formdata, 'use_id', this.initUse)
    },
    /**
     * @description: 剔除非卖品
     * @param {*}
     * @return {*}
     */
    filterNoSaleGoods() {
      this.noSaleUseVisible = false
      const dataCp = this.noSaleGoodsList.map(item => item.wdt_spec_no)
      this.goodsList = this.goodsList.filter(item => !dataCp.includes(item.wdt_spec_no))
    },
    /**
     * @description: 关闭样品下单弹窗
     * @param {*}
     * @return {*}
     */
    closeSampleModal() {
      this.is_replace_warehouse = 0
      this.sampleVisible = false
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

.import-opr-container {
    margin-bottom: 10px;
}

.padding-10-container.app-container {
  overflow: auto;
}

.historyReceiverContainer {
    /deep/.el-dialog__body {
        height: 500px;
        overflow-y: auto;
    }
    /deep/ .el-radio-group {
        width: 100%;
        .el-radio {
            width: 100%;
            margin-bottom: 10px;
            margin-right: 0;
            .el-radio__input {
                vertical-align: top;
            }
            .el-radio__label {
                display: inline-block;
                word-break:normal;
                width: 96%;
                white-space: normal;
                word-wrap: break-word;
                overflow: hidden;
                line-height: 1.5;
            }
        }
    }
}

/deep/ .receiver-class.el-autocomplete-suggestion {
  /deep/ li {
    overflow: auto;
    height: 100%;
    border-bottom: 1px solid #606266;
    .receiver-name {
        margin-right: 20px;
    }
  }
}

</style>
