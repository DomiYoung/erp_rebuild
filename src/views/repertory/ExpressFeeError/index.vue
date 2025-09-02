<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="ExpressFeeError"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="contextMenuItemSlots">
        <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleView(activeTableRow)"
        >
          <span>查看明细</span>
        </el-dropdown-item>
        <!-- <el-dropdown-item
          size="mini"
          icon="el-icon-edit-outline"
          @click.native="handleRefresh()"
        >
          <span>刷新纪录</span>
        </el-dropdown-item> -->
      </template>
    </CommonList>
    <!-- 弹框 -->
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
export default {
  name: 'ExpressFeeError',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      activeTableRow: {},
      module: 'nc',
      type: null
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
    handleRefresh(val) {},
    /**
     * @description: 查看
     * @param {type}
     * @return {type}
     */
    handleView(row) {
      this.$router.push({
        name: 'expressFeeErrorDetail',
        query: {
          t: +new Date(),
          row: JSON.stringify(row),
          type: 3,
          parent_t: this.$route.query.t,
          backUrl: '/nc/commonList/repertory/ExpressFeeError'
        }
      })
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
