const agGridScrollTopTable = {
  data() {
    return {
      verticalScrollPosition: 0 // 页面列表滚动距离标记
    }
  },
  // 进入缓存组件时监听滚动事件
  activated() {
    // 恢复滚动位置
    this.$nextTick(() => {
      if (this.gridApi) {
        this.gridApi.ensureIndexVisible(Math.floor(this.verticalScrollPosition / (this.gridApi.getSizesForCurrentTheme().rowHeight)))
      }
    })
  },
  deactivated() {
    // 记录滚动位置
    if (this.gridApi) {
      this.verticalScrollPosition = this.gridApi.gridBodyCtrl.bodyScrollFeature.scrollTop
    }
  },
  methods: {
    onGridReady(params) {
      this.gridApi = params.api
      this.gridColumnApi = params.columnApi
      // 尝试恢复滚动位置
      this.restoreScrollPosition()
    },

    restoreScrollPosition() {
      if (this.gridApi) {
        this.gridApi.gridBodyCtrl.bodyScrollFeature.scrollTop = this.verticalScrollPosition
      }
    }
  }
}
export default agGridScrollTopTable
