<template>
  <div>
    <CommonList ref="commonList" :select-init="selectInit" module-prop="sso" doc-model-prop="UserSystemPermissions">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="loadingStop" class="filter-item " type="primary" @click="handleReconciliation(multipleData.scopeData,0)">批量停用</el-button>
        <el-button v-waves :loading="loadingStart" class="filter-item " type="primary" @click="handleReconciliation(multipleData.scopeData,1)">批量启用</el-button>
      </template>
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.Status === 1" :disabled="exportDisable" size="mini" icon="el-icon-warning-outline" @click.native="handleStop(slotProps.scopeRow,0)">
          <span>停用</span>
        </el-dropdown-item>
        <el-dropdown-item v-else :disabled="exportDisable" size="mini" icon="el-icon-warning-outline" @click.native="handleStop(slotProps.scopeRow,1)">
          <span>启用</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import {
  UpdateStatus
} from '@/api/systemApi/orderChangeWarehouseMark'
export default {
  name: 'UserSystemPermissionsList',
  components: {
    CommonList
  },
  data() {
    return {
      logData: {},
      exportDisable: false,
      loadingStop: false,
      loadingStart: false
    }
  },
  created() {

  },
  methods: {
    // 停用
    handleStop(row, status) {
      const list = [row.id]
      this.UpdateStatus(list, status)
    },
    // 批量停用
    handleReconciliation(row, status) {
      const list = row.map(item => item.id)
      console.log(list)
      this.UpdateStatus(list, status)
    },
    UpdateStatus(list, status) {
      console.log('row', list)
      this.$confirm(`确认${status ? '启用' : '停用'}该系统?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        status ? this.loadingStart = true : this.loadingStop = true
        const params = {
          status: status,
          ids: list
        }
        console.log('params', params)
        UpdateStatus(params).then((response) => {
          if (+response.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: `${status ? '启用' : '停用'}成功`
            })
            this.$refs['commonList'].handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: '已取消操作'
        })
      }).finally(() => {
        status ? this.loadingStart = false : this.loadingStop = false
      })
    },
    // 默认 状态!==草稿 不可勾选
    selectInit(row, index) {
      if (row.status !== 0) {
        return true
      } else {
        return false
      }
    }
  }
}
</script>
   <style lang='scss' scoped>

   </style>

