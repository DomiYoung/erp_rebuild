<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="AdvertisingToolsModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-edit-outline" @click.native="handleEnable(activeTableRow)">
          <span>{{ activeTableRow.status === '1' ? '禁用' :'启用' }}</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import Api from '@/api/platformRecharge/index'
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
      module: 'celeb'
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
      const title = row.status === '1' ? '禁用' : '启用'
      this.$confirm(`确认${title}？`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            action: row.status === '1' ? '0' : '1',
            id: row.id,
            edit_type: 2
          }
          Api.EditPlateBaseDate(params).then(response => {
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
