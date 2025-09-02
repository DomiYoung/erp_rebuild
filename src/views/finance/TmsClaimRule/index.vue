<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="TmsClaimRule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEnable(activeTableRow)">
          <span>{{ activeTableRow.is_disabled? '启用' :'禁用' }}</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import { Enable } from "@/api/finance";
export default {
  name: 'AdvertisingToolsList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'nc'
    }
  },
  methods: {
    /**
    * @description: 右键
    * @param {type}
    * @return {type}
    */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
    * @description: 启禁用
    * @param {type}
    * @return {type}
    */
    handleEnable(row) {
      const title = row.is_disabled ? '启用' : '禁用'
      this.$confirm(`确认${title}？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            // 启用传0 禁用传1
            enable: row.is_disabled ? 0 : 1,
            id: row.id
          }
          Enable(params).then(response => {
            if (response.data.res_status_code === '0') {
              this.$message({
                type: 'success',
                message: `${title}成功！`
              })
              this.$refs.commonList && this.$refs.commonList.getList()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
