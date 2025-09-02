<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane v-if="checkPermissionByMeta('GoodsList',this.$route.meta.page_functions)=='9'" label="C店商品列表" name="GoodsList">
      </el-tab-pane>
      <el-tab-pane v-if="checkPermissionByMeta('NewGoodsList',this.$route.meta.page_functions)=='9'" label="提新列表" name="NewGoodsList">
      </el-tab-pane>
    </el-tabs>
    <GoodsList v-show="checkPermissionByMeta('GoodsList',this.$route.meta.page_functions)=='9'&& activeName=='GoodsList'" :height='height-50'></GoodsList>
    <NewGoodsList v-show="checkPermissionByMeta('NewGoodsList',this.$route.meta.page_functions)=='9'&& activeName=='NewGoodsList'" :height='height-50'></NewGoodsList>
  </div>
</template>
<script>
import GoodsList from './components/GoodsList';
import NewGoodsList from './components/NewGoodsList';
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: 'cstoreGoodList',
  data () {
    return {
      activeName: "GoodsList"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    GoodsList,
    NewGoodsList,
  },
  methods: {
    checkPermissionByMeta,
  },
  created() {
    if (sessionStorage.CstorGoodsActiveName) {
      this.activeName = sessionStorage.CstorGoodsActiveName;
    }
  },
}
</script>
<style scoped lang="scss">

</style>


