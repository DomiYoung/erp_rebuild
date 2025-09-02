export default {
  data() {
    return {
      tableHeight: 0
    }
  },
  activated() {
    // 进入缓存页面时，重新计算表格高度
    this.$nextTick(() => {
      this.resizeTable()
    })
  },
  mounted() {
    this.$nextTick(() => {
      this.resizeTable()
    })
    window.addEventListener('resize', this.resizeTable)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeTable)
  },
  methods: {
    resizeTable() {
      // 自适应高度的逻辑
      this.$nextTick(() => {
        const table = this.$refs.table.$el
        const offsetTop = table.getBoundingClientRect().top
        this.tableHeight = window.innerHeight - offsetTop - 65
      })
    }
  }
}
