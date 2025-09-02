<template>
  <div class="container">
    <el-dialog
      :title="actionType=='detail'?'详情':'处理异常'"
      :close-on-click-modal="false"
      :visible.sync="dialogVisible"
      :append-to-body="true"
      :before-close="handleBeforeClose"
      top="2vh"
      width="1600px">
      <el-form v-loading="loading" ref="ruleForm" :model="formdata" label-position="right" label-width="100px">
        <el-row :gutter="20">
          <el-col :span="16">
            <el-table
              key="1"
              ref="settleTable"
              :data="formdata.settle_details"
              :row-class-name="tableSettleRowClassName"
              :summary-method="getSummary"
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;"
              height="650"
              show-summary
              @row-click="handleSettleRowClick"
              @selection-change="handleSettleSelectionChange">
              <el-table-column label="结算数据" align="center">
                <el-table-column prop="order_no" label="单号" width="150">
                  <template slot-scope="scope">
                    <div>{{ scope.row.order_no }}</div>
                    <div>{{ scope.row.source_data_no }}</div>
                  </template>
                </el-table-column>
                <el-table-column align="left" width="125" prop="settlement_time">
                  <template slot="header" slot-scope="scope">
                    <span>单据时间</span>
                    <el-tooltip effect="light" placement="top">
                      <div slot="content">发货：发货时间<br/>退款(退款/退货/退款不退货)：退款时间</div>
                      <i class="el-icon-question fz-m cp"></i>
                    </el-tooltip>
                  </template>
                  <template slot-scope="scope">
                    <span>{{ scope.row.settlement_time }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="goods_no" label="商品编码"/>
                <el-table-column prop="goods_name" label="商品名称" width="210"/>
                <el-table-column prop="business_type" label="类型" width="40"/>
                <el-table-column prop="num" align="right" width="60">
                  <template slot="header" slot-scope="scope">
                    <span>数量</span>
                    <el-tooltip effect="light" placement="top">
                      <div slot="content">发货：实际出货数量<br/>退货：退货数量</div>
                      <i class="el-icon-question fz-m cp"></i>
                    </el-tooltip>
                  </template>
                </el-table-column>
                <el-table-column prop="share_amount" label="商品金额" align="right" width="60">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.share_amount) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="share_post" label="邮费" align="right" width="50">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.share_post) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="paid" label="应收金额" align="right" width="60">
                  <template slot-scope="scope">
                    <span v-if="scope.row.paid != 0" :class="[scope.row.paid < 0?'red':'simpleGreen']">{{ number_format(scope.row.paid) }}</span>
                    <span v-else>{{ scope.row.paid }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="adjust_amount" label="调整后应收" align="right" width="75">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.adjust_amount) }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="对账状态" align="center" prop="business_status" width="110">
                  <template slot-scope="scope">
                    <tag :scene="statusStyleFitler(scope.row.business_status)">{{ scope.row.business_status }}</tag>
                  </template>
                </el-table-column>
                <el-table-column v-if="actionType=='detail'" prop="remark" label="备注" width="150"/>
              </el-table-column>
            </el-table>
          </el-col>
          <el-col :span="8">
            <el-table
              key="2"
              ref="billTable"
              :data="formdata.bill_details"
              :row-class-name="tableBillRowClassName"
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%"
              height="400"
              @row-click="handleBillRowClick"
              @selection-change="handleBillSelectionChange">
              <el-table-column label="支付宝到账数据" align="center">
                <el-table-column prop="order_no" label="交易流水号" width="120"/>
                <el-table-column prop="source_data_no" label="原始单号" width="140"/>
                <el-table-column label="入账时间" align="left" width="125" prop="settlement_time">
                  <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.settlement_time) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="share_amount" label="金额" align="right" width="50">
                  <template slot-scope="scope">
                    <span v-if="scope.row.share_amount != 0" :class="[scope.row.share_amount < 0?'red':'simpleGreen']">{{ number_format(scope.row.share_amount) }}</span>
                    <span v-else>{{ scope.row.share_amount }}</span>
                  </template>
                </el-table-column>
                <el-table-column label="对账状态" align="center" width="110" prop="business_status">
                  <template slot-scope="scope">
                    <tag :scene="statusStyleFitler(scope.row.business_status)">{{ scope.row.business_status }}</tag>
                  </template>
                </el-table-column>
                <el-table-column v-if="actionType=='detail'" prop="remark" label="备注" width="150"/>
              </el-table-column>
            </el-table>
            <el-table
              key="3"
              ref="expandTable"
              :data="formdata.expand_details"
              :row-class-name="tableExpandRowClassName"
              fit
              highlight-current-row
              header-cell-class-name="headerstyle2"
              style="width: 100%;margin-top: 30px"
              height="220"
              @row-click="handleExpandRowClick"
              @selection-change="handleExpandSelectionChange">
              <el-table-column label="调整项" align="center" width="70">
                <el-table-column prop="source_data_no" label="原始单号" width="140"/>
                <el-table-column prop="adjust_type" label="调整项">
                  <template slot-scope="scope">
                    <span v-if="scope.row.adjust_type == 1">购物金</span>
                  </template>
                </el-table-column>
                <el-table-column label="入账时间" align="left" width="125" prop="settlement_time">
                  <template slot-scope="scope">
                    <span>{{ parseTime(scope.row.settlement_time) }}</span>
                  </template>
                </el-table-column>
                <el-table-column prop="share_amount" label="金额" align="right" width="50">
                  <template slot-scope="scope">
                    <span>{{ number_format(scope.row.share_amount) }}</span>

                  </template>
                </el-table-column>
                <el-table-column label="对账状态" align="center" prop="business_status" width="110">
                  <template slot-scope="scope">
                    <tag :scene="statusStyleFitler(scope.row.business_status)">{{ scope.row.business_status }}</tag>
                  </template>
                </el-table-column>
                <el-table-column v-if="actionType=='detail'" prop="remark" label="备注" width="150"/>
              </el-table-column>
            </el-table>
          </el-col>
        </el-row>
      </el-form>
      <div v-if="actionType=='edit' && false" slot="footer" class="dialog-footer">
        <el-button
          :disabled="(settleMultipleSelection.length==0&&billMultipleSelection==0&&expandMultipleSelection==0)|| !isHandleUnbind"
          type="primary"
          @click="handleMapping(9)">解绑</el-button>
        <el-button
          :disabled="(settleMultipleSelection.length==0&&billMultipleSelection==0&&expandMultipleSelection==0)|| !isHandleUnusual"
          type="primary"
          @click="handleMapping(2)">异常处理</el-button>
        <el-button
          :disabled="(settleMultipleSelection.length==0&&billMultipleSelection==0&&expandMultipleSelection==0)||!isNoProcessing"
          type="primary"
          @click="handleMapping(1)">暂不处理</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogMatchVisible"
      :append-to-body="true"
      title="解绑"
      width="600px">
      <el-form ref="sendMatch" :rules="matchrules" :model="matchformdata" label-position="right" label-width="100px">
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :autosize="{ minRows: 5}" v-model="matchformdata.remark" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogMatchVisible=false">取消</el-button>
        <el-button type="primary" @click="submitMatch()">确定</el-button>
      </div>
    </el-dialog>
    <el-dialog
      :close-on-click-modal="false"
      :visible.sync="dialogDisposeVisible"
      :append-to-body="true"
      title="处理异常"
      width="600px">
      <el-form
        ref="sendDispose"
        :rules="disposerules"
        :model="disposeformdata"
        label-position="right"
        label-width="100px">
        <el-form-item label="差异类型" prop="adjustment_reason">
          <el-radio-group v-trim v-model="disposeformdata.adjustment_reason">
            <el-radio v-for="item in adjustmentLsit" :label="item.value" :key="item.value" class="block" style="padding: 5px 0;">
              {{ item.name }}</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-trim :autosize="{ minRows: 5}" v-model="disposeformdata.remark" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogDisposeVisible=false">取消</el-button>
        <el-button type="primary" @click="submitDispose()">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  GetMatchDetails,
  Manualmapping,
  Unbundling,
  CheckSubOrderIsSettlement
} from '@/api/financialStatement/financialStatement'
import { GetBaseDataByCodetype } from '@/api/common'
import { parseTime, number_format, addClac } from '@/utils/index'
import TemplateList from '../../message/TemplateList.vue'
export default {
  name: 'StatementOfAccountDetail',
  components: { TemplateList },
  props: {
    orderNo: {
      type: String,
      require: true
    },
    orderType: {
      type: String,
      require: true
    },
    actionType: {
      type: String,
      default: 'detail'
    }
  },
  data() {
    return {
      loading: false,
      dialogVisible: false,
      dialogMatchVisible: false,
      dialogDisposeVisible: false,
      businessStatusList: [],
      adjustmentLsit: [],
      formdata: {},
      settleMultipleSelection: [],
      billMultipleSelection: [],
      expandMultipleSelection: [],
      isHandleUnbind: false, // 是否可以解绑
      isHandleUnusual: false, // 是否可以异常处理
      isNoProcessing: false, // 是否可以暂不处理
      matchformdata: { remark: '' },
      matchrules: {},
      disposeformdata: { adjustment_reason: '', remark: '' },
      disposerules: {
        adjustment_reason: [
          { required: true, message: '请选择差异类型', trigger: 'change' }
        ]
      },
      mappingStatus: null,
      visible_num: false,
      visible_date: false,
      submitApiType: {
        unbund: Unbundling,
        dispose: Manualmapping
      },
      isSubmitFlag: true
    }
  },
  mounted() {
    this.getInfo()
  },
  methods: {
    parseTime,
    number_format,
    addClac,
    getInfo() {
      GetBaseDataByCodetype({ codetype: 'CShopMatch_business_status' }).then(
        (res) => {
          if (res.data.res_status_code == 0) {
            this.businessStatusList = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        }
      )
      GetBaseDataByCodetype({ codetype: 'CShopMatch_adjustment_reason' }).then(
        (res) => {
          if (res.data.res_status_code == 0) {
            this.adjustmentLsit = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        }
      )
    },
    handleVisible() {
      this.dialogVisible = true
      this.handleGetDetail()
    },
    handleGetDetail() {
      let data = {}
      if (this.orderType == 'order') {
        data = { order_no: this.orderNo }
      } else {
        data = { source_data_no: this.orderNo }
      }
      this.loading = true
      GetMatchDetails(data).then((res) => {
        this.loading = false
        if (res.data.res_status_code == 0) {
          this.formdata = res.data.res_content
          this.$nextTick(() => {
            this.$refs['settleTable'].doLayout()
            this.$refs['billTable'].doLayout()
            this.$refs['expandTable'].doLayout()
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    handleBeforeClose() {
      this.dialogVisible = false
    },
    statusStyleFitler(value) {
      let style = ''
      this.businessStatusList.forEach((element) => {
        if (value == element.name) {
          style = element.memo
        }
      })
      return style
    },
    // 选中mapping_id相同的订单
    checkMappingRow(row) {
      this.formdata.settle_details.map((order) => {
        if (order.mapping_id == row.mapping_id && (row.business_status == '正常' || row.business_status == '异常已处理')
        ) {
          this.$refs.settleTable.toggleRowSelection(order)
        } else {
          this.$refs.settleTable.toggleRowSelection(order, false)
        }
      })
      this.formdata.bill_details.map((order) => {
        if (order.mapping_id == row.mapping_id) {
          this.$refs.billTable.toggleRowSelection(order)
        } else {
          this.$refs.billTable.toggleRowSelection(order, false)
        }
      })
      this.formdata.expand_details.map((order) => {
        if (order.mapping_id == row.mapping_id) {
          this.$refs.expandTable.toggleRowSelection(order)
        } else {
          this.$refs.expandTable.toggleRowSelection(order, false)
        }
      })
    },
    // 选中异常暂不处理和异常未处理的订单
    toggleMappingRow(table) {
      this.formdata.settle_details.map(row => {
        if (row.business_status == '正常' || row.business_status == '异常已处理') {
          this.$refs[table].toggleRowSelection(row, false)
        }
      })
      this.formdata.bill_details.map(row => {
        if (row.business_status == '正常' || row.business_status == '异常已处理') {
          this.$refs[table].toggleRowSelection(row, false)
        }
      })
      this.formdata.expand_details.map(row => {
        if (row.business_status == '正常' || row.business_status == '异常已处理') {
          this.$refs[table].toggleRowSelection(row, false)
        }
      })
    },
    // 判断是否可以点击操作按钮
    checkIsHandle() {
      const list = [...this.settleMultipleSelection, ...this.billMultipleSelection, ...this.expandMultipleSelection]
      if (list.length > 0) {
        this.isHandleUnbind = list.every(row => {
          // row.is_settlement == 0 去掉
          return (
            row.business_status == '异常已处理' ||
            row.business_status == '正常'
          )
        })
        this.isHandleUnusual = list.every(item => { return item.business_status == '异常未处理' || item.business_status == '异常暂不处理' })
        this.isNoProcessing = list.every(item => { return item.business_status == '异常未处理' })
      }
      // 左右两边数据都操作时才可解绑和异常处理
      /* if(this.settleMultipleSelection.length>0
        &&(this.billMultipleSelection.length > 0 || this.expandMultipleSelection.length >0 ) ){
        this.isDoubleList = true
      } else {
        this.isDoubleList = false
      } */
    },
    /** 左表格 */
    handleSettleSelectionChange(val) {
      this.settleMultipleSelection = val
      this.checkIsHandle()
    },
    handleSettleRowClick(row, column, event) {
      if (row.business_status == '异常暂不处理' || row.business_status == '异常未处理') {
        this.toggleMappingRow('billTable')
        this.toggleMappingRow('settleTable')
        this.toggleMappingRow('expandTable')
        this.$refs.settleTable.toggleRowSelection(row)
      } else if (row.business_status == '正常' || row.business_status == '异常已处理') {
        this.checkMappingRow(row)
      }
    },
    // 选中行class
    tableSettleRowClassName({ row, rowIndex }) {
      let className = ''
      row.uniqueID = row.source_data_id + row.id // 唯一标识，只有选中行才有样式
      for (const item of this.settleMultipleSelection) {
        item.uniqueID = item.source_data_id + item.id
        if (item.uniqueID == row.uniqueID && (row.business_status == '异常未处理' || row.business_status == '异常暂不处理')) { className = 'table-selectedRow-danger' }

        if (item.uniqueID == row.uniqueID &&
          (row.business_status == '异常已处理' || row.business_status == '正常')) { className = 'table-selectedRow-sucess' }
      }
      return className
    },
    /** 右表格 */
    // 支付宝到账数据
    handleBillSelectionChange(val) {
      this.billMultipleSelection = val
      this.checkIsHandle()
    },
    handleBillRowClick(row, column, event) {
      if (row.business_status == '异常暂不处理' || row.business_status == '异常未处理') {
        this.toggleMappingRow('billTable')
        this.toggleMappingRow('settleTable')
        this.toggleMappingRow('expandTable')
        this.$refs.billTable.toggleRowSelection(row)
      } else if (row.business_status == '正常' || row.business_status == '异常已处理') {
        this.checkMappingRow(row)
      }
    },
    // 选中行class
    tableBillRowClassName({ row, rowIndex }) {
      let className = ''
      row.uniqueID = row.source_data_id + row.id // 唯一标识，只有选中行才有样式
      for (const item of this.billMultipleSelection) {
        item.uniqueID = item.source_data_id + item.id
        if (
          item.uniqueID == row.uniqueID &&
          (row.business_status == '异常未处理' || row.business_status == '异常暂不处理')
        ) { className = 'table-selectedRow-danger' }
        if (
          item.uniqueID == row.uniqueID &&
          (row.business_status == '异常已处理' || row.business_status == '正常')
        ) { className = 'table-selectedRow-sucess' }
      }
      return className
    },
    // 调整项
    handleExpandSelectionChange(val) {
      this.expandMultipleSelection = val
      this.checkIsHandle()
    },
    handleExpandRowClick(row, column, event) {
      if (row.business_status == '异常暂不处理' || row.business_status == '异常未处理') {
        this.toggleMappingRow('billTable')
        this.toggleMappingRow('settleTable')
        this.toggleMappingRow('expandTable')
        this.$refs.expandTable.toggleRowSelection(row)
      } else if (row.business_status == '正常' || row.business_status == '异常已处理') {
        this.checkMappingRow(row)
      }
    },
    // 选中行class
    tableExpandRowClassName({ row, rowIndex }) {
      let className = ''
      row.uniqueID = row.source_data_id + row.id // 唯一标识，只有选中行才有样式
      for (const item of this.expandMultipleSelection) {
        item.uniqueID = item.source_data_id + item.id
        if (
          item.uniqueID == row.uniqueID && (row.business_status == '异常未处理' || row.business_status == '异常暂不处理')
        ) { className = 'table-selectedRow-danger' }
        if (
          item.uniqueID == row.uniqueID &&
          (row.business_status == '异常已处理' || row.business_status == '正常'
          )
        ) { className = 'table-selectedRow-sucess' }
      }
      return className
    },
    handleDisable(row, index) {
      if (row.status === '正常' || row.status === '异常已处理') {
        return false
      } else {
        return true
      }
    },
    checkSubmit() {
      const list = [...this.settleMultipleSelection, ...this.billMultipleSelection, ...this.expandMultipleSelection]
      this.isSubmitFlag = true // 初始化为可提交状态
      this.settleMultipleSelection.map((order) => {
        if (order.source_data_no == list[0].source_data_no || order.is_sample_order == 1) {
          this.$refs.settleTable.toggleRowSelection(order, true)
        } else {
          this.$refs.settleTable.toggleRowSelection(order, false)
          this.isSubmitFlag = false
        }
      })
      this.billMultipleSelection.map((order) => {
        if (order.source_data_no == list[0].source_data_no || order.is_sample_order == 1) {
          this.$refs.billTable.toggleRowSelection(order, true)
        } else {
          this.$refs.billTable.toggleRowSelection(order, false)
          this.isSubmitFlag = false
        }
      })
      this.expandMultipleSelection.map((order) => {
        if (order.source_data_no == list[0].source_data_no || order.is_sample_order == 1) {
          this.$refs.expandTable.toggleRowSelection(order, true)
        } else {
          this.$refs.expandTable.toggleRowSelection(order, false)
          this.isSubmitFlag = false
        }
      })
    },
    // 三个操作
    handleMapping(mappingStatus) {
      this.mappingStatus = mappingStatus
      if (mappingStatus === 9) {
        // 解绑前校验否已加入结算，二次提示
        const idArr = []
        this.settleMultipleSelection.forEach(item => {
          idArr.push(item.source_data_id)
        })
        CheckSubOrderIsSettlement({ ids: idArr.join(',') }).then(res => {
          if (res.data.res_status_code === '0') {
            if (res.data.res_content !== '') {
              return this.$confirm(res.data.res_content, '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
              }).then(() => {
                this.dialogMatchVisible = true
                this.$nextTick(() => {
                  this.$refs['sendMatch'].resetFields()
                })
              }).catch(() => {})
            }
            this.dialogMatchVisible = true
            this.$nextTick(() => {
              this.$refs['sendMatch'].resetFields()
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: '5000'
            })
          }
        })
      } else if (mappingStatus === 2) {
        // 判断双方原始单号需一致或有映射关系(为赠品单)
        this.checkSubmit()
        if (this.isSubmitFlag) {
          this.dialogDisposeVisible = true
          this.$nextTick(() => {
            this.$refs['sendDispose'].resetFields()
          })
        } else {
          this.$message({
            type: 'error',
            message: '请选择相同原始单号或为赠品单的数据',
            duration: '3000'
          })
        }
      } else if (mappingStatus === 1) {
        this.$confirm(`确定暂不处理吗?`, '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
          .then(async() => {
            const mappingArr = [
              ...this.settleMultipleSelection,
              ...this.billMultipleSelection,
              ...this.expandMultipleSelection
            ]
            mappingArr.map((order) => {
              order.match_status = this.mappingStatus
              order.remark = this.matchformdata.remark
              order.shop_no = mappingArr[0].shop_no
            })
            await this.handleSubmit(mappingArr)
            this.handleGetDetail()
          })
          .catch(() => {
            this.$message({
              type: 'info',
              message: '已取消操作'
            })
          })
      }
    },
    // 匹配提交
    submitMatch() {
      this.$refs['sendMatch'].validate(async(valid) => {
        if (valid) {
          const mappingArr = [
            ...this.settleMultipleSelection,
            ...this.billMultipleSelection,
            ...this.expandMultipleSelection
          ]
          mappingArr.map((order) => {
            order.match_status = this.mappingStatus
            order.remark = this.matchformdata.remark
            order.shop_no = mappingArr[0].shop_no
          })
          await this.handleSubmit(mappingArr)
          this.dialogMatchVisible = false
          this.handleGetDetail()
        } else {
          return false
        }
      })
    },
    // 异常处理提交
    submitDispose() {
      this.$refs['sendDispose'].validate(async(valid) => {
        if (valid) {
          const mappingArr = [
            ...this.settleMultipleSelection,
            ...this.billMultipleSelection,
            ...this.expandMultipleSelection
          ]
          mappingArr.map((order) => {
            order.adjustment_reason = this.disposeformdata.adjustment_reason
            order.match_status = this.mappingStatus
            order.remark = this.disposeformdata.remark
            order.shop_no = mappingArr[0].shop_no
          })
          await this.handleSubmit(mappingArr)
          this.dialogDisposeVisible = false
          this.handleGetDetail()
        } else {
          return false
        }
      })
    },
    // 操作掉接口
    async handleSubmit(data) {
      let type
      this.mappingStatus == 9 ? type = 'unbund' : type = 'dispose'
      await this.submitApiType[type](data).then((res) => {
        if (res.data.res_status_code == 0) {
          this.$message({
            type: 'success',
            message: '保存成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message,
            duration: '5000'
          })
        }
      })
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
    // 结算数据 合计
    getSummary(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['num'] = data.map(item => Number(item['num']))
      values['share_amount'] = data.map(item => Number(item['share_amount']))
      values['paid'] = data.map(item => Number(item['paid']))
      values['adjust_amount'] = data.map(item => Number(item['adjust_amount']))
      values['share_post'] = data.map(item => Number(item['share_post']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'num':
            sums[index] = this.sum(values['num'])
            sums[index] = this.number_format(sums[index], 0)
            break
          case 'share_amount':
            sums[index] = this.sum(values['share_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'paid':
            sums[index] = this.sum(values['paid'])
            sums[index] = this.number_format(sums[index])
            break
          case 'adjust_amount':
            sums[index] = this.sum(values['adjust_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'share_post':
            sums[index] = this.sum(values['share_post'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return sums
    }
  }
}
</script>

<style lang="scss" scoped>
.el-table th div {
  line-height: 22px;
  padding: 0;
  vertical-align: middle;
}
/deep/.table-selectedRow-sucess {
  td {
    background-color: #c2e7b0 !important;
  }
}
/deep/.table-selectedRow-danger {
  td {
    background-color: #f5dab1 !important;
  }
}

</style>
