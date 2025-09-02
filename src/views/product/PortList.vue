<!--
 * @Descripttion:接口管理
 * @Author: etong
 * @Date: 2023-03-14 15:40:36
 * @LastEditors: WangQi
 * @LastEditTime: 2023-03-17 17:17:58
-->
<template>
  <div class="app-container">
    <el-tabs v-model.trim="activeName" type="card">
      <el-tab-pane label="平台系统管理" name="PlatformSystemManagement">
        <keep-alive>
          <CommonList v-if="activeName==docModel1" ref="commonList" :offset-y="offsetY" :module-prop="modules" :doc-model-prop="docModel1" @rightMenuOperation="rightMenuOperation">
            <template slot="listTopRightOprSlots">
              <el-button class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
            </template>
            <template slot="contextMenuItemSlots">
              <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handlePlatformOnOff('system')">
                <span>{{ activeTableRow.status===10? '状态关闭':'状态开启' }}</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
      <el-tab-pane label="API管理" name="PlatformApiManagement">
        <keep-alive>
          <CommonList v-if="activeName==docModel2" ref="commonList" :offset-y="offsetY" :module-prop="modules" :doc-model-prop="docModel2" @rightMenuOperation="rightMenuOperation">
            <template slot="listTopRightOprSlots">
              <el-button class="filter-item primary-btn hasIcon-btn" round type="primary" icon="el-icon-plus" @click="handleCreate">新增</el-button>
            </template>
            <template slot="contextMenuItemSlots">
              <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handlePlatformOnOff('api')">
                <span>{{ activeTableRow.status===10? '状态关闭':'状态开启' }}</span>
              </el-dropdown-item>
            </template>
          </CommonList>
        </keep-alive>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { PlatformSystemOnOff, PlatformApiOnOff } from '@/api/DistributeList'
export default {
  name: 'PortList',
  components: {
    CommonList
  },
  data() {
    return {
      activeName: 'PlatformSystemManagement',
      docModel1: 'PlatformSystemManagement',
      docModel2: 'PlatformApiManagement',
      modules: 'erp',
      offsetY: 80,
      activeTableRow: {}
    }
  },
  methods: {
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    handleCreate() {
      this.$refs.commonList.$refs.commonListSearch.handleCreate()
    },
    handlePlatformOnOff(type) {
      (type === 'system' ? PlatformSystemOnOff : PlatformApiOnOff)({
        id: this.activeTableRow.id
      }).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message.success('操作成功！')
          this.$refs.commonList && this.$refs.commonList.getList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    }
  }
}
</script>
