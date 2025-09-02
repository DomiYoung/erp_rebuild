
/*
 * @Author: etong
 * @Date: 2020-09-17 16:47:30
 * @LastEditTime: 2022-03-18 15:10:37
 * @LastEditors: WangQi
 * @Description:
 * @FilePath: \oak\src\mixins\index.js
 * Think first, Program later
 */
import { debounce } from '@/utils/index'
const scrollTopTable = {
  data() {
    return {
      commonListMarkScrollToTop: 0 // 页面列表滚动距离标记
    }
  },
  // 进入缓存组件时监听滚动事件
  activated() {
    if (this.$refs.table) {
      this.$refs.table.bodyWrapper && this.$refs.table.bodyWrapper.addEventListener('scroll', debounce(this.commonListScrollToTop, 500))
    }
  },
  // 离开缓存组件时监听滚动事件
  deactivated() {
    if (this.$refs.table) {
      this.$refs.table.bodyWrapper && this.$refs.table.bodyWrapper.removeEventListener('scroll', debounce(this.commonListScrollToTop, 500))
    }
  },
  methods: {
    /**
     * @description: 获取距顶部滚动高度的方法
     * @param {*}
     * @return {*}
     */
    commonListScrollToTop(type) {
      if (this.$refs.table) {
        const scrollTop = this.$refs.table.bodyWrapper.scrollTop // 实时获取el-table组件当前滚动位置，距顶部的滚动高度
        this.commonListMarkScrollToTop = scrollTop // 赋值给 this.scrollTop 用于下次进入时调用
      }
    },
    setScrollToTop() {
      if (this.commonListMarkScrollToTop > 0) {
        setTimeout(() => {
          this.$refs.table.bodyWrapper && this.$refs.table.bodyWrapper.scrollTo(0, this.commonListMarkScrollToTop)
        }, 500)
      }
    }
  }
}
export default scrollTopTable
