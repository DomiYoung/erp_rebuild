<!--
 * @Descripttion: 商品成本报价详情
 * @Author: etong
 * @Date: 2022-04-28 10:47:58
 * @LastEditors: your name
 * @LastEditTime: 2023-06-28 14:45:25
-->
<template>
  <div v-loading="detailLoading" class="padding-10-container app-container hlDetail-card-class1 common-detail">
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <el-input v-trim v-model="detailQuery.quotation_no" placeholder="请输入报价编码" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-input v-trim v-model="detailQuery.outsource_no" placeholder="请输入委外单号" clearable class="filter-item wth_150" @keyup.enter.native="handleFilter" />
          <el-button v-waves class="filter-item" type="primary" icon="el-icon-search" @click="handleFilter"/>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <el-col :xs="24" :sm="24" :md="24" :lg="24" :xl="24" class="common-height pd10">
              <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="100px">
                <el-row :gutter="10">
                  <el-col :span="8">
                    <el-form-item label="货品名称" prop="goods_no">
                      <el-select
                        v-model="formdata.goods_no"
                        :loading="selectLoading1"
                        :remote-method="remoteMethod1"
                        disabled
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
                  <el-col :span="8">
                    <el-form-item label="委外入库数量">
                      <el-input v-trim v-model="formdata.outsource_stockin_num" :rows="1" disabled clearable />
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="8">
                    <el-form-item label="BOM" prop="bom_id">
                      <el-select v-model="formdata.bom_id" disabled filterable clearable placeholder="BOM" class="w100" @change="getDetailByBom">
                        <el-option v-for="item in bomList" :key="item.id" :label="item.bom_code+'('+item.version_no+')'" :value="item.id"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="委外BOM" prop="outsource_bom_code">
                      <el-select v-model="formdata.outsource_bom_code" disabled filterable clearable placeholder="BOM" class="w100" @change="getDetailByBom">
                        <el-option v-for="item in bomList" :key="item.id" :label="item.bom_code+'('+item.version_no+')'" :value="item.id"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row :gutter="10">
                  <el-col :span="8">
                    <el-form-item label="备注">
                      <el-input v-trim v-model="formdata.remark" :rows="1" disabled type="textarea" clearable />
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="损耗率" prop="attrition_rate">
                      <el-select v-model="formdata.attrition_rate" disabled clearable filterable placeholder="损耗率" class="w100" @change="getDetailByBom">
                        <el-option v-for="item in baseInfo.NewProductAttrition" :key="item.value" :label="item.name" :value="+item.value"/>
                      </el-select>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row>
                  <el-col>
                    <el-form-item label="附件">
                      <UploadFile
                        :version="2"
                        :is-allow="false"
                        :files="formdata.file_list"
                        :max-files="9999"
                        disabled
                        @changeFileList="uploadFile"/>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row v-if="formdata.bom_id">
                  <!-- 阶梯列表 -->
                  <div class="ladder_detail">
                    <CommonTable
                      :list="formdata.ladder_detail"
                      :total="0"
                      :field-conf-method="ladder_function_method"
                      :table-key="'1'"
                      :cell-class-name="cellClassName4"
                      table-class-name="tableStyle2"
                    >
                      <template slot-scope="scope" slot="remark" >
                        <span>{{ scope.row.remark }}</span>

                      </template>
                    </CommonTable>
                  </div>
                  <el-collapse v-trim v-model="activeNames" class="production_collapse">
                    <el-collapse-item :name="1">
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#包材成本</div>
                        </div>
                      </template>
                      <el-form ref="ruleListForm1" :model="formdata">
                        <CommonTable
                          :list="formdata.packing_cost_detail"
                          :total="0"
                          :field-conf="packingFieldConf"
                          :table-key="'2'"
                          :cell-class-name="cellClassName2"
                          table-class-name="tableStyle2"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span
                              :class="[scope.row.provider_id? 'back_url_color underline cp':'']"
                              @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id">
                            <span >{{ scope.row.provider_name }}</span>
                          </template>
                          <template
                            v-for="item in formdata.ladder_detail"
                            slot-scope="scope"
                            :slot="'price_' + item.ladder_value"
                          >
                            <div v-for="(costObj,costI) in scope.row.cost_details" :key="costI" >
                              <div v-if="costObj.ladder_value === item.ladder_value">
                                <span class="mr_10">{{ number_format(costObj.price,4) }}</span>
                                <span :style="{ color:costObj.ratio!=0?(costObj.ratio>0?'#d9001b':'#70B603'):''}">{{ number_format( Math.abs(costObj.ratio)* 100) }} %</span>
                              </div>
                            </div>
                          </template>
                          <template slot-scope="scope" slot="remark">
                            <span>{{ scope.row.remark }}</span>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item :name="2">
                      <template slot="title">
                        <span class="colord9">#内料成本</span>
                      </template>
                      <CommonTable
                        :list="formdata.inner_cost_detail"
                        :total="0"
                        :field-conf-method="inner_function_method"
                        :table-key="'3'"
                        :cell-class-name="cellClassName"
                        table-class-name="tableStyle2"
                      >
                        <template slot-scope="scope" slot="remark" >
                          <span>{{ scope.row.remark }}</span>

                        </template>
                        <template slot-scope="scope" slot="outsource_no" >
                          <el-form-item :show-message="false" :label-width="'0'">
                            <el-input
                              v-trim
                              v-model="scope.row.outsource_no"
                              size="mini"
                              @focus="focus($event)"
                              @keyup.enter.native="changeOutsourceNo($event, scope.row)"
                              @blur="changeOutsourceNo($event, scope.row)"
                            />
                          </el-form-item>
                        </template>
                      </CommonTable>
                    </el-collapse-item>
                    <el-collapse-item :name="3" >
                      <template slot="title">
                        <div class="w100 title">
                          <div class="colord9">#加工成本</div>

                        </div>
                      </template>
                      <el-form ref="ruleListForm2" :model="formdata">
                        <CommonTable
                          :list="formdata.process_cost_detail"
                          :total="0"
                          :field-conf="processFieldConf"
                          :table-key="'4'"
                          :cell-class-name="cellClassName2"
                          table-class-name="tableStyle2"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span :class="[scope.row.provider_id? 'back_url_color underline cp':'']" @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id" >
                            <span>{{ scope.row.provider_name }}</span>

                          </template>
                          <template slot-scope="scope" slot="price">
                            <span>{{ number_format(scope.row.price,4) }}</span>
                          </template>
                          <template
                            v-for="item in formdata.ladder_detail"
                            slot-scope="scope"
                            :slot="'price_' + item.ladder_value"
                          >
                            <div v-for="(costObj,costI) in scope.row.cost_details" :key="costI" >
                              <div v-if="costObj.ladder_value === item.ladder_value">
                                <span>
                                  <span class="mr_10">{{ number_format(costObj.price,4) }}</span>
                                  <span :style="{ color:costObj.ratio!=0?(costObj.ratio>0?'#d9001b':'#70B603'):''}">{{ number_format( Math.abs(costObj.ratio)* 100) }} %</span>
                                </span>
                              </div>
                            </div>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span>{{ scope.row.remark }}</span>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                    <el-collapse-item v-for="(item,innerDetailI) in innerCostDetail" :key="innerDetailI" :name="innerDetailI+4">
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
                        </div>
                      </template>
                      <el-form :model="item" :ref="'detailRuleForm'+innerDetailI">
                        <CommonTable
                          :list="item.detail"
                          :total="0"
                          :field-conf-method="inner_detail_function_method"
                          :table-key="'5'"
                          :cell-class-name="cellClassName3"
                          table-class-name="tableStyle2"
                        >
                          <template slot-scope="scope" slot="wdt_spec_no">
                            <span :class="[scope.row.provider_id? 'back_url_color underline cp':'']" @click="handleLookDetail(scope.row)">{{ scope.row.wdt_spec_no }}</span>
                          </template>
                          <template slot-scope="scope" slot="provider_id" >
                            <span>{{ scope.row.provider_name }}</span>
                          </template>
                          <template slot-scope="scope" slot="old_price" >
                            <span>{{ number_format(scope.row.old_price,4) }}</span>
                          </template>
                          <template slot-scope="scope" slot="price">
                            <span>{{ number_format(scope.row.price,4) }}</span>
                            <!-- <span
                              :style="{ color:scope.row.ratio!=0?(scope.row.ratio>0?'#d9001b':'#70B603'):''}"
                              class="ml_10">{{ number_format(Math.abs(scope.row.ratio)* 100) }}%</span> -->
                          </template>
                          <template slot-scope="scope" slot="outsource_amount">
                            <span>{{ number_format(scope.row.outsource_amount,4) }}</span>
                            <!-- :style="{ color:scope.row.outsource_ratio!=0?(scope.row.outsource_ratio>0?'#d9001b':'#70B603'):''}" -->
                            <span
                              class="ml_10">{{ number_format(Math.abs(scope.row.outsource_ratio)* 100) }}%</span>
                          </template>
                          <template slot-scope="scope" slot="remark" >
                            <span>{{ scope.row.remark }}</span>
                          </template>
                        </CommonTable>
                      </el-form>
                    </el-collapse-item>
                  </el-collapse>
                </el-row>
              </el-form>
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
import { GetMaterialSkuDrop, GetBom } from '@/api/baseInfo'
import { GetBaseData } from '@/api/common'
import Api from '@/api/purchaseSettlement/newProductQuotationDetail'
import AddLadderModel from '@/components/AddLadderModel'
import { deepClone, number_format } from '@/utils/index.js'
import { GetUserListField } from '@/api/erpCommon'
import CgSupplyPriceBySpecNo from '@/components/CgSupplyPriceBySpecNo'
import _ from 'lodash'
import { GetContrastById, GetContrastDetailsById } from '@/api/stockControl/outCostCompare'

export default {
  name: 'OutCostCompare',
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
      ladder_function_method: 'GetOutSourceProductPriceLadderCostContrastList', // 阶梯
      inner_detail_function_method: 'GetOutSourceProductPriceInnerDetailCostContrastList', // 半成品
      inner_function_method: 'GetOutSourceProductPriceInnerCostContrastList', // 内料成本
      processFieldConf: {}, // 加工成本
      packingFieldConf: {}, // 包材成本
      isShowContinueBtn: true,
      selectLoading1: false,
      goodsList: [],
      bomList: [],
      baseInfo: {},
      saveLoading: false,
      checkLoading: false,
      isCanEditPackingDetail: true, //  包材成本明细列表是否可编辑除备注外的必填项
      isCanEditprocessDetail: true, //  加工成本明细列表是否可编辑除备注外的必填项
      isCanEditInnerDetail: true, //  半成品明细列表是否可编辑除备注外的必填项
      excludegoodsNoList: [],
      detailList: ['inner_cost_detail', 'packing_cost_detail', 'process_cost_detail', 'ladder_detail'],
      rules: {
        goods_no: [{ required: true, message: '请选择货品名称', trigger: 'change' }],
        bom_id: [{ required: true, message: '请选择BOM', trigger: 'change' }],
        attrition_rate: [{ required: true, message: '请选择损耗率', trigger: 'change' }]
      },
      listQuery: {},
      detailQuery: {
        quotation_no: '',
        outsource_no: ''
      },
      innerCostDetail: [] // 半成品数据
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
    activeNames: {
      get() {
        const listLen = this.formdata.inner_cost_detail.length + 3
        const list = []
        for (let i = 1; i <= listLen; i++) {
          list.push(i)
        }
        return list
      },
      set(val) {
        return val
      }
    }
  },
  created() {
    this.getInfo()
    if (+this.flagType === 1) {
      this.formdata = {
        status: 0,
        attrition_rate: 0
      }
      this.getFieldList('processFieldConf', 'GetOutSourceProductPriceProcessCostContrastList')
      this.getFieldList('packingFieldConf', 'GetOutSourceProductPricePackingContrastList')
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
    getInfo() {
      GetBaseData({
        codetypes: 'NewProductAttrition,AllowWithoutSupplyPriceSku'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.baseInfo = response.data.res_content
          this.excludegoodsNoList = this.baseInfo.AllowWithoutSupplyPriceSku.map(el => el.value)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    getPriceDetail() {
      const list = [this.getFieldList('processFieldConf', 'GetOutSourceProductPriceProcessCostContrastList'),
        this.getFieldList('packingFieldConf', 'GetOutSourceProductPricePackingContrastList')]
      Promise.all(list).then(res => {
        this.getDetail()
      })
    },

    // 获取详情数据
    getDetail() {
      this.detailLoading = true
      this.innerCostDetail = []
      GetContrastById({
        ...this.detailQuery
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const formdata = res.data.res_content
          this.$set(this, 'formdata', formdata)
          this.detailList.forEach(key => {
            this.formatAllProvider(formdata, key, null)
          })
          // 获取包材/加工成本动态表头
          this.getCostFieldList('processFieldConf')
          this.getCostFieldList('packingFieldConf')
          this.remoteMethod1(formdata.goods_name, 'getDetail')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
        this.detailLoading = false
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
        formdata[key] = this.formatItemProvider(formdata, key, 0)
      })
      Api.GetCgNewProductQuotationPrice({
        ...formdata
      }).then(response => {
        if (response.data.res_status_code === '0') {
          const formdata = response.data.res_content
          formdata.ladder_detail = formdata.ladder_detail.sort(this.compare())
          formdata.packing_cost_detail.forEach((obj1, i) => {
            formdata.ladder_detail.forEach((obj2, j) => {
              obj1['field_code'] = 'price_' + obj2.ladder_value
              obj1['ladder_value'] = obj2.ladder_value
            })
          })
          this.detailList.forEach(key => {
            this.formatAllProvider(formdata, key, null)
          })
          // 获取包材/加工成本动态表头
          this.getCostFieldList('processFieldConf')
          this.getCostFieldList('packingFieldConf')
          if (['isCanEditInnerDetail', 'isCanEditPackingDetail', 'isCanEditprocessDetail'].includes(type)) {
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

    // 获取（默认）包材/加工成本动态表头
    getFieldList(fieldConf, function_method) {
      return new Promise((resolve, reject) => {
        GetUserListField({ function_method: function_method }).then(response => {
          if (response.data.res_status_code === '0') {
            resolve()
            const data = response.data.res_content
            this.$set(this, [fieldConf], data)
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

    // 根据阶梯数量获取包材/加工成本动态表头
    getCostFieldList(fieldConf) {
      let fieldList = this[fieldConf].field_list
      if (!fieldList) return false
      const remarkTemp = fieldList.filter(i => i.field_code === 'remark')[0]
      const i = fieldList.findIndex(i => i.field_code === 'remark') // 获取备注index
      fieldList.splice(i, 1) // 删除备注列
      const list = []
      if (this.formdata.ladder_detail.length > 0) {
        this.formdata.ladder_detail.forEach((item, j) => {
          list.push({
            ladder_value: item.ladder_value,
            field_code: 'price_' + item.ladder_value,
            field_name: '现单价_数量' + item.ladder_name,
            field_width: 125,
            field_sort: 0,
            field_type: 'string',
            is_show: 1,
            is_slot: 1
          })
        })
      } else {
        fieldList = fieldList.filter(item => !item.ladder_value) // 处理切换BOM时无阶梯列表，清空带有阶梯数量的列
      }
      this.$nextTick(() => {
        fieldList = [...fieldList, ...list]
        const ladderFieldList = this.unique(fieldList.filter(item => item.ladder_value)).sort(this.compare()) // 带有阶梯数的列通过阶梯数量排序
        let newFieldList = fieldList.filter(item => !item.ladder_value) // 过滤带有阶梯数量的列
        newFieldList = this.unique2([...newFieldList, ...ladderFieldList]) // 无阶梯数量和有阶梯数量拼接成动态表头列表
        newFieldList.push(remarkTemp) // 添加备注列
        this.$set(this[fieldConf], 'field_list', [])
        this.$set(this[fieldConf], 'field_list', newFieldList)
      })
    },

    delCostFieldList(fieldConf, row) {
      const fieldList = this[fieldConf].field_list
      if (!fieldList) return false
      const newArr = fieldList.filter(item => item.field_code !== 'price_' + row.ladder_value) || []
      this[fieldConf].field_list = []
      this.$set(this[fieldConf], 'field_list', newArr)
    },

    // 根据bom/损耗率 查询物料明细
    getDetailByBom() {
      if (!this.formdata.bom_id || this.formdata.attrition_rate === '') return false
      this.clearFormdata()
      Api.GetCgNewProductQuotationGoods({
        bom_id: this.formdata.bom_id,
        attrition_rate: this.formdata.attrition_rate
      }).then(response => {
        this.selectLoading1 = false
        if (response.data.res_status_code === '0') {
          const data = response.data.res_content
          this.detailList.forEach(key => {
            this.formatAllProvider(data, key, null)
          })
          // 获取包材/加工成本动态表头
          this.getCostFieldList('processFieldConf')
          this.getCostFieldList('packingFieldConf')
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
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
        // 获取包材/加工成本动态表头
        this.delCostFieldList('processFieldConf', row)
        this.delCostFieldList('packingFieldConf', row)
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
      return arr1.filter((item) => !res.has(item.ladder_value) && res.set(item.ladder_value, 1))
    },

    // 去重相同列
    unique2(arr1) {
      const res = new Map()
      return arr1.filter((item) => !res.has(item.field_code) && res.set(item.field_code, 1))
    },

    // 排序
    compare(obj1, obj2) {
      return function(obj1, obj2) {
        var value1 = obj1['ladder_value']
        var value2 = obj2['ladder_value']
        return value1 - value2 // 升序
      }
    },

    formatAllProvider(data, key, type) {
      this.$set(this.formdata, key, this.formatItemProvider(data, key, type))
    },

    // 格式化供应商 1.供应商id为0转为null 2. // 明细列表内只有一个供应商下拉列表时，赋值到供应商字段，多个无需默认
    formatItemProvider(info, detail_list, type) {
      const processProvider = (item, type) => {
        if (item.provider_list && item.provider_list.length === 1) {
          item.provider_id = item.provider_list[0].provider_id
          item.provider_name = item.provider_list[0].provider_name
        } else if (!item.provider_id) {
          item.provider_id = type
        }
        return item
      }
      const list = deepClone(info[detail_list])
      if (list && list.length > 0) {
        // 半成品明细列表供应商
        if (detail_list === 'inner_cost_detail') {
          list.forEach(element => {
            if (element.detail && element.detail.length > 0) {
              element.detail.forEach(j => processProvider(j, type))
            }
          })
        } else {
          list.forEach(item => processProvider(item, type))
        }
      }
      return list
    },

    handleLookDetail(row) {
      if (!row.provider_id) return
      this.$refs.CgSupplyPriceBySpecNo.handleOpenDialog(row)
    },

    remoteMethod1(query, type) {
      if (query) {
        this.GetGoodsList(query, type)
      } else {
        this.goodsList = []
      }
    },

    GetGoodsList: _.debounce(async function(query, type) {
      try {
        const res = await GetMaterialSkuDrop({
          name: query,
          material_category: '001,002'
        })
        if (+res.data.res_status_code === 0) {
          this.goodsList = res.data.res_content
          if (type) this.changeGoods(this.formdata.goods_no, type)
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

    changeGoods(val, type) {
      if (!type) this.$set(this.formdata, 'bom_id', '')
      const list = this.goodsList.filter(item => item.oak_spec_no === val)
      const material_id = list[0].id
      this.getBomList(material_id, type)
    },

    getBomList(material_id, type) {
      GetBom({
        page_size: 50,
        page_no: 1,
        action_flag: 1,
        material_id: material_id
      }).then(response => {
        if (response.data.res_status_code === '0') {
          this.bomList = response.data.res_content.data_list
          this.$nextTick(() => {
            if (this.bomList.length && !type) {
              this.$set(this.formdata, 'bom_id', this.bomList[0].id)
              this.getDetailByBom()
            }
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message,
            duration: '5000'
          })
        }
      })
    },

    // 上传附件
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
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
      Promise.all([this.validateForm('All'), this.validateListForm('1'), this.validateListForm('2'), this.validateDetailForm()]).then((res) => {
        this.saveLoading = true
        const formdata = deepClone(this.formdata)
        this.detailList.forEach(key => {
          formdata[key] = this.formatItemProvider(formdata, key, 0)
        })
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

    cellClassName({ row, column }) {
      if (column.property === 'outsource_attrition_rate' || column.property === 'outsource_price') {
        return 'bg-redyellow'
      }
      if (column.property === 'attrition_rate' || (column.property === 'old_price')) {
        return 'bg-greenyellow'
      }
    },

    cellClassName2({ row, column }) {
      if (column.property === 'outsource_attrition_rate' || column.property === 'outsource_price') {
        return 'bg-redyellow'
      }
      if (column.property === 'attrition_rate' || (column.property === 'price')) {
        return 'bg-greenyellow'
      }
    },

    cellClassName3({ row, column }) {
      if (column.property === 'outsource_attrition_rate' || column.property === 'outsource_amount') {
        return 'bg-redyellow'
      }
      if (column.property === 'attrition_rate' || (column.property === 'amount')) {
        return 'bg-greenyellow'
      }
    },
    cellClassName4({ row, column }) {
      if (column.property === 'outsource_attrition_rate' || column.property === 'outsource_price') {
        return 'bg-redyellow'
      }
      const arr = ['outsource_packing_materials_cost_difference', 'outsource_total_cost_difference', 'outsource_process_cost_difference', 'outsource_inner_material_cost_difference']
      if (arr.includes(column.property)) {
        return 'bg-greenyellow'
      }
    },
    handleEdit() {
      const { path, query: { id, backPath }} = this.$route
      this.$router.push({
        path,
        query: {
          id,
          type: '2',
          t: +new Date(),
          parent_t: this.$route.query.t,
          backPath
        }
      })
    },

    clearFormdata() {
      this.$set(this.formdata, 'ladder_detail', []) // 阶梯列表
      this.$set(this.formdata, 'inner_cost_detail', []) // 内料成本
      this.$set(this.formdata, 'packing_cost_detail', []) // 包材成本
      this.$set(this.formdata, 'process_cost_detail', []) // 加工成本
    },

    // 校验表单
    validateForm(saveType) {
      return new Promise((resolve, reject) => {
        this.$refs.ruleForm.validate((valid) => {
          if (valid) {
            const { ladder_detail } = this.formdata
            if (ladder_detail.length < 1) {
              reject({
                valid: false,
                message: '请添加阶梯'
              })
              this.$message.error('请添加阶梯')
            } else if (saveType && (this.isCanEditprocessDetail || this.isCanEditPackingDetail || this.isCanEditInnerDetail)) {
              reject({
                valid: false,
                message: '存在未保存的明细列表，请先保存后再试'
              })
              this.$message.error('存在未保存的明细列表，请先保存后再试')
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
        this.$refs['ruleListForm' + operateType].validate(valid => {
          if (valid) {
            resolve()
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
            this.$message.error('表格校验不通过')
          }
        })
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
    },
    handleFilter() {
      const { quotation_no, outsource_no } = this.detailQuery
      quotation_no && outsource_no ? this.getPriceDetail(this.detailId, 0) : this.$message.error('请填写完整信息')
    },
    /**
     * @description: 获取内料中的半成品
     * @return {*}
     */
    changeOutsourceNo(val, row) {
      if (!row.outsource_no) {
        return false
      }
      const { quotation_no } = this.detailQuery
      const params = {
        quotation_no,
        wdt_spec_no: row.wdt_spec_no,
        outsource_no: row.outsource_no
      }
      GetContrastDetailsById({
        ...params
      }).then(res => {
        if (res.data.res_status_code === '0') {
          const { inner_cost_detail } = res.data.res_content
          this.innerCostDetail = inner_cost_detail
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.production_collapse .el-collapse-item__content {
  padding-bottom: 0;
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
