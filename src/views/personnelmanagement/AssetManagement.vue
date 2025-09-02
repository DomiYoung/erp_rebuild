<template>
  <div class="app-container">
    <el-tabs v-trim v-model="activeName" type="card">
      <el-tab-pane label="资产列表" name="assetList">
      </el-tab-pane>
      <el-tab-pane label="部门人员列表" name="departmentStaffList">
      </el-tab-pane>
    </el-tabs>
    <AssetList v-if="activeName=='assetList'" :height='height-50'></AssetList>
    <DepartmentStaffList v-if="activeName=='departmentStaffList'" :height='height-50'></DepartmentStaffList>
  </div>
</template>

<script>
import AssetList from './components/AssetList'
import DepartmentStaffList from './components/DepartmentStaffList'
export default {
  name: 'assetManagement',
  data () {
    return {
      activeName: "assetList"
    }
  },
  props: {
    height: {
      type: Number,
      default:process.env.BASE_HEIGHT
    }
  },
  components: {
    AssetList,
    DepartmentStaffList,
  }
}
</script>
