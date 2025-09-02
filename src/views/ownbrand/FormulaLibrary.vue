<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="配方列表" name="FormulaList">
        <FormulaList v-if="activeName=='FormulaList'" :height='height-50'></FormulaList>
      </el-tab-pane>
      <el-tab-pane label="商品表" name="GoodsList">
        <GoodsList v-if="activeName=='GoodsList'" :height='height-50'></GoodsList>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import FormulaList from './components/FormulaList';
import GoodsList from './components/GoodsList';
export default {
  name: 'cstoreGoodList',
  data () {
    return {
      activeName: "FormulaList"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    FormulaList,
    GoodsList,
  }
}
</script>
<style scoped lang="scss">

</style>
