<!--
 * @Descripttion: 主赠品配置清单
 * @Author: etong
 * @Date: 2022-04-22 10:39:10
 * @LastEditors: WangQi
 * @LastEditTime: 2023-07-13 13:29:38
-->
<template>
  <div class="app-container">
    <el-tabs v-model.trim="activeName" type="card">
      <el-tab-pane label="必为主品" name="GetFreeGoodsConfigMainList">
        <keep-alive>
          <FreeGoodsConfig v-if="activeName=='GetFreeGoodsConfigMainList'" :active-name="activeName" />
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="含主品必为赠品" name="GetFreeGoodsConfigFreeList">
        <keep-alive>
          <FreeGoodsConfig v-if="activeName=='GetFreeGoodsConfigFreeList'" :active-name="activeName" />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import FreeGoodsConfig from './commponent/List'

export default {
  components: {
    FreeGoodsConfig
  },
  data() {
    return {
      activeName: 'GetFreeGoodsConfigMainList'
    }
  }

}
</script>
