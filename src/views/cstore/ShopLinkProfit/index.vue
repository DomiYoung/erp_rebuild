<!--
 * @Descripttion: 店铺链接利润列表
 * @Author: etong
 * @Date: 2023-03-14 15:40:36
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-04-01 10:29:22
-->
<template>
  <div class="app-container">
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane label="平台货品ID维度BY天" name="ProductByDay">
        <keep-alive>
          <CommonList
            v-if="activeName==='ProductByDay'"
            ref="commonList"
            :table-height="tableHeight"
            :offset-y="offsetY"
            :module-prop="modules"
            :summary-method="summaryMethod"
            model-code="ProductPlatformGoodsByDay"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(1)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="平台货品ID维度BY月" name="ProductByMonth">
        <keep-alive>
          <CommonList
            v-if="activeName==='ProductByMonth'"
            ref="commonList"
            :offset-y="offsetY"
            :table-height="tableHeight"
            :module-prop="modules"
            :summary-method="summaryMethod"
            model-code="ProductPlatformGoodsByMonth"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(2)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="品牌维度BY天" name="BrandByDay">
        <keep-alive>
          <CommonList
            v-if="activeName==='BrandByDay'"
            ref="commonList"
            :offset-y="offsetY"
            :module-prop="modules"
            :table-height="tableHeight"
            :summary-method="summaryMethod"
            model-code="ProductBrandProfitByDay"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(1)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="品牌维度BY月" name="BrandByMonth">
        <keep-alive>
          <CommonList
            v-if="activeName==='BrandByMonth'"
            ref="commonList"
            :offset-y="offsetY"
            :module-prop="modules"
            :table-height="tableHeight"
            :summary-method="summaryMethod"
            model-code="ProductBrandProfitByMonth"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(2)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="类目维度BY天" name="MenuByDay">
        <keep-alive>
          <CommonList
            v-if="activeName==='MenuByDay'"
            ref="commonList"
            :offset-y="offsetY"
            :module-prop="modules"
            :table-height="tableHeight"
            :summary-method="summaryMethod"
            model-code="ProductCategoryProfitByDay"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(1)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="类目维度BY月" name="MenuByMonth">
        <keep-alive>
          <CommonList
            v-if="activeName==='MenuByMonth'"
            ref="commonList"
            :offset-y="offsetY"
            :module-prop="modules"
            :summary-method="summaryMethod"
            :table-height="tableHeight"
            model-code="ProductCategoryProfitByMonth"
            @handleGetListCb="handleGetListCb"
            @rightMenuOperation="rightMenuOperation">
            <template slot="contextMenuItemSlots">
              <el-dropdown-item
                size="mini"
                icon="el-icon-edit-outline"
                @click.native="previewChart(2)">
                <span>查看图表</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
    <el-dialog
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      width="80%"
      top="10vh"
      height="800px"
    >
      <div
        id="chart"
        style="height: 750px;width:100%">
      </div>
    </el-dialog>
  </div>
</template>
<script>

import CommonList from '@/views/commonPage/commonList'
import { GetBaseData } from '@/api/common'
import { number_format, deepClone } from '@/utils/index'
import resize from '@/mixins/resize'
import echarts from 'echarts'
import commonListApis from '@/api/commonPage/commonList.js'
import numberPrecision from 'number-precision'

// 提取docModel为常量
const DOC_MODELS = {
  PRODUCT: 'ProductPlatformGoods',
  BRAND: 'ProductBrandProfit',
  MENU: 'ProductCategoryProfit'
}

// 提取message为常量
const MESSAGES = {
  ERROR: '数据加载出错',
  SUCCESS: '数据加载成功'
}

export default {
  name: 'ShopLinkProfit',
  components: {
    CommonList
  },
  mixins: [resize],
  data() {
    return {
      baseInfo: {},
      activeName: 'ProductByDay',
      modules: 'erp',
      offsetY: 80,
      activeTableRow: {},
      dialogVisible: false,
      baseOptions: {
        title: {
          text: '',
          textStyle: {
            fontWeight: 'bold'
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'cross',
            crossStyle: {
              color: '#999'
            }
          }
        },
        toolbox: {
          feature: {}
        },
        grid: {
          right: '15%' // 或者一个具体的像素值，如 '50px'
        },
        legend: {
          icon: 'rect', // 设置图例标签为方块
          orient: 'vertical',
          right: 10,
          top: 20,
          bottom: 20,
          data: [],
          selected: {

          }
        },
        xAxis: [
          {
            type: 'category',
            data: [],
            axisPointer: {
              type: 'shadow'
            }
          }
        ],
        yAxis: [
          {
            type: 'value',
            name: '',
            axisLabel: {
              formatter: '{value}'
            }
          },
          {
            type: 'value',
            name: '',
            axisLabel: {
              formatter: '{value} %'
            }
          }
        ],
        series: [
        ]
      },
      chart: null,
      tableHeight: 600,
      summaryData: {},
      field_list: []
    }
  },
  created() {
    this.getInfo()
  },
  mounted() {
    // 初始化你的图表
    this.chart = echarts.init(document.getElementById('myChart'))
    // 监听窗口调整大小事件
    window.addEventListener('resizeTable', this.resizeTable)
    // 添加对 window.onresize 事件的监听
    this.$nextTick(() => {
      window.addEventListener('resizeChart', this.resizeChart)
      this.resizeTable()
    })
  },
  beforeDestroy() {
    // 移除对 window.onresize 事件的监听
    window.removeEventListener('resizeChart', this.resizeChart)
    window.removeEventListener('resizeTable', this.resizeTable)

    // 销毁图表实例
    if (this.chart) {
      this.chart.dispose()
    }
  },
  methods: {
    deepClone,
    // 计算列表高度方法
    resizeTable() {
      // 获取到 el-table 距离视口顶部的距离
      const table = this.$refs.commonList.$el
      if (!table) return
      const offsetTop = table.getBoundingClientRect().top
      // 设置 el-table 的高度为 视口高度 - el-table 顶部偏移量 - 底部的 10px
      this.tableHeight = window.innerHeight - offsetTop - 95
    },

    async getInfo() {
      await GetBaseData({
        codetypes: 'ShopLinkProfitDay,ShopLinkProfitMonth'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleGetListCb(commonListData) {
      this.field_list = commonListData.fieldConf.field_list
      this.getAmountSummary(commonListData.listQuery)
      this.resizeTable()
    },

    getAmountSummary(listQuery) {
      const infoMap = this.createInfoMap()
      const listQueryData = {
        DocModel: infoMap[this.activeName]['docModel'],
        queryName: infoMap[this.activeName]['sumQueryName'],
        Query: { ...listQuery }
      }

      const params = {
        module: this.modules,
        params: { ...listQueryData }
      }
      commonListApis.GetList({ ...params }).then(res => {
        if (res.data.res_status_code === '0') {
          const { res_content } = res.data
          this.$set(this, 'summaryData', deepClone(res_content && res_content.length > 0 && res_content[0]))
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    rightMenuOperation(data) {
      this.activeTableRow = null
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看图表
     * @return {*}
     */
    prepareChart() {
      this.dialogVisible = true
      this.$nextTick(() => {
        this.chart = echarts.init(document.getElementById('chart'))
        this.chart.clear()
        this.chart.showLoading({
          text: 'loading',
          color: '#c23531',
          textColor: '#000',
          maskColor: 'rgba(255, 255, 255, 0.2)',
          zlevel: 0
        })
        const { api_goods_id, brand_name, first_category, second_category, third_category } = this.activeTableRow

        let titleSuffix = ''
        if (api_goods_id) {
          titleSuffix = api_goods_id
        } else if (brand_name) {
          titleSuffix = brand_name
        } else if (first_category) {
          titleSuffix = [first_category, second_category, third_category].filter(Boolean).join('-')
        }

        this.baseOptions['title']['text'] = `C店链接运营数据趋势图-${titleSuffix}`
      })
    },

    /**
     * @description: 组装图表数据
     * @param {*} data 原始数据
     * @param {*} ShopLinkProfit legend数据
     * @param {*} type 1 天 2 月
     * @return {*}
     */
    prepareBaseOptions(data, ShopLinkProfit, type) {
      const isNeedShowLegend = ['发货金额', '发货成本', '商品毛利率']
      const baseOptions = { ...this.baseOptions }
      baseOptions['series'] = []
      baseOptions['xAxis'][0]['data'] = data.map(item => item.date)
      baseOptions['legend']['data'] = ShopLinkProfit.map(item => item.name)
      baseOptions['legend']['selected'] = ShopLinkProfit.reduce((pre, cur) => {
        pre[cur.name] = isNeedShowLegend.includes(cur.name)
        return pre
      }, {})
      ShopLinkProfit.forEach(item => {
        const isRight = item.memo === '%'
        const sourceData = data.map(el => isRight ? `${number_format(el[item.value] * 100, 2)}` : el[item.value])
        baseOptions['series'].push({
          name: item.name,
          type: 'line',
          yAxisIndex: isRight ? 1 : 0,
          tooltip: {
            valueFormatter: function(value) {
              return value + isRight ? ' %' : ''
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: function(params) {
              return isRight ? params.value + '%' : params.value
            }
          },
          data: sourceData
        })
      })
      return baseOptions
    },

    /**
     * @description: 绘制图表
     * @param {Number} type 1 日查询 2 月查询
     * @return {null} 执行方法
     */
    previewChart(type) {
      this.$nextTick(() => {
        const { listQuery: { fromDate, endDate }} = this.$refs.commonList
        const { ShopLinkProfitDay, ShopLinkProfitMonth } = this.baseInfo
        const infoMap = this.createInfoMap()
        const params = this.createParams(infoMap, fromDate, endDate)
        this.prepareChart()
        const paramsData = {
          module: this.modules,
          params: { ...params }
        }
        commonListApis.GetList(paramsData)
          .then(this.handleResponse.bind(this, type, ShopLinkProfitDay, ShopLinkProfitMonth))
          .catch(this.handleError)
      })
    },

    /**
     * @description: 提取docmodel
     * @return {*}
     */
    createInfoMap() {
      return {
        'ProductByDay': { docModel: DOC_MODELS.PRODUCT, queryName: 'GetListByPlatformGoodsDay', sumQueryName: 'GetProductPlatformGoodsList' },
        'ProductByMonth': { docModel: DOC_MODELS.PRODUCT, queryName: 'GetListByPlatformGoodsMonth', sumQueryName: 'GetProductPlatformGoodsMonthList' },
        'BrandByDay': { docModel: DOC_MODELS.BRAND, queryName: 'GetListBrandProfitByDay', sumQueryName: 'GetProductBrandProfitList' },
        'BrandByMonth': { docModel: DOC_MODELS.BRAND, queryName: 'GetListBrandProfitByMonth', sumQueryName: 'GetProductBrandProfitMonthList' },
        'MenuByDay': { docModel: DOC_MODELS.MENU, queryName: 'GetListCategoryProfitByDay', sumQueryName: 'GetProductCategoryProfitList' },
        'MenuByMonth': { docModel: DOC_MODELS.MENU, queryName: 'GetListCategoryProfitByMonth', sumQueryName: 'GetProductCategoryProfitMonthList' }
      }
    },

    /**
     * @description: 创建图表查询参数
     * @param {*} infoMap docmodel queryname 集合
     * @param {*} fromDate 开始日期
     * @param {*} endDate  结束日期
     * @return {*}
     */
    createParams(infoMap, fromDate, endDate) {
      const queryData = { ...this.activeTableRow }
      const categories = ['first_category', 'second_category', 'third_category']
      categories.forEach(category => {
        queryData[category] = queryData[category] || 'NULL'
      })
      return {
        docModel: infoMap[this.activeName]['docModel'],
        queryName: infoMap[this.activeName]['queryName'],
        query: {
          fromDate,
          endDate,
          ...queryData
        }
      }
    },

    handleResponse(type, ShopLinkProfitDay, ShopLinkProfitMonth, response) {
      if (+response.data.res_status_code === 0) {
        const data = response.data.res_content
        const baseOptions = type > 1
          ? this.prepareBaseOptions(data, ShopLinkProfitMonth, type)
          : this.prepareBaseOptions(data, ShopLinkProfitDay, type)
        this.$nextTick(() => {
          this.chart = echarts.init(document.getElementById('chart'))
          this.chart.hideLoading()
          this.chart.setOption(baseOptions)
          this.chart.resize()
        })
      } else {
        this.showMessage('error', response.data.res_message)
      }
    },

    handleError(error) {
      console.error(error)
      this.showMessage('error', MESSAGES.ERROR)
    },

    showMessage(type, message) {
      this.$message({
        type,
        message
      })
    },

    resizeChart() {
      if (this.chart) {
        this.chart.resize()
      }
    },

    /**
     * @description: 合计函数
     * @param {*} columns 表头列数据
     * @return {Array} sumList
     */
    summaryMethod({ columns }) {
      const sumList = []
      if (this.field_list && this.field_list.length > 0 && columns && columns.length > 0) {
        // 过滤需要合计并且是数字类型的列，并构建包含属性、小数位和合计值的对象数组
        const filterNeedSumList = this.field_list.filter(el => ((/int|number/.test(el.field_type)) || el.field_type === 'percent') && el.is_sum === 1).map(el => ({
          property: el.field_code,
          field_type: el.field_type,
          decimals: el.field_type === 'int' ? 0 : (Number(el.field_type.slice(-1)) ? el.field_type.slice(-1) : 2),
          numberSum: this.summaryData[el.field_code]
        }))
        // 遍历每个列，将对应的合计值赋给sumList数组
        columns.forEach((column, index) => {
          if (index === 0) {
            sumList[index] = '合计'
            return
          }
          // 查找与当前列属性匹配的合计信息
          const matchingSum = filterNeedSumList.find(el => column.property === el.property)
          if (!matchingSum) return false
          sumList[index] = (/int|number/.test(matchingSum.field_type)) ? number_format(matchingSum.numberSum, matchingSum.decimals)
            : matchingSum.field_type === 'percent' ? `${matchingSum.numberSum && numberPrecision.times(matchingSum.numberSum, 100)}%` : undefined
        })
      }
      return sumList
    }

  }
}
</script>
