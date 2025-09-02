<!--
 * @Author: etong
 * @Date: 2023-09-18 13:35:39
 * @LastEditTime: 2023-10-26 13:26:25
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \maple\src\views\production\ProductionPlan\components\ContentTemplate.vue
 * Think first, Program later
-->
<!-- ContentTemplate.vue -->
<template>
  <div
    class="hover-div"
    @mouseover="handleMouseOver"
    @mouseout="handleMouseOut"
  >
    <el-input
      v-if="isHovered"
      v-model.number="localNum"
      oninput ="value=value.replace(/[^\d]/g,'')"
      placeholder=""
      @focus="focus($event)"
      @change="onInput" />
    <span v-else>{{ numValue !== null ? number_format(numValue,0) : null }}</span>
  </div>
</template>

<script>
import { number_format } from '@/utils/index'
export default {
  props: {
    row: Object,
    item: Object,
    field: { // 新添加的prop，决定使用哪个字段
      type: String,
      default: 'num' // 默认值是num
    }
  },
  data() {
    return {
      isHovered: false,
      localNum: null
    }
  },
  computed: {
    numValue() {
      return this.row[this.item.key_str][this.field] !== null ? this.row[this.item.key_str][this.field] : null
    }
  },
  watch: {
    numValue(newVal) {
      this.localNum = newVal
    }
  },
  created() {
    this.localNum = this.numValue
  },
  methods: {
    number_format,
    onInput() {
      this.$emit('input', {
        key: this.item.key_str,
        plan_date: this.item['plan_date'],
        row: this.row,
        plan_num: +this.localNum
      })
    },
    handleMouseOver() {
      this.isHovered = true
      this.localNum = this.numValue
    },
    handleMouseOut() {
      this.isHovered = false
    },
    /**
       * @description:表格内容填写
       * @param {type}
       * @return {type}
       */

    focus(event) {
      event.currentTarget.select()
    }
  }
}
</script>
<style lang="scss" scoped>
.hover-div {
  transition: background-color 0.3s, opacity 0.3s;
  span {
    height: 16px;
    line-height: 16px;
    display: inline-block;
  }
}
.hover-div:hover {
  background-color: #f5f5f5; /* 或任何其他颜色 */
  opacity: 0.9; /* 调整透明度 */
}

/deep/ .el-input--mini .el-input__inner {
  height: 22px;
  line-height: 22px;
}

/deep/ .el-table--mini .el-table__cell{
  padding: 3px 0;
}
</style>
