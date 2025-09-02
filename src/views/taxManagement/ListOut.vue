<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <!-- <el-tab-pane label="商品价格及库存一览" name="GoodsPriceAsStore" v-if="checkPermissionByMeta('GoodsPriceAsStore',this.$route.meta.page_functions)=='9'">
      </el-tab-pane>
      <el-tab-pane label="【内部】商品价格及库存一览" name="InteriorGoodsPriceAsStore" v-if="checkPermissionByMeta('InteriorGoodsPriceAsStore',this.$route.meta.page_functions)=='9'">
      </el-tab-pane> -->
      <el-tab-pane label="总代、自有品牌价格设定一览" name="AgencyAsOwnbrand" v-if="checkPermissionByMeta('AgencyAsOwnbrand',this.$route.meta.page_functions)=='9'">
      </el-tab-pane>
      <el-tab-pane label="平台价格设定一览" name="PlatformPrice" v-if="checkPermissionByMeta('PlatformPrice',this.$route.meta.page_functions)=='9'">
      </el-tab-pane>
    </el-tabs>
    <!-- <GoodsPriceAsStore v-show="checkPermissionByMeta('GoodsPriceAsStore',this.$route.meta.page_functions)=='9' && activeName=='GoodsPriceAsStore'" :height='height-50'></GoodsPriceAsStore>
    <InteriorGoodsPriceAsStore v-show="checkPermissionByMeta('InteriorGoodsPriceAsStore',this.$route.meta.page_functions)=='9' && activeName=='InteriorGoodsPriceAsStore'" :height='height-50'></InteriorGoodsPriceAsStore> -->
    <AgencyAsOwnbrand v-show="checkPermissionByMeta('AgencyAsOwnbrand',this.$route.meta.page_functions)=='9' && activeName=='AgencyAsOwnbrand'" :height='height-50' @handleHandoverToPlatform="handleHandoverToPlatform"></AgencyAsOwnbrand>
    <PlatformPrice ref="platformPrice" :query="query" v-show="checkPermissionByMeta('PlatformPrice',this.$route.meta.page_functions)=='9' && activeName=='PlatformPrice'" :height='height-50'></PlatformPrice>
  </div>
</template>
<script>
import GoodsPriceAsStore from './components/GoodsPriceAsStore';
import InteriorGoodsPriceAsStore from './components/InteriorGoodsPriceAsStore';
import AgencyAsOwnbrand from './components/AgencyAsOwnbrand';
import PlatformPrice from './components/PlatformPrice';
import checkPermissionByMeta from "@/utils/permissionByMeta"; // 权限判断函数
export default {
  name: 'listOut',
  data () {
    return {
      activeName: "AgencyAsOwnbrand", // GoodsPriceAsStore
      query: {},
      _refs: {}
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    GoodsPriceAsStore,
    InteriorGoodsPriceAsStore,
    AgencyAsOwnbrand,
    PlatformPrice
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName;
    }
  },
  async mounted () {
    await this.$nextTick();
    this._refs = this.$refs;
  },
  methods: {
    checkPermissionByMeta,
    // 总代自有品牌平台价格点击跳转tab
    handleHandoverToPlatform(query) {
      if(query.tabName === 'PlatformPrice') { // 平台价格设定一览
      setTimeout(() => {
        this.$set(this._refs.platformPrice.listQuery, 'goods_no', query.goods_no);
        this.$set(this._refs.platformPrice.listQuery, 'goods_no_equal', query.goods_no);
        this.$set(this._refs.platformPrice.listQuery, 'warehouse_no', query.warehouse_no);
        this._refs.platformPrice.handleFilter();
        this.activeName = query.tabName;
　　　　}, 0)
      }
    }
  }
}
</script>
<style lang="scss" scoped>

</style>
