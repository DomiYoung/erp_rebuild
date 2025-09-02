<!-- 创建运费审批 -->
<template>
  <div class="fx-orderlist-wrapper">
    <el-row>
      <el-col :span="24">
        <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="100px">
          <el-row class="topSelectArea">
            <el-col :span="12">
              <el-form-item label="结算对象" prop="request_type">
                <el-radio-group v-trim v-model="formdata.request_type" @change="changeRequestType()" >
                  <el-radio :label="2">物流结算</el-radio>
                  <el-radio :label="3">C店结算</el-radio>
                </el-radio-group>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <div class="elFormitem">
                <el-form-item v-if="formdata.request_type === 2" label="店铺" prop="shop_no">
                  <el-radio-group v-trim v-model="formdata.shop_type" @change="changeShopType()" >
                    <el-radio :label="1">全部</el-radio>
                    <el-radio :label="2">部分</el-radio>
                  </el-radio-group>
                </el-form-item>
                <el-form-item v-if="formdata.shop_type === 2 && formdata.request_type === 2" prop="list_shop" label-width="10px">
                  <el-select v-trim v-model="formdata.list_shop" multiple clearable filterable placeholder="请选择店铺">
                    <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                  </el-select>
                </el-form-item>
              </div>
              <!-- 规则名称 -->
              <el-form-item v-if="formdata.request_type === 3" label="规则名称" prop="rule_name">
                <el-input v-trim v-model="formdata.rule_name" placeholder="请输入规则名称" clearable filterable style="width:33%" />
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="topSelectArea">
            <el-col :span="12">
              <el-form-item label="始发仓库" prop="warehouse_no">
                <el-select
                  v-trim
                  v-model="formdata.warehouse_no"
                  filterable
                  clearable
                  placeholder="请选择始发仓库"
                  style="width: 200px;"
                  class="filter-item">
                  <el-option v-for="item in warehouseList" :label="item.name" :key="item.value" :value="item.value"/>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="承运商" prop="logisticsParams">
                <el-select
                  v-trim
                  v-model="formdata.logisticsParams"
                  filterable
                  clearable
                  placeholder="请选择结算承运商"
                  style="width: 200px;"
                  class="filter-item"
                  @change="changeLogisticsParams()">
                  <el-option v-for="item in logisticList" :key="item.logistics_value" :label="item.label" :value="item.logistics_value"/>
                </el-select>
              </el-form-item>
            </el-col>

          </el-row>
          <el-row class="topSelectArea">
            <el-col :span="12">
              <el-form-item label="生效时间" prop="active_date">
                <el-date-picker
                  v-trim
                  v-model="formdata.active_date"
                  :unlink-panels="false"
                  type="daterange"
                  size="mini"
                  value-format="yyyy-MM-dd"
                  format="yyyy-MM-dd"
                  style="width: 220px; vertical-align: middle; margin-bottom: 10px"
                  range-separator="-"
                  start-placeholder="开始创建"
                  end-placeholder="结束创建"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="计算模式" prop="calculate_order_freight_type">
                <el-select
                  v-trim
                  v-model="formdata.calculate_order_freight_type"
                  filterable
                  clearable
                  placeholder="请选择始发仓库"
                  style="width: 200px;"
                  class="filter-item">
                  <el-option v-for="item in calculateModeList" :label="item.name" :key="item.value" :value="parseInt(item.value)"/>
                </el-select>
                <el-tooltip placement="bottom-end">
                  <div slot="content">
                    续重区间叠加计费：续重重量各区间叠加计算；<br/>
                    续重区间单独计费：续重重量落在哪个区间使用哪个区间的续重价格计算<br/>
                    例：首重1kg，首重价格1元；续重范围1-3kg，续重价格2；续重3-5kg，<br/>
                    续重价格3。发货重量：4kg<br/>
                    续重区间叠加计费：1+（3-1）*2+（4-3）*3=8<br/>
                    续重区间单独计费：1+（4-1）*3=10<br/>
                  </div>
                  <i class="el-icon-info" style="font-size:20px;"></i>
                </el-tooltip>
              </el-form-item>
            </el-col>
          </el-row>

          <el-row class="topSelectArea">
            <el-col :span="12">
              <el-form-item ref="list_upload_file" label="附件" prop="list_upload_file" >
                <UploadFile
                  id="file_url"
                  :version="2"
                  :files="formdata.list_upload_file"
                  :accepted-files="'.jpg,.gif,.png,.pdf,.doc,.docx'"
                  :max-files="1"
                  :disabled="true"
                  @changeFileList="uopladFile"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="派样单" prop="is_sample_order">
                <el-select
                  v-model="formdata.is_sample_order"
                  style="width: 200px;"
                  class="filter-item"
                  clearable
                  filterable
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in baseInfo.is_sample_order"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>

          </el-row>
          <el-form-item >
            <el-row>
              <el-col :span="2" :offset="22"><el-checkbox v-model="checked" style="margin-left:30px;margin-bottom:10px">起步价</el-checkbox></el-col>
            </el-row>
            <div class="tableStyle">
              <div class="tableTitle">
                <div v-if="type!=='edit'" class="detail text-center bold">目的地</div>
                <div class="d2 text-center bold">首重</div>
                <div class="d3 text-center bold">续重</div>
                <div v-if="checked" key="0" class="d5 text-center bold">起步价 <el-button :disabled="type == 'edit'" class="el-icon-edit" type="text" @click="batchStartingPrice"/></div>
                <div v-if="type!=='edit'" class="d4 text-center bold">操作</div>
              </div>
              <div v-for="(item,index) in formdata.list_basic_rate" :key="index" class="content">
                <div v-if="type!=='edit'" class="detail border" >
                  <el-button @click="editDestination(item,index)">编辑</el-button>
                  <div v-if="item.list_destination&&item.list_destination.length>0">
                    <div v-for="(el,childIndex) in item.list_destination" :key="childIndex" class="destination">
                      <span>{{ el.province }} {{ el.city }}</span><i
                        class="el-icon-close fz-l cp"
                        @click="handleDelDestination(item.list_destination,index,childIndex,el)"></i>
                    </div>
                  </div>
                </div>
                <div class="d2 border" >
                  <el-table :data="item.firstWeight" class="rateDetail">
                    <el-table-column label="重量范围（不含）" align="center">
                      <template slot-scope="scope">
                        <el-form
                          :ref="'keyForm'+scope.$index"
                          :model="scope.row"
                          label-width="0px"
                        >
                          <el-form-item
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                                     {
                                       validator: (rule, value, callback)=>{ checkSatisfyNum(rule, value, callback, scope.$index,item.firstWeight) }, //后面的这几个是传的自定义参数
                                       trigger: 'blur'
                                     }
                            ]"
                            prop="min_weight"
                          >
                            <el-input-number
                              v-trim
                              v-model="scope.row.min_weight"
                              :controls="false"
                              :min="0"
                              :class="[scope.row.tipError==true?'red':'inputNum']"
                            /><span> KG</span>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="含" align="center">
                      <template slot-scope="scope">

                        <el-form
                          :ref="'keyForm'+scope.$index"
                          :model="scope.row"
                          label-width="0px"
                        >
                          <el-form-item
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] } ]"
                            prop="max_weight"
                          >
                            <el-input-number
                              v-trim
                              v-model="scope.row.max_weight"
                              :controls="false"
                              :min="scope.row.min_weight"
                              :class="[scope.row.tipError==true?'red':'inputNum']"/><span> KG</span>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="首重" align="center">
                      <template slot-scope="scope" >
                        <el-form>
                          <el-form-item>
                            <el-input-number
                              v-trim
                              v-model="scope.row.max_weight"
                              :controls="false"
                              :min="0"
                              :class="[scope.row.tipError==true?'red':'inputNum']"
                              disabled/>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="首重价格" align="center">
                      <template slot-scope="scope">
                        <el-form>
                          <el-form-item>
                            <el-input-number
                              v-trim
                              v-model="scope.row.price"
                              :controls="false"
                              :min="0"
                              :class="[scope.row.tipError==true?'red':'inputNum']"/>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column align="center" width="30">
                      <template slot-scope="scope">
                        <span
                          v-if="scope.$index!==0"
                          class="el-icon-remove-outline cp"
                          style="font-size:18px"
                          @click="handleDelfirst(item,scope.row,scope.$index)"></span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button
                    icon="el-icon-circle-plus-outline"
                    style="width:100%;font-size:18px;margin-top: 5px;"
                    @click="handlefirstList(item)"/>
                </div>
                <div class="d3 border">
                  <el-table :data="item.addWeight" class="rateDetail">
                    <el-table-column label="续重范围（不含）" align="center">
                      <template slot-scope="scope">
                        <el-form
                          :ref="'keyForm'+scope.$index"
                          :model="scope.row"
                          label-width="0px"
                        >
                          <el-form-item
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] },
                                     {
                                       validator: (rule, value, callback)=>{ checkSatisfyNum(rule, value, callback, scope.$index,item.addWeight) }, //后面的这几个是传的自定义参数
                                       trigger: 'blur'
                                     }
                            ]"
                            prop="min_weight"
                          >
                            <el-input-number
                              v-trim
                              v-model="scope.row.min_weight"
                              :controls="false"
                              :min="0"
                              :class="[scope.row.tipError==true?'red':'inputNum']"
                            /><span> KG</span>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="含" align="center">
                      <template slot-scope="scope">
                        <el-form
                          :ref="'keyForm'+scope.$index"
                          :model="scope.row"
                          label-width="0px"
                        >
                          <el-form-item
                            :rules="[{ required: true, message: '请输入', trigger: ['blur'] }]"
                            prop="max_weight"
                          >
                            <el-input-number
                              v-trim
                              v-model="scope.row.max_weight"
                              :controls="false"
                              :min="scope.row.min_weight"

                              :class="[scope.row.tipError==true?'red':'inputNum']"
                            /><span> KG</span>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="刻度标准" align="center">
                      <template slot-scope="scope">
                        <el-form>
                          <el-form-item>
                            <el-select v-trim v-model="scope.row.unit" filterable placeholder="刻度标准">
                              <el-option v-for="item in unitList" :key="item.value" :label="item.name" :value="+item.value"/>
                            </el-select>

                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column label="续重价格" align="center">
                      <template slot-scope="scope">
                        <el-form>
                          <el-form-item>
                            <el-input-number
                              v-trim
                              v-model="scope.row.price"
                              :controls="false"
                              :min="0"
                              :class="[scope.row.tipError?'red':'inputNum']"/>
                          </el-form-item>
                        </el-form>
                      </template>
                    </el-table-column>
                    <el-table-column align="center" width="30">
                      <template slot-scope="scope">
                        <span
                          v-if="scope.$index!==0"
                          class="el-icon-remove-outline cp"
                          style="font-size:18px"
                          @click="handleDelAdd(item,scope.row,scope.$index)"></span>
                      </template>
                    </el-table-column>
                  </el-table>
                  <el-button
                    icon="el-icon-circle-plus-outline"
                    style="width:100%;font-size:18px;margin-top: 5px;"
                    @click="handleAddList(item)"/>
                </div>
                <div v-if="checked" class="d5 border" >
                  <el-input-number :controls="false" v-model="item.start_freight" style="width:60px" />
                </div>
                <div v-if="type!=='edit'" class="d4 border" >
                  <el-button v-if="index!==0" @click="handleDelBatch(item,index)">删除</el-button>
                </div>

              </div>
            </div>
            <span v-if="type!=='edit'" class="blue cp mg_10_0" style="display:inline-block" @click="addbasics()">添加目的地</span>
          </el-form-item>

        </el-form>
      </el-col>
    </el-row>
    <!-- 添加目的地 -->
    <el-dialog :visible.sync="dialogProvinceVisible" :close-on-click-modal="false" :append-to-body="true" title="选择目的地" width="500px">
      <el-button type="primary" class="mg_10_0" @click="handleAllCheck">全选</el-button>
      <el-button type="primary" class="mg_10_0" @click="handleInverse">反选</el-button>
      <el-tree
        ref="roleTree"
        :highlight-current="true"
        :load="loadNode"
        :props="props"
        :expand-on-click-node="false"
        show-checkbox
        lazy
        node-key="region_id"
        @check-change="handleCheckChange"/>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogProvinceVisible = false">取消</el-button>
        <el-button :loading="desLoading" type="primary" @click="saveDestination()">保存</el-button>
      </div>
    </el-dialog>
    <!-- 批量添加起步价 -->
    <el-dialog
      :visible.sync="dialogDifactorVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="批量设置起步价"
      width="500px">
      <el-form
        label-position="right"
        label-width="100px"
        class="difactor">
        <el-form-item label="起步价" prop="startingPriceInput">
          <el-input v-trim v-model="startingPriceInput" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDifactorVisible = false">取消</el-button>
        <el-button :loading="saveLoading" type="primary" @click="saveDifactor()">保存</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import UploadFile from '@/components/UploadFile'
import waves from '@/directive/waves' // Waves directive
import Api from '@/api/repertory/settlementParameter'
import { GetBaseDataByCodetype,GetBaseData } from '@/api/common'
import {
  GetShopList,
  GetRegionList
} from '@/api/common'
import {
  GetDraftOakDetailList
} from '@/api/repertory/FreightApprovalTableList'
import {
  GetAllLogisticsCarrierInfo,
  SaveDraftOakLogistics
} from '@/api/repertory/FreightApprovalTableList'
export default {
  name: 'DistributionOrderDetail',
  components: {
    UploadFile

  },
  directives: {
    waves
  },
  props: {

    flag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      formdata: {
        request_type: 2,
        shop_type: 1,
        list_shop: [],
        list_basic_rate: [
          {
            list_destination: [],
            firstWeight: [
              { config_type: 0, min_weight: 0, max_weight: 1, price: undefined, tipError: false }],

            addWeight: [{ config_type: 1, unit: 1, max_weight: undefined, min_weight: undefined, price: undefined, tipError: false }],
            start_freight: ''
          }
        ]
      },
      dialogDifactorVisible: false,
      startingPriceInput: '',
      saveLoading: false,
      warehouseList: [],
      shopList: [],
      logisticList: [],
      calculateModeList: [],
      checked: false,
      type: 'create',
      dialogProvinceVisible: false,
      provinceList: [],
      cityList: [],
      roleChecks: [],
      checkedList: [],
      destinationIndex: undefined, // 当前行下标
      idList: [], // 存储省id列表
      destinationAll: [], // 所有目的地
      props: {
        label: 'region_name',
        isLeaf: 'leaf'
      },
      desLoading: false,
      showStartFreight: 0,
      baseInfo: {},
      unitList: [

      ],
      rules: {
        request_type: [{
          required: true,
          message: '请选择店铺',
          trigger: 'change'
        }],
        warehouse_no: [{
          required: true,
          message: '请选择始发仓库',
          trigger: 'change'
        }],
        calculate_order_freight_type: [{
          required: true,
          message: '请选择计算模式',
          trigger: 'change'
        }],
        logisticsParams: [{
          required: true,
          message: '请选择承运商',
          trigger: 'change'
        }],
        active_date: [{
          required: true,
          message: '请选择生效时间',
          trigger: 'change'
        }],
        list_shop: [
          {
            required: true,
            message: '请选择店铺',
            trigger: 'change'
          }
        ],
        rule_name: [
          {
            required: true,
            message: '请选择规则名称',
            trigger: 'change'
          }
        ],
        list_upload_file: [
          {
            required: true,
            message: '请上传附件',
            trigger: 'change'
          }
        ],
        is_sample_order : [
          {
            required: true,
            message: '是否派简单',
            trigger: 'change'
          }
        ]

      }

    }
  },
  computed: {

  },
  watch: {

  },
  async created() {
    this.dropDownData()
    this.getInfo()
    const {
      id,
      type
    } = this.$route.query
    // await this.getInfo()
    id && type > 1 && (await this.getDetail({
      id,
      offset: 0
    }))
    this.getinfo();
  },
  methods: {
    getinfo() {
      GetBaseData({
        codetypes: "is_sample_order",
      }).then((response) => {
        if (response.data.res_status_code === "0") {
          this.baseInfo = response.data.res_content;
        }else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      });
    },

    /**
     * @description: 动态循环校验
     * @param {type}  values 当前填入的值  index 当前行的索引  data 当前的数据
     * @return {type}
     */
    checkSatisfyNum(rule, values, callback, index, data) {
      if (index === 0) {
        if (values > data[index].max_weight) {
          return callback(new Error('请输入正确的销量'))
        }
      } else {
        if (!(values >= data[index - 1].max_weight)) {
          return callback(new Error('请输入正确的销量'))
        }
      }
    },

    /**
       * @description: 获取详情
       * @param {type}
       * @return {type}
       */
    async getDetail(el) {
      await GetDraftOakDetailList({
        id: el.id,
        offset: 0
      }).then(async response => {
        if (+response.data.res_status_code === 0) {
          // this.formdata = response.data.res_content

          const list = response.data.res_content.info
          console.log(list, 'list')
          this.showStartFreight = 0
          this.checked = false
          list.list_basic_rate.forEach((item) => {
            if (item.start_freight) {
              this.showStartFreight = 1
            }
            item.firstWeight = []
            item.addWeight = []
            item.list_logistics_price_detail.forEach((el) => {
              if (el.config_type === 0) {
                item.firstWeight.push(el)
              } else {
                item.addWeight.push(el)
              }
            })
          })
          setTimeout(() => {
            // 判断是否有起步价
            if (this.showStartFreight === 1) {
              this.checked = true
            } else {
              this.checked = false
            }
          }, 500)

          // 拼接时间
          list.active_date = list.active_date.split('~')
          list.logisticsParams = list.logistics_value
          this.formdata = Object.assign({}, list)
          console.log('this.formdata', JSON.stringify(this.formdata))

          this.$emit('childByValue', this.formdata)
          this.$emit('closeLoading', false) // 关闭详情loading
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 触发结算对象事件
    changeRequestType() {
      if (this.formdata.request_type === 2) {
        this.formdata.shop_type = 1
        this.$set(this.formdata, 'list_shop', [])
        this.$set(this.formdata, 'rule_name', '')
      }
    },
    // 触发修改店铺事件
    changeShopType() {
      if (this.formdata.shop_type === 1) {
        this.formdata.list_shop = []
        this.$set(this.formdata, 'list_shop', [])
      }
    },

    dropDownData() {
      // 始发仓库
      Api.GetWareHouseInfo().then((response) => {
        if (response.data.res_status_code === '0') {
          this.warehouseList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getInfo() {
      await this.handleGetBaseDataByCodetype('CalculateOrderFreightType', 'calculateModeList')
      await this.handleGetBaseDataByCodetype('oak_logistics_unit', 'unitList')
      // 获取省份列表
      await GetRegionList({ parent_id: '1' }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.provinceList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      await GetShopList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.shopList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })

      await GetAllLogisticsCarrierInfo().then(res => {
        if (res.data.res_status_code === '0') {
          this.logisticList = res.data.res_content
          this.logisticList.forEach(el => {
            el.label = el.logistics_name + '(' + el.logistics_type_name + ')'
          })
          console.log(this.logisticList)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then(res => {
        if (res.data.res_status_code === '0') {
          this[obj] = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    changeLogisticsParams() {
      console.log(this.formdata.logisticsParams)
      if (this.formdata.logisticsParams) {
        this.logisticList.forEach(item => {
          if (item.logistics_value === this.formdata.logisticsParams) {
            this.$set(this.formdata, 'logistics_name', item.logistics_name)
            this.$set(this.formdata, 'logistics_type', item.logistics_type_value)
          }
        })
      } else {
        this.$set(this.formdata, 'logistics_name', '')
        this.$set(this.formdata, 'logistics_type', '')
      }
    },
    uopladFile(val) {
      this.$set(this.formdata, 'list_upload_file', val)
      this.$nextTick(() => {
        this.$refs['ruleForm'].clearValidate('list_upload_file')
      })
    },
    // 保存
    submitForm(type) {
      this.$refs['ruleForm'].validate((valid) => {
        if (valid) {
          const formdata = JSON.parse(JSON.stringify(this.formdata))
          /**
           *  is_save_submit：
           *  0 保存  1 保存并提交审核
          */

          formdata.is_save_submit = type
          let flag = true
          if (formdata.active_date && formdata.active_date.length > 0) {
            formdata.active_date_from = formdata.active_date[0]
            formdata.active_date_to = formdata.active_date[1]
          } else {
            formdata.active_date_from = ''
            formdata.active_date_to = ''
          }
          delete formdata.active_date
          formdata.list_basic_rate.forEach((item, i) => {
            item.firstWeight.forEach((a) => {
              if (
                a.min_weight === undefined ||
                a.max_weight === undefined ||
                a.price === undefined
              ) {
                flag = false
              }
            })
            item.addWeight.forEach((b, j) => {
              if (
                b.min_weight === undefined ||
                b.max_weight === undefined ||
                b.price === undefined ||
                b.unit === undefined
              ) {
                flag = false
              }
            })
            item.list_logistics_price_detail = item.addWeight.concat(
              item.firstWeight
            )
            if (item.list_destination && item.list_destination.length > 0) {
              item.list_destination.forEach((el) => {
                delete el.region_id
                delete el.parent_id
              })
              delete item.addWeight
              delete item.firstWeight
            } else {
              flag = false
              return this.$message({
                type: 'error',
                message: '请选择目的地'
              })
            }
          })
          if (flag) {
            +this.flag === 4 ? (formdata.id = -1) : ''
            this.saveRate(formdata)
          } else {
            return this.$message({
              type: 'error',
              message: '请完善费率信息'
            })
          }
        }
      })
    },
    // 保存
    saveRate(formdata) {
      console.log(JSON.stringify(formdata))

      formdata.is_save_submit === 0 && this.$emit('openSubmitSaveLoading', true)
      formdata.is_save_submit === 1 && this.$emit('openSubmitReviewLoading', true)
      SaveDraftOakLogistics(formdata).then((res) => {
        formdata.is_save_submit === 0 && this.$emit('closeSubmitSaveLoading', false)
        formdata.is_save_submit === 1 && this.$emit('closeSubmitReviewLoading', false)
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '保存成功！'
          })
          this.$emit('successCallback')
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 添加目的地
    editDestination(row, index) {
      this.destination = row.list_destination || []
      this.destinationIndex = index
      this.dialogProvinceVisible = true
      this.$nextTick(() => {
        this.$refs.roleTree.setCheckedKeys([])
        this.roleChecks = []
        this.idList = []
      })
    },
    // 删除目的地
    handleDelDestination(row, index, childIndex) {
      console.log(row, index, childIndex)
      row.splice(childIndex, 1)
    },
    // 添加首重
    handlefirstList(item, row, index) {
      item.firstWeight.push({
        config_type: 0,
        min_weight: undefined,
        max_weight: undefined,
        price: undefined,
        tipError: false
      })
    },
    // 删除首重
    handleDelfirst(item, row, index) {
      item.firstWeight.splice(index, 1)
    },
    // 添加续重
    handleAddList(item, row, index) {
      item.addWeight.push({
        config_type: 1,
        unit: 1,
        max_weight: undefined,
        min_weight: undefined,
        price: undefined,
        tipError: false
      })
    },
    // 删除续重
    handleDelAdd(item, row, index) {
      item.addWeight.splice(index, 1)
    },
    // 添加费率
    addbasics() {
      this.formdata.list_basic_rate.push({
        list_destination: [],
        firstWeight: [
          {
            config_type: 0,
            min_weight: 0,
            max_weight: 1,
            price: undefined,
            tipError: false
          }
        ],
        addWeight: [
          {
            config_type: 1,
            unit: 1,
            max_weight: undefined,
            min_weight: undefined,
            price: undefined,
            tipError: false
          }
        ]

      })
    },
    // 展开市
    loadNode(node, resolve) {
      if (node.level === 0) {
        return resolve(this.provinceList)
      }
      if (node.level === 1) {
        GetRegionList({ parent_id: node.data.region_id }).then((res) => {
          if (res.data.res_status_code === '0') {
            this.cityList = res.data.res_content
            this.cityList.forEach((item) => {
              item.leaf = true
            })
            resolve(this.cityList)
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
      if (node.level > 1) return resolve([])
    },
    // 选中事件
    handleCheckChange() {
      this.roleChecks = this.$refs.roleTree.getCheckedNodes()
    },
    // 全选
    handleAllCheck() {
      this.$refs.roleTree.setCheckedNodes(this.provinceList)
    },
    // 反选
    handleInverse() {
      const list = []
      this.roleChecks = []
      const checkedNodes = this.$refs.roleTree.getCheckedNodes()
      this.checkedList = []
      // 存储选中省份id
      checkedNodes.forEach(element => {
        if (element.parent_id == 1) {
          this.checkedList.push(element.region_id)
        }
      })
      // 遍历未选中Array
      this.provinceList.forEach(row => {
        if (this.checkedList.indexOf(row.region_id) < 0) {
          list.push(row)
        }
      })
      this.$refs.roleTree.setCheckedNodes(list)
      this.roleChecks = this.$refs.roleTree.getCheckedNodes()
    },
    // 保存目的地
    saveDestination() {
      if (this.roleChecks.length > 0) {
        let destinationList = []
        let list = []
        const idNew = []
        const newCityList = []
        const newProvince = []
        const provinces = this.filterProvince(this.roleChecks)
        const cityList = this.filterCity(this.roleChecks)
        destinationList = this.destination.concat(provinces, cityList)// 合并当前行已选中目的地
        // 去重当前行省和市
        destinationList.forEach((item, index) => {
          if (item.parent_id == 1) {
            idNew.push(item.region_id)
            newProvince.push({
              province: item.province,
              city: '',
              region_id: item.region_id,
              parent_id: item.parent_id
            })
          }
        })
        destinationList.forEach((item) => {
          if (item.parent_id !== 1 && idNew.indexOf(item.parent_id) < 0) {
            this.provinceList.forEach((el) => {
              if (item.parent_id == el.region_id) {
                newCityList.push({
                  province: el.region_name,
                  city: item.city,
                  parent_id: item.parent_id
                })
              }
            })
          }
        })
        list = newProvince.concat(newCityList)
        // 去重当前行相同省 保留相同省下的市
        list = list.filter((item, index, self) => index === self.findIndex(
          (t) => t.province === item.province && t.city === item.city)
        )
        // 存储去重的当前行目的地
        this.formdata.list_basic_rate.forEach((item, index) => {
          if (index == this.destinationIndex) {
            list.forEach(element => {
              if (this.destinationAll.indexOf(element.province + element.city) < 0) {
                this.destinationAll.push(element.province + element.city)
                item.list_destination.push(element)
              }
            })
          }
        })
        this.dialogProvinceVisible = false
      } else {
        this.$message({
          type: 'error',
          message: '请选择要保存的目的地'
        })
      }
    },
    // 保存省列表
    filterProvince(arr) {
      const provinces = []
      arr.forEach((item, index) => {
        if (item.parent_id == 1) {
          this.idList.push(item.region_id)
          provinces.push({
            province: item.region_name,
            city: '',
            region_id: item.region_id,
            parent_id: item.parent_id
          })
        }
      })
      return provinces
    },
    // 保存不相同省的市
    filterCity(arr) {
      const cityList = []
      arr.forEach((item) => {
        if (item.parent_id !== 1 && this.idList.indexOf(item.parent_id) < 0) {
          this.provinceList.forEach((el) => {
            if (item.parent_id == el.region_id) {
              cityList.push({
                province: el.region_name,
                city: item.region_name,
                parent_id: item.parent_id
              })
            }
          })
        }
      })
      return cityList
    },
    // 删除费率
    handleDelBatch(item, index) {
      this.formdata.list_basic_rate.splice(index, 1)
    },
    // 批量设置起步价
    batchStartingPrice() {
      this.dialogDifactorVisible = true
    },
    saveDifactor() {
      const data = Object.assign([], this.formdata.list_basic_rate)
      this.$nextTick(() => {
        data.forEach((item, index) => {
          item.start_freight = this.startingPriceInput
          this.dialogDifactorVisible = false
        })
      })
      this.formdata.list_basic_rate = data
    }
  }
}

</script>

<style lang="scss" scoped>
.elFormitem{
  display: flex;
}
.tab-main {
  height: calc(100vh - 94px);
  width: 100%;
  position: relative;
  overflow: hidden;
  margin: 0 !important;
}
.app-tab-container {
  padding: 0;
  position: absolute;
  height: 100%;
  width: 100%;
}
/deep/.rateDetail .el-input-group__append {
  padding: 0 5px;
}
/deep/ .rateDetail th,
/deep/.rateDetail td {
  border: 0;
}
.tableTitle,
.content {
  display: flex;
}
.detail {
  flex: 1;
}
.d2,
.d3 {
  flex: 3;
  text-align: center;
}
.d4 {
  width: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
}

/deep/.tableStyle {
  height: 350px;
  overflow: auto;
  border: 1px solid #e0e0e0;
  .cell {
    padding: 0;
  }
}
.tableTitle .bold,
.content .border {
  border-bottom: 1px solid #e0e0e0;
  border-right: 1px solid #e0e0e0;
  padding: 10px;
}
.tableTitle .bold {
  background-color: #dcdfe6;
}
.destination {
  background: #f5f5f5;
  display: inline-block;
  height: 16px;
  line-height: 16px;
  margin: 5px 0 5px 5px;
}
/deep/.red,
/deep/.inputNum {
  width: 80px;
  .el-input__inner {
    text-align: left;
  }
}
/deep/.red .el-input__inner {
  border: 1px solid #ff3333;
}
/deep/ .flex_form{
  display: flex;

}
// /deep/ .rateDetail .el-form-item--mini.el-form-item{
//   margin-bottom:15px
// }
</style>
