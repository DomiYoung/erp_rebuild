<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-19 11:29:32
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-07-23 17:03:56
 * @FilePath: \oak\src\views\kolPurchase\PromotionDetailsList\components\AllLaunchOrAcceptanceListDialog.vue
 * @Description: 取消发布确认、选择发布/验收详情
-->
<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    :title="dialogTitle"
    width="70%">
    <el-form ref="tableSlots" :model="promotionData">
      <CommonTable
        ref="table"
        :height="'50vh'"
        :list="promotionData.list"
        :total="0"
        :field-conf-method="functionMethod"
        @rowClick="handleCurrentChange"
      >
        <template slot-scope="scope" slot="action">
          <el-radio v-model="promotionData.selectId" :label="scope.row.id">
            <span class="el-radio__label"></span>
          </el-radio>
        </template>
      </CommonTable>
    </el-form>
    <div slot="footer" class="mt_20 text-right">
      <el-button @click="dialogTableVisible = false">取消</el-button>
      <el-button :disabled="promotionData.selectId ? false : true" type="primary" class="primary-btn hasIcon-btn" @click="submitApply()">确定</el-button>
    </div>

  </el-dialog>
</template>

<script>

import CommonTable from '@/components/CommonTable'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'SettlementConfirmDialog',
  components: {
    CommonTable
  },
  mixins: [commonMixin],
  data() {
    return {
      dialogTableVisible: false,
      promotionData: {},
      actiontype: ''
    }
  },
  computed: {
    actionDetails() {
      const details = {
        'publishDetail': {
          dialogTitle: '请选择发布详情',
          functionMethod: 'Jinjia.CELEB.API.PlateformRecharge.GetWorkAllLaunchList'
        },
        'canclePublish': {
          dialogTitle: '取消发布确认',
          functionMethod: 'Jinjia.CELEB.API.PlateformRecharge.GetWorkAllLaunchList'
        },
        'acceptanceDetail': {
          dialogTitle: '请选择验收详情',
          functionMethod: 'Jinjia.CELEB.API.PlateformRecharge.GetWorkAllResultList'
        }
      }
      return details[this.promotionData.type]
    },
    dialogTitle() {
      return this.actionDetails && this.actionDetails.dialogTitle
    },
    functionMethod() {
      return this.actionDetails && this.actionDetails.functionMethod
    }
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - getUserFieldList() 根据表头名称查询动态表头列表
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    openDialog(paramsData) {
      this.dialogTableVisible = true
      this.$set(this, 'promotionData', paramsData)
    },

    handleCurrentChange({ row }) {
      this.$set(this.promotionData, 'selectId', row.id)
    },

    submitApply() {
      const { selectId, workId, fnName, actionType } = this.promotionData
      if (this.promotionData.selectId) {
        const paramsData = {
          workId, // 推广记录id
          launchId: selectId, // 选中id赋值为推广发布id
          resultId: selectId, // 选中id赋值为推广验收id
          actionType
        }
        this.dialogTableVisible = false
        this.$emit(fnName, paramsData)
      }
    }
  }
}
</script>
