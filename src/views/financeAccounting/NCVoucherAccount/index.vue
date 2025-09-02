<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-08-16 14:55:18
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-23 17:59:02
 * @FilePath: \oak\src\views\financeAccounting\NCVoucherAccount\index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE%E7%9A%84
-->
<template>
  <div>
    <CommonList ref="commonList" :module-prop="modules" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
      <template slot="listTopRightOprSlots" slot-scope="topRightSlotData">
        <el-button
          v-if="isShowBatchPush"
          v-waves
          :loading="BatchPushLoading"
          class="filter-item primary-btn hasIcon-btn"
          type="primary"
          round
          @click="handleBatchPush(topRightSlotData.scopeData)"
        >批量推送</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleDelete()">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  PushDataToNc,
  DeleteSelectVoucherList
} from '@/api/financeAccounting/NCVoucherAccount'

export default {
  name: 'NCVoucherAccount',
  components: {
    CommonList
  },
  directives: {
    waves
  },
  data() {
    return {
      BatchPushLoading: false,
      docModel: 'NCVoucherAccount',
      modules: 'nc',
      activeTableRow: {}
    }
  },
  computed: {
    // 是否显示批量推送按钮
    isShowBatchPush() {
      return this.checkPermissionByMeta('BatchPush', this.$route.meta.page_functions) === '9'
    }
  },
  methods: {
    checkPermissionByMeta,
    /**
     * @description: 批量推送
     * @param {Object} topRightSlotData 顶部右侧插槽数据
     * @returns {Promise<void>}
     */
    async handleBatchPush(topRightSlotData) {
      const { listQueryDatas: {
        createdate,
        sourcecode,
        template_name,
        oak_record_no,
        business_type_name,
        orgcode,
        shop
      }} = topRightSlotData

      if (!createdate) {
        this.$message.warning('请选择记账时间')
        return
      }

      try {
        this.BatchPushLoading = true
        const response = await PushDataToNc({
          createdate,
          sourcecode,
          template_name,
          oak_record_no,
          business_type_name,
          orgcode,
          shop
        })
        const { res_status_code, res_message } = response.data

        if (Number(res_status_code) === 0) {
          this.$message.success('推送成功')
        } else {
          this.$message.error(res_message)
        }
      } catch (error) {
        console.error('批量推送失败:', error)
        this.$message.error('推送失败，请稍后重试')
      } finally {
        this.BatchPushLoading = false
      }
    },

    /**
     * @description: 右键操作
     * @param {*} data
     */
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 删除
     */
    handleDelete() {
      this.$confirm('是否确认删除？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        DeleteSelectVoucherList({
          id: this.activeTableRow.id
        }).then(res => {
          if (res.data.res_status_code === '0') {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.$refs.commonList && this.$refs.commonList.getList()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      })
    }
  }
}
</script>

