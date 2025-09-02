<!--
 * @Descripttion: 红人广告验收
 * @Author: etong
 * @Date: 2022-04-27 15:38:25
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2025-04-14 13:20:11
-->
<template>
  <div>
    <CommonList
      ref="commonList"
      :module-prop="module"
      doc-model-prop="JDShopSettlement"
      @rightMenuOperation="rightMenuOperation"
    >
      <template slot="listTopRightOprSlots">
        <el-button round class="filter-item hasIcon-btn" @click="handleAddSetSettlement()">推送记账</el-button>
      </template>
      <template slot="contextMenuItemSlots">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleOpenDetail(activeTableRow)">
          <span>查看</span>
        </el-dropdown-item>
      </template>
    </CommonList>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import {
  PushJdSettleOrderToNc
} from '@/api/finance/tobSalesSettlement'
export default {
  name: 'TobSalesSettlementList',
  components: {
    CommonList
  },
  props: {},
  data() {
    return {
      module: 'nc',
      activeTableRow: {}
    }
  },
  methods: {

    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },

    /**
     * @description: 查看详情 _path 跳转路径
     * @param {*} row
     * @return {*}
     */
    handleOpenDetail(row) {
      this.$router.push({
        path: '/finance/TobSalesSettlement/Detail',
        query: {
          id: row.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.$route.path
        }
      })
    },

    /**
     * @description: 推送记账功能
     * @return {*}
     */
    handleAddSetSettlement() {
      // 获取选中行数据
      const listQuery = this.$refs.commonList.listQuery
      this.$confirm('确认推送选中记录到NC记账系统?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        // 显示加载状态
        const loading = this.$loading({
          lock: true,
          text: '正在推送记账...',
          spinner: 'el-icon-loading',
          background: 'rgba(0, 0, 0, 0.7)'
        })

        PushJdSettleOrderToNc(listQuery).then(response => {
          loading.close()
          if (response.data.res_status_code === '0') {
            this.$message.success(response.data.res_message)
            // 刷新列表
            this.$refs.commonList.getList()
          } else {
            this.$message.error(response.data.res_message || '推送记账失败')
          }
        }).catch(error => {
          loading.close()
          this.$message.error('推送记账失败：' + error.message)
        })
      }).catch(() => {
        this.$message.info('已取消推送')
      })
    }
  }
}
</script>

