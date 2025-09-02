<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-18 18:11:22
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots">
        <el-button round type="primary" icon="el-icon-plus" class="filter-item primary-btn hasIcon-btn" @click="handleAdd">新增</el-button>
        <el-button v-waves round icon="el-icon-download" class="filter-item hasIcon-btn" @click="handleExport()" >导出</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleEdd(activeTableRow)">
          <span>编辑</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 新增组件 -->
    <AddInventoryCom ref="addInventoryCom" @refresh="refreshList" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import AddInventoryCom from './components/AddInventoryCom'
export default {
  name: 'warehouseStockConfig',
  components: {
    CommonList,
    AddInventoryCom
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'WarehouseStockConfig',
      module: 'erp',
      activeTableRow: {}
    }
  },
  computed: {},
  watch: {

  },
  methods: {
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    handleAdd() {
      this.$refs.addInventoryCom.openHandle()
    },
    // 编辑
    handleEdd(row) {
      this.$refs.addInventoryCom.openHandle(row)
    },

    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    },

    // 刷新列表
    refreshList() {
      const formInstance = this.$refs['commonList']
      formInstance.handleFilter()
    }
  }
}
</script>
