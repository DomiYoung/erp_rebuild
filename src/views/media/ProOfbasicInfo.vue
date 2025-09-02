<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2021-03-02 11:37:49
 * @LastEditors: your name
 * @LastEditTime: 2023-07-10 16:08:33
-->
<template>
  <div class="app-container padding-tabs">
    <el-tabs v-trim v-model="activeName" type="card" @tab-click="handleClick">
      <el-tab-pane label="品牌基础信息" name="BrandBasicInfo">
        <BrandBasicInfo ref="BrandBasicInfo"/>
      </el-tab-pane>
      <el-tab-pane label="广告商" name="AdvProviderList">
        <AdvProviderList ref="AdvProviderList"/>
      </el-tab-pane>
      <el-tab-pane label="红人结算公司" name="RedOrganization">
        <RedOrganization ref="RedOrganization"/>
      </el-tab-pane>
      <el-tab-pane label="红人签约机构" name="RedOrganizCopy">
        <RedOrganizCopy ref="RedOrganizCopy"/>
      </el-tab-pane>
      <el-tab-pane v-if="checkPermissionByMeta('redParamsSet',this.$route.meta.page_functions)=='9'" label="红人参数设置" name="RedParamsSet">
        <RedParamsSet ref="RedParamsSet"/>
      </el-tab-pane>
      <el-tab-pane label="品牌广告设置" name="Brandsetting">
        <Brandsetting ref="Brandsetting"/>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import BrandBasicInfo from './components/BrandBasicInfo'
import AdvProviderList from './components/AdvProviderList'
import RedParamsSet from './components/RedParamsSet'
import RedOrganization from './components/RedOrganization'
import RedOrganizCopy from './components/RedOrganizCopy'
import Brandsetting from './components/Brandsetting'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ProOfbasicInfo',
  components: { BrandBasicInfo, AdvProviderList, RedParamsSet, RedOrganization, RedOrganizCopy, Brandsetting, checkPermissionByMeta },
  data() {
    return {
      activeName: 'BrandBasicInfo',
      height: 700
    }
  },
  created() {
    if (this.$route.query.activeName) {
      this.activeName = this.$route.query.activeName
    }
  },
  methods: {
    checkPermissionByMeta,
    handleClick(tab, event) {
      this.$nextTick(() => {
        this.$refs[this.activeName].resizeTable()
      })
    }
  }
}
</script>
