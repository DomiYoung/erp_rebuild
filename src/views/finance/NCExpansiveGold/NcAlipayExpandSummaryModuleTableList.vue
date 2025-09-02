<!--
 * @Author: liujiang liujiang@shjinjia.com.cn
 * @Date: 2022-07-07 15:55:00
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @LastEditTime: 2023-05-12 14:50:34
 * @FilePath: \oak\src\views\finance\NCExpansiveGold\NcAlipayExpandSummaryModuleTableList.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="erp" doc-model-prop="NcAlipayExpandSummaryModule">
      <template slot="listTopRightOprSlots">
        <el-button v-waves :loading="creatLoading" class="filter-item" type="primary" @click="handleGenerateDoc()">生成单据</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="loading" class="filter-item " type="primary" @click="handlePushNC(multipleData.scopeData)">推送NC</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-view" loading @click.native="handleOpenDetail(slotProps.scopeRow)">
          <span>查看明细</span>
        </el-dropdown-item>
        <el-dropdown-item size="mini" icon="el-icon-download" loading @click.native="handleExport(slotProps.scopeRow)">
          <span>导出明细</span>
        </el-dropdown-item>
      </template>
    </CommonList>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import Apis from '@/api/commonPage/commonList.js'
import { exportBlob } from '@/utils/index'
import {
  Create,
  Push
} from '@/api/nCExpansiveGold/ncAlipayExpandSummaryModuleTableList'
export default {
  name: 'NcAlipayExpandSummaryModuleTableList',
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
      creatLoading: false,
      loading: false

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
    exportBlob,

    /**
     * @description: 生成单据
     * @param {*}  process_month
     * @param {*}
     * @return {*}
     */
    handleGenerateDoc() {
      const process_month = this.$refs['commonList'].listQuery.process_month
      if (!process_month) {
        return this.$message.error('请选择月份')
      }
      this.creatLoading = true
      Create({ process_month }).then(response => {
        this.creatLoading = false
        if (+response.data.res_status_code === 0) {
          // this.$refs['commonList'].handleFilter()
          this.$message({
            type: 'success',
            message: response.data.res_message
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 推送NC
     * @param {*}
     * @return {*}
     */

    handlePushNC(multipleData) {
      this.$confirm(`确定推送吗?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const idList = multipleData.map(item => item.id)
          this.loading = true
          Push({ idList }).then(response => {
            this.loading = false
            if (+response.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '推送成功'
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
    },

    /**
     * @description: 只有待推送可以勾选
     * @param {*} 'status = 0'
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === 0 && row.postdata_sourcecode) {
        return true
      } else {
        return false
      }
    },

    /**
     * @description: 查看详情
     * @param {type}
     * @return {type}
     */
    handleOpenDetail(obj) {
      const backPath = 'ncAlipayExpandSummaryModuleTableList'
      const { t: parentT } = this.$route.query
      const query = {
        process_month: obj.process_month,
        shop_no: obj.shop_no,
        t: +new Date(),
        type: 3, // 1 新增 2 修改 3 查看
        parent_t: parentT,
        backPath
      }
      const path = 'expansionFundsDetailsList'
      this.$router.push({ path, query })
    },

    /**
     * @description: 导出
     * @param {type}
     * @return {type}
     */
    handleExport(row) {
      const params = {
        DocModel: 'NcAlipayExpandSummaryModule',
        queryName: 'NcAlipayExpandSummaryDetail',
        Query: {
          master_id: row.id
        }
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.ExportDocumentList(paramsObj).then((res) => {
        if (res.data.res_status_code && res.data.res_status_code !== 0) {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '1000'
          })
        } else {
          this.exportBlob(res)
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
