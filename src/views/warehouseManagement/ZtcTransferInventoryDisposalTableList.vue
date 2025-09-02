<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="nc" doc-model-prop="ZtcTransferInventoryDisposal" @rightMenuOperation="rightMenuOperation">
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="saveLoading" class="filter-item " @click="handleCreatZtcOutOrder(multipleData.scopeData)">生成NC推送单</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.has_postdata === 1" size="mini" icon="el-icon-check" loading @click.native="handleOpenNCDetail(activeTableRow)">
          <span>查看NC推送单</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleOpenDetail(activeTableRow)">
          <span>查看明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import {
  CreatZtcOutOrder
} from '@/api/ztcTransferIoCheck'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'ZtcTransferInventoryDisposalTableList',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      activeTableRow: {},
      saveLoading: false

    }
  },
  computed: {},
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,

    /**
     * @description: 右键操作
     * @param {*} row
     * @return {*}
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看详情
     * @param {*} row
     * @return {*}
     */
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },

    /**
     * @description: 只能选待审核和无需审核
     * @param {*} row
     * @return {*}
     */

    selectInit(row, index) {
      if (row.approval_status === 2 && row.has_postdata !== 1) {
        return true
      } else {
        return false
      }
    },

    /**
       * @description:生成NC推送单
       * @param {type}
       * @return {type}
       */

    handleCreatZtcOutOrder(multipleData) {
      const result = multipleData.map(item => item.id)
      const params = {
        ids: result
      }
      this.saveLoading = true
      CreatZtcOutOrder(params).then(response => {
        this.saveLoading = false
        if (+response.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '生成NC推送单成功'
          })
          this.$refs['commonList'].handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
       * @description:查看NC推送单
       * @param {type}
       * @return {type}
       */

    handleOpenNCDetail(row) {
      this.$router.push({
        path: '/nc/commonList/warehouseManagement/ztcOtherOutOrderTableList',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: '/nc/commonList/warehouseManagement/ztcTransferInventoryDisposalTableList'
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
