<template>
  <div class="tableSpan">

    <el-table
      ref="table"
      :data="tableData"
      :span-method="spanMethod"
      border
      @selection-change="handleSelectionChange"
      @select-all="handleAllSelectionChange"
    >
      <!-- 多选列 -->
      <el-table-column v-if="flagType !== 3" type="selection" width="55" />

      <!-- 递归渲染表头 -->
      <template v-for="item in fileList">
        <!-- 普通列 -->
        <el-table-column
          v-if="(!item.child || item.child.length === 0) && item.field_code !== 'remark' && item.field_code !== 'recommended_retail_price'"
          :key="item.field_code"
          :prop="item.field_code"
          :label="item.field_name"
          :width="item.field_width"
        />

        <!-- 建议零售价 -->
        <!-- recommended_retail_price/ -->
        <el-table-column
          v-else-if="item.field_code === 'recommended_retail_price'"
          :key="item.field_code"
          :prop="item.field_code"
          :label="item.field_name"
          :width="item.field_width"
          align="right"
        >
          <template slot-scope="scope">
            <span>{{ scope.row[item.field_code] }}</span>
            <span>{{ scope.row.currency_code }}</span>
          </template>
        </el-table-column>

        <!-- 备注 -->
        <el-table-column
          v-else-if="item.field_code === 'remark'"
          :key="item.field_code"
          :prop="item.field_code"
          :label="item.field_name"
          :width="item.field_width"
        >
          <template slot-scope="scope">
            <!-- 备注 -->
            <el-input
              v-if="flagType !== 3"
              v-model="scope.row[item.field_code]"
              v-trim
              class="text-right w100"
              size="mini"
              type="textarea"
              maxlength="200"
              placeholder="请输入"
              clearable
            />
            <span v-else>{{ scope.row[item.field_code] }}</span>
          </template>
        </el-table-column>

        <!-- 嵌套表头 -->
        <el-table-column
          v-else
          :key="item.field_code"
          :label="item.field_name"
          :width="item.field_width"
          align="center"
        >
          <el-table-column
            v-for="childItem in item.child"
            :key="childItem.field_code"
            :prop="childItem.field_code"
            :label="childItem.field_name"
            :width="item.field_width"
            align="right"
          >
            <!-- 为价格和折扣率列添加输入框 -->
            <template slot-scope="scope">
              <template v-if="flagType === 3">
                <span :class="{ 'blue': childItem.field_code.includes('price') }">{{ showContent(scope.row[childItem.field_code]
                ) }}</span><br />
                <span v-if="isShow(scope.row, childItem.field_code)" class="decoration">{{
                  showContent(scope.row[`prev_${childItem.field_code}`]) }}</span>
              </template>
              <template v-else>
                <!-- 价格 -->
                <el-input
                  v-if="childItem.field_code.includes('price')"
                  v-model="scope.row[childItem.field_code]"
                  size="mini"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  placeholder="请输入"
                  @change="handleCellChange(scope.row, childItem.field_code, $event)"
                />
                <!-- 利率 -->
                <el-input
                  v-else-if="childItem.field_code.includes('rate')"
                  v-model="scope.row[childItem.field_code]"
                  onkeyup="value=value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')"
                  placeholder="请输入"
                  @change="handleCellChange(scope.row, childItem.field_code, $event)"
                >
                  <template slot="append">%</template>
                </el-input>
                <span v-else>{{ scope.row[childItem.field_code] }}</span>
              </template>
            </template>
          </el-table-column>
        </el-table-column>

      </template>
    </el-table>
  </div>
</template>

<script>
import { GetUserListField } from '@/api/erpCommon'
import { number_format } from '@/utils/index'
export default {
  name: 'MultiHeaderTable',
  props: {
    // 表格数据
    list: {
      type: Array,
      default: () => []
    },
    headersList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      // 选中的行
      selectedRows: [],
      // 合并单元格数据
      spanArr: [],
      fileList: [],
      tableData: [],
      levelList: [],
      flagType: +this.$route.query.type
    }
  },
  computed: {
    // 是否显示上一次的价格
    isShow() {
      return (row, field) => {
        return (field.includes('price')) && row[field] && row[`prev_${field}`] && row[`prev_${field}`] !== '0%'
      }
    },
    showContent() {
      return (value) => {
        if (value === null || value === undefined) {
          return ''
        } else if (typeof value === 'number') {
          return number_format(value)
        } else if (typeof value === 'string') {
          return value
        }
        return ''
      }
    }
  },
  watch: {
    list: {
      handler(val) {
        if (val.length > 0) {
          this.tableData = val
          this.getSpanArr()
        } else {
          this.tableData = []
        }
      },
      immediate: true
    },
    headersList: {
      handler(val) {
        if (val.length > 0) {
          this.levelList = val
          // 获取表头信息
          this.getFieldList()
        }
      },
      deep: true
    }
  },
  methods: {
    number_format,
    /**
     * @description:  获取表头
     */
    getFieldList() {
      GetUserListField({
        function_method: 'GetRetailPriceAddEdit'
      }).then((response) => {
        if (+response.data.res_status_code === 0) {
          // 开始配置数据源
          const { field_list } = response.data.res_content
          // 根据levelList进行对比；field_list中field_code包含levelList中的value，则将field_code作为levelList中name对应的child中的数据
          this.fileList = this.processingHandle(field_list)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    // 处理表头数据，将扁平数组转换为嵌套结构
    processingHandle(field_list) {
      // 遍历扁平数组中的每个字段
      const arr = []
      const headerMap = {}
      field_list.forEach(item => {
        // 不显示的直接过滤
        if (!item.is_show) return
        // 检查当前字段是否属于某个嵌套表头
        const parentHeader = this.levelList.find(header =>
          item.field_code.includes(header.value) && item.is_show
        )
        // 如果不属于任何嵌套表头，直接添加到结果数组
        if (!parentHeader) {
          arr.push({ ...item })
          return
        }
        // 如果属于某个嵌套表头，处理嵌套结构
        const parentCode = parentHeader.value

        // 如果该父级表头还没有创建，先创建它
        if (!headerMap[parentCode]) {
          const parentItem = {
            field_code: parentCode,
            field_name: parentHeader.name,
            child: []
          }
          arr.push(parentItem)
          headerMap[parentCode] = parentItem
        }

        // 将当前字段添加到对应父级表头的child数组中
        headerMap[parentCode].child.push({ ...item })
      })

      return arr
    },

    // 处理选择事件
    handleSelectionChange(selection) {
      this.selectedRows = selection
      this.$emit('selection-change', selection)
    },

    // 处理全选事件
    handleAllSelectionChange(selection) {
      this.selectedRows = selection
      this.$emit('selectionAll-change', selection)
    },

    // 处理单元格内容变更
    handleCellChange(row, field, value) {
      // 数值转换与基本验证
      const numValue = parseFloat(value)

      // 检查当前字段是否属于某个嵌套表头
      const prefixbj = this.levelList.find(header =>
        field.includes(header.value)
      )
      const prefix = prefixbj.value
      // 判断是价格还是折扣率变更
      const isPrice = field.includes('_price')
      const isRate = field.includes('_rate')

      if (isPrice) {
        // 价格变更时，计算对应的折扣率
        const rateField = `${prefix}_rate`
        if (numValue > 0 && row.recommended_retail_price > 0) {
          // 折扣率 =  实际价格/(建议零售价) * 100)
          const rate = ((numValue / row.recommended_retail_price) * 100).toFixed(2)
          // 使用Vue的$set确保响应式更新
          this.$set(row, rateField, rate)
        } else {
          // 如果价格为0，折扣率也设置为0
          this.$set(row, rateField, null)
        }
      } else if (isRate) {
        // 折扣率变更时，计算对应的价格
        const priceField = `${prefix}_price`
        if (numValue > 0 && row.recommended_retail_price > 0) {
          // 价格 = 建议零售价 / (折扣率 / 100)
          const price = (row.recommended_retail_price * (numValue / 100)).toFixed(2)
          this.$set(row, priceField, price)
        } else {
          // 如果折扣率为0，价格也设置为0
          this.$set(row, priceField, null)
        }
      }

      // 更新当前字段的值
      this.$set(row, field, value)

      // 向父组件发射数据变更事件
      this.$emit('cell-change', { row, field, value })
    },

    // 计算需要合并的行
    getSpanArr() {
      this.spanArr = []

      // 初始化spanArr
      const mergeFields = ['line_no', 'wdt_goods_no', 'goods_name', 'recommended_retail_price', 'remark', 'status_name']

      for (const field of mergeFields) {
        this.spanArr[field] = []
        let pos = 0

        // 计算每个字段的合并信息
        for (let i = 0; i < this.tableData.length; i++) {
          if (i === 0) {
            this.spanArr[field].push(1)
            pos = 0
          } else {
            // 判断当前行与上一行对应字段值是否相同，并且wdt_goods_no相同
            if (this.tableData[i][field] === this.tableData[i - 1][field] && this.tableData[i].suggest_price_detail_id === this.tableData[i - 1].suggest_price_detail_id) {
              this.spanArr[field][pos] += 1
              this.spanArr[field].push(0)
            } else {
              this.spanArr[field].push(1)
              pos = i
            }
          }
        }
      }
    },

    // 合并单元格方法
    spanMethod({ row, column, rowIndex, columnIndex }) {
      if (column.property === 'remark') {
        const rowspan = this.spanArr.remark[rowIndex] || 0
        return {
          rowspan: rowspan,
          colspan: rowspan > 0 ? 1 : 0
        }
      }
      // 第0列是选择框，也需要参与合并
      if (columnIndex === 0) {
        // 使用与货品编码相同的合并规则
        if (this.spanArr['wdt_goods_no'] && this.spanArr['wdt_goods_no'][rowIndex] !== undefined) {
          const row = this.spanArr['wdt_goods_no'][rowIndex]
          const col = row > 0 ? 1 : 0
          return {
            rowspan: row,
            colspan: col
          }
        }
        return [1, 1]
      }

      // 获取当前列的prop
      const prop = column.property

      // 只对指定字段进行合并
      if (['line_no', 'wdt_goods_no', 'goods_name', 'recommended_retail_price', 'remark', 'status_name'].includes(prop)) {
        const row = this.spanArr[prop][rowIndex]
        const col = row > 0 ? 1 : 0
        return {
          rowspan: row,
          colspan: col
        }
      }

      if (column.property === 'remark') {
        if (row.remark) {
          return { rowspan: row.mergeCount, colspan: 1 }
        } else {
          return { rowspan: 0, colspan: 0 }
        }
      }

      return [1, 1]
    }
  }
}
</script>

<style lang="scss" scoped>
.tableSpan {
  /deep/ .el-table--border .el-table__cell:first-child .cell {
    padding-left: 5px;
  }
}

/deep/.el-input-group__append,
.el-input-group__prepend {
  padding: 0 2px !important;
}
</style>
