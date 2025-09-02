<template>
  <div v-if="isShow">
    <el-tooltip
      :content="content"
      :disabled="disabled"
      placement="top-start"
      class="item"
      effect="dark">
      <div slot="content">
        <span v-show="params.context.selectedValues"> 合计：{{ params.context.selectedValues }}<br /></span>
        <span v-show="content"> 备注：{{ content }}<br /></span>
        <span v-show="contentColor"> 标识：{{ contentColor }}<br /></span>
        <span v-show="contentSuspensionDisplay">{{ contentSuspensionDisplay }}<br /></span>
      </div>
      <div>
        <span :class="{ 'isRemake': params.data[`${params.colDef.field}_isExistRemark`] }"></span>
        <!-- 编辑 -->
        <template v-if="params.data[`${params.colDef.field}_isEdit`] &&params.colDef.field !== 'stage_type' ">
          <el-input
            v-trim
            v-model="params.data[params.colDef.field]"
            onkeyup="this.value=this.value.replace(/\D/g,'')"
            class="right-aligned-input"
            placeholder="请输入内容"
            @change="changeHandle('1')"
            @focus="focusHandle($event,params.data[params.colDef.field], params.colDef.field, params.data)"
            @blur.stop="editHandle(params.colDef.field, params.data,params.rowIndex)"
          />
        </template>
        <template v-else-if="params.colDef.field === 'stage_type'">
          <el-select v-model="params.data[params.colDef.field]" :disabled="!params.data[`${params.colDef.field}_isEdit`]" filterable placeholder="请选择" @change="stageTypeChange(params.data)">
            <el-option v-for="item in stageTypeList" :key="item.value" :label="item.name" :value="item.value" />
          </el-select>
        </template>
        <!-- 下生产单 -->
        <template v-else-if="params.data[`${params.colDef.field}_isSelect`]">
          <el-popover
            placement="right"
            width="1000"
            trigger="click"
            @hide="hideHandle">
            <!-- 历史周 -->
            <CommonTable
              v-if="historyWeek "
              :list="popoverObj.list"
              :total="0"
              :field-conf-method="fieldConfMethod"
              :list-loading="popoverObj.listLoading"
              :summary-method="summaryMethod" />
            <!-- 分开写的原因：迭代的时候改了需求。未来周需要插槽和合并 但是process_no  字段两个表中都有 -->
            <!-- 未来周 -->
            <CommonTable
              v-if="nextWeek"
              :list="popoverObj.list"
              :total="0"
              :field-conf="popoverObj.fieldConf"
              :span-method="objectSpanMethod"
              :list-loading="popoverObj.listLoading"
              class="process_no" >
              <!-- 供应数量 -->
              <template slot="process_no" slot-scope="slotProps">
                <span :class="{'color_red':slotProps.row['is_red']}">{{ slotProps.row.process_no }}</span>
                </br>
                <span v-show="slotProps.row['is_red']" :class="{'color_red':slotProps.row['is_red']}">({{ slotProps.row.error_info }})</span>
              </template>
            </CommonTable>
            <!-- 需求数量 -->
            <CommonTable v-if="demandStatus" :list="popoverObj.list" :total="0" :field-conf="popoverObj.fieldConf" :list-loading="popoverObj.listLoading" :summary-method="summaryMethod">
              <template slot="quantity" slot-scope="slotProps">
                <el-input
                  v-if="slotProps.row.process_status == '00'"
                  v-model="slotProps.row.quantity"
                  onkeyup="value=value.replace(/\D/g,'')"
                  placeholder="请输入内容"
                  class="input_style right-aligned-input"
                  @change="changeHandle('2')"
                  @focus="focusDemandHandle($event)"
                  @blur.stop="editPopoverHandle(slotProps.row)"
                />
                <span v-else>{{ thousands_sep(String(slotProps.row.quantity)) }}</span>
              </template>
              <template slot="action" slot-scope="slotProps">
                <el-tooltip class="tip" effect="dark" content="删除" placement="left-end"><i v-show="slotProps.row.process_status == '00'" class="el-icon-delete" @click="deleteHandle(slotProps.row)"></i></el-tooltip>
                <el-tooltip v-show="slotProps.row.process_status == '00'" effect="dark" content="审核" placement="left-end">
                  <span @click="approveHandle(slotProps.row,1)"><svg-icon
                    class-name="iconStyle"
                    icon-class="icon-shenhe"
                  /></span>

                </el-tooltip>
                <el-tooltip v-show="slotProps.row.process_status == '10'" effect="dark" content="反审核" placement="left-end">
                  <span @click="approveHandle(slotProps.row,0)">
                    <svg-icon
                      class-name="iconStyle"
                      icon-class="icon-fanshenhe"
                  /></span>
                </el-tooltip>
              </template>
            </CommonTable>

            <span
              slot="reference"
              :class="{'underline': params.data[`${params.colDef.field}_isSelect`], 'pdr3': true}"
              @click="handleViewStock(params.colDef.headerName,params.data,params.data[`${params.colDef.field}_isSelect`],params.colDef.field)">
              {{ params.data[params.colDef.field] }}
            </span>
          </el-popover>
        </template>
        <!-- 正常文本 -->
        <template v-else>
          <span :class="overflowCom(params.data[params.colDef.field],params.colDef.field,params.data[`${params.colDef.field}_isSelect`])" v-html="params.data[params.colDef.field]"></span>
          <template v-if="params.data[params.colDef.field] === 'FCST' || params.data[params.colDef.field] === 'Actual'">
            <el-tooltip
              :content="leftToolips(params.data[params.colDef.field])"
              placement="right-start"
              class="pl-5"
              effect="dark">
              <i class="el-icon-warning"></i>
            </el-tooltip>
          </template>
          <span v-show="!params.data[params.colDef.field]" class="color_white">-</span>
        </template>
      </div>
    </el-tooltip>
    <!-- 审批弹框 -->
    <el-dialog
      v-if="dialogTipVisible"
      :visible.sync="dialogTipVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      title="提示"
      width="25%">
      <!-- 表格 -->
      <el-form ref="form" :model="formData" :rules="rules" :inline="true" label-position="right" class="from_reason">
        <p class="tip">
          <i class="el-icon-warning" type="warning"></i>
          <span v-html="warningCause"></span>
        </p>
        <el-form-item label="理由" prop="reason" >
          <el-input v-trim :rows="1" v-model="formData.reason" placeholder="请填写超出的理由" type="textarea" class="el_input_width"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogTipVisible = false">取 消</el-button>
        <el-button :loading="tipLoading" type="primary" @click="handleTipSubmit">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 编辑弹框 -->
    <el-dialog
      v-if="dialogEditVisible"
      :visible.sync="dialogEditVisible"
      :append-to-body="true"
      :close-on-click-modal="false"
      :title="checkFcatTitle"
      width="35%"
      @close="closeFcstHandle">
      <div class="title">
        <p>{{ params.colDef.field.split('_')[0] }}  </p>
        <p class="ml_15 mr_10">FCST</p>
        <el-input v-model="formFcst.newMonthFcst" onkeyup="this.value=this.value.replace(/\D/g,'')" class="filter-item" style="width:200px" @change="changeHandle('3')" @blur.stop="editHandleWeek('1')"/>
        <span class="oldNum ml_15">原FCST: {{ formFcst.monthFcst }}</span>
      </div>
      <el-table v-loading="tableLoading" :data="formFcst.items" border class="table">
        <el-table-column prop="week" label="" >
          <template slot-scope="scope">
            <span >{{ scope.row.week.split('T')[0] }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="proportion" label="周拆解比例(原)" />
        <el-table-column :label="`周拆解比例(${lableSum})`" prop="newProportion">
          <template slot-scope="scope">
            <span v-if="scope.row.isDisable">{{ scope.row.newProportion }}</span>
            <el-input v-else v-model="scope.row.newProportion" onkeyup="this.value = this.value.replace(/(\.\d{2})\d+|[^0-9.]/g, '$1')" @change="changeHandle('3')" @blur.stop="editHandleWeek(3)"/>
          </template>
        </el-table-column>
        <el-table-column prop="weekNum" label="原周值(原)" />
        <el-table-column label-class-name="fcstHeader" prop="newWeekNum" label="周值" >
          <template slot-scope="scope">
            <span v-if="scope.row.isDisable">{{ scope.row.newWeekNum }}</span>
            <el-input v-else v-model="scope.row.newWeekNum" onkeyup="this.value=this.value.replace(/\D/g,'')" @change="changeHandle('3')" @blur.stop="editHandleWeek(2)"/>
          </template>
        </el-table-column>
      </el-table>
      <div slot="footer" class="dialog-footer">
        <el-button @click="closeFcstHandle">取 消</el-button>
        <el-button :loading="okLoading" type="primary" @click="handleSubmit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import {
  UpdateDemandPlanAsync,
  UpdateDemandPlannMoq,
  UpdateDemandPlannLt,
  QueryProductionOrderByDemandPlan,
  DeleteProductionOrderByDemandPlan,
  UpdateQuantityByDemandPlan,
  CheckSubmitApprove,
  GetProcessPlanCapacityDetailList,
  GetMapleProductionStockInDetailList,
  UpdateDemandPlannStageType,
  CreateWithApprove,
  UpdateStateMapleProduction,
  UpdateStockPlanAnticipationStock,
  EditFcst
} from '@/api/stockcontrol'
import Apis from '@/api/commonPage/commonList.js'
import { deepClone, addClac } from '@/utils/index'

import CommonTable from '@/components/CommonTable'
const Api = {
  'moq': UpdateDemandPlannMoq,
  'lt': UpdateDemandPlannLt
}
export default {
  name: 'CostReductionTableList',
  components: {
    CommonTable
  },
  directives: {
  },
  data() {
    return {
      colorRemarkList: [],
      changeInput: false,
      changePopoverInput: false,
      changeFcstInput: false,
      storageList: [],
      popoverObj: {
        list: [],
        fieldConf: {},
        listLoading: false
      },
      tableLoading: false,
      isOperate: false,
      isShow: false,
      historyWeek: false,
      nextWeek: false,
      demandStatus: false,
      dialogTipVisible: false,
      tipLoading: false,
      dialogEditVisible: false,
      okLoading: false,
      formFcst: {},
      lableSum: 1,
      fieldConf: {},
      fieldConfMethod: 'MapleProductionStockInDetailList',
      stageTypeList: [],
      formData: {
        reason: ''
      },
      warningCause: '',
      cellEditNum: '',
      rules: {
        reason: [
          { required: true, message: '请输入超出理由', trigger: 'blur' }
        ]
      },
      checkFcatTitle: '',
      headerCellStyle: {
        color: 'red' // 设置表头字体颜色为红色
      }

    }
  },
  computed: {
    /**
     * @description: 轻提示
     * @param {*} row
     * @return {*}
     */
    leftToolips() {
      return function(value) {
        return value === 'FCST' ? '预测计划 数量' : '实际销售 数量'
      }
    },

    /**
     * @description: 单元格文本样式
     * @param {*} row
     * @return {*}
     */
    overflowCom() {
      return function(row, key, select) {
        let value = ''
        switch (true) {
          // 轻提示
          // case row === 'FCST':
          //   value = 'ml_20'
          //   break
          // 轻提示
          case row === 'Actual':
            value = 'toolips_Actual'
            break
          // 省略样式
          case key === 'goods_name':
            value = 'cell-content'
            break
          case select:
            // 下划线
            value = 'underline pdr3'
            break
          default:
            value = 'pdr3'
        }
        return value
      }
    },

    /**
     * @description: 鼠标悬浮 toolip
     * @param {*} row
     * @return {*}
     */
    toolipHandle() {
      return function(color) {
        const selectColor = this.colorRemarkList.filter(v => v.color === color)
        if (selectColor && selectColor[0] && selectColor[0].name) {
          return selectColor[0].name
        }
        return null
      }
    },

    /**
     * @description: 单元格轻提示 toolip
     * @param {*} row
     * @return {*}
     */
    content() {
      return this.params.data[`${this.params.colDef.field}_remark`]
    },
    contentColor() {
      return (this.params.data[`${this.params.colDef.field}_color`] && this.toolipHandle(this.params.data[`${this.params.colDef.field}_color`])) || ''
    },
    contentSuspensionDisplay() {
      return this.params.data[`${this.params.colDef.field}_suspensionDisplay`]
    },

    /**
     * @description: 单元格轻提示 toolip
     * @param {*} row
     * @return {*}
     */
    disabled() {
      let s = true
      if (this.params.colDef.field === 'tqq') {
        s = false
      } else {
        s = (!(this.params.data[`${this.params.colDef.field}_color`] && this.toolipHandle(this.params.data[`${this.params.colDef.field}_color`])))
      }
      if (this.params.data[`${this.params.colDef.field}_remark`]) {
        s = false
      }
      if (this.params.context.selectedValues) {
        s = false
      }
      return s
    }

  },

  created() {
    // 合并处理
    this.rowSpan()
    this.colorRemarkList = this.params.colorRemarkList
    this.stageTypeList = this.params.stageTypeList
  },
  methods: {
    addClac,

    handleSubmit() {
      // 使用 reduce() 方法计算 newProportion 的总和
      const totalNewProportion = this.formFcst.items.reduce((sum, item) => sum + parseFloat(item.newProportion), 0)
      const trimmedNum = parseFloat(totalNewProportion.toFixed(2))
      this.lableSum = `${trimmedNum}`
      if (trimmedNum !== 1.00) {
        this.$message.error('周拆解比例总计须为1')
        return
      }
      const params = this.formFcst
      params.type = 4
      params.key = this.params.colDef.field.replace('_', '.')
      EditFcst(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.saveFcstApproval.fcstApprovalLevel !== 0) {
            this.cellEditNum = this.params.data[this.params.colDef.field]
            this.keyNo = this.params.colDef.field
            this.params.data[this.params.colDef.field] = this.params.data[`${this.params.colDef.field}_oldNum`]
            this.warningCause = res.data.res_content.saveFcstApproval.warningCause
            this.formData.reason = ''
            this.dialogTipVisible = true
          } else {
            this.updateStockPlanAnticipationStock(0)
            this.dialogEditVisible = true
            this.$message.success('保存成功！')
          }
        }
      })
    },

    /**
 * @description: 取消处理
 * @param {*} row
 * @return {*}
 */
    closeFcstHandle() {
      this.keyNo = this.params.colDef.field
      this.params.data[`${this.params.colDef.field}`] = this.params.data[`${this.params.colDef.field}_oldNum`]
      this.dialogEditVisible = false
    },

    /**
 * @description: 审核
 * @param {*} row
 * @return {*}
 */
    approveHandle(row, type) {
      const params = {
        id: row.id,
        process_status: type ? '10' : '00'
      }
      UpdateStateMapleProduction(params).then(res => {
        if (+res.data.res_status_code === 0) {
          const str = type ? '审核成功' : '反审核成功'
          this.$message.success(str)
          this.QueryProductionOrderByDemandPlan(this.params.colDef.headerName, this.params.data)
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 合并处理
     * @param {*} row
     * @return {*}
     */
    rowSpan() {
      const arr = ['goods_no', 'wdt_spec_no', 'goods_name', 'goods_level', 'moq', 'lt', 'safe_stock_days', 'tqq']
      if (arr.indexOf(this.params.column.colId) !== -1) {
        if (this.params.rowIndex % 7 === 0) {
          this.isShow = true
        } else {
          this.isShow = false
        }
      } else {
        this.isShow = true
      }
    },

    /**
     * @description: 查看生产订单
     * @param {*} row
     * @return {*}
     */
    handleViewStock(date, row, status, key) {
      // 初始化状态
      this.nextWeek = false
      this.historyWeek = false
      this.demandStatus = false
      if (!status) {
        return
      }
      this.popoverObj.listLoading = true
      if (row['date_name'] === '需求数量') {
        return row.purchase_way === '1' ? this.QueryProductionOrderByDemandPlan(date, row, status) : this.getSkuPurchaseOrderList(date, row)
      }
      const statusName = row['date_name'] === '供应数量'
      const nowWeek = this.$moment(new Date()).isoWeekday(1).format('YYYYMMDD')
      const dateWeek = date.replaceAll('/', '')
      const type = Number(nowWeek) > Number(dateWeek)
      statusName && type ? this.GetMapleProductionStockInDetailList(row, key) : this.GetProcessPlanCapacityDetailList(row, key)
    },

    /**
     * @description: 查看生产订单---odm
     * @param {*} row
     * @return {*}
     */
    QueryProductionOrderByDemandPlan(date, row) {
      this.demandStatus = true
      const params = {
        oak_spec_no: row.goods_no,
        first_day_of_week: date
      }
      QueryProductionOrderByDemandPlan(params).then(res => {
        if (+res.data.res_status_code === 0) {
          const resContent = res.data.res_content
          this.popoverObj = {
            listLoading: false,
            list: resContent.data,
            fieldConf: resContent.field_conf
          }
        }
      })
    },
    /**
     * @description: 查看生产订单---odm
     * @param {*} row
     * @return {*}
     */
    getSkuPurchaseOrderList(date, row) {
      this.demandStatus = true
      const obj = {
        wdt_spec_no: row.wdt_spec_no,
        week: date
      }
      const { ...Query } = obj
      const params = {
        DocModel: 'PsiPurchaseOrder',
        queryName: 'GetPsiPurchaseOrderList',
        Query: Query
      }
      const paramsObj = {
        module: 'erp',
        params: { ...params }
      }
      Apis.GetDocumentPageList(paramsObj).then(response => {
        if (+response.data.res_status_code === 0) {
          const resContent = response.data.res_content
          this.popoverObj = {
            listLoading: false,
            list: resContent.data_list,
            fieldConf: resContent.field_conf
          }
          this.$set(this.popoverObj, 'fieldConf', resContent.field_conf)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },

    /**
     * @description: 供应数量接口---未来周
     * @param {*} row
     * @return {*}
     */
    GetProcessPlanCapacityDetailList(row, key) {
      this.nextWeek = true
      const params = {
        column_key: key.replace('_', '.'),
        wdt_spec_no: row.wdt_spec_no
      }
      GetProcessPlanCapacityDetailList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          const resContent = res.data.res_content[0].items
          // 处理表头
          const field_conf = {}
          resContent.forEach(item => {
            item['field_width'] = 100
            item['field_sort'] = 0
            item['field_name'] = item.column_name
            item['field_code'] = item.column_key
            item['field_type'] = 'string'
            item['is_slot'] = item.column_key === 'process_no' ? 1 : 0
            item['is_show'] = 1
            item['text_align'] = item.column_name.includes('星期') ? 'right' : 'left'
          })
          field_conf.field_list = resContent

          // 处理数据
          const result = []
          res.data.res_content.forEach(val => {
            const row = {}
            val.items.forEach(item => {
              row[item.column_key] = item.content
              row['is_red'] = val.is_red
              row['error_info'] = val.error_info
            })
            result.push(row)
          })
          this.popoverObj = {
            listLoading: false,
            list: result,
            fieldConf: field_conf
          }
        }
      })
    },

    /**
     * @description: 供应数量接口---历史周
     * @param {*} row
     * @return {*}
     */
    GetMapleProductionStockInDetailList(row, key) {
      this.historyWeek = true
      const params = {
        column_key: key.replace('_', '.'),
        wdt_spec_no: row.wdt_spec_no
      }
      GetMapleProductionStockInDetailList(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.popoverObj = {
            listLoading: false,
            list: res.data.res_content
          }
        }
      })
    },

    /**
     * @description: 编辑下生产单
     * @param {*} row
     * @return {*}
     */
    editPopoverHandle(row) {
      // 输入框的值没有变化，不进行保存
      if (!this.changePopoverInput) return
      const params = {
        production_order_id: row.id,
        quantity: row.quantity.replace(/,/g, '')
      }
      UpdateQuantityByDemandPlan(params).then((response) => {
        if (+response.data.res_status_code === 0) {
          this.isOperate = true
          this.$message({
            type: 'success',
            message: '编辑成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    updateStockPlanAnticipationStock(type) {
      const listQuery = this.$parent.$parent.listQuery
      const params = {
        wdt_spec_no: this.params.data['wdt_spec_no'],
        goods_no: this.params.data['goods_no'],
        end_week: listQuery.end_week,
        start_week: listQuery.start_week
      }
      UpdateStockPlanAnticipationStock(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$parent.$parent.UpdataFcst(res.data.res_content.dataRows, this.params.rowIndex - type)
          this.$message({
            type: 'success',
            message: '编辑生产单数据成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
     * @description: 删除
     * @param {*} row
     * @return {*}
     */
    deleteHandle(row) {
      const params = {
        id: row.id
      }
      DeleteProductionOrderByDemandPlan(params).then(() => {
        this.isOperate = true
        this.$message({
          type: 'success',
          message: '删除成功'
        })
        this.popoverObj.list = this.popoverObj.list.filter(v => v.id !== row.id)
      })
    },

    /**
     * @description: input框是否编辑
     * @param {*} row
     * @return {*}
     */
    changeHandle(val) {
      val === '1' ? this.changeInput = true : (val === '2' ? this.changePopoverInput = true : this.changeFcstInput = true)
    },

    /**
     * @description: 输入框获取焦点去掉千字符
     * @param {*} row
     * @return {*}
     */
    focusHandle(event, value, key, item) {
      event.currentTarget.select()
      item[`${key}_oldNum`] = value
      const formattedValue = value ? value.replace(/,/g, '') : ''
      item[key] = formattedValue
    },

    focusDemandHandle(event) {
      event.currentTarget.select()
    },

    /**
     * @description: fcst弹框修改
     * @param {*} row
     * @return {*}
     */
    editHandleWeek(type) {
      if (!this.changeFcstInput) return
      this.changeFcstInput = false
      const params = this.formFcst
      params.type = type
      if (type === 3) {
        // 使用 reduce() 方法计算 newProportion 的总和
        const totalNewProportion = this.formFcst.items.reduce((sum, item) => sum + parseFloat(item.newProportion), 0)
        const trimmedNum = parseFloat(totalNewProportion.toFixed(2))
        this.lableSum = `${trimmedNum}`
        if (trimmedNum !== 1.00) {
          this.$message.error('周拆解比例总计须为1')
          return
        }
      }
      this.editFunsHandle(params)
    },

    /**
     * @description: 列表输入框编辑
     * @param {*} row
     * @return {*}
     */
    editHandle(key, item, index) {
      // 首位是0的时候，转化千字符要去掉
      const str = item[key].replace(/^0+/gi, '') // 主要处理输入 00  的情况
      item[key] = str ? this.thousands_sep(item[key]) : '0'
      // 输入框的值没有变化，不进行保存
      if (!this.changeInput) return
      this.changeInput = false
      // 业务 编辑分为三种：MOQ  LT  FCST编辑  因业务不同，调取的是不同的接
      if (key === 'moq' || key === 'lt') {
        this.UpdateDemandPlannSave(key, item)
      }
      if (item.date_name === 'FCST' && key !== 'moq' && key !== 'lt') {
        // this.CheckSubmitApprove(key, item, index)
        this.checkFcatTitle = `【${item['goods_no']}】   ${item['goods_name']}`
        this.dialogEditVisible = true
        const params = {
          'goodsNo': item['goods_no'],
          'yearMonth': this.params.colDef.field.split('_')[0],
          'monthFcst': 0,
          'newMonthFcst': 0,
          'items': [],
          'week': this.params.colDef.name.replaceAll('/', '-'),
          'newWeekNum': this.params.data[`${this.params.colDef.field}`].replace(/,/g, ''),
          'type': 0 // 0:打开弹窗，1：修改月Fcst，2：修改周Fcst，3：修改了周比例，4：保存
        }
        this.editFunsHandle(params)
      }
    },

    /**
     * @description: 校验fcst 是否需要审批
     * @param {*} row
     * @return {*}
     */
    editFunsHandle(params) {
      this.tableLoading = true
      params.key = this.params.colDef.field.replace('_', '.')
      EditFcst(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.formFcst = res.data.res_content
          this.$set(this.formFcst, 'newMonthFcst', res.data.res_content.newMonthFcst)
        }
      }).finally(() => {
        this.tableLoading = false
      })
    },

    /**
     * @description: 校验fcst 是否需要审批
     * @param {*} row
     * @return {*}
     */
    CheckSubmitApprove(key, item, index) {
      const params = {
        goods_no: item['goods_no'],
        wdt_spec_no: item['wdt_spec_no'],
        update_column_key: key.replace('_', '.'),
        num: item[key].replace(/,/g, '')
      }
      CheckSubmitApprove(params).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.fcstApprovalLevel !== 0) {
            this.cellEditNum = this.params.data[key]
            this.keyNo = key
            this.params.data[key] = this.params.data[`${key}_oldNum`]
            this.warningCause = res.data.res_content.warningCause
            this.formData.reason = ''
            this.dialogTipVisible = true
          } else {
            this.UpdateDemandPlanSave(key, item, index)
          }
        } else {
          this.params.data[key] = this.params.data[`${key}_oldNum`]
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: MOQ编辑保存
     * @param {*} row
     * @return {*}
     */
    UpdateDemandPlannSave(key, item) {
      const params = {}
      params.oak_spec_no = item['goods_no']
      params[key] = item[key].replace(/,/g, '')
      Api[key](params).then(res => {
        this.$message({
          type: 'success',
          message: '编辑数据成功'
        })
        this.$parent.$parent.getList()
      })
    },

    /**
     * @description: 货品阶段类型保存
     * @param {*} row
     * @return {*}
     */
    stageTypeChange(row) {
      const params = {
        stage_type: row['stage_type'],
        oak_spec_no: row['goods_no']
      }
      UpdateDemandPlannStageType(params).then(res => {
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '编辑数据成功'
          })
        }
      })
    },

    /**
     * @description: fcst审批弹框的保存
     * @param {*} row
     * @return {*}
     */
    handleTipSubmit() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.tipLoading = true
          const params = {
            goods_no: this.params.data['goods_no'],
            wdt_spec_no: this.params.data['wdt_spec_no'],
            week: this.params.colDef.headerName,
            new_plan: this.formFcst.newMonthFcst,
            adjustmentReason: this.formData.reason,
            docModel: 'FcstApplication',
            month: this.params.colDef.field.split('_')[0],
            items: this.formFcst.items
          }
          CreateWithApprove(params).then((res) => {
            this.dialogTipVisible = false
          }).finally(() => {
            this.tipLoading = false
            this.closeFcstHandle()
          })
        }
      })
    },

    /**
     * @description: fcst编辑保存
     * @param {*} row
     * @return {*}
     */
    UpdateDemandPlanSave(key, item, index) {
      // 初始化数据
      const storageList = this.$parent.$parent.storageList
      const listQuery = this.$parent.$parent.listQuery
      const keys = key.replace('_', '.')
      const list = deepClone(storageList[index].items)
      const itemList = list.find(v => v.columnKey === keys)
      const updateColumnKey = `${item.date_name.toLowerCase()}.${keys}`
      if (itemList) {
        itemList.columnKey = updateColumnKey
        itemList.content = item[key] ? item[key].replace(/,/g, '') : ''
      }
      const params = {
        updateColumnKey: updateColumnKey,
        items: list,
        end_week: listQuery.end_week,
        start_week: listQuery.start_week
      }
      UpdateDemandPlanAsync(params).then((res) => {
        if (+res.data.res_status_code === 0) {
          this.$parent.$parent.UpdataFcst(res.data.res_content.dataRows, index)
          this.$message({
            type: 'success',
            message: '编辑数据成功'
          })
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 处理千字符
     * @param {*} row
     * @return {*}
     */
    thousands_sep(num) {
      if (num == null || num === '') { return '0' }
      if (!this.isNumber(num)) {
        return num
      }
      var reg = /(\d)(?=(?:\d{3})+$)/g
      if (reg.test(num)) {
        num = num.toString().replace(reg, '$1,')
      }
      return num
    },

    /**
     * @description: 判断是否正整数
     * @param {*} row
     * @return {*}
     */
    isNumber(str) {
      // 定义正则表达式，匹配0个或多个数字
      const reg = /^\d+$/
      // 使用正则表达式的 test 方法测试字符串是否匹配该正则表达式
      return reg.test(str)
    },

    /**
     * @description: 隐藏时触发
     * @param {*}
     * @return {*}
     */
    hideHandle() {
      if (this.isOperate) {
        this.updateStockPlanAnticipationStock(2)
        this.isOperate = false
      }
    },

    /**
     * @description: 合计
     * @param {*}
     * @return {*}
     */
    summaryMethod(param) {
      const {
        columns,
        data
      } = param
      const sums = []
      const values = {}
      values['stockin_num'] = data.map(item => Number(item['stockin_num']))
      values['quantity'] = data.map(item => Number(item['quantity']))
      values['instock_sum'] = data.map(item => Number(item['instock_sum']))
      values['num'] = data.map(item => Number(item['num']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'stockin_num':
            sums[index] = this.sum(values['stockin_num'])
            break
          case 'quantity':
            sums[index] = this.sum(values['quantity'])
            break
          case 'instock_sum':
            sums[index] = this.sum(values['instock_sum'])
            break
          case 'num':
            sums[index] = this.sum(values['num'])
            break
          default:
            break
        }
      })
      return sums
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
    objectSpanMethod({ row, column, rowIndex, columnIndex }) {
      // 列合并
      if (column.property === 'process_no') {
        if (rowIndex % 2 === 0) {
          return {
            rowspan: 2,
            colspan: 1
          }
        } else {
          return {
            rowspan: 0,
            colspan: 0
          }
        }
      }
    }

  }
}
</script>
<style scoped lang="scss">
.isRemake {
  position: absolute;
  top: 0px;
  right: 0;
  height: 7px;
  width: 7px;
  background-color: #4d939f;
  clip-path: polygon(0 0, 100% 100%, 100% 0)
}iconStyle
.toolips_Actual {
  margin-left: 13px;
}
.fcstInput{
  margin-top: 5px;
}
.color_red {
  color: #D9001B;
}
.process_no {
  /deep/ .el-table--border .el-table__cell:first-child .cell {
    padding-left: 0px;
    margin-left: 5px;
  }
}
.color_white {
  opacity:0;
}
.iconStyle {
  font-size: 18px;
}
.tip {
  font-size: 15px;
}
.title {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 10px;
}
.oldNum {
  color: #008080;
  text-decoration: underline;
  margin-top: 12px;
}
.from_reason {
  margin-top: -15px;
  margin-bottom: -15px;
}
.el_input_width {
  width: 320px;
}
.fcstHeader {
  color: #F59A23;
}
/deep/ .el-table th .fcstHeader {
  color: #F59A23;
}
.item {
  color: #606266;
  font-size: 12px;
}

.right-aligned-input /deep/.el-input__inner{
  text-align: right !important;
  padding: 0 2px;
}
.pdr3 {
  padding-right: 3px;
}
</style>
