<template>
  <div class="">
    <CommonList ref="commonList" :select-init="selectInit" module-prop="erp" doc-model-prop="StockInOrder">
      <template slot="listTopRightOprSlots">
        <el-button v-waves v-if="checkPermissionByMeta('ZmdReturnStockinList', this.$route.meta.page_functions) == '9'" class="filter-item " type="primary" @click="testClick()">导 入</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="slotProps">
        <el-button v-waves :loading="BatchLoading" class="filter-item " @click="handleChangeStatus(slotProps)">无需审核/待审核</el-button>
      </template>
      <template slot="contextMenuListSlots" slot-scope="slotProps">
        <el-dropdown-item size="mini" icon="el-icon-check" loading @click.native="handleOpenDetail(slotProps)">
          <span>查看</span>
        </el-dropdown-item>

      </template>
    </CommonList>
    <UploadTemplateDetail
      ref="uploadTemplateDetail"
      :max-files="1"
      temp_code ="ZmdReturnStockin"
      @submitFile="submitApply"
    />
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import UploadTemplateDetail from '@/components/UploadTemplateDetail'
import waves from '@/directive/waves' // Waves directive
import { BatchHandlerStatus } from '@/api/stockInOrder'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
export default {
  name: 'StockInOrderTableList',
  components: {
    CommonList,
    UploadTemplateDetail
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      BatchLoading: false,
      statusNumber: {}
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
    var listQuery = window.sessionStorage.getItem('StockInOrder')
    if (listQuery) {
      this.$refs['commonList'].listQuery = JSON.parse(listQuery)
    }
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    testClick() {
      this.$refs.uploadTemplateDetail.handleOpen()
    },
    submitApply() {
      // this.$refs['commonList'].handleFilter({
      //   // goods_name: '111'
      // })
    },
    /**
     * @description: 查看详情 _path 跳转路径
     * @param {*} row
     * @return {*}
     */
    handleOpenDetail(row, _path) {
      window.sessionStorage.setItem('StockInOrder', JSON.stringify(this.$refs['commonList'].listQuery))
      // const { list: { goToDetailRouteName, goToDetailParams, goToDetailPath }} = this.ModelMockDataObj
      this.$router.push({
        path: '/erp/commonForm/warehouseManagement/stockInOrder',
        query: {
          // ...goToDetailParams,
          id: row.scopeRow.id,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: 3, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.$route.path
        }
      })
    },

    /**
     * @description: 只能选待审核和无需审核
     * @param {*} row
     * @return {*}
     */

    selectInit(row, index) {
      if (row.status === 30 || row.status === -20) {
        return true
      } else {
        return false
      }
    },

    /**
     * @description: 改变状态
     * @param {*} row
     * @return {*}
     */
    handleChangeStatus(data) {
      const statusFlag = data.scopeData.every(item => {
        return item.status === 30 || item.status === -20
      })
      this.statusNumberFlag = false
      if (statusFlag) {
        this.statusNumber = data.scopeData[0]
        this.statusNumberFlag = data.scopeData.every(item => {
          return item.status === this.statusNumber.status
        })
      }

      if (!(statusFlag && this.statusNumberFlag)) {
        return this.$message({
          type: 'error',
          message: '请确认已选单据为相同类型单据类型后重试！',
          duration: '2000'
        })
      }
      const id_list = []
      data.scopeData.forEach(item => {
        id_list.push(item.id)
      })
      this.updateSubmit(id_list)
    },

    updateSubmit(id_list) {
      this.$confirm('确定批量改变状态吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.BatchLoading = true
          BatchHandlerStatus(id_list).then(res => {
            this.BatchLoading = false
            if (res.data.res_status_code === '0') {
              if (this.statusNumber.status === 30) {
                this.$message({
                  type: 'success',
                  message: '设置为“无需审核”状态操作成功！'
                })
              } else {
                this.$message({
                  type: 'success',
                  message: '设置为“待审核”状态操作成功！'
                })
              }
              this.$refs['commonList'].handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
              this.$refs['commonList'].handleFilter()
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

</style>
