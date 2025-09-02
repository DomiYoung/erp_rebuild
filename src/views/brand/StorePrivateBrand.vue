<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="店铺私有品牌" name="StorePrivateBrandDetail">
      </el-tab-pane>
      <el-tab-pane label="店铺私有商品" name="StorePrivateGoods">
      </el-tab-pane>
    </el-tabs>
    <StorePrivateGoods ref="StorePrivateGoods" v-show="activeName=='StorePrivateGoods'" :height='height-50'></StorePrivateGoods>
    <StorePrivateBrandDetail v-show="activeName=='StorePrivateBrandDetail'" :height='height-50'></StorePrivateBrandDetail>
  </div>
</template>

<script>
import StorePrivateGoods from './components/StorePrivateGoods'
import StorePrivateBrandDetail from './components/StorePrivateBrandDetail'
export default {
  name: 'StorePrivateBrand',
  data () {
    return {
      activeName: "StorePrivateBrandDetail"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    StorePrivateBrandDetail,
    StorePrivateGoods,
  }
}
</script>
