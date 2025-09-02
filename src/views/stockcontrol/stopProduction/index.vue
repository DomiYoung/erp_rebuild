<template>
  <div class="app-container">
    <!-- 选择sku对应的表格 -->
    <el-table
      ref="table"
      :data="tableDate"
      :height="tableDateHeight"
      class="tableStyle2"
      header-cell-class-name="headerstyle"
      border
      fit
      stripe
      highlight-current-row
      style="width: 100%">
      <el-table-column align="center" width="120">
        <template slot="header" slot-scope="scope">
          <span class="add" @click="handleAdd"><i class="icon el-icon-plus"></i></span>
        </template>
        <template slot-scope="scope">
          <span class="delete" @click="handleDelete(scope.row.wdt_spec_no)"><i class="icon el-icon-delete"></i></span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" prop="wdt_spec_no" align="center" />
      <el-table-column label="商品名称" prop="goods_name" align="center" width="700" />
      <el-table-column label="停产BOM策略" prop="strategy_value" align="center">
        <template slot-scope="scope">
          <el-select v-model="scope.row.strategy_value" filterable placeholder="工序" class="wth_180 filter-item ">
            <el-option
              v-for="item in baseInfoData.haltproduction_bom_strategy"
              :disabled="item.disabled"
              :key="item.value"
              :label="item.name"
              :value="item.value" />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="BOM编号" prop="bom_code" align="center">
        <template slot-scope="scope">
          <el-popover
            v-if="scope.row.bom_versions && scope.row.bom_versions.length > 1"
            popper-class="nickname-tooltip-container"
            placement="right"
            trigger="hover">
            <p v-for="(item, index) in scope.row.bom_versions" :key="index" class="bom_items">
              {{ item.bom_code }}
            </p>
            <span slot="reference" class="col" @click="bomSelectHandle(scope.row, scope.$index)">({{
            scope.row.bom_versions.length }}){{ scope.row.bom_versions[0].bom_code }}({{ scope.row.bom_versions[0].version }})</span>
          </el-popover>
          <span
            v-else-if="scope.row.bom_versions && scope.row.bom_versions.length === 1"
            class="col"
            @click="bomSelectHandle(scope.row, scope.$index)">{{ scope.row.bom_versions[0].bom_code }}({{
            scope.row.bom_versions[0].version }})</span>
          <span v-if="!scope.row.bom_versions" @click="bomSelectHandle(scope.row, scope.$index)"><i
            class="el-icon-edit"></i></span>
        </template>
      </el-table-column>
    </el-table>

    <!-- 物料清单按钮 -->
    <el-row class="mt_10">
      <el-col :span="1">
        物料清单
      </el-col>
      <el-col :span="4">
        <el-checkbox
          v-model="listQuery.is_exclusive"
          class="wth_180 filter-item "
          @change="handleExclusive">只看独占物料</el-checkbox>
      </el-col>
    </el-row>

    <!-- 物料清单表格 -->
    <CommonTable
      ref="commonTable"
      :list="popoverObj.list"
      :height="height"
      :total="0"
      :selection="true"
      :select-init="selectInit"
      :field-conf-method="popoverObj.fieldConfMethod"
      :list-loading="popoverObj.listLoading"
      @getSelectionData="handleSelectionChange">
      <template slot="is_exclusive" slot-scope="slotProps">
        <el-select v-model="slotProps.row.is_exclusive" filterable class="wth_180 filter-item ">
          <el-option
            v-for="item in isExclusiveList"
            :key="item.value"
            :label="item.name"
            :value="item.value" />
        </el-select>
      </template>
      <template slot="skuList" slot-scope="slotProps">
        <el-popover v-if="slotProps.row.skuList.length > 0" placement="right" trigger="hover" width="600">
          <CommonTable
            ref="commonTables"
            :field-conf="popoverObj.fieldConf"
            :list="slotProps.row.skuList"
            :height="heightfn(slotProps.row.skuList)"
            :total="0"/>
          <span slot="reference" class="col">
            <span v-if="slotProps.row.skuList.length > 1">({{ slotProps.row.skuList.length }})</span>
            <span>{{ slotProps.row.skuList[0].wdt_spec_no }}</span>
          </span>
        </el-popover>
      </template>
    </CommonTable>

    <!-- 物料清单分割线 -->
    <div class="border_top margin-top"></div>

    <!-- 分析区域按钮 -->
    <el-row class="mt_10">
      <el-col :span="22">
        <el-button
          :disabled="multipleSelection.length < 1 || analysisStatus"
          :loading="analysisLoading"
          type="primary"
          @click="handleAnalysis">分 析</el-button>
      </el-col>
      <el-col :span="2">
        <el-button :loading="uploadLoading" :disabled="multipleSelection.length < 1" class="fr" @click="handleUpload">分析结果导出</el-button>
      </el-col>
    </el-row>

    <!-- 分析显示组件 -->
    <el-row >
      <el-col :span="24">
        <div class="border_home margin-top">
          <div v-if="detailList.length > 0" >
            <AnalysisCom v-for="(item,index) in detailList" :items.sync="item" :index="index" :key="index"/>
          </div>
          <div v-else class="empty">暂无数据</div>
        </div>
      </el-col>
    </el-row>

    <!-- 新增BOM组件 -->
    <AddBomCom ref="addBomCom" :list="tableDate" :goods-stage-list="baseInfoData.goods_stage" @submit="submitCom" />
    <!-- 选择BOM版本 -->
    <AddBomVersionCom ref="AddBomVersionCom" :wdt-spec-no="wdtSpecNo" :wdt-list="wdtList" @submit="submitBomVersionCom" />

  </div>
</template>
<script>
import AddBomCom from './components/AddBomCom'
import AddBomVersionCom from './components/AddBomVersionCom'
import AnalysisCom from './components/AnalysisCom'
import CommonTable from '@/components/CommonTable'
import { deepClone, exportBlob } from '@/utils/index'
import { GetUserListField } from '@/api/erpCommon'
import { GetBaseData } from '@/api/common'
import { ExportHaltProductionSkuBomCostList, GetHaltProductionSkuBomDetailList, GetHaltProductionSkuBomCostList } from '@/api/stockcontrol'
export default {
  name: 'StopProduction',
  components: {
    AddBomCom,
    CommonTable,
    AddBomVersionCom,
    AnalysisCom
  },
  data() {
    return {
      tableDate: [],
      isExclusiveList: [
        {
          value: true,
          name: '是'
        }, {
          value: false,
          name: '否'
        }
      ],
      multipleSelection: [],
      listQuery: {
        is_exclusive: false
      },
      height: null,
      uploadLoading: false,
      analysisLoading: false,
      detailList: [],
      popoverObj: {
        list: [],
        fieldConfMethod: 'GetBoMList',
        listLoading: false,
        fieldConf: {}
      },
      baseInfoData: {},
      wdtSpecNo: '',
      wdtIndex: '',
      wdtList: [],
      tableDateHeight: null,
      analysisStatus: false
    }
  },
  computed: {
    /**
     * @description:表格高度控制
     * @param {*} row
     * @return {*}
     */
    heightfn() {
      return function(value) {
        return value.length > 10 ? 300 : null
      }
    }
  },
  watch: {
    multipleSelection: {
      handler() {
        this.analysisStatus = false
      },
      immediate: true,
      deep: true
    }
  },
  created() {
    this.GetBaseDataHandle()
  },
  methods: {
    deepClone,
    exportBlob,
    /**
     * @description: 新增方法
     * @param {*} row
     * @return {*}
     */
    handleAdd() {
      this.$refs.addBomCom.openHandle()
    },

    /**
     * @description: 获取下拉数据源
     * @param {*} row
     * @return {*}
     */
    GetBaseDataHandle() {
      GetBaseData({
        codetypes: 'goods_stage,haltproduction_bom_strategy'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfoData = response.data.res_content
          // 下拉数据禁用显示
          this.baseInfoData.haltproduction_bom_strategy.forEach(v => {
            if (v.value !== '0') {
              v.disabled = true
            }
          })
        }
      })
    },

    /**
     * @description: 删除
     * @param {*} row
     * @return {*}
     */
    handleDelete(val) {
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.tableDate = this.tableDate.filter(v => v.wdt_spec_no !== val)
          this.getHaltProduction()
        })
    },

    /**
     * @description: 选择商品弹框
     * @param {*} row
     * @return {*}
     */
    submitCom(data) {
      // 默认停产BOM策略 为 指定BOM
      data.forEach(item => {
        item.strategy_value = '0'
      })
      // 再次选择Bom,已经存在的Bom不更新，弹框中去掉勾选的bom，外部列表也要删除掉
      if (this.tableDate.length < 1) {
        this.tableDate = data
      } else {
        const res = []
        this.tableDate.forEach(item => {
          data.forEach(val => {
            if (item.wdt_spec_no === val.wdt_spec_no) {
              res.push(item)
            }
          })
        })
        let result = [...res, ...data]
        result = Object.values(result.reduce((acc, cur) => {
          acc[cur.wdt_spec_no] = { ...acc[cur.wdt_spec_no], ...cur }
          return acc
        }, {}))
        this.tableDate = result
      }
      this.tableDateHeight = this.tableDate.length > 10 ? 300 : null
    },

    /**
     * @description: 选择BOM保存
     * @param {*} row
     * @return {*}
     */
    submitBomVersionCom(data) {
      const bom_versions = []
      // 处理数据格式
      data.forEach(item => {
        const obj = {
          bom_code: item.bom_code,
          version: item.versionsItem
        }
        bom_versions.push(obj)
      })
      this.$set(this.tableDate[this.wdtIndex], 'bom_versions', bom_versions)
      this.getHaltProduction()
    },

    /**
     * @description: 输入框获取焦点去掉千字符
     * @param {*} row
     * @return {*}
     */
    focusHandle(value, key, item) {
      item[key] = value ? value.replace(/,/g, '') : ''
    },

    /**
     * @description: 处理物料清单数据
     * @param {*} row
     * @return {*}
     */
    getHaltProduction() {
      this.$set(this.popoverObj, 'listLoading', true)
      const list = []
      this.tableDate.forEach(item => {
        if (item.bom_versions && item.bom_versions.length > 0) {
          list.push({
            strategy_value: item.strategy_value,
            bom_versions: item.bom_versions
          })
        }
      })
      const params = {
        is_exclusive: this.listQuery.is_exclusive,
        details: list
      }
      GetHaltProductionSkuBomDetailList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.popoverObj.list = res.data.res_content
          this.height = res.data.res_content.length > 5 ? 300 : null
          this.multipleSelection = this.popoverObj.list
          const commonTable = this.$refs.commonTable
          if (!commonTable) return
          this.$nextTick(() => {
            commonTable.$refs.table.clearSelection()
            commonTable.$refs.table.toggleAllSelection()
          })
          this.getFieldList('getOtherProducts')
        }
      }).finally(() => {
        this.$set(this.popoverObj, 'listLoading', false)
      })
    },

    /**
     * @description: 处理千字符
     * @param {*} row
     * @return {*}
     */
    thousands_sep(num) {
      if (num == null || num === '') { return '' }
      var reg = /(\d)(?=(?:\d{3})+$)/g
      if (reg.test(num)) {
        num = num.toString().replace(reg, '$1,')
      }
      return num
    },

    /**
     * @description: 分析
     * @param {*} row
     * @return {*}
     */
    handleAnalysis() {
      this.analysisLoading = true
      this.getHaltProductionSkuBomCostList()
    },

    /**
     * @description: 只看独占原料
     * @param {*} row
     * @return {*}
     */
    handleExclusive() {
      this.getHaltProduction()
    },

    /**
     * @description: 拿到分析数据
     * @param {*} row
     * @return {*}
     */
    getHaltProductionSkuBomCostList() {
      GetHaltProductionSkuBomCostList(this.multipleSelection).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.length > 0) {
            this.analysisStatus = true
            res.data.res_content.forEach(item => {
              // 加载loading
              item.loading = false
              // 上半部分内容开关
              item.activebom = true
              // 下半部分内容开关
              item.activeTop = true
              // 千位符处理
              item.production_num_zdy = this.thousands_sep(item.production_num_zdy)
              item.production_num = this.thousands_sep(item.production_num)
              // 文本颜色处理
              const arr = ['use_num', 'price', 'amount']
              item.cost_list.forEach((val, idx) => {
                arr.forEach(v => {
                  if (val[v] || val[v] === 0) {
                    const colorProp = `${v}_color`
                    val[colorProp] = val.use_num < 0 ? 'blue_color' : (val.use_num > 0 ? 'red_color' : '')
                  }
                })
              })
            })
            this.detailList = res.data.res_content
            // 图标
            this.getChart()
            // 表头
            this.getFieldList('GetAnalysisList')
          } else {
            this.$message.warning('暂无分析数据！')
          }
        }
      }).finally(() => {
        this.analysisLoading = false
      })
    },
    /**
     * @description: 图标数据处理
     * @param {*} row
     * @return {*}
     */
    getChart() {
      this.detailList = this.detailList.map(v => {
        const chart_x = []
        const chart_y = []
        v.cost_chart_list.forEach(item => {
          chart_x.push(item.num)
          chart_y.push(item.amount)
          if (item.is_min) {
            v.is_min_num = item.amount
          }
        })
        v.chart_x = chart_x
        v.chart_y = chart_y
        return v
      })
      this.$set(this, 'detailList', this.detailList)
    },

    /**
     * @description: 导出
     * @param {*} row
     * @return {*}
     */
    handleUpload() {
      this.uploadLoading = true
      ExportHaltProductionSkuBomCostList(this.multipleSelection).then((res) => {
        this.exportBlob(res)
      }).finally(() => {
        this.uploadLoading = false
      })
    },

    /**
     * @description: 选择bom版本
     * @param {*} row
     * @return {*}
     */
    bomSelectHandle(row, index) {
      this.wdtSpecNo = row.wdt_spec_no
      this.wdtIndex = index
      this.wdtList = row.bom_versions || []
      this.$nextTick(() => {
        this.$refs.AddBomVersionCom.openHandle()
      })
    },

    /**
     * @description: 选择bom版本
     * @param {*} row
     * @return {*}
     */
    getFieldList(function_method) {
      GetUserListField({
        function_method: function_method
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          if (function_method === 'GetAnalysisList') {
            this.analysisHandle(response.data.res_content.field_list)
          } else {
            this.popoverObj.fieldConf = response.data.res_content
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // analysisHandle:处理分析子列表的自定义轻提示
    analysisHandle(data) {
      const tips = {
        available_stock_num: '除去现存生产订单所用量，该物料剩余可用数量',
        use_num: '采购/浪费数量 =共需数量 - 可用库存 ，取绝对值<br/>蓝色代表：浪费的数量；红色代表：需要采购的数量。',
        price: '蓝色代表：浪费的数量的库存单价；<br/>红色代表：需要采购的数量的阶梯供货价。',
        amount: '蓝色代表：浪费金额=浪费数量 * 单价;<br/>红色代表：采购金额=需采数量 * 单价;'
      }
      const list = deepClone(this.detailList)
      list.forEach(item => {
        const list = deepClone(data)
        list.forEach(cloums => {
          if (tips[cloums.field_code]) {
            cloums.isTip = true
            cloums.tip = tips[cloums.field_code]
          }
          if (cloums.field_code === 'need_num') {
            cloums.isTip = true
            cloums.tip = `生产${item.production_num_zdy}PCS，所需物料量（包含加放量）`
          }
        })
        this.$set(item, 'cloumsList', list)
      })
      this.$set(this, 'detailList', list)
    },

    /**
     * @description: 多选
     * @param {*} row
     * @return {*}
     */
    selectInit(row, index) {
      return true
    },

    /**
    * @description: 勾选框选中事件
    * @param {*} query
    * @return {*}
    */
    handleSelectionChange(val) {
      this.multipleSelection = val
    }
  }
}
</script>
<style lang="scss" scoped>

.add {
  /deep/.el-icon-plus:before {
    font-weight: bolder;
  }
}

.delete {
  /deep/.el-icon-delete:before {
    color: red;
    font-size: 15px;
  }
}

.border_top {
  border-top: .5px solid rgba(127, 127, 127, 1);
}

.border_home {
  border: .5px solid rgba(170, 170, 170, 1);
  padding: 0px 3px;
  padding-bottom: 5px;
  min-height: 220px;
}

.border {
  border: .5px solid rgba(127, 127, 127, 1);
}

.width {
  width: 100px;
}

.bom_items {
  margin-top: -3px;
  margin-bottom: 2px;
}

.amount {
  margin-top: 7px;
    margin-left: 30px;
    line-height: 20px;
    margin-bottom: 0px;
}

.col {
  color: #4D939F;
}

.empty {
  font-size: 12px;
  color: #909399;
  display: flex;
  justify-content: center;
  line-height: 220px;
}

.margin-top {
  margin-top: 15px;
}

.margin-top {
  margin-top: 15px;
}
</style>
