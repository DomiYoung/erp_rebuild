<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-06-26 16:10:09
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-22 10:44:40
 * @FilePath: \oak\src\views\kolPurchase\CelebLaunchModule\index.vue
 * @Description: 推广发布列表
-->
<template>
  <div>
    <CommonList ref="commonList" module-prop="celeb" doc-model-prop="CelebLaunchModule">
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(slotProps.scopeRow)">
          <span>查看详情</span>
        </el-dropdown-item>
      </template>
      <template slot="launch_no" slot-scope="slotProps">
        <a @click="handleOpenDetail(slotProps.row)">{{ slotProps.row.launch_no }}</a>
      </template>
    </CommonList>
    <PromotionPublishDrawer ref="PromotionPublish" @handleEmitList="handleGetList" />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import PromotionPublishDrawer from '@/views/kolPurchase/components/PromotionPublishDrawer'
import waves from '@/directive/waves' // Waves directive

export default {
  name: 'CelebLaunchModuleList',
  components: {
    CommonList,
    PromotionPublishDrawer
  },
  directives: {
    waves
  },

  data() {
    return {

    }
  },
  methods: {
    handleOpenDetail(row) {
      const currentRowData = {
        workId: row.work_id,
        launchId: row.launch_id
      }
      this.$refs.PromotionPublish.handleOpen(currentRowData)
    },
    handleGetList() {
      this.$refs.commonList && this.$refs.commonList.getList()
    }
  }
}
</script>
