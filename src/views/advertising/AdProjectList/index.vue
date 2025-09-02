<!--
 * @Descripttion: 广告项目列表
 * @Author: etong
 * @Date: 2022-04-12 09:44:57
 * @LastEditors: WangQi
 * @LastEditTime: 2023-02-20 17:03:56
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="modules" doc-model-prop="AdProjectModule">
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-plus" @click.native="handleOpenDialog(slotProps)">
          <span>新建推广</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogVisiblePromotion" :append-to-body="true" :close-on-click-modal="false" title="新建推广" width="80%" >
      <CreatePromotion ref="CreatePromotion" operation-type="1" @handleCloseDialog="handleCloseDialog" />
    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import CreatePromotion from '@/views/advertising/components/CreatePromotion'
export default {
  name: 'AdProjectList',
  components: {
    CommonList,
    CreatePromotion
  },
  data() {
    return {
      activeTableRow: {},
      modules: 'hr',
      dialogVisiblePromotion: false
    }
  },
  methods: {
    handleOpenDialog(row) {
      this.dialogVisiblePromotion = true
      this.$nextTick(() => {
        this.$refs.CreatePromotion && this.$refs.CreatePromotion.handleInit(row.scopeRow)
      })
    },
    handleCloseDialog(type) {
      this.dialogVisiblePromotion = false
      if (type !== 'cancel') {
        this.$refs.commonList && this.$refs.commonList.getList()
      }
    }
  }
}
</script>

