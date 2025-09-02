<!-- 审核过程 -->
<template>
  <div :style="clampStyle" class="flex_column_start alselfS col fS12 minh90 list_pdL10 mgT5">
    <div v-for="(item,index) in detailObj.appval_rute_list" :key="index" class="mgB3">
      <span>{{ item }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AuditProcess',
  props: {
    detailObj: {
      type: Object,
      default: () => {}
    }
  },
  data() {
    return {
      list: [],
      lineClamp: 6
    }
  },

  computed: {
    clampStyle() {
      return {
        display: '-webkit-box',
        '-webkit-box-orient': 'vertical',
        '-webkit-line-clamp': this.lineClamp,
        overflow: 'hidden'
      }
    }
  },
  created() {
    this.list = this.detailObj.appval_rute_list
    // 设置行省略行数
    if (this.detailObj.rowSpan > 1) {
      this.lineClamp = this.detailObj.rowSpan * 6 + 1
    } else {
      this.lineClamp = 6
    }
  }
}
</script>
