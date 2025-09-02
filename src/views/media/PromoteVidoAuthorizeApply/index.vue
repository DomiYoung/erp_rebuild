<!--
 * @Descripttion: 视频授权申请
 * @Author: sr
 * @Date: 2023-06-12 15:38:25
 * @LastEditors: sr
 * @LastEditTime: 2023-06-12 15:38:25
-->
<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" doc-model-prop="PromoteVidoAuthorizeApplyModule" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item :disabled="activeTableRow.approvalStatus!= 0" size="mini" icon="el-icon-edit-outline" @click.native="handleDelete(activeTableRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import {
  DeleteVidoApplyByIds
} from '@/api/media'
export default {
  name: 'PromoteVidoAuthorizeApply',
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
     * @description: 删除
     * @param {type}
     * @return {type}
     */
    handleDelete(row) {
      const params = {
        ids: [row.id]
      }
      DeleteVidoApplyByIds(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$refs.commonList && this.$refs.commonList.getList()
        }
      })
    }

  }
}
</script>
<style lang='scss' scoped>

</style>
