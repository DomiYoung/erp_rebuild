<!--
 * @Author: etong
 * @Date: 2021-10-09 15:28:24
 * @LastEditTime: 2021-12-07 10:27:08
 * @LastEditors: your name
 * @Description:
 * @FilePath: \oak\src\views\testSlots\index.vue
 * Think first, Program later
-->
<template>
  <div class="">
    <CommonList ref="commonList" module-prop="doc" doc-model-prop="NcReportSkuExpirationDateTbl" @listRowClick="listRowClick">
      <template slot="listTopRightOprSlots">
        <button @click="testClick">
          测试
        </button>
      </template>
      <div slot="listCustomeSlot">
        <BottomPopover v-if="visible" ref="BottomPopover" :visible.sync="visible">
          <div slot="header">
            <el-tabs v-trim v-model="activeTabName" class="topTab" type="border-card">
              <el-tab-pane label="源单货品详情" name="productsDetails"/>
              <el-tab-pane label="库存详情" name="stockDetails"/>
              <el-tab-pane label="入库单明细" name="stockInDetails"/>
              <el-tab-pane label="退货单明细" name="refundDetails"/>
            </el-tabs>
          </div>
          <div slot="body" class="table-wrapper">
            <!-- <CommonTable
              ref="commonTable"
              :list="detailsList"
              :offset-y="clientHeight-80"
              :height="bottomPopoverHeight-30"
              :total="total"
              :table-key="activeTabName"
              :field-conf="detailsFieldConf"
              :list-loading="detailsListLoading"
              :summary-method="getDetailSummary"
              :selection="false"
              :cell-class-name="detailCellClassName" /> -->
          </div>
        </BottomPopover>
      </div>

    </CommonList>
  </div>
</template>
<script>
import BottomPopover from '@/components/BottomPopover'
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'TestSlots',
  components: {
    CommonList,
    BottomPopover
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      visible: false,
      activeTabName: 'stockDetails'
    }
  },
  computed: {},
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    testClick() {
      this.$refs['commonList'].handleFilter({
        goods_name: '111'
      })
    },
    listRowClick(data) {
      this.visible = true
    }
  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
