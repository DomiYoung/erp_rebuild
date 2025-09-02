<template>
  <el-dialog :visible.sync="dialogVisible" :append-to-body="true" :close-on-click-modal="false" title="提示" width="55%">
    <div>
      <p class="title">适用商品规则已配置，是否弃用原规则，采用新规则？</p>
      <CommonTable ref="commonTable" :list="tableData" :total="0" field-conf-method="GetCheckSaleRuleList">
        <!-- 这个跳转要新开页面 -->
        <template slot="rules_no" slot-scope="slotProps">
          <span class="rules_no" @click="openHrefHandel(slotProps.row, '3')">{{ slotProps.row.rules_no }}</span>
        </template>
        <template slot="from_amount" slot-scope="slotProps">
          <span>{{ slotProps.row.from_amount }} ~ {{ slotProps.row.to_amount }}</span>
        </template>
        <template slot="action" slot-scope="slotProps">
          <div>
            <span class="cursor" @click="openHrefHandel(slotProps.row, '3')">
              <svg-icon
                icon-class="look"
                class-name="detailed icon-area"
                class="eye-svg"
              />
              查看
            </span>
            <span class="cursor" @click="openHrefHandel(slotProps.row, '2')">
              <i class="el-icon-edit icon-area" aria-disabled="true" ></i>
              编辑
            </span>
            <span class="cursor" @click="openClose(slotProps.row)">
              <i class="el-icon-circle-close icon-area"></i>
              关闭
            </span>
          </div>
        </template>
      </CommonTable>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleSubmit">确 定</el-button>
    </span>

  </el-dialog>
</template>

<script>
import { StopSaleRuleByRuleNo } from '@/api/systemApi/SalesRulesConfig.js'

import CommonTable from '@/components/CommonTable'
export default {
  components: {
    CommonTable
  },
  props: {
    checkSaleRuleList: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tableData: [],
      dialogVisible: false
    }
  },
  methods: {
    /**
     * @description: 打开弹框
     * @param {type}
     * @return {type}
     */
    openHandle() {
      this.dialogVisible = true
      this.tableData = this.checkSaleRuleList
    },

    /**
     * @description: 确认
     * @param {type}
     * @return {type}
     */
    handleSubmit() {
      this.dialogVisible = false
      this.$emit('submit')
    },
    // 打开新的标签页
    openHrefHandel(row, type) {
      const url = `${window.location.origin}/#/systemOperation/SalesRulesConfigDetail?type=${type}&id=${row.rules_no}&t=${+new Date()}`
      window.open(url)
    },
    // 关闭弹框
    openClose(row) {
      this.$confirm(`确认关闭该规则?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const params = {
            rules_no: row.rules_no
          }
          StopSaleRuleByRuleNo(params).then(res => {
            if (+res.data.res_status_code === 0) {
              this.tableData = this.tableData.filter(v => v.rules_no !== row.rules_no)
              this.$message.success('操作成功！')
              if (this.tableData.length === 0) {
                this.dialogVisible = false
                this.$emit('close')
              }
            }
          })
        })
    }

  }
}
</script>
<style lang='scss' scoped>
.title{
 font-size: 15px;
  color: #333333;
  font-weight: 700;
  margin-top: -5px;
}

.rules_no {
  color: #027db4;
  text-decoration: underline;
  cursor: pointer;
}

.cursor {
  cursor: pointer;
  margin-right: 5px;
}
</style>
