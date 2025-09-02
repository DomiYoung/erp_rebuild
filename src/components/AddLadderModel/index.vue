<template>
  <el-dialog
    :visible.sync="isShowEditDialog"
    :append-to-body="true"
    :close-on-click-modal="false"
    title="选择阶梯"
    show-close
  >
    <div class="ladder-table">
      <el-table
        :data="tableData1"
        :highlight-current-row="false"
        class="noHoverTableStyle"
        border
        style="width: 600px"
        @header-click="headerClick"
      >
        <el-table-column label="x<1W" width="200">
          <template slot-scope="scope">
            <div
              v-if="scope.row.kilobit"
              :class="
                selectLadderObj['kilobit'].includes(
                  scope.row.kilobit.tiered_num
                )
                  ? 'select-ladder'
                  : ''
              "
              class="normal-cell"
              @click="clickCell('kilobit', scope.row)"
            >
              {{ scope.row.kilobit.tiered_name }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="1W≤x≤100W" width="200">
          <template slot-scope="scope">
            <div
              v-if="scope.row.myriabit"
              :class="
                selectLadderObj['myriabit'].includes(
                  scope.row.myriabit.tiered_num
                )
                  ? 'select-ladder'
                  : ''
              "
              class="normal-cell"
              @click="clickCell('myriabit', scope.row)"
            >
              {{ scope.row.myriabit.tiered_name }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="x>100W">
          <template slot-scope="scope">
            <div
              v-if="scope.row.myriabit_ten"
              :class="
                selectLadderObj['myriabit_ten'].includes(
                  scope.row.myriabit_ten.tiered_num
                )
                  ? 'select-ladder'
                  : ''
              "
              class="normal-cell"
              @click="clickCell('myriabit_ten', scope.row)"
            >
              {{ scope.row.myriabit_ten.tiered_name }}
            </div>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="mg_10_0 text-right" >
        <el-button @click="isShowEditDialog = false">取消</el-button>
        <el-button
          :loading="addLoading"
          type="primary"
          @click="addLadderModel()"
        >确认</el-button
        >
      </div>
    </div>
  </el-dialog>
</template>
<script>
import Api from '@/api/purchaseSettlement/cgSupplyPriceApprove'
export default {
  name: 'AddLadderModel',
  props: {},
  data() {
    return {
      selectLadderObj: {
        kilobit: [],
        myriabit: [],
        myriabit_ten: []
      },
      addLoading: false,
      isShowEditDialog: false,
      tableData1: [],
      selectLadderArr: [],
      initLadderModelList: [],
      isSelectKilobit: false,
      isSelectMyriabit: false,
      isSelectMyriabitTen: false
    }
  },
  methods: {
    openDialog(unit) {
      this.isShowEditDialog = true
      this.selectLadderArr = []
      this.selectLadderObj = {
        kilobit: [],
        myriabit: [],
        myriabit_ten: []
      }
      Api.GetErpTieredPricingTemplateUnitNum({
        unit: unit
      }).then((res) => {
        if (res.data.res_status_code === '0') {
          this.initLadderModelList = res.data.res_content
          this.tableData1 = res.data.res_content
          this.isSelectKilobit = true
          this.isSelectMyriabit = true
          this.isSelectMyriabitTen = true
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    // 表头单击选中列，双击取消
    headerClick(column) {
      if (column.label === 'x<1W') {
        if (this.isSelectKilobit) {
          this.initLadderModelList.forEach((item) => {
            if (item.kilobit) {
              this.selectLadderObj['kilobit'].push(item.kilobit.tiered_num)
              this.selectLadderArr.push(item.kilobit)
            }
          })
        } else {
          this.selectLadderArr = this.selectLadderArr.filter(item => !this.selectLadderObj['kilobit'].includes(item.tiered_num))
          this.selectLadderObj['kilobit'] = []
        }

        this.isSelectKilobit = !this.isSelectKilobit
      }
      if (column.label === '1W≤x≤100W') {
        if (this.isSelectMyriabit) {
          this.initLadderModelList.forEach((item) => {
            if (item.myriabit) {
              this.selectLadderObj['myriabit'].push(item.myriabit.tiered_num)
              this.selectLadderArr.push(item.myriabit)
            }
          })
        } else {
          this.selectLadderArr = this.selectLadderArr.filter(item => !this.selectLadderObj['myriabit'].includes(item.tiered_num))
          this.selectLadderObj['myriabit'] = []
        }
        this.isSelectMyriabit = !this.isSelectMyriabit
      }
      if (column.label === 'x>100W') {
        if (this.isSelectMyriabitTen) {
          this.initLadderModelList.forEach((item) => {
            if (item.myriabit_ten) {
              this.selectLadderObj['myriabit_ten'].push(item.myriabit_ten.tiered_num)
              this.selectLadderArr.push(item.myriabit_ten)
            }
          })
        } else {
          this.selectLadderArr = this.selectLadderArr.filter(item => !this.selectLadderObj['myriabit_ten'].includes(item.tiered_num))
          this.selectLadderObj['myriabit_ten'] = []
        }
        this.isSelectMyriabitTen = !this.isSelectMyriabitTen
      }
    },
    clickCell(type, row) {
      if (!row[type].tiered_num) {
        return
      }
      const ladderCount = row[type].tiered_num
      const isHasLadder = this.selectLadderObj[type].includes(ladderCount)
      if (isHasLadder) {
        this.selectLadderObj[type] = this.selectLadderObj[type].filter(
          (item) => item !== ladderCount
        )
        this.selectLadderArr = this.selectLadderArr.filter(
          (item) => item.tiered_num !== ladderCount
        )
      } else {
        this.selectLadderArr.push(row[type])
        this.selectLadderObj[type].push(ladderCount)
      }
    },
    addLadderModel() {
      this.$emit('handleSelectedLadder', this.selectLadderArr)
      this.isShowEditDialog = false
    }
  }
}
</script>
<style lang='scss' scoped>
.ladder-table {
  /deep/ .el-table--enable-row-hover .el-table__body tr:hover > td {
    background-color: rgba(0, 0, 0, 0) !important;
  }
  /deep/ .cell {
    padding: 0;
    line-height: 45px !important;
  }
  /deep/ .el-table--border .el-table__cell:first-child .cell {
    padding: 0;
  }
  /deep/ .el-table__cell {
    padding: 0 !important;
    .select-ladder {
      background: #acd0ce !important;
    }
    .cell {
      text-align: center;
    }

    .normal-cell {
      height: 45px;
      height: 45px;
      line-height: 45px;
    }
  }
}
</style>
