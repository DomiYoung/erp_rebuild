<template>
  <div class="fx-orderlist-wrapper" style="padding-bottom: 50px">
    <el-divider content-position="left">赔付信息</el-divider>
    <el-form ref="form" :model="form" :rules="rules" class="form" label-position="right">
      <div class="row_3">
        <div>
          <el-form-item label="赔付单号" prop="compensation_no" label-width="80px">
            <el-input v-trim v-model="form.compensation_no" disabled style="width: 300px" />
          </el-form-item>
        </div>
        <div>
          <el-form-item label="源单号" prop="src_no" label-width="80px">
            <div v-if="show_src_no">
              <el-input v-trim :disabled="src_no_disabled" v-model="form.src_no" style="width: 270px" placeholder="物流单号" @focus="handleFocusSrcNo()" @blur="handleSearchOrder()" @keyup.enter.native="handleSearchOrder()" />
              <el-button style="padding: 6px 6px" icon="el-icon-more" @click="handleChooseOrder('SourceOrder')" />
            </div>
            <div v-else>
              <el-input v-trim v-model="form.src_no" disabled style="width: 300px" />
            </div>
          </el-form-item>
        </div>
        <div>
          <el-form-item label="JY单号" prop="trade_no" label-width="80px">
            <el-input v-trim v-model="form.trade_no" disabled style="width: 300px" />
          </el-form-item>
        </div>
      </div>
      <div class="row_3">
        <div>
          <el-form-item label="店铺" prop="shop_name" label-width="80px">
            <el-input v-trim v-model="form.shop_name" disabled style="width: 300px" />
          </el-form-item>
        </div>
        <div>
          <el-form-item label="发货仓库" prop="warehouse_name" label-width="80px">
            <el-input v-trim v-model="form.warehouse_name" disabled style="width: 300px" />
          </el-form-item>
        </div>
        <div>
          <el-form-item label="发货物流" prop="delivery_logistics" label-width="80px">
            <el-input v-trim v-model="form.delivery_logistics" disabled style="width: 300px" />
          </el-form-item>
        </div>
      </div>
      <div class="row_3">
        <div>
          <el-form-item label="赔付日期" prop="compensation_date" label-width="80px">
            <el-input v-trim v-model="form.compensation_date" disabled style="width: 300px" />
          </el-form-item>
        </div>
        <div>
          <el-form-item label="赔付方式" prop="compensation_method" label-width="80px">
            <el-select v-trim v-model="form.compensation_method" placeholder="赔付方式" disabled style="width: 300px">
              <el-option v-for="item in TrackingWayArr" :key="item.value" :label="item.name" :value="parseInt(item.value)" />
            </el-select>
          </el-form-item>
        </div>
        <div ></div>
      </div>
      <div class="row_3">
        <div>
          <el-form-item label="售后类型" prop="aftersales_type" label-width="80px">
            <el-select v-trim v-model="form.aftersales_type" :disabled="!show_src_no" placeholder="售后类型" style="width: 300px">
              <el-option v-for="item in TrackingAfterTypeArr" :key="item.value" :label="item.name" :value="parseInt(item.value)" />
            </el-select>
          </el-form-item>
        </div>
        <div>
          <el-form-item
            :rules="amount_required == true ? rules.actual_compensation_amount : [{ required: false }]"
            label="赔付金额"
            prop="actual_compensation_amount"
            label-width="80px"
          >
            <el-input
              v-trim
              ref="actual_compensation_amount"
              :disabled="!show_src_no"
              v-model="form.actual_compensation_amount"
              oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
              style="width: 300px"
              @focus="handleFocus()"
            />
          </el-form-item>
        </div>
        <div ></div>
      </div>
      <div>
        <el-form-item label="附件" label-width="80px">
          <UploadFile
            id="file_url"
            :version="2"
            :files="file_list"
            :accepted-files="'.jpg,.gif,.png,.pdf,.doc,.docx'"
            :max-files="5"
            :disabled="true"
            :is-allow="show_src_no"
            @changeFileList="uploadFile"
          />
        </el-form-item>
      </div>
      <el-form-item label="备注" prop="remark" label-width="80px">
        <el-input v-trim v-model="form.remark" :disabled="!show_src_no" type="textarea" />
      </el-form-item>
    </el-form>
    <el-divider content-position="left">
      商品信息
      <el-button v-waves v-if="show_src_no" size="mini" type="danger" style="margin-left: 50px" @click="handleInitialize()">初始化</el-button>
    </el-divider>
    <!-- 这是编辑的表格 -->
    <el-table
      v-if="show_src_no"
      :data="tableData"
      :max-height="500"
      :summary-method="getSummaries"
      style="width: 90%; margin-left: 50px"
      border
      show-summary
      @cell-click="celledit"
    >
      <el-table-column label="操作" width="50" align="center">
        <template slot-scope="scope">
          <el-button v-if="tableData.length !== 1" type="text" size="large" icon="el-icon-delete" @click.native.prevent="handleDelete(scope.$index, scope.row)" />
        </template>
      </el-table-column>
      <el-table-column label="商品编码" align="left" prop="wdt_spec_no" width="180" >
        <template slot-scope="scope">
          {{ scope.row.wdt_spec_no.value }}
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" prop="goods_name" width="400">
        <template slot-scope="scope">
          {{ scope.row.goods_name.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader1" label="售后数量" align="right" prop="after_sales_num" width="90">
        <template slot-scope="scope">
          <el-input
            v-trim
            v-if="scope.row.after_sales_num.edit"
            ref="after_sales_num"
            v-model="scope.row.after_sales_num.value"
            oninput="value=value.replace(/\D/g,'')"
            @blur="handleBlur(scope.row, scope.row.after_sales_num.value, 'after_sales_num')"
            @keyup.enter.native="handleBlur(scope.row, scope.row.after_sales_num.value, 'after_sales_num')"
          />
          <span v-else>{{ scope.row.after_sales_num.value }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader4" label="单价" prop="goods_pirce" align="right" width="70">
        <template slot-scope="scope">
          {{ scope.row.goods_pirce.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader5" label="总额" prop="goods_total_sales" align="right" width="70">
        <template slot-scope="scope">
          {{ scope.row.goods_total_sales.value }}
          <!-- {{ scope.row.after_sales_num.value * scope.row.goods_pirce.value }} -->
        </template>
      </el-table-column>
      <el-table-column label="实际运费" prop="actual_freight" align="right" width="80">
        <template slot-scope="scope">
          {{ scope.row.actual_freight.value }}
        </template>
      </el-table-column>
      <el-table-column label="税费" prop="taxation" align="right" width="60">
        <template slot-scope="scope">
          {{ scope.row.taxation.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader2" label="赔付总额" prop="compensation_total_amount" align="right" width="90">
        <template slot-scope="scope">
          <el-input
            v-trim
            v-if="scope.row.compensation_total_amount.edit"
            ref="compensation_total_amount"
            v-model="scope.row.compensation_total_amount.value"
            oninput="value=value.replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.').replace('.', '$#$').replace(/\./g, '').replace('$#$', '.').replace(/^(\-)*(\d+)\.(\d\d).*$/, '$1$2.$3').replace(/^\./g, '')"
            @blur="handleBlur(scope.row, scope.row.compensation_total_amount.value, 'compensation_total_amount')"
            @keyup.enter.native="handleBlur(scope.row, scope.row.compensation_total_amount.value, 'compensation_total_amount')"
          />
          <span v-else>{{ scope.row.compensation_total_amount.value }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader3" label="备注" prop="remark" align="left">
        <template slot-scope="scope">
          <el-input
            v-trim
            v-if="scope.row.remark.edit"
            ref="remark"
            v-model="scope.row.remark.value"
            @blur="handleBlur(scope.row, scope.row.remark.value, 'remark')"
            @keyup.enter.native="handleBlur(scope.row, scope.row.remark.value, 'remark')"
          />
          <span v-else>{{ scope.row.remark.value }}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 这是查看的表格 -->
    <!-- @cell-click="celledit" -->
    <el-table v-else :data="tableData" :max-height="500" :summary-method="getSummaries" style="width: 90%; margin-left: 50px" border show-summary>
      <el-table-column label="操作" width="50" align="center">
        <template slot-scope="scope">
          {{ scope.$index + 1 }}
        </template>
      </el-table-column>
      <el-table-column label="商品编码" align="left" prop="wdt_spec_no" width="180" >
        <template slot-scope="scope">
          {{ scope.row.wdt_spec_no.value }}
        </template>
      </el-table-column>
      <el-table-column label="商品名称" align="left" prop="goods_name" width="400">
        <template slot-scope="scope">
          {{ scope.row.goods_name.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader1" label="售后数量" align="right" prop="after_sales_num" width="90">
        <template slot-scope="scope">
          <span>{{ scope.row.after_sales_num.value }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader4" label="单价" prop="goods_pirce" align="right" width="60">
        <template slot-scope="scope">
          {{ scope.row.goods_pirce.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader5" label="总额" prop="goods_total_sales" align="right" width="60">
        <template slot-scope="scope">
          {{ scope.row.goods_total_sales.value }}
        </template>
      </el-table-column>
      <el-table-column label="实际运费" prop="actual_freight" align="right" width="70">
        <template slot-scope="scope">
          {{ scope.row.actual_freight.value }}
        </template>
      </el-table-column>
      <el-table-column label="税费" prop="taxation" align="right" width="60">
        <template slot-scope="scope">
          {{ scope.row.taxation.value }}
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader2" label="赔付总额" prop="compensation_total_amount" align="right" width="90">
        <template slot-scope="scope">
          <span>{{ scope.row.compensation_total_amount.value }}</span>
        </template>
      </el-table-column>
      <el-table-column :render-header="renderHeader3" label="备注" prop="remark" align="left">
        <template slot-scope="scope">
          <span>{{ scope.row.remark.value }}</span>
        </template>
      </el-table-column>
    </el-table>
    <!-- 添加信息动态组件 -->
    <component :is="url" @rowsArr="rowsArr" />
  </div>
</template>

<script>
import waves from '@/directive/waves' // Waves directive
import UploadFile from '@/components/UploadFile'
import numberPrecision from 'number-precision'
// import { deepClone } from '@/utils/index'
import { GetBaseDataByCodetype } from '@/api/common'
import {
  GetCompensationTrackingTradesList, // 赔付追踪查询订单信息
  // InitializeGoodsInfo, // 初始化商品信息
  SaveGoods // 保存信息
} from '@/api/compensation/CompensationTrack'
// import index from '../../system/minimap'
export default {
  name: 'AddCompensationTrackDetail',
  components: {
    // 组件的引用
    UploadFile
  },
  directives: {
    waves
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      form: {

      },
      payTypeList: [],
      file_list: [],
      TrackingAfterTypeArr: [],
      TrackingWayArr: [],
      rowStyle: { height: '40px' },
      tableData: [],
      url: '',
      // 在更新的时候要传给后台的值
      id: null,

      amount_required: false,
      show_src_no: true,
      src_no_disabled: false,
      // 如果第一次进来赔付总额是null,却显示了 0，默认修改 trigger_flag 为false
      trigger_flag: true,
      saveLoading: true,
      // initTableData: [],
      // 在详情和编辑的时候默认第一次不参与计算
      firstNocalculation: true,
      // 增加一个删除商品数据计算运费的布尔值
      isCalculateFreight: false,
      isNullTotal: true,
      // 销售总额数据监听字段
      saleTotle: '',
      // 总运费
      freightTotle: '',
      trackAfterWarehouseList: [],
      // flag: 0,
      rules: {
        actual_compensation_amount: [
          {
            pattern: /^(\d{0,6})(\.(\d{0,2}))?$/g,
            message: '请输入正确的订单金额',
            trigger: 'change'
          },
          { required: true, message: '赔付金额不能为空', trigger: 'blur' }
        ],
        aftersales_type: [
          { required: true, message: '售后类型不能为空', trigger: 'blur' }
        ],
        trade_no: [
          // { required: true, message: 'JY单号不能为空', trigger: 'change' }
        ],
        shop_name: [
          { required: true, message: '店铺不能为空', trigger: 'change' }
        ],
        warehouse_name: [
          { required: true, message: '发货仓库不能为空', trigger: 'change' }
        ],
        delivery_logistics: [
          { required: true, message: '发货物流不能为空', trigger: 'change' }
        ],
        // compensation_date: [{ required: true, message: '赔付日期不能为空', trigger: 'change' }],
        compensation_method: [
          { required: true, message: '赔付方式不能为空', trigger: 'change' }
        ]
      }
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化平台变化

    'form.aftersales_type': {
      handler: function(newVal, oldVal) {
        if (newVal === 4 || newVal === 3) {
          this.amount_required = true
        } else if (this.form.shop_no === '076' && this.form.warehouse_no !== '117') {
          // 店铺是公司内部下单的且发货仓非商丘，赔付金额必填
          this.amount_required = true
        } else {
          this.amount_required = false
        }
        // 商丘仓的异常退回 非必填
        if (this.form.warehouse_no === '117' && newVal === 3) {
          this.amount_required = false
        }
      },
      deep: true
    },

    /**
     *  监听发货仓库全部
     *  商丘仓(117)才有异常退回
     *  义乌仓和无锡仓没有异常退回（2327，009，G009）
     *  其他仓库都是其他
     */
    // 'form.warehouse_no': {
    //   handler: function(newVal, oldVal) {
    //     console.log(newVal)
    //     if (newVal === '117' && newVal) {
    //       this.TrackingAfterTypeArr = []
    //       this.handleGetBaseDataByCodetype('CompensationTrackingAfterType', 'TrackingAfterTypeArr')
    //     } else if (newVal === '2327' || newVal === '009' || newVal === 'G009') {
    //       this.TrackingAfterTypeArr = []
    //       this.handleGetBaseDataByCodetype('CompensationTrackingAfterType', 'TrackingAfterTypeArr')
    //       setTimeout(() => {
    //         this.TrackingAfterTypeArr.forEach((item, index) => {
    //           if (item.name === '异常退回') {
    //             this.TrackingAfterTypeArr.splice(index, 1)
    //           }
    //         })
    //       }, 500)
    //     } else {
    //       this.TrackingAfterTypeArr = []
    //       // 除了商丘，义务和无锡仓，只有其他
    //       this.TrackingAfterTypeArr = [{ id: 0, name: '其它', value: '4' }]
    //     }
    //   },
    //   deep: true
    // },

    /**
     *  2022/03/02 重新修改
     *  监听发货仓库全部
     *  (117(商丘仓),2327，009，G009) 有(1.破损2.丢件3.异常退回4.其他)四种类型
     *
     *   2022/04/18 新增184 （广州麦歌仓）
     *  (117,2327，009，G009，184) 有(1.破损2.丢件3.异常退回4.其他)四种类型
     *
     *  2022/05/24 新增  0371_JINJIA (郑州自贸达一般贸易)
     *  (117,2327，009，G009，184,0371_JINJIA)有(1.破损2.丢件3.异常退回4.其他)四种类型
     *
     *  其他仓库就只有 `其他` 这一种售后类型
     *
     *  2022/08/09 和朱明杰一起把仓库类型的下拉改成base表配置后端获取
     */

    'form.warehouse_no': {
      handler: async function(newVal, oldVal) {
        if (newVal) {
          // if (newVal === '117' || newVal === '2327' || newVal === '184' || newVal === '009' || newVal === 'G009' || newVal === '0371_JINJIA') {
          this.TrackingAfterTypeArr = []
          if (this.trackAfterWarehouseList.length === 0) {
            await this.handleAfterWarehouse()
          }
          if (this.trackAfterWarehouseList.indexOf(newVal) > -1) {
            this.handleGetBaseDataByCodetype('CompensationTrackingAfterType', 'TrackingAfterTypeArr')
          } else {
            this.TrackingAfterTypeArr = [{ id: 0, name: '其它', value: '4' }]
          }
        }
      },
      deep: true
    },

    // 监听商品条数，根据销售总额分摊运费
    'tableData.length': {
      handler: function(newVal, oldVal) {
        // 是否计算运费,运费总计是null的话不参与计算
        if (this.isCalculateFreight && this.isNullTotal) {
          let sum = 0
          let sum2 = 0
          this.tableData.forEach((item) => {
            sum = sum + item.goods_total_sales.value
          })
          if (sum === 0) {
            // 如果销售总额为0，运费平摊到每条商品上
            var lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.actual_freight.value =
                Math.floor(
                  (Number(this.freightTotle) / Number(this.tableData.length)) *
                  100
                ) / 100
              item.actual_freight.value = numberPrecision.strip(
                item.actual_freight.value
              )
              sum2 = numberPrecision.plus(sum2, item.actual_freight.value)
              lastIndex = index
            })
            var diff = numberPrecision.minus(Number(this.freightTotle), sum2)
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].actual_freight.value =
                this.tableData[lastIndex].actual_freight.value + diff
              this.tableData[lastIndex].actual_freight.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].actual_freight.value
                )
            }
          } else {
            // 根据销售总额分摊
            let lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.actual_freight.value =
                Math.floor(
                  Number(this.freightTotle) *
                  (item.goods_total_sales.value / sum) *
                  100
                ) / 100
              item.actual_freight.value = numberPrecision.strip(
                item.actual_freight.value
              )
              sum2 = numberPrecision.plus(sum2, item.actual_freight.value)
              lastIndex = index
            })
            const diff = numberPrecision.minus(Number(this.freightTotle), sum2)
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].actual_freight.value =
                this.tableData[lastIndex].actual_freight.value + diff
              this.tableData[lastIndex].actual_freight.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].actual_freight.value
                )
            }
          }
          // 每次计算结束之后默认把可以计算运费关山，只有点击删除按钮的时候可以
          this.isCalculateFreight = false
        }
      },
      deep: true
    },

    // 监听销售总额的变化，自动更改赔付金额
    saleTotle: {
      handler: function(newVal, oldVal) {
        /**
         *  firstNocalculation 在第一次查看详情和第一次查询编辑的时候是不参与计算的
         */
        if (
          this.trigger_flag === true &&
          this.form.src_no &&
          this.form.actual_compensation_amount !== undefined &&
          this.firstNocalculation
        ) {
          let sum = 0
          let sum2 = 0
          this.tableData.forEach((item) => {
            sum = sum + item.goods_total_sales.value
          })

          if (sum === 0) {
            // 如果销售总额为0 就平均分配赔付金额，尾差放到最后一位
            var lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.compensation_total_amount.value =
                Math.floor(
                  (Number(this.form.actual_compensation_amount) /
                    Number(this.tableData.length)) *
                  100
                ) / 100
              item.compensation_total_amount.value = numberPrecision.strip(
                item.compensation_total_amount.value
              )
              sum2 = numberPrecision.plus(
                sum2,
                item.compensation_total_amount.value
              )
              lastIndex = index
            })
            var diff = numberPrecision.minus(
              Number(this.form.actual_compensation_amount),
              sum2
            )
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].compensation_total_amount.value =
                this.tableData[lastIndex].compensation_total_amount.value +
                diff
              this.tableData[lastIndex].compensation_total_amount.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].compensation_total_amount.value
                )
            }
          } else {
            let lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.compensation_total_amount.value =
                Math.floor(
                  Number(this.form.actual_compensation_amount) *
                  (item.goods_total_sales.value / sum) *
                  100
                ) / 100
              item.compensation_total_amount.value = numberPrecision.strip(
                item.compensation_total_amount.value
              )
              sum2 = numberPrecision.plus(
                sum2,
                item.compensation_total_amount.value
              )
              if (item.compensation_total_amount.value > 0) {
                lastIndex = index
              }
            })
            const diff = numberPrecision.minus(
              Number(this.form.actual_compensation_amount),
              sum2
            )
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].compensation_total_amount.value =
                this.tableData[lastIndex].compensation_total_amount.value +
                diff
              this.tableData[lastIndex].compensation_total_amount.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].compensation_total_amount.value
                )
            }
          }
        }
      },
      deep: true
    },

    'form.actual_compensation_amount': {
      handler: function(newVal, oldVal) {
        /**
         *  firstNocalculation 在第一次查看详情和第一次查询编辑的时候是不参与计算的
         */
        if (
          this.trigger_flag === true &&
          this.form.src_no &&
          newVal !== undefined &&
          this.firstNocalculation
        ) {
          let sum = 0
          let sum2 = 0
          this.tableData.forEach((item) => {
            sum = sum + item.goods_total_sales.value
          })

          if (sum === 0) {
            // 如果销售总额为0 就平均分配，尾差放到最后一位
            var lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.compensation_total_amount.value =
                Math.floor(
                  (Number(newVal) / Number(this.tableData.length)) * 100
                ) / 100
              item.compensation_total_amount.value = numberPrecision.strip(
                item.compensation_total_amount.value
              )
              sum2 = numberPrecision.plus(
                sum2,
                item.compensation_total_amount.value
              )
              lastIndex = index
            })
            var diff = numberPrecision.minus(Number(newVal), sum2)
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].compensation_total_amount.value =
                this.tableData[lastIndex].compensation_total_amount.value +
                diff
              this.tableData[lastIndex].compensation_total_amount.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].compensation_total_amount.value
                )
            }
          } else {
            let lastIndex = -1
            this.tableData.forEach((item, index) => {
              item.compensation_total_amount.value =
                Math.floor(
                  Number(newVal) * (item.goods_total_sales.value / sum) * 100
                ) / 100
              item.compensation_total_amount.value = numberPrecision.strip(
                item.compensation_total_amount.value
              )
              sum2 = numberPrecision.plus(
                sum2,
                item.compensation_total_amount.value
              )
              if (item.compensation_total_amount.value > 0) {
                lastIndex = index
              }
            })
            const diff = numberPrecision.minus(Number(newVal), sum2)
            if (lastIndex >= 0 && diff > 0) {
              this.tableData[lastIndex].compensation_total_amount.value =
                this.tableData[lastIndex].compensation_total_amount.value +
                diff
              this.tableData[lastIndex].compensation_total_amount.value =
                numberPrecision.strip(
                  this.tableData[lastIndex].compensation_total_amount.value
                )
            }
          }
        }
      },
      deep: true
    }
  },
  created() {
    // 实例被创建之后时干些事情
  },
  mounted() {
    // 页面进入时加载内容时干些事情
    this.form = {}
    this.tableData = []
    this.file_list = []
    this.getInfo()
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  activated() {
    // 在点击创建客户赔付订单的时候才清空form表单中的数据

    this.$nextTick(() => {
      this.$refs['form'].clearValidate()
    })
  }, // 如果页面有keep-alive缓存功能，这个函数会触发
  methods: {
    // 方法
    // 创建赔付信息
    submitApply() {
      this.$refs['form'].validate((valid) => {
        if (valid) {
          this.$emit('update:saveLoading', true)
          // 处理商品信息数据
          this.deal_table = []
          this.tableData.forEach((item) => {
            const keyVal = {}
            for (const key in item) {
              item[key].edit = false
              keyVal[key] = item[key].value
            }
            this.deal_table.push(keyVal)
          })

          this.$set(this.form, 'detail_list', this.deal_table)
          this.$set(this.form, 'file_list', this.file_list)
          if (this.form.actual_compensation_amount) {
            this.form.actual_compensation_amount = Number(this.form.actual_compensation_amount)
          } else {
            this.form.actual_compensation_amount = null
          }
          SaveGoods(this.form).then((res) => {
            if (res.data.res_status_code === '0') {
              this.$store.dispatch('delView', this.$route)
              this.$router.push({
                path: 'compensationTrack',
                query: {
                  t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
                  // backUrl: 'compensationTrack'
                }
              })
              this.form = {}
              this.tableData = []
              this.file_list = []
              this.$emit('update:saveLoading', false)
              this.$message.success('保存成功')
            } else {
              this.$message.error(res.data.res_message)
              this.$emit('update:saveLoading', false)
            }
          })
        } else {
          console.log('error submit!!')
          return false
        }
      })
    },

    async getInfo() {
      await this.handleAfterWarehouse()
      // 售后类型
      await this.handleGetBaseDataByCodetype(
        'CompensationTrackingAfterType',
        'TrackingAfterTypeArr'
      )

      //  赔付方式
      await this.handleGetBaseDataByCodetype(
        'CompensationTrackingWay',
        'TrackingWayArr'
      )
    },
    async handleGetBaseDataByCodetype(codetype, obj) {
      await GetBaseDataByCodetype({ codetype }).then((res) => {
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
    // 通过后端获取仓库下拉数据源

    async handleAfterWarehouse() {
      await GetBaseDataByCodetype({ codetype: 'CompensationTrackingAfterWarehouse' }).then((res) => {
        if (res.data.res_status_code === '0') {
          const resData = res.data.res_content
          this.trackAfterWarehouseList = resData.map(item => item.value)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleFocusSrcNo() {
      this.trigger_flag = false
    },
    // 源单号鼠标失焦调用接口查询信息
    handleSearchOrder() {
      if (!this.form.src_no) {
        this.trigger_flag = false
        setTimeout(() => {
          this.form = {}
          this.tableData = []
          this.file_list = []
          this.$nextTick(() => {
            this.$refs['form'].clearValidate()
          })
          return false
        }, 50)
      }
      const params = {
        page_size: 50,
        page_no: 1,
        src_tids: '',
        trade_no: '',
        src_no: this.form.src_no,
        logistics_no: '',
        receiver_mobile: '',
        flag: 0,
        //  0正常查询 1初始化查询
        query_type: 0
      }
      GetCompensationTrackingTradesList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          if (res.data.res_content.data_list.length !== 0) {
            this.$set(this.form, 'actual_compensation_amount', '')
            this.form = res.data.res_content.data_list[0]

            // this.form.src_no = res.data.res_content.data_list[0].src_no
            let trade_no_arr = []
            let shop_name_arr = []
            let shop_no_arr = []
            res.data.res_content.data_list.forEach((item) => {
              if (item.trade_no) {
                trade_no_arr.push(item.trade_no)
              }
              if (item.shop_name) {
                shop_name_arr.push(item.shop_name)
              }
              if (item.shop_no) {
                shop_no_arr.push(item.shop_no)
              }
            })
            // 店铺号去重
            trade_no_arr = Array.from(new Set(trade_no_arr))
            shop_name_arr = Array.from(new Set(shop_name_arr))
            shop_no_arr = Array.from(new Set(shop_no_arr))
            this.form.trade_no = trade_no_arr.join(',')
            this.form.shop_name = shop_name_arr.join(',')
            this.form.shop_no = shop_no_arr.join(',')
            this.form.aftersales_type = null
            const detail_list_arr = []
            res.data.res_content.data_list.forEach((pItem) => {
              pItem.detail_list.forEach((item) => {
                detail_list_arr.push(item)
              })
            })
            detail_list_arr.forEach(item => {
              item.ctual_quantity = item.after_sales_num
            })
            this.tableData = detail_list_arr
            this.tableData.forEach((item) => {
              for (const key in item) {
                item[key] = {
                  value: item[key],
                  edit: false
                }
              }
            })
            // this.initTableData = deepClone(this.tableData)
            this.freightTotle = 0
            this.tableData.forEach((item) => {
              if (item.actual_freight.value !== null) {
                this.freightTotle = numberPrecision.strip(
                  this.freightTotle + item.actual_freight.value
                )
              }
            })
          } else {
            this.trigger_flag = false
            this.form = {}
            this.tableData = []
            this.file_list = []
            this.$nextTick(() => {
              this.$refs['form'].clearValidate()
            })
          }
        } else {
          this.$message.error(res.data.res_message)
          this.trigger_flag = false
          this.form = {}
          this.tableData = []
          this.file_list = []
          this.$nextTick(() => {
            this.$refs['form'].clearValidate()
          })
        }
      })
    },

    // 初始化商品信息
    handleInitialize() {
      this.trigger_flag = false
      this.$set(this.form, 'actual_compensation_amount', '')
      // 重新调用一次
      // this.tableData = deepClone(this.initTableData)
      const params = {
        page_size: 50,
        page_no: 1,
        src_tids: '',
        trade_no: '',
        src_no: this.form.src_no,
        logistics_no: '',
        receiver_mobile: '',
        flag: 0,
        //  0正常查询 1初始化查询
        query_type: 1
      }
      GetCompensationTrackingTradesList(params).then((res) => {
        if (res.data.res_status_code === '0') {
          if (res.data.res_content.data_list.length !== 0) {
            const detail_list_arr = []
            res.data.res_content.data_list.forEach((pItem) => {
              pItem.detail_list.forEach((item) => {
                detail_list_arr.push(item)
              })
            })
            detail_list_arr.forEach(item => {
              item.ctual_quantity = item.after_sales_num
            })
            this.tableData = detail_list_arr
            this.tableData.forEach((item) => {
              for (const key in item) {
                item[key] = {
                  value: item[key],
                  edit: false
                }
              }
            })
            // this.initTableData = deepClone(this.tableData)
            this.freightTotle = 0
            this.tableData.forEach((item) => {
              if (item.actual_freight.value !== null) {
                this.freightTotle = numberPrecision.strip(
                  this.freightTotle + item.actual_freight.value
                )
              }
            })
          }
        }
      })
    },

    // 上传附件
    uploadFile(val) {
      this.file_list = val
      console.log(this.file_list)
    },
    // 删除表格数据
    handleDelete(index, row) {
      // this.firstNocalculation = true
      this.isCalculateFreight = true
      this.tableData.splice(index, 1)
    },
    // 选择源单号
    handleChooseOrder(url) {
      this.url = (resolve) => require([`./${url}.vue`], resolve)
    },
    // 源单号传过来的数据
    rowsArr(val) {
      this.$set(this.form, 'actual_compensation_amount', '')
      this.$set(this.form, 'src_no', '')
      this.form = val[0]
      this.form.aftersales_type = null // 售后类型置为空
      // this.form.src_no = val[0].src_no
      let trade_no_arr = []
      let shop_name_arr = []
      let shop_no_arr = []
      val.forEach((item) => {
        if (item.trade_no) {
          trade_no_arr.push(item.trade_no)
        }
        if (item.shop_name) {
          shop_name_arr.push(item.shop_name)
        }
        if (item.shop_no) {
          shop_no_arr.push(item.shop_no)
        }
      })
      // 店铺号去重
      trade_no_arr = Array.from(new Set(trade_no_arr))
      shop_name_arr = Array.from(new Set(shop_name_arr))
      shop_no_arr = Array.from(new Set(shop_no_arr))
      this.form.shop_no = shop_no_arr.join(',')
      this.form.trade_no = trade_no_arr.join(',')
      this.form.shop_name = shop_name_arr.join(',')

      //  修改售后类型
      if (this.form.warehouse_no !== '117') {
        this.TrackingAfterTypeArr.forEach((item, index) => {
          if (item.name === '异常退回') {
            this.TrackingAfterTypeArr.splice(index, 1)
          }
        })
      } else {
        this.TrackingAfterTypeArr = []
        this.handleGetBaseDataByCodetype(
          'CompensationTrackingAfterType',
          'TrackingAfterTypeArr'
        )
      }
      // 循环遍历商品信息
      const detail_list_arr = []
      val.forEach((pItem) => {
        pItem.detail_list.forEach((item) => {
          detail_list_arr.push(item)
        })
      })
      detail_list_arr.forEach(item => {
        item.ctual_quantity = item.after_sales_num
      })

      this.tableData = detail_list_arr
      this.tableData.forEach((item) => {
        for (const key in item) {
          item[key] = {
            value: item[key],
            edit: false
          }
        }
      })
      // this.initTableData = deepClone(this.tableData)
      this.freightTotle = 0
      this.tableData.forEach((item) => {
        if (item.actual_freight.value !== null) {
          this.freightTotle = numberPrecision.strip(
            this.freightTotle + item.actual_freight.value
          )
        }
      })
    },
    // 点击单元格事件
    celledit(row, column, cell, event) {
      this.trigger_flag = false
      // 点击单元格，让第一次查询不参与计算的默认参与计算
      this.firstNocalculation = true
      if (column.property) {
        row[column.property].edit = true
        setTimeout(() => {
          if (this.$refs[column.property] instanceof Array) {
            this.$refs[column.property].forEach((item) => {
              item.focus()
            })
          } else {
            if (this.$refs[column.property]) { this.$refs[column.property].focus() }
          }
        }, 20)
      }
    },
    handleBlur(row, price, price_type) {
      // this.afterData = price

      if (price_type === 'after_sales_num') {
        if (row.after_sales_num.value === '') {
          row.after_sales_num.value = 1
        } else if (row.after_sales_num.value > row.ctual_quantity.value) {
          this.$message.error('赔付数量不能大于实际数量')
          row.after_sales_num.value = row.ctual_quantity.value
        }
        row.goods_total_sales.value = numberPrecision.strip(
          row.after_sales_num.value * row.goods_pirce.value
        )
      }

      this.params = {}
      for (const key in row) {
        row[key].edit = false
        this.params[key] = row[key].value
      }
      this.trigger_flag = true
    },
    handleFocus() {
      this.trigger_flag = true
      // 点击赔付金额的时候，让第一次查询不参与计算的默认参与计算
      this.firstNocalculation = true
    },
    renderHeader1(h) {
      return (
        <div>
          <span>售后数量</span>
          <i class='el-icon-edit' style='font-size: 14px;'></i>
        </div>
      )
    },
    renderHeader2(h) {
      return (
        <div>
          <span>赔付总额</span>

          <i class='el-icon-edit' style='font-size: 14px;'></i>
        </div>
      )
    },
    renderHeader3(h) {
      return (
        <div>
          <span>备注</span>
          <i class='el-icon-edit' style='font-size: 14px;'></i>
        </div>
      )
    },

    renderHeader4(h) {
      return (
        <div>
          <span>单价</span>
          <el-tooltip class='item' effect='dark' placement='top-start'>
            <div slot='content'>
              商丘仓：备案价<br />
              其它仓：销售价
            </div>
            <i class='el-icon-question' style='font-size: 14px;'></i>
          </el-tooltip>
        </div>
      )
    },

    renderHeader5(h) {
      return (
        <div>
          <span>总额</span>
          <el-tooltip class='item' effect='dark' placement='top-start'>
            <div slot='content'>单价*售后数量</div>
            <i class='el-icon-question' style='font-size: 14px;'></i>
          </el-tooltip>
        </div>
      )
    },

    unique(arr) {
      return arr.filter(function(ele, index, array) {
        return array.indexOf(ele) === index
      })
    },
    getSummaries(param) {
      const { columns, data } = param
      const sums = []
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
        } else if (index >= 3 && index <= 8) {
          // const values = data.map(item => Number(item[column.property].value))
          const values = data.map((item) => item[column.property].value)
          if (!values.every((value) => isNaN(value))) {
            sums[index] = values.reduce((prev, curr) => {
              /**
               * 在这里判断运费中如果运费全是 null 那么求的值也必须是null,而不是0
               * 如果有一个是正常值，就参与计算
               */
              // console.log(index, prev, curr, 'values', values)
              if (values.find((m) => m != null) === undefined) {
                return null
              } else {
                const value = Number(curr)
                if (!isNaN(value)) {
                  // 保存了两位小数点
                  return numberPrecision.strip(Number(prev) + Number(curr))
                } else {
                  // 保存了两位小数点
                  return numberPrecision.strip(Number(prev))
                }
              }
            }, 0)
            // 让赔付金额等于赔付总额
            if (index === 8) {
              if (this.trigger_flag === false && sums[index] !== 0) {
                this.form.actual_compensation_amount = sums[index]
              }
            }
            // 拿到销售总额的数据
            if (index === 5) {
              this.saleTotle = sums[index]
            }

            if (index === 6) {
              // 如果实际运费的总价为 null 时候，不让他参与计算实际运费
              if (sums[index] === null) {
                this.isNullTotal = false
              }
            }
          } else {
            sums[index] = 'N/A'
          }
        } else {
          sums[index] = ''
        }
      })
      // sums = numberPrecision.strip(sums)
      // return numberPrecision.strip(sums)
      return sums
    }
  }
}
</script>
<style scoped lang='scss'>
.form {
  width: 90%;
  margin-left: 30px;
}
.row_3 {
  display: flex;
  flex-direction: row;
  /* justify-content: flex-start; */
  justify-content: space-between;
}
.row_3 div {
  flex: 1;
}
</style>
