<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2022-11-25 13:51:46
 * @LastEditors: WangQi
 * @LastEditTime: 2022-12-09 11:26:35
-->
<template>
  <div>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogFormVisible" :append-to-body="true" title="提交审批推广确认" width="1000px">
      <CommonTable
        ref="commonTable"
        :list="list"
        :list-loading="listLoading"
        :height="'500px'"
        :span-method="objectSpanMethod"
        :total="0"
        :selection="true"
        :field-conf="fieldConf"
        @selection="getSelectionData"
        @handleSelectionChangeAll="handleSelectionChangeAll"
      />
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button :disabled="multipleSelection.length<1" :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <!-- 校验红人平台信息 -->
    <CelePlateformWarning ref="CelePlateformWarning" :cele-info="celeInfo" @handleCloseCb="handleCloseCb" />
  </div>
</template>
<script>
import Api from '@/api/mediaPromotion/newPromotionPlan'
import saveApi from '@/api/mediaPromotion/promotionSchemeList'
import CommonTable from '@/components/CommonTable'
import CelePlateformWarning from '../components/CelePlateformWarning'
export default {
  name: 'StartApproveWork',
  components: {
    CommonTable,
    CelePlateformWarning
  },
  data() {
    return {
      dialogFormVisible: false,
      list: [],
      btnLoading: false,
      multipleSelection: [],
      fieldConf: {},
      listLoading: true,
      spanArr: [],
      celeInfo: {}
    }
  },
  methods: {
    handleOpen(project_id) {
      this.activeName = this.$route.query.activeName
      this.dialogFormVisible = true
      this.listLoading = true
      Api.GetWillStartApproveWork({
        project_id: project_id
      }).then((response) => {
        this.listLoading = false
        if (response.data.res_status_code === '0') {
          const { data_list, field_conf } = response.data.res_content
          this.list = data_list
          this.fieldConf = field_conf
          this.list && this.getSpanArr(this.list)
          this.selectedAllrSelection() // 全部选中
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    submitForm() {
      const list = [...new Set(this.multipleSelection.map(item => { return item.package_id }))]
      const package_ids = list && list.join(',')
      this.btnLoading = true
      saveApi.SinglePackageStart({
        package_id: package_ids
      }).then((res) => {
        this.btnLoading = false
        if (res.data.res_status_code === '0') {
          this.handleCloseCb()
          this.$store.dispatch('delView', this.$route)
          this.$router.push({
            name: 'promotionSchemeList',
            query: {
              t: +new Date(),
              activeName: this.activeName
            }
          })
        } else if (+res.data.res_status_code === 50004) {
          this.celeInfo = res.data.res_content
          this.$refs.CelePlateformWarning.handleOpen()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    getSelectionData(val, row) {
      const commonTable = this.$refs.commonTable
      if (!commonTable) return
      this.multipleSelection = []
      const list = val.map(item => { return item.id })
      const isSelect = list.indexOf(row.id) > -1
      const arrId = []
      // 获取所有选中的package_id（过滤未被选中的）
      for (var i = 0; i < val.length; i++) {
        if (isSelect || (!isSelect && val[i].package_id !== row.package_id)) {
          arrId.push(val[i].package_id)
        }
      }
      const rowArrById = this.list.filter(item => {
        return arrId.indexOf(item.package_id) > -1
      })
      this.$nextTick(() => {
        // 先把所有行取消
        commonTable.$refs.table.clearSelection()
        // 根据条件把指定行选中
        rowArrById.forEach(item => {
          commonTable.$refs.table.toggleRowSelection(item, true)
          this.multipleSelection.push(item)
        })
      })
    },
    handleSelectionChangeAll(val) {
      this.multipleSelection = val
    },
    getSpanArr(data) {
      let pos = 0
      this.spanArr = []
      data.forEach((item, index) => {
        if (index === 0) {
          this.spanArr.push(1)
          pos = 0
        } else {
          if (data[index].package_id === data[index - 1].package_id) {
            this.spanArr[pos] += 1
            this.spanArr.push(0)
          } else {
            this.spanArr.push(1)
            pos = index
          }
        }
      })
    },
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      if (
        columnIndex === 0 ||
        column.property === 'nick_name' ||
        column.property === 'status_name'
      ) {
        const _row = this.spanArr[rowIndex]
        const _col = _row > 0 ? 1 : 0
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    // 默认全部选中
    selectedAllrSelection() {
      const commonTable = this.$refs.commonTable
      if (!commonTable) return
      commonTable.$refs.table.clearSelection()
      commonTable.$refs.table.toggleAllSelection()
    },
    handleCloseCb() {
      this.dialogFormVisible = false
    }
  }
}
</script>
