<template>
  <div class="">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="slotsFormData"
      :is-custom-back-path="true"
      :summary-method="summaryMethod"
      module-prop="erp"
      doc-model-prop="StockInOrder"
      custom-back-path="/erp/commonList/warehouseManagement/stockInOrderTableList"
      old-detail-list="oldDetailList"
      new-detail-list="newDetailList"
      @getFormThisData="getFormThisData"
      @getDocumentByIdData = "getDocumentByIdData"

    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="HandleCloseCurrentPage">返回</el-button>
        <el-button
          v-if="+flagType == 2"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="testSubmit">保存</el-button>
        <el-button
          v-if="+flagType == 3 && +formValue['status'] === 30 "
          size="mini"
          icon="el-icon-edit"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="handleEdit">去编辑</el-button>
        <el-button
          v-if="+flagType == 3 && (+formValue['status'] === 30 || +formValue['status'] === -20) "
          :loading="BatchLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          @click="handleChangeStatus()">无需审核/待审核</el-button>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import { addClac } from '@/utils/index'
import { BatchHandlerStatus } from '@/api/stockInOrder'

// const jsDiff = require('diff')
import _ from 'lodash'

export default {
  name: 'StockInOrder',
  components: {
    CommonPage
  },
  directives: {
  },
  props: {
  },
  data() {
    return {
      testFormData: {},
      slotsFormData: {}, // testFormData副本
      flagType: null,
      formValue: {},
      submitLoading: false, // 保存loading
      BatchLoading: false
    }
  },
  computed: {

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    const formInstance = this.$refs['commonPage']
    console.log(formInstance)
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    this.flagType = this.$route.query.type
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前

  destroyed() {},
  methods: {
    addClac,
    /**
     * @description: 获取子组件form对象
     * @param {*}
     * @return {*}
     */
    getFormThisData(data) {
      console.log('getFormThisData data', data)
    },
    getDocumentByIdData(data) {
      console.log('getDocumentByIdData', data)
      this.formValue = data.formValue
    },
    handleEdit() {
      const formInstance = this.$refs['commonPage']
      formInstance.toEdit()
      this.flagType = this.$route.query.type
    },
    testSubmit() {
      const formInstance = this.$refs['commonPage']
      this.submitLoading = true
      formInstance.onSubmit({
        successFn: this.testCallback
      })
      setTimeout(() => {
        this.submitLoading = false
      }, 3000)
    },
    HandleCloseCurrentPage() {
      const formInstance = this.$refs['commonPage']
      formInstance.closeCurrentPage()
    },

    testCallback() {
      this.$router.push({
        path: '/erp/commonList/warehouseManagement/stockInOrderTableList',
        query: {
          t: +new Date(),
          parent_t: this.$route.query.t
        }
      })
      return
      // formInstance.closeCurrentPage()
    },
    /**
     * @description: 总计
     * @param {type}
     * @return {type}
     */
    summaryMethod(param) {
      const { columns, data } = param

      const obj = {}
      const peon = data.reduce((cur, next) => {
        obj[next.spec_code] ? '' : obj[next.spec_code] = true && cur.push(next)
        return cur
      }, []) // 设置cur默认类型为数组，并且初始值为空的数组

      const sums = []
      const values = {}
      values['goods_count'] = data.map(item => Number(item['goods_count']))

      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'goods_count':
            sums[index] = this.sum(values['goods_count'])
            break
          case 'spec_no':
            sums[index] = peon.length
            break
          default:
            break
        }
      })

      return [sums]
    },
    sum(val) {
      return val.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return this.addClac(prev, curr)
        } else {
          return prev
        }
      }, 0)
    },
    /**
     * @description: 改变状态
     * @param {*} row
     * @return {*}
     */

    handleChangeStatus() {
      this.$confirm('确定改变状态吗?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          this.BatchLoading = true
          const params = [this.$route.query.id]
          BatchHandlerStatus(params).then(res => {
            this.BatchLoading = false
            if (res.data.res_status_code === '0') {
              if (this.formValue['status'] === 30) {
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
              const formInstance = this.$refs['commonPage']
              console.log(formInstance)
              formInstance.getDetail(this.$route.query.id, 0)
              formInstance.getDetailList(this.$route.query.id, 0)
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        })
        .catch(() => {})
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>

</style>
