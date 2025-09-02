<template>
  <div id="specificID" class="app-container padding-10-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="店铺&仓库关系" name="first">
        <StoreWarehouseRelationship v-if="activeName=='first'" ref="first"/>
      </el-tab-pane>
      <el-tab-pane label="店铺&物流关系" name="second">
        <StoreLogisticsRelationship v-if="activeName=='second'" ref="second"/>
      </el-tab-pane>
      <el-tab-pane label="新增物流" name="third">
        <AddLogisticsRelationship v-if="activeName=='third'" ref="third" />
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
import StoreWarehouseRelationship from './components/StoreWarehouseRelationship'
import StoreLogisticsRelationship from './components/StoreLogisticsRelationship'
import AddLogisticsRelationship from './components/AddLogisticsRelationship'
export default {
  name: 'StoreWarehouseLogisticsRelationship',
  components: {
    // 组件的引用
    StoreWarehouseRelationship,
    StoreLogisticsRelationship,
    AddLogisticsRelationship
  },
  props: {
    // 父辈向子辈传参
  },
  data() {
    return {
      activeName: 'first'
    }
  },
  computed: {
    // 计算属性
  },
  watch: {
    // 监测变化
  },
  created() {
    // 实例被创建之后时干些事情
  },
  updated() {
    // 页面更新时干些事情
  },
  destroyed() {
    // 页面销毁时干些事情
  },
  methods: {
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }

  }
}
</script>
<style lang="scss" scoped>
  #specificID {
    padding: 20px;
    background-color: #ffffff !important;
  }
</style>
