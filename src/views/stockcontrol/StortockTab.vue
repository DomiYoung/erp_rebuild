<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="缺货一览" name="StockoutList">
        <StockoutList ref="StockoutList"/>
      </el-tab-pane>
      <el-tab-pane label="保宏调拨提醒" name="ShortageSupply">
        <ShortageSupply ref="ShortageSupply"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import StockoutList from './components/StockoutList'
import ShortageSupply from './components/ShortageSupply'

export default {
  name: 'ProOfbasicInfo',
  components: { StockoutList, ShortageSupply },

  data() {
    return {
      activeName: 'StockoutList'
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.$nextTick(() => {
          this.$refs[this.activeName].resizeTable()
        })
      })
    }
  }
}
</script>
