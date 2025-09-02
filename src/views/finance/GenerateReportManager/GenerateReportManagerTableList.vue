
<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="nc" doc-model-prop="GenerateReportManager">
      <template slot="listTopRightOprSlots">
        <el-button v-waves class="filter-item" type="primary" @click="handleViewFlow()">查看生成流程</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handleGenerateBills(multipleData.scopeData)">生成报表</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.status !== 10 " size="mini" icon="el-icon-check" @click.native="handleDelOpr(slotProps)">
          <span>生成报表</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="查看生成流程" width="1500px">
      <div class="dialogHeight">
        <el-form ref="importForm" label-position="right" label-width="120px" >
          <!--  :once-stabilized="onceStabilized" -->
          <JJVisNetwork v-show="nodesArray.length > 0" :height="'200vh'" :nodes-array="nodesArray" :edges-array="edgesArray" :is-show-contextmenu="true" :interaction="interaction" :hierarchical="hierarchical" :is-custom-route="false" >
            <template slot="contextMenuListSlots" slot-scope="slotProps">
              <el-dropdown-item v-if="slotProps.scopeRow.status !== 10 " size="mini" icon="el-icon-check" @click.native="handleSubmit(slotProps)">
                <span>生成报表</span>
              </el-dropdown-item>
            </template>
          </JJVisNetwork>
          <p v-if="nodesArray.length === 0" class="tipsHgiht" style="height:500px">该月份没有数据</p>
        </el-form>
      </div>

    </el-dialog>
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="生成信息" width="40%" class="errorMessageList">
      <div v-for="(item,index) in errorList" :key="index">
        <p>
          <span>{{ item['report'] + ','+item['message'] }}</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>

    </el-dialog>

  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import {
  GetGenerationProcess,
  Generate
} from '@/api/GenerateReportManager/GenerateReportManagerTableList'
export default {
  name: 'GenerateReportManagerTableList',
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
      loading: false,
      dialogVisible: false,
      nodesArray: [],
      edgesArray: [],
      hierarchical: {
        enabled: true,
        levelSeparation: 350,
        nodeSpacing: 110,
        treeSpacing: 80,
        blockShifting: true,
        edgeMinimization: true,
        parentCentralization: true,
        direction: 'LR', // UD, DU, LR, RL
        sortMethod: 'directed', // hubsize, directed
        shakeTowards: 'leaves' // roots, leaves
      },
      interaction: {
        selectable: false, // 是否可以点击选择
        dragNodes: false,
        zoomView: false
      },
      dialogDetailVisible: false,
      errorList: []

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

    // 视图缩放、动画,可根据节点，偏移量设置视图缩放的方式
    onceStabilized(network) {
      network.once('stabilized', () => {
        var scaleOption = {
          scale: 0.8,
          position: {
            x: 0, y: 0
          },
          offset: { x: -80, y: -200 },
          animation: true,
          // 动画持续时间
          // duration: 10000,
          // 动画类型
          easingFunction: 'easeeinoutquint'
        }
        // this.network.moveTo(scaleOption)
        network.focus(this.nodesArray[0].id, scaleOption)
      })
    },

    /**
     * @description: 查看生成流程
     * @param {*}  process_month
     * @param {*}
     * @return {*}
     */
    handleViewFlow() {
      const generateMonth = this.$refs['commonList'].listQuery.generate_month
      if (!generateMonth) {
        return this.$message.error('请选择月份')
      }
      this.dialogVisible = true
      GetGenerationProcess({ generateMonth }).then(response => {
        this.loading = false
        if (+response.data.res_status_code === 0) {
          const { nodes, edges } = response.data.res_content
          this.nodesArray = nodes
          this.edgesArray = edges
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    handleSubmit(slotProps) {
      console.log(slotProps)
      this.$confirm(`确认生成报表吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Generate([slotProps.scopeRow.key]).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '生成成功'
              })
              // this.$refs['commonList'].handleFilter()
              this.handleViewFlow()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 批量生成账单
     * @param {*}
     * @return {*}
     */

    handleGenerateBills(multipleData) {
      this.$confirm(`确定生成账单?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const idList = multipleData.map(item => item.id)
          this.loading = true
          Generate(idList).then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '生成成功'
              })
              this.$refs['commonList'].handleFilter()
              this.errorList = response.data.res_content
              this.dialogDetailVisible = true
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    },

    /**
     * @description: 生成中不能勾选
     * @param {*} 'status = 1'
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === 10) {
        return false
      } else {
        return true
      }
    },

    /**
         * @description: 生成报表
         * @return {*}
         */
    handleDelOpr(slotProps) {
      this.$confirm(`确认生成报表吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          Generate([slotProps.scopeRow.id]).then(response => {
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '生成成功'
              })
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: response.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

.tipsHgiht{
  height: 500px
}
.dialogHeight{
  height: 72vh;
  overflow: auto;
}
</style>
