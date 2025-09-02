<!--
 * @Descripttion:
 * @Author: etong
 * @Date: 2023-11-17 17:58:17
 * @LastEditors: WangQi
 * @LastEditTime: 2023-12-21 10:29:13
-->
<template>
  <div>
    <CommonList ref="commonList" :doc-model-prop="docModel" :module-prop="modules">
      <template slot="listTopRightOprSlots" slot-scope="slotProps" >
        <el-button
          v-waves
          :loading="billLoading"
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleSynchronizeEstimatedBills(slotProps.scopeData)">同步预估账单</el-button>
        <el-button
          v-waves
          :loading="billLoading"
          class="filter-item primary-btn hasIcon-btn"
          round
          type="primary"
          icon="el-icon-plus"
          @click="handleSaveStorgeLogisticsBillData(slotProps.scopeData)">同步费用单</el-button>
      </template>
      <template slot="multipleListTopBtns" slot-scope="multipleData">
        <el-button v-waves :loading="srmLoading" round class="filter-item" @click="handleSubmitTOSRM(multipleData.scopeData)">推送SRM</el-button>
        <el-button v-waves :loading="ncLoading" round class="filter-item" @click="handleSubmitTONC(multipleData.scopeData)">推送NC</el-button>
      </template>
      <template slot="contextMenuItemSlots" slot-scope="slotProps">
        <el-dropdown-item v-if="slotProps.scopeRow.logistics_expense_status===0" size="mini" icon="el-icon-tickets" @click.native="handleConfirmbill(slotProps.scopeRow)">
          <span>确认账单</span>
        </el-dropdown-item>
        <el-dropdown-item v-if="slotProps.scopeRow.srm_status===0" size="mini" icon="el-icon-tickets" @click.native="deleteSrmHandle(slotProps.scopeRow)">
          <span>删除</span>
        </el-dropdown-item>
      </template>
    </CommonList>
    <!-- 提交审批选择部门 -->
    <Approvedepartment ref="approvedepartment" @DepIdFunc="DepIdFunc"/>
    <!-- 选择预估期间 -->
    <SynchronizeEstimatedBills ref="synchronizeEstimatedBills" @save="saveHandle"/>
  </div>
</template>

<script>
import CommonList from '@/views/commonPage/commonList'
import waves from '@/directive/waves'
import Api from '@/api/repertory/logisticsExpenseBillConfig'
import FormApis from '@/api/commonPage/commonForm.js'
import Approvedepartment from '@/components/Approvedepartment'
import SynchronizeEstimatedBills from './components/SynchronizeEstimatedBills'
export default {
  name: 'LogisticsExpenseBillConfig',
  components: {
    CommonList,
    Approvedepartment,
    SynchronizeEstimatedBills
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      billLoading: false,
      srmLoading: false,
      ncLoading: false,
      FlowForm: {},
      docModel: 'LogisticsExpenseBillConfig',
      modules: 'erp'
    }
  },
  methods: {
    /**
     * @description: 同步费用单
     * @param {Object} scopeData - 插槽回传数据
     * @return {*}
     */
    handleSaveStorgeLogisticsBillData(scopeData) {
      const { expense_bill_time } = scopeData.listQueryDatas
      if (!expense_bill_time) return this.$message.warning('请选择当前账期')
      this.billLoading = true
      const params ={
        bill_time:expense_bill_time
      }
      Api.NcStorageLogisticsExpenseCalculate(params).then(res => {
        if (res.data.res_status_code === '0') {
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.billLoading = false
      })
    },

    /**
     * @description: 推送SRM
     * @param {Array} selectedData - 选中列表数据
     * @return {*}
     */
    handleSubmitTOSRM(selectedData) {
      const ids = selectedData.map(el => el.id)
      const allApproved = this.$refs['commonList'].multipleData.every(item => item.logistics_expense_status === 2)
      const allWaitTOSRM = this.$refs['commonList'].multipleData.every(item => item.srm_status === 0)
      if (allApproved && allWaitTOSRM) {
        this.srmLoading = true
        Api.SubmitTOSRM(ids).then(res => {
          if (res.data.res_status_code === '0') {
            this.handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }).finally(() => {
          this.srmLoading = false
        })
      } else {
        this.$message.error('有费用单SRM状态不符合')
      }
    },

    /**
     * @description: 推送NC
     * @param {Array} selectedData - 选中列表数据
     * @return {*}
     */
    handleSubmitTONC(selectedData) {
      const ids = selectedData.map(el => el.id)
      const allApproved = this.$refs['commonList'].multipleData.every(item => item.logistics_expense_status === 2)
      const allWaitTONC = this.$refs['commonList'].multipleData.every(item => item.nc_status === 0)
      if (allApproved && allWaitTONC) {
        this.ncLoading = true
        Api.SubmitTONC(ids).then(res => {
          if (res.data.res_status_code === '0') {
            this.handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }).finally(() => {
          this.ncLoading = false
        })
      } else {
        this.$message.error('有费用单NC状态不符合')
      }
    },

    /**
     * @description: 确认账单
     * @param {Object} scopeRow - 当前行数据
     * @return {*}
     */
    handleConfirmbill(scopeRow) {
      const { id } = scopeRow
      let params = {}
      params = Object.assign({}, {
        docModel: this.docModel,
        id
      })
      // 若其他参数为空则不传递
      Object.keys(this.FlowForm).length > 0 && this.$set(params, 'FlowForm', this.FlowForm)
      const paramsData = {
        module: this.modules,
        params: { ...params }
      }
      FormApis.CreateJJFlow({ ...paramsData }).then(res => {
        if (res.data.res_status_code === '0') {
          this.handleFilter()
        } else if (+res.data.res_status_code === 99099) {
        // 找不到上级审批人，调用选择部门组件
          this.$refs.approvedepartment.getDepartmentList()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    DepIdFunc(data) {
      if (data) {
      // 审批的其他参数统一放到FlowForm里
      // department_id 部门id
        this.$set(this.FlowForm, 'department_id', data)
      }
    },

    /**
     * @description: 查询列表
     * @param {*}
     * @return {*}
     */
    handleFilter() {
      this.$refs.commonList && this.$refs.commonList.handleFilter()
    },

    // 同步预估账单
    handleSynchronizeEstimatedBills() {
      this.$refs.synchronizeEstimatedBills.openDialog()
    },

    saveHandle() {
      this.handleFilter()
    },

    // 删除
    deleteSrmHandle(scopeRow) {
      this.$confirm('是否删除该条数据?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        Api.DeleteLogisticsExpenseBill({ id: scopeRow.id }).then(res => {
          if (res.data.res_status_code === '0') {
            this.handleFilter()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }).catch(() => {
      })
    }
  }

}
</script>
