<template>
  <div class="color_home">
    <!-- 查看历史fcst弹框 -->
    <el-dialog
      v-if="dialogCheckHistoryFcatVisible"
      :title="checkFcatTitle"
      :visible.sync="dialogCheckHistoryFcatVisible"
      :append-to-body="true"
      width="40%">
      <CommonTable :height="height" :list="popoverObj.list" :total="0" :field-conf-method="fieldConfMethod" :list-loading="popoverObj.listLoading">
        <template slot-scope="slotProps" slot="index">
          {{ slotProps.index + 1 }}
        </template>
      </CommonTable>
    </el-dialog>
  </div>
</template>

<script>
import CommonTable from '@/components/CommonTable'
import {
  GetDemandPlanWeekChangeList
} from '@/api/stockcontrol'
export default {
  components: {
    CommonTable
  },
  props: {
    checkFcatHeaderName: {
      type: String,
      default: ''
    },
    checkFcatkey: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      dialogCheckHistoryFcatVisible: false,
      okLoading: false,
      popoverObj: {
        list: [],
        fieldConf: {},
        listLoading: false
      },
      fieldConfMethod: 'GetDemandPlanWeekChangeList',
      checkFcatTitle: '',
      height: null
    }
  },
  methods: {
    /**
     * @description: 打开弹框
     * @param {*} row
     * @return {*}
     */
    openHandle() {
      this.dialogCheckHistoryFcatVisible = true
      this.checkFcatTitle = `查看${this.checkFcatkey} ${this.checkFcatHeaderName}的FCST变化`
      // 获取数据
      this.getList()
    },
    // 保存处理
    handleSubmit() {
      this.$emit('submit')
    },
    // 获取数据
    getList() {
      this.popoverObj.listLoading = true
      const params = {
        goodsNo: this.checkFcatkey,
        week: this.checkFcatHeaderName
      }
      GetDemandPlanWeekChangeList(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.popoverObj.list = res.data.res_content
          this.height = res.data.res_content.length > 15 ? 500 : null
        }
      }).finally(() => {
        this.popoverObj.listLoading = false
      })
    },
    closeHandle() {
      this.dialogCheckHistoryFcatVisible = false
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
