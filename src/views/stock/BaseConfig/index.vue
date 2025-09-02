<!--
 * @Author: etong
 * @Date: 2021-04-07 17:17:36
 * @LastEditTime: 2025-02-12 14:01:17
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\stock\BaseConfig\index.vue
 * Think first, Program later
-->
<template>
  <div class="app-container padding-10-container">
    <el-tabs v-model="activeName" v-trim type="card">
      <!-- <el-tab-pane label="部门用途配置" name="BmuseConfig">
        <BmuseConfig v-if="activeName=='BmuseConfig'" :height="height-50" />
      </el-tab-pane> -->
      <el-tab-pane label="用途管理" name="UseManagement">
        <keep-alive>
          <UseManagement v-if="activeName=='UseManagement'" :height="height-50" />
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="目的管理" name="AimManagement">
        <keep-alive>
          <AimManagement v-if="activeName=='AimManagement'" :height="height-50" />
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>

</template>

<script>
// import BmuseConfig from '../components/BmuseConfig'
import UseManagement from '../components/UseManagement'
import AimManagement from '../components/AimManagement'
export default {
  name: 'BaseConfig',
  components: {
    // BmuseConfig,
    UseManagement,
    AimManagement
  },
  props: {
    height: {
      type: Number,
      default: process.env.BASE_HEIGHT
    }
  },
  data() {
    return {
      activeName: 'UseManagement'
    }
  }
}
</script>
