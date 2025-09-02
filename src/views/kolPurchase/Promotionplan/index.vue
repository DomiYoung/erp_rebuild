<template>
  <div >
    <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="goHandle(activeTableRow)">
          <span>查看方案详情</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="checkHandle(activeTableRow,'OverviewPlan')">
          <span>进入方案概览</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-s-promotion" @click.native="checkHandle(activeTableRow,'PlanDetails')">
          <span>进入方案推广明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'AdPublishList',
  components: {
    CommonList
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      module: 'celeb',
      docModel: 'PromotionPlanModule'
    }
  },
  methods: {
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 进入方案推广明细
    checkHandle(row,name) {
      this.$router.push({
        path: '/kolPurchase/PromotionPlanApplicantDetails',
        query: {
          id: row.id,
          type: 2, // 1 新增, 2 编辑 3查看 4复制
          name,
          t: +new Date(),
          backPath: this.$route.path
        }
      })
    },

    // 进入方案详情
    goHandle(row) {
      this.$router.push({
        name: 'PromotionplanDetail',
        query: {
          id: row.id,
          type: 3, // 1 新增, 2 编辑 3查看 4复制
          t: +new Date(),
          backPath: this.$route.path
        }
      })
    }

  }
}
</script>
