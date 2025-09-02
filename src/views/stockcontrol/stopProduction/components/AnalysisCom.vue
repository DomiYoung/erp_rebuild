<template>
  <div >
    <el-row v-loading="item.loading" class="border_items border">
      <!-- 分析信息显示 -->
      <el-col :span="15">
        <div style="width:100%">
          <p class="fs_13">
            【{{ item.wdt_spec_no }}】{{ item.goods_name }}【{{ item.bom_code }}({{ item.version }})】
            <span>标准成本<span class="cl">{{ item.standard_cost }}</span>元； 正在生产订单数量：<span class="cl">{{ item.production_count }}</span>
            </span>
            <!-- <el-button @click="amplifyHandle">查看图表</el-button> -->
            <el-button :loading="uploadLoading" style="float:right;" type="primary" @click="handleExportInputResult(item)">输入结果导出</el-button>

          </p>
          <div class="fs_13">
            <!-- 展开收起 -->
            <div class="mg_bom_05">
              <span @click="activeHandle(item,'activeTop')">
                <i v-if="item.activeTop" class="el-icon-arrow-right"></i>
                <i v-else class="el-icon-arrow-down"></i>
              </span>
              最经济生产数量<span class="cl">{{ item.production_num }}</span>PCS，加工单价<span class="cl">{{ item.process_price }}</span>元；
              <p v-if="!item.activeTop" class="amount">
                <svg-icon class-name="approval-icon" icon-class="income" /><span>采购金额<span class="cl">{{ item.purchase_amount }}</span>元 + 加工费<span class="cl">{{ item.process_amount }}</span>元 = 共花费<span class="cl">{{ item.purchase_process_amount }}</span>元。</span><br/>
                <svg-icon class-name="approval-icon" icon-class="waste" /><span>包材剩余金额<span class="cl">{{ item.bc_waste_amount }}</span>元 + 原料剩余金额<span class="cl">{{ item.wl_waste_amount }}</span>元 = 合计金额<span class="cl">{{ item.waste_amount }}</span>元</span>
              </p>
            </div>
            <div class="mg_bom_05">
              <span @click="activeHandle(item,'activebom')">
                <i v-if="item.activebom" class="el-icon-arrow-right"></i>
                <i v-else class="el-icon-arrow-down"></i>
              </span>
              生产数量
              <el-input
                v-model="item.production_num_zdy"
                class="width"
                onkeyup="this.value=this.value.replace(/\D/g,'')"
                @change="changeHandle"
                @keyup.enter.native="editPopoverHandle(item.production_num_zdy, item,'production_num_zdy')"
                @focus="focusHandle(item.production_num_zdy, 'production_num_zdy', item)"
                @blur.stop="editPopoverHandle(item.production_num_zdy, item,'production_num_zdy')" />PCS，加工单价<span class="cl">{{ item.process_price_zdy }}</span>元；  边际成本<span class="cl">{{ item.marginal_cost }}</span>元
              <p v-if="!item.activebom" class="amount">
                <svg-icon class-name="approval-icon" icon-class="income" /><span>采购金额<span class="cl">{{ item.purchase_amount_zdy }}</span>元 + 加工费
                  <span class="cl">{{ item.process_amount_zdy }}</span>元 = 共花费
                <span class="cl">{{ item.purchase_process_amount_zdy }}</span>元。</span><br/>
                <svg-icon class-name="approval-icon" icon-class="waste" /><span>包材剩余金额<span class="cl">{{ item.bc_waste_amount_zdy }}</span>元 + 原料剩余金额
                  <span class="cl">{{ item.wl_waste_amount_zdy }}</span>元 = 合计金额
                <span class="cl">{{ item.waste_amount_zdy }}</span>元</span>
              </p>
            </div>
            <div class="mg_bom_05 ml_15">
              <span>清货价格</span>
              <el-input
                v-model="clearancePrice"
                class="width"
                onkeyup="this.value=this.value.replace(/[^0-9.-]/g,'').replace(/(\..*)\./g, '$1')"
                @blur.stop="editClearanceHandle" />元，毛利 <span class="cl">{{ grossProfit }}</span> 元
            </div>
          </div>
        </div>

        <!-- 分析表格 -->
        <el-table
          v-loading="item.loading"
          ref="analysisTable"
          :data="item.cost_list"
          :summary-method="getSum"
          class="tableStyle2 show_table "
          header-cell-class-name="headerstyle"
          border
          fit
          stripe
          show-summary
          highlight-current-row
          style="width:100%"
        >
          <el-table-column
            v-for="(column, idx) in columnsList"
            :width="column.field_width"
            :key="idx"
            :label="column.field_name"
            :prop="column.field_code"
            align="center">
            <template slot="header" slot-scope="scope" width="50">
              <span>{{ column.field_name }}</span>
              <el-tooltip v-if="column.isTip" :content="column.tip" :disabled="!column.isTip" effect="dark">
                <div slot="content">{{ tipFn(column.tip, 1) }}<br />{{ tipFn(column.tip, 2) }}</div>
                <i class="el-icon-warning"></i>
              </el-tooltip>
            </template>
            <template slot-scope="slotProps">
              <span v-if="column.field_code === 'is_exclusive'">
                <el-tag v-if="slotProps.row.is_exclusive" type="success">是</el-tag>
                <el-tag v-else type="danger">否</el-tag>
              </span>
              <span v-else :class="slotProps.row[`${column.field_code}_color`]">{{
              Negative(slotProps.row[column.field_code], column.field_code) }} </span>
            </template>
          </el-table-column>
        </el-table>
      </el-col>

      <!-- chart图表显示-->
      <el-col :span="9">
        <div class="border chart">
          <div :id="'myChart' + index" :ref="'myChart' + index" style="height: 300px;width:100%;"></div>
        </div>
      </el-col>
    </el-row>
    <!-- 放到图表 -->
    <AmplifyChartCom ref="AmplifyChartCom" :chart-obj="chartObj" />
  </div>

</template>

<script>
import { GetHaltProductionSkuBomCostOne, ExportHaltProductionSkuBomCostOne } from '@/api/stockcontrol'
import echarts from 'echarts'
import { deepClone, addClac, exportBlob } from '@/utils/index'
import AmplifyChartCom from './AmplifyChartCom'
export default {
  components: {
    AmplifyChartCom
  },
  props: {
    items: {
      type: Object,
      default: () => {}
    },
    index: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      item: {},
      width: 1050,
      resiHeight: 210,
      clearancePrice: null,
      grossProfit: 0,
      chartObj: {},
      columnsList: [],
      uploadLoading: false
    }
  },
  computed: {
    /**
     * @description: 数据处理
     * @param {*} row
     * @return {*}
     */
    Negative() {
      return function(value, code) {
        const arr = ['use_num', 'price', 'amount']
        if (arr.includes(code)) {
          return value > 0 ? value : -(value)
        } else {
          return value
        }
      }
    },

    /**
     * @description: 轻提示处理
     * @param {*} row
     * @return {*}
     */
    tipFn() {
      return function(value, type) {
        if (value.includes('<br/>')) {
          const list = value.split('<br/>')
          return type === 1 ? list[0] : list[1]
        } else {
          return type === 1 ? value : null
        }
      }
    }
  },
  watch: {
    items: {
      handler() {
        this.item = deepClone(this.items)
        this.columnsList = this.item.cloumsList
        this.$nextTick(() => {
          this.drawLine()
          this.grossProfit = 0
          this.clearancePrice = null
          this.editClearanceHandle()
        })
      },
      immediate: true,
      deep: true
    }
  },
  methods: {
    addClac,
    exportBlob,

    handleExportInputResult(item) {
      this.uploadLoading = true
      item.production_num = item.production_num_zdy
      ExportHaltProductionSkuBomCostOne(item).then((res) => {
        this.exportBlob(res)
      }).finally(() => {
        this.uploadLoading = false
      })
    },

    /**
     * @description: 最经济数量修改
     * @param {*} row
     * @return {*}
     */
    changeHandle() {
      this.changeStatus = true
    },

    /**
     * @description: 切换
     * @param {*} row
     * @return {*}
     */
    activeHandle(item, key) {
      this.item[key] = !this.item[key]
    },

    /**
     * @description: 编辑输入框
     * @param {*} row
     * @return {*}
     */
    editPopoverHandle(val, item, key, index) {
      // 首位是0的时候，转化千字符要去掉
      item[key] = item[key] ? this.thousands_sep(item[key]) : '0'
      if (!this.changeStatus) return
      this.changeStatus = false
      this.$set(this.item, 'loading', true)
      // 处理表头数据
      item.cloumsList.forEach(cloums => {
        if (cloums.field_code === 'need_num') {
          cloums.isTip = true
          cloums.tip = `生产${this.item.production_num_zdy}PCS，所需物料量（包含加放量）`
        }
      })
      this.$set(this, 'cloumsList', item.cloumsList)
      // 获取到新的数据
      this.editHandle(val, item)
    },

    /**
     * @description: 编辑数据更新方法
     * @param {*} row
     * @return {*}
     */
    editHandle(val, item) {
      const {
        version,
        bom_code,
        wdt_spec_no,
        oak_spec_no,
        bom_id_cp,
        material_id_cp,
        organization_id_cp
      } = item
      const params = {
        cost_list: item.cost_list,
        version,
        bom_code,
        wdt_spec_no,
        oak_spec_no,
        bom_id_cp,
        material_id_cp,
        organization_id_cp,
        production_num: val.toString().length > 3 ? val.replace(/,/g, '') : val
      }
      GetHaltProductionSkuBomCostOne(params).then(res => {
        if (+res.data.res_status_code === 0) {
          // 文本显示颜色处理
          const arr = ['use_num', 'price', 'amount']
          const { res_content } = res.data
          res_content.cost_list.forEach(val => {
            arr.forEach(v => {
              if (val[v] || val[v] === 0) {
                const colorProp = `${v}_color`
                val[colorProp] = val.use_num < 0 ? 'blue_color' : (val.use_num > 0 ? 'red_color' : '')
              }
            })
          })

          // 页面数据部分更新
          const { process_price_zdy, purchase_amount_zdy, production_num_zdy, process_amount_zdy, bc_waste_amount_zdy, wl_waste_amount_zdy, waste_amount_zdy, purchase_process_amount_zdy, cost_list, marginal_cost_zdy } = res_content
          item.process_price_zdy = process_price_zdy
          item.purchase_amount_zdy = purchase_amount_zdy
          item.production_num_zdy = production_num_zdy
          item.process_amount_zdy = process_amount_zdy
          item.bc_waste_amount_zdy = bc_waste_amount_zdy
          item.wl_waste_amount_zdy = wl_waste_amount_zdy
          item.waste_amount_zdy = waste_amount_zdy
          item.purchase_process_amount_zdy = purchase_process_amount_zdy
          item.cost_list = cost_list
          item.marginal_cost = marginal_cost_zdy
          item.height = cost_list.length * 50
          this.$set(this.item, 'loading', false)
          this.editClearanceHandle()
        }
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
     *
     * @description: 放大图表
     * @param {*} row
     * @return {*}
     */
    amplifyHandle() {
      const { chart_x, chart_y, is_min_num, wdt_spec_no, goods_name, bom_code, version } = this.item
      this.chartObj.chart_x = chart_x
      this.chartObj.chart_y = chart_y
      this.chartObj.is_min_num = parseInt(is_min_num)
      this.chartObj.title = `${goods_name}【${wdt_spec_no}】【${bom_code}(${version})】`
      this.$refs.AmplifyChartCom.openHandle()
    },

    /**
         * @description: 总计
         * @param {type}
         * @return {type}
         */
    getSum(param) {
      const {
        columns,
        data
      } = param
      const sums = []
      const values = {}
      values['amount'] = data.map(item => Number(item['amount']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'amount':
            sums[index] = this.sum(values['amount'])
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
    },

    /**
     * @description: 输入框获取焦点去掉千字符
     * @param {*} row
     * @return {*}
     */
    focusHandle(value, key, item) {
      item[key] = value ? (value.toString().length > 3 ? value.replace(/,/g, '') : value) : ''
    },

    editClearanceHandle() {
      // 毛利= 清货价格 - 边际成本
      this.grossProfit = Number(this.clearancePrice) - Number(this.item.marginal_cost)
    },

    /**
      * @description: 绘制图表
      * @param {*} data
      * @return {*}
      */
    drawLine() {
      const id = 'myChart' + this.index
      this.chart = echarts.init(document.getElementById(id))
      this.chart.clear()
      this.chart.setOption({
        title: {
          text: ''
        },
        toolbox: { // 工具箱配置
          feature: {
            myButton: { // 添加自定义按钮
              show: true,
              title: '放大',
              icon: 'path://M872.3 899.1h-718c-14.3 0-26-11.7-26-26v-718c0-14.3 11.7-26 26-26h718c14.3 0 26 11.7 26 26v718c0 14.3-11.6 26-26 26z m-711.9-32h706v-706h-706v706z M252.8 249.9l166.1 2.1c8.8 0.1 15.9 7.4 15.8 16.2-0.1 8.8-7.4 15.9-16.2 15.8l-134.1-1.7-1.7 134.1c-0.1 8.8-7.4 15.9-16.2 15.8-8.8-0.1-15.9-7.4-15.8-16.2l2.1-166.1z M301.4 278l180.4 184.6c6.2 6.3 6.1 16.5-0.3 22.6-6.3 6.2-16.5 6.1-22.6-0.3L278.5 300.4c-6.2-6.3-6.1-16.5 0.3-22.6 6.3-6.2 16.4-6.1 22.6 0.2zM756.6 590.7c8.8 0 16 7.2 15.9 16.1l-0.5 166-166.1-0.5c-8.8 0-16-7.2-15.9-16.1 0-8.8 7.2-16 16.1-15.9l134.1 0.4 0.4-134.1c0-8.8 7.2-16 16-15.9z M564.7 542.1L761 737.8l-22.6 22.7-196.2-195.8c-6.3-6.2-6.3-16.4 0-22.6 6.2-6.3 16.3-6.3 22.5 0z', // 使用 Element UI 的搜索图标
              onclick: () => {
                this.amplifyHandle(this.item)
              }
            }
          }
        },
        tooltip: {
          trigger: 'axis',
          formatter: function(params) {
            var axisValue = params[0].axisValue // 获取当前数据点的索引
            var value = params[0].value // 获取当前数据点的值
            return '<div style="padding: 5px;">' +
              '<div>数量：' + axisValue + '</div>' +
              '<div>花费价格：' + value + '</div>' +
              '</div>' // 返回自定义内容
          }
        },
        xAxis: {
          name: '数量',
          data: this.item.chart_x
        },
        yAxis: {
          name: '花费价格',
          min: parseInt(this.item.is_min_num)
        },
        dataZoom: [
          {
            show: true // flase直接隐藏图形
          }
        ],
        grid: {
    			left: '0.5%',
          bottom: '15%',
    			containLabel: true
    		},
        series: [
          {
            name: '花费金额',
            type: 'line',
            smooth: true,
            data: this.item.chart_y
          }
        ]
      })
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

.cl {
  color: #F59A23;
  margin: 0px 2px;
}

.fs_13 {
  font-size: 13px;
}

.border_items {
  margin-top: 5px;
  padding: 0px 10px 10px 10px;
}

.border {
  border: .5px solid rgba(127, 127, 127, 1);
}

.chart {
  margin: 10px 0px 0px 15px;
  padding: 5px;
}

.width {
  width: 100px;
  margin: 0px 2px;
}

.amount {
  margin-top: 7px;
  margin-left: 15px;
  line-height: 20px;
  margin-bottom: 0px;
}

.col {
  color: #4D939F;
}

.red_color {
  color: #D9001B;
}

.blue_color {
  color: #027DB4;
}

.margin-top {
  margin-top: 15px;
}
.approval-icon {
  color: #4d939f;
  margin-right: 2px;
}
</style>
