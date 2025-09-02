<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="原料列表" name="MaterialList">
      </el-tab-pane>
      <el-tab-pane label="INCI" name="InicList">
      </el-tab-pane>
      <el-tab-pane label="属性表" name="AttributeList">
      </el-tab-pane>
    </el-tabs>
    <MaterialList v-show="activeName=='MaterialList'" ref="MaterialList" :height='height-50'></MaterialList>
    <AttributeList v-show="activeName=='AttributeList'" ref="AttributeList" :height='height-50'></AttributeList>
    <InicList v-show="activeName=='InicList'" ref="InicList" :height='height-50'></InicList>
  </div>
</template>
<script>
import MaterialList from './components/MaterialList';
import AttributeList from './components/AttributeList';
import InicList from './components/InicList';
export default {
  name: 'cstoreGoodList',
  data () {
    return {
      activeName: "MaterialList"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    MaterialList,
    AttributeList,
    InicList
  },
  methods: {
    handleClick(tab, event) {
      if(tab.index === "0") {
        this.$refs["MaterialList"].getInfo();
        this.$refs["MaterialList"].getList();
      }else if(tab.index === "1") {
        this.$refs["MaterialList"].getInfo();
        this.$refs["MaterialList"].getList();
      }else {
        this.$refs["MaterialList"].getInfo();
        this.$refs["MaterialList"].getList();
      }
    }
  }
}
</script>
<style scoped lang="scss">

</style>


