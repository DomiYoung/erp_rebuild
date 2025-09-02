<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-08-09 14:33:59
 * @LastEditors: WangQi
 * @LastEditTime: 2022-09-06 15:08:44
-->
<template>
  <div class="">
    <!-- 运费对账调整单列表 -->
    <div>
      <CommonList ref="commonList" module-prop="recon" doc-model-prop="NcReconAdjustmentOrder" @rightMenuOperation="rightMenuOperation" >
        <template slot="contextMenuListSlots" slot-scope="slotProps">
          <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleOpenDetail(activeTableRow)">
            <span>查看</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-download" @click.native="handleExport(slotProps)">
            <span>导出明细</span>
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'

export default {
  name: 'NcReconAdjustmentOrderTableList',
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
      activeTableRow: {}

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
    exportBlob,
    // 右键操作
    rightMenuOperation(data) {
      this.activeTableRow = data.row
    },
    // 查看详情
    handleOpenDetail(row) {
      this.$refs.commonList && this.$refs.commonList.handleOpenDetail(row)
    },
    /**
     * @description: 导出明细
     * @param {*}
     * @return {*}
     */
    handleExport(slotProps) {
      console.log(slotProps)
      const params = {
        module: 'recon',
        params: { docModel: 'NcReconAdjustmentDetailExport',
          query: {
            id: slotProps.scopeRow.id
          }
        }
      }
      Apis.ExportDocumentList({ ...params }).then(res => {
        this.csvFlag = false
        this.exportBlob(res)
      }).catch((err) => {
        console.log(err)
        this.csvFlag = false
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
