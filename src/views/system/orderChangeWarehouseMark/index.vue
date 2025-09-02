<template>
  <div>
    <div class="app-container">
      <el-row>
        <el-col :span="7" class="tree-container">
          <el-form
            ref="auditForm"
            :model="formdata"
            :rules="rules"
            :inline="true"
            label-width="180px"
            label-position="right" >
            <el-form-item label="转出仓库" prop="SourceWarehouseNo">
              <el-select
                v-trim
                v-model="formdata.SourceWarehouseNo"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in baseInfo.DeliveryWarehouses"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="转入仓库" prop="TargetWarehouseNo">
              <el-select
                v-trim
                v-model="formdata.TargetWarehouseNo"
                clearable
                placeholder="请选择"
              >
                <el-option
                  v-for="item in baseInfo.DeliveryWarehouses"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item label="支付时间段" prop="time">
              <el-date-picker
                v-trim
                v-model="formdata.time"
                :picker-options="pickerOptions"
                :unlink-panels="false"
                :default-time="['00:00:00', '23:59:59']"
                clearable
                type="datetimerange"
                value-format="yyyy-MM-dd HH:mm:ss"
                format="yyyy-MM-dd HH:mm:ss"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 240px"
                @change="changeCreateTime"/>
            </el-form-item>
            <el-form-item label="订单目标量" prop="TargetCount">
              <el-input-number
                v-trim
                :controls="false"
                v-model="formdata.TargetCount"
                :max="orderTargetNum"
                :precision="0"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="转入仓商品库存大于" prop="GoodsInventoryMinQty">
              <el-input-number
                v-trim
                :controls="false"
                :precision="0"
                v-model="formdata.GoodsInventoryMinQty"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="店铺包含" prop="ShopNoIn">
              <el-select
                v-trim
                v-model="formdata.ShopNoIn"
                :remote-method="remoteShop"
                filterable
                remote
                clearable
                multiple
                collapse-tags
                placeholder="请选择"
              >
                <el-option
                  v-for="item in shopList"
                  :key="item.strValue"
                  :label="item.strKey"
                  :value="item.strValue"/>
              </el-select>
            </el-form-item>
            <el-form-item label="店铺不包含" prop="ShopNoNotIn">
              <el-select
                v-trim
                v-model="formdata.ShopNoNotIn"
                :remote-method="remoteShop"
                filterable
                remote
                clearable
                multiple
                collapse-tags
                placeholder="请选择"
              >
                <el-option
                  v-for="item in shopList"
                  :key="item.strValue"
                  :label="item.strKey"
                  :value="item.strValue"/>
              </el-select>
            </el-form-item>
            <el-form-item label="商品编码包含" prop="GoodsNoIn">
              <el-input
                v-trim
                v-model="formdata.GoodsNoIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="商品编码不包含" prop="GoodsNoNotIn">
              <el-input
                v-trim
                v-model="formdata.GoodsNoNotIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="省市区包含" prop="ProvinceCityAreaIn">
              <el-cascader
                v-trim
                ref="addressCascaderIn"
                :props="lazyProps"
                :options="options_cascader"
                v-model="formdata.ProvinceCityAreaInList"
                clearable
                collapse-tags
                style="width: 100%"
                @change="changeAddressIn"
              />
            </el-form-item>
            <el-form-item label="省市区不包含" prop="ProvinceCityAreaNotIn">
              <el-cascader
                v-trim
                ref="addressCascaderNotIn"
                :props="lazyProps"
                :options="options_cascader"
                v-model="formdata.ProvinceCityAreaNotInList"
                collapse-tags
                clearable
                style="width: 100%"
                @change="changeAddressNotIn"
                @remove-tag="changeAddressNotIn"
              />
            </el-form-item>
            <el-form-item
              label="订单状态"
              prop="TradeStatus">
              <el-select
                v-trim
                v-model="formdata.TradeStatus"
                clearable
                multiple
                collapse-tags
                placeholder="请选择"
              >
                <el-option
                  v-for="item in baseInfo.TransferWarehouseTradeStatus"
                  :key="item.value"
                  :label="item.name"
                  :value="item.value"/>
              </el-select>
            </el-form-item>
            <el-form-item
              label="物流包含"
              prop="LogisticsNameIn">
              <el-input
                v-trim
                v-model="formdata.LogisticsNameIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item
              label="物流不包含"
              prop="LogisticsNameNotIn">
              <el-input
                v-trim
                v-model="formdata.LogisticsNameNotIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item prop="TradeCount" label="货品总量小于">
              <el-input-number
                v-trim
                :controls="false"
                v-model="formdata.TradeCount"
                :precision="0"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="客服备注包含" prop="CSRemarkIn">
              <el-input
                v-trim
                v-model="formdata.CSRemarkIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="客服备注不包含" prop="CSRemarkNotIn">
              <el-input
                v-trim
                v-model="formdata.CSRemarkNotIn"
                clearable
                placeholder="请输入"
                style="width: 100%;"
              />
            </el-form-item>
            <el-form-item label="客服备注和买家留言都为空" prop="RemarkBeNull">
              <el-checkbox v-model="formdata.RemarkBeNull">是</el-checkbox>
            </el-form-item>
          </el-form>
        </el-col>
        <el-col :span="17">
          <el-row>
            <el-col :span="6">
              <el-tabs v-model="activeName" type="card" @tab-click="handleTabClick">
                <el-tab-pane label="订单明细" name="detailList"/>
                <el-tab-pane label="商品汇总" name="productSum"/>
              </el-tabs>
            </el-col>
            <el-col :span="18" style="text-align: right">
              <el-button
                v-waves
                :loading="btnLoading"
                class="filter-item"
                type="primary"
                round
                icon="el-icon-search"
                @click="handleFilterAndAnalysis"
              >
                查询并分析
              </el-button>
              <el-button
                v-waves
                :loading="btnLoading"
                :disabled="!queryID"
                class="filter-item hasIcon-btn"
                type="default"
                round
                icon="el-icon-s-check"
                @click="handleMark">打标</el-button>
            </el-col>
          </el-row>
          <DetailList v-if="activeName === 'detailList'" :loading="btnLoading" :query-id="queryID" />
          <ProductSum v-if="activeName === 'productSum'" :loading="btnLoading" :query-id="queryID" />
        </el-col>
      </el-row>
    </div>
  </div>

</template>

<script>
import { GetBaseData, GetWarehouseList, GetBaseDataByCodetype, GetShopList, GetRegionList } from '@/api/common'
import { Analysis, PrintLabel } from '@/api/systemApi/orderChangeWarehouseMark.js'
import { parseTime } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import DetailList from './components/detail'
import ProductSum from './components/productSum'
import waves from '@/directive/waves' // Waves directive
import {
  EexcuteDataSource
} from '@/api/system'

export default {
  name: 'GeneralFileUpload',
  directives: {
    waves
  },
  components: { CommonTable, DetailList, ProductSum },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  data() {
    const self = this
    return {
      tableKey: 1,
      listLoading: false,
      btnLoading: false,
      list: [],
      warehouse_arr: [], // 仓库列表
      shopList: [], // 店铺列表
      total: 0,
      listQuery: {
        page_size: 50,
        page_no: 1,
        tab: 0 // 0 表示全部文件 1 表示我上传的文件
      }, // 搜索条件
      rules: {
        SourceWarehouseNo: [
          { required: true, message: '请选择转出仓库', trigger: 'change' }
        ],
        TargetWarehouseNo: [
          { required: true, message: '请选择转出仓库', trigger: 'change' }
        ],
        time: [
          { required: true, message: '请选择支付时间段', trigger: 'change' }
        ],
        TargetCount: [
          { required: true, message: '请输入订单目标量', trigger: 'blur' }
        ],
        TradeStatus: [
          { required: true, message: '请选择订单状态', trigger: 'change' }
        ]
      },
      formdata: {
        GoodsInventoryMinQty: 100,
        ProvinceCityAreaIn: '',
        ProvinceCityAreaNotIn: '',
        RemarkBeNull: true
      },
      baseInfo: {},
      activeName: 'detailList', //
      choiceDate: null,
      pickerOptions: {
        onPick: ({ maxDate, minDate }) => {
          // 把选择的第一个日期赋值给一个变量。
          this.choiceDate = minDate.getTime()
          // 如何你选择了两个日期了，就把那个变量置空
          if (maxDate) this.choiceDate = ''
        },
        disabledDate: time => {
          // 如何选择了一个日期
          if (this.choiceDate) {
            // 7天的时间戳
            const one = 6 * 24 * 3600 * 1000
            // 当前日期 - one = 7天之前
            const minTime = this.choiceDate - one
            // 当前日期 + one = 7天之后
            const maxTime = this.choiceDate + one
            return (
              time.getTime() < minTime ||
                  time.getTime() > maxTime
            )
          } else {
            return false
          }
        }
      },
      orderTargetNum: 0,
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
        },
        multiple: true,
        checkStrictly: true
      },
      options_cascader: [],
      queryID: ''
    }
  },
  computed: {
  },
  watch: {
    'formdata.ProvinceCityAreaIn'(newVal, oldVal) {
      if (newVal && newVal !== oldVal) {
        this.generateData(this.firstNode, this.firstResolve)
      }
    },
    'formdata.ProvinceCityAreaNotIn'(newVal, oldVal) {
      if (newVal && newVal !== oldVal) {
        this.generateData(this.firstNode, this.firstResolve)
      }
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {

  },
  methods: {
    handleFilterAndAnalysis() {
      this.$refs['auditForm'].validate((valid) => {
        if (valid) {
          this.queryID = ''
          const { TargetWarehouseNo, SourceWarehouseNo } = this.formdata
          if (SourceWarehouseNo === TargetWarehouseNo) {
            this.$message({
              type: 'error',
              message: '转入仓库和转出仓库不能相同'
            })
            this.btnLoading = false
            return
          }
          this.btnLoading = true
          Analysis(this.formdata).then(response => {
            if (+response.data.res_status_code === 0) {
              this.btnLoading = false
              this.queryID = response.data.res_content
            } else {
              this.btnLoading = false
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          }).catch(err => {
            console.log(err)
            this.btnLoading = false
          })
        } else {
          return false
        }
      })
    },
    /**
     * @description: 更改建单时间
     * @param {type}
     * @return {type}
     */
    changeCreateTime() {
      this.$set(
        this.formdata,
        'BeginDate',
        (this.formdata['time'] && this.formdata['time'][0]) || ''
      )
      this.$set(
        this.formdata,
        'EndDate',
        (this.formdata['time'][1] && this.formdata['time'][1]) || ''
      )
    },
    getInfo() {
      GetRegionList({ parent_id: '1' }).then(response => {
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
      // 处理状态
      GetBaseData({
        codetypes: 'TransferWarehouseTradeStatus,DeliveryWarehouses'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
          const { TransferWarehouseTradeStatus } = this.baseInfo
          const statusList = TransferWarehouseTradeStatus.map(item => {
            return item.value
          })
          this.$set(this.formdata, 'TradeStatus', statusList)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      GetBaseDataByCodetype({
        codetype: 'TransferWarehouseTargetCount'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.orderTargetNum = response.data.res_content[0]['value_int'] || 0
          this.$set(this.formdata, 'TargetCount', this.orderTargetNum)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })

      GetWarehouseList().then(res => {
        if (res.data.res_status_code === '0') {
          this.warehouse_arr = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },
    clearQuery() {
      this.$refs['searchForm'].resetFields()
      this.listQuery.page_no = 0
      this.update_time = ''
      this.handleFilter()
    },
    /**
     * @description: 标签页点击
     * @return {*}
     */
    handleTabClick(tab, event) {
      if (this.btnLoading) {
        return
      }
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
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    changeAddressIn() {
      const addressLabelArr = this.$refs.addressCascaderIn.getCheckedNodes().map(item => item['pathLabels'].join('')).join(',')
      this.$set(this.formdata, 'ProvinceCityAreaIn', addressLabelArr)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    changeAddressRemoveTagIn(val) {
      const addressLabelArr = this.$refs.addressCascaderIn.getCheckedNodes().map(item => item['pathLabels'].join('')).join(',')
      this.$set(this.formdata, 'ProvinceCityAreaIn', addressLabelArr)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    changeAddressNotIn() {
      const addressLabelArr = this.$refs.addressCascaderNotIn.getCheckedNodes().map(item => item['pathLabels'].join('')).join(',')
      this.$set(this.formdata, 'ProvinceCityAreaNotIn', addressLabelArr)
    },
    remoteShop(query) {
      if (query) {
        EexcuteDataSource({
          data_source_code: 'GetShopListForRemote',
          keyword_value: query || ''
        }).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.shopList = response.data.res_content
          } else {
            this.$message.error(response.data.res_message)
          }
        })
      }
    },
    /**
     * @description: 打标
     * @return {*}
     */
    handleMark() {
      if (!this.queryID) {
        return
      }
      const params = {
        AnalysisId: this.queryID
      }
      this.btnLoading = true
      PrintLabel(params).then(response => {
        if (+response.data.res_status_code === 0) {
          this.btnLoading = false
          this.$message({
            type: 'success',
            message: '打标成功'
          })
        } else {
          this.btnLoading = false
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).catch(err => {
        console.log(err)
        this.btnLoading = false
      })
    },
    parseTime
  }
}
</script>
<style lang="scss" scoped>
/deep/ .filterInput {
  margin: 14px 0;
  .el-input__inner {
    border-radius: 14px;
  }
}

.btn-container {
  border: 1px solid #DCDFE6;
  border-top: none;
  border-left: none;
  border-right: none;
  margin-bottom: 6px;
  padding-bottom: 4px;
  .el-button--text {
    margin-top: 0;
  }
}

/deep/ .advancedBtn  {
  margin-top: 0
}

/deep/ .app-container {
  padding: 8px 10px 0;
  height: 100%;
}

</style>
