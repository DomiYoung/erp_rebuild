<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card" >
      <el-tab-pane label="CFDA申请跟踪" name="CFDAListcomponent">
        <keep-alive>
          <CFDAListcomponent />
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="CFDA管理" name="CFDAManagement">
        <keep-alive>
          <CFDAManagement />
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="商品CFDA对应" name="CFDAContrastGoods">
        <keep-alive>
          <CFDAContrastGoods/>
        </keep-alive>
      </el-tab-pane>

    </el-tabs>
  </div>

</template>

<script>
import CFDAListcomponent from './components/CFDAListcomponent'
import CFDAManagement from './components/CFDAManagement'
import CFDAContrastGoods from './components/CFDAContrastGoods'

export default {
  name: 'CFDAList',
  components: {
    CFDAListcomponent,
    CFDAManagement,
    CFDAContrastGoods
  },
  props: {
    // height: {
    //   type: Number
    // }
  },
  data() {
    return {
      activeName: 'CFDAListcomponent'
    }
  },
  activated() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {

  } // 如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
