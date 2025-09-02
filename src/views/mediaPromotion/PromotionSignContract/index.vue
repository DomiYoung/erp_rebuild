<!--
 * @Author: yangtao yangtao@shjinjia.com.cn
 * @Date: 2024-03-18 11:29:23
 * @LastEditors: yangtao yangtao@shjinjia.com.cn
 * @LastEditTime: 2024-03-19 16:19:36
 * @FilePath: \oak\src\views\mediaPromotion\PromotionSignContract\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="采买合同签署" name="kolPurchase">
        <SignContractList v-if="activeName == 'kolPurchase'" ref="kolPurchase" sign-type="kolPurchase"/>
      </el-tab-pane>
      <el-tab-pane label="补充协议签署" name="cancelCooperation">
        <SignContractList v-if="activeName == 'cancelCooperation'" ref="cancelCooperation" sign-type="cancelCooperation"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import SignContractList from './SignContractList'

export default {
  name: 'PromotionSignContract',
  components: { SignContractList },
  data() {
    return {
      activeName: 'kolPurchase'
    }
  },
  methods: {
    handleClick(tab) {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }
  }
}
</script>

<scss lang="scss" scoped>
  .advancedBtn {
    margin: 0px 0 -20px 0;
  }
</scss>
