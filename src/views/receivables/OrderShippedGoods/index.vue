<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-07-12 15:48:45
 * @LastEditors: WangQi
 * @LastEditTime: 2022-07-18 18:11:22
-->
<template>
  <div>
    <div>
      <CommonList ref="commonList" :module-prop="module" :doc-model-prop="docModel" @rightMenuOperation="rightMenuOperation">
        <template slot="contextMenuItemSlots">
          <el-dropdown-item size="mini" icon="el-icon-delete" @click.native="handleView(activeTableRow)">
            <span>查看</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
export default {
  name: 'warehouseStockConfig',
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
      docModel: 'OrderShippedGoodsModule',
      module: 'nc',
      activeTableRow: {}
    }
  },
  computed: {},
  watch: {

  },
  methods: {
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    /**
     * @description: 查看
     * @param {type}
     * @return {type}
     */
     handleView(row) {
      const {period,orgcode,goods_no} = row
      this.$router.push({
        name: 'OrderShippedGoodsListDetail',
        query: {
          t: +new Date(),
          period,
          orgcode,
          goods_no,
          type: 3,
          parent_t: this.$route.query.t,
          backUrl: '/nc/commonList/receivables/OrderShippedGoodsModule'
        }
      })
    },

    handleExport() {
      const formInstance = this.$refs['commonList']
      formInstance.handleExport()
    }
  }
}
</script>
