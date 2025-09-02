<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :slot-del-ids="slotDelIds"
      :detail_lists="detail_list"
      :doc-model-prop="docModel"
      custom-back-path="/erp/commonList/stockcontrol/FcstApplication"
      @getDocumentByIdData="getDocumentByIdData">
      <template slot="tableItemsSlots">
        <el-row v-if="+flagType < 3" class="mg_bom_10">
          <el-row>
            <el-col :span="14">
              <el-button
                v-waves
                :disabled="!multipleSelection.length"
                class="filter-item"
                round
                type="default"
                icon="el-icon-close"
                @click="handleRemove">删除
                <span v-if="multipleSelection.length">( {{ multipleSelection.length }} )</span>
              </el-button>
            </el-col>
          </el-row>
        </el-row>
        <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" :rules="rules" label-width="0px">
          <CommonTable
            ref="commonTable"
            :list="addJsonForm.params"
            :list-loading="detailsListLoading"
            :field-conf-method="fieldConfMethod"
            :selection="+flagType !== 3"
            :total="0"
            :height="650"
            :cell-class-name="cellClassName"
            :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
            @getSelectionData="getSelectionData"
            @rightMenuOperation="rightMenuOperation"
            @refresh="getDetailList">
            <template slot="wdt_spec_no" slot-scope="scope">
              <span class="underline" @click="handleJump(scope.row.wdt_spec_no )">{{ scope.row.wdt_spec_no }}</span>
            </template>
            <template slot="new_plan" slot-scope="scope">
              <span v-if="+flagType === 3">{{ number_format(scope.row.new_plan, 0) }}</span>
              <el-form-item v-else :prop="'params.' + scope.index + '.new_plan'" :rules="rules.new_plan">
                <el-input
                  v-trim
                  v-model="scope.row.new_plan"
                  clearable
                  placeholder="请输入"
                  class="w100"
                  onkeyup="this.value=this.value.replace(/\D/g,'')"
                  @change="changeHandle"
                  @focus="focusHandle(scope.row.new_plan,scope.row)"
                  @blur.stop="editHandle('new_plan', scope.row, scope.index)" />
              </el-form-item>
            </template>
            <template slot="warning_cause" slot-scope="scope">
              <div v-html="scope.row.warning_cause"></div>
            </template>
            <template slot="adjustmentReason" slot-scope="scope">
              <span v-if="+flagType === 3">{{ scope.row.adjustmentReason }}</span>
              <el-form-item
                v-else
                :prop="'params.' + scope.index + '.adjustmentReason'"
              >
                <el-input v-model.trim="scope.row.adjustmentReason" clearable placeholder="请输填写原因" class="w100" />
              </el-form-item>
            </template>
          </CommonTable>
        </el-form>
      </template>
      <template slot="formTopRightSlots">
        <div class="w100">
          <el-tooltip placement="top" content="审批规则文档，如若需要申请权限，点击申请即可！">
            <el-link href="https://fk5i1eajro.feishu.cn/wiki/AHEKw64U8iBRNikJUmic5TjXnHf" class="fr cp">
              <svg-icon icon-class="fcst" class-name="fcst primarycolor" class="fz-24"/>
            </el-link>
          </el-tooltip>
        </div>
      </template>
    </commonpage>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-document" @click.native="handleViewChart">
          <span>查看图表</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <!-- 图表组件 -->
    <ChartCom ref="ChartCom" :chart-obj="chartObj"/>
  </div>

</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import { CheckDemandPlanMonth } from '@/api/stockcontrol'
import Pagination from '@/components/Pagination'
import ApproveBtnGroup from '@/components/ApproveBtnGroup'
import Apis from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { deepClone, number_format } from '@/utils/index'
import ChartCom from './components/ChartCom.vue'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    CommonTable,
    ApproveBtnGroup,
    Contextmenu,
    ChartCom,
    Pagination
  },
  directives: {
    waves
  },
  data() {
    return {
      changeInput: false,
      detailId: +this.$route.query.id,
      formdata: {
        unique_process_mode: 0
      },
      submitLoading: false,
      submitApproveLoading: false,
      detailsListLoading: false,
      fieldConfMethod: 'FcstDetailList',
      multipleSelection: [],
      detail_list: [],
      activeTableRow: {},
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      rules: {
        adjustmentReason: [
          { required: true, message: '', trigger: 'change' }
        ],
        new_plan: [
          { required: true, message: '', trigger: 'change' }
        ]
      },
      addJsonForm: {
        params: []
      },
      flagType: this.$route.query.type,
      detailsFieldConf: {},
      docModel: 'FcstApplication',
      chartObj: {}
    }
  },
  created() {
    if (this.detailId && this.flagType !== 4) {
      this.getList()
    }
  },
  methods: {
    number_format,
    /**
     * @description: 打开图表
     * @param {*}
     * @return {*}
     */
    handleViewChart() {
      // 处理数据
      this.chartObj.fr_date = this.dateChange('start')
      this.chartObj.to_date = this.dateChange('end')
      this.chartObj.goods_no = this.activeTableRow.wdt_spec_no
      this.$refs.ChartCom.openHandle()
    },

    /**
     * @description: 右键操作
     * @param {*}
     * @return {*}
     */
    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    // 处理传递数据
    dateChange(type) {
      let last_monday = ''
      if (type === 'start') {
        // 获取开始时间的前7周
        const weekOfDay = new Date().getDay() // 今天星期几
        last_monday = this.$moment().subtract(weekOfDay + 7 * 7 - 1, 'days')
      } else {
        last_monday = this.$moment(this.activeTableRow.week).clone().add(2, 'weeks')
      }
      // // 获取前一天的周日
      const lastDayOfLastWeek = last_monday.clone().subtract(1, 'days').endOf('isoWeek')
      // // 获取本周的周六
      const saturday = last_monday.clone().add(5, 'days')
      return `${lastDayOfLastWeek.format('YYYY-MM-DD')},${saturday.format('YYYY-MM-DD')}`
    },

    /**
   * @description: 获取明细列表
   * @param {type}
   * @return {type}
   */
    getList() {
      this.detailsListLoading = true
      const listQueryData = {
        DocModel: this.docModel,
        queryName: 'FcstDetailList',
        Query: {
          master_id: this.detailId
        }
        // page_no: this.listQuery.page_no,
        // page_size: this.listQuery.page_size
      }
      this.listQueryData = listQueryData
      const params = {
        module: 'erp',
        params: { ...listQueryData }
      }
      Apis.GetList({
        ...params
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          const data_list = response.data.res_content
          data_list.forEach(v => {
            v.required = false
            v.oldValue = v.new_plan
          })
          this.addJsonForm.params = data_list
          setTimeout(() => {
            this.$refs.tableSlots.validate()
          }, 3000)
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      }).finally(() => {
        this.detailsListLoading = false
      })
    },

    /**
     * @description: 源字段列表勾选
     * @param {type}
     * @return {type}
     */
    getSelectionData(data) {
      this.multipleSelection = data
    },

    /**
     * @description: 翻页后刷新列表页
     * @param {type}
     * @return {type}
     */
    getDetailList(data) {
      this.getList()
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && this.flagType > 1) {
        this.loading = true
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
      }
    },

    /**
     * @description: input框是否编辑
     * @param {*} row
     * @return {*}
     */
    changeHandle(val) {
      this.changeInput = true
    },

    /**
     * @description: 列表输入框编辑
     * @param {*} row
     * @return {*}
     */
    editHandle(key, item, index) {
      // 输入框的值没有变化，不进行保存
      if (!this.changeInput) return
      this.CheckSubmitApprove(key, item, index)
    },

    /**
   * @description: 校验fcst 是否需要审批
   * @param {type}
   * @return {type}
   */
    CheckSubmitApprove(key, item, index) {
      if (!item[key]) {
        return
      }
      const params = {
        goodsNo: item['goods_no'],
        yearMonth: item['month'],
        monthNew: item[key]
      }
      CheckDemandPlanMonth(params).then(res => {
        if (+res.data.res_status_code === 0) {
          if (res.data.res_content.fcstApprovalLevel === 0) {
            this.addJsonForm.params[index].required = true
            item.adjustmentReason = ''
            this.$set(item, 'warning_cause', res.data.res_content.warningCause)
          } else {
            if (res.data.res_content.fcstApprovalLevel > +this.formdata.approval_level) {
              this.$message.error('修改后的数据幅度过大，不满足当前的审批要求，请检查！')
              this.addJsonForm.params[index].new_plan = item.oldValue
              return
            } else {
              this.addJsonForm.params[index].required = false
              this.$set(item, 'warning_cause', res.data.res_content.warningCause)
              setTimeout(() => {
                this.$refs.tableSlots.validate()
              }, 1000)
            }
          }
        } else {
          this.addJsonForm.params[index].new_plan = item.oldValue
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
   * @description: 跳转到psi
   * @param {type}
   * @return {type}
   */
    handleJump(wdt_spec_no) {
      sessionStorage.setItem('wdt_spec_no', wdt_spec_no)
      this.$router.push({
        name: 'commodityPSI',
        query: {
          t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          // backUrl: '/erp/commonList/stockcontrol/FcstApplication'
        }
      })
    },

    /**
     * @description: 保存原值
     * @param {type}
     * @return {type}
     */
    focusHandle(value, item) {
      item.oldValue = value
    },

    /**
     * @description: 明细列表样式
     * @param {type}
     * @return {type}
     */
    cellClassName({ column }) {
      const propertiesToCheck = ['adjustmentReason', 'new_plan']
      if (this.flagType < 3 && (
        propertiesToCheck.includes(column.property)
      )) {
        return 'inputCell'
      }
    },

    /**
   * @description: tableSlots表格校验
   * @param {type}
   * @return {type}
   */
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['tableSlots'].validate(valid => {
          if (valid) {
            const testTableDataCp = Object.assign([], this.addJsonForm['params'])
            resolve({
              type: 'table',
              valid,
              tableData: testTableDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表格校验不通过'
            })
          }
        })
      })
    },

    /**
   * @description: 明细的删除按钮
   * @param {type}
   * @return {type}
   */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },

    /**
   * @description: 删除判断
   * @param {type}
   * @return {type}
   */
    listRowDel(indexList) {
      const _list = deepClone(this.addJsonForm.params)
      if (_list.length <= 0) {
        return
      }
      this.$confirm('确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          const newArr = []
          _list.forEach((item, index) => {
            if (indexList.indexOf(index) < 0) {
              newArr.push(item)
            } else {
              if (item.id) {
                this.deleteIds.push(item.id)
              }
            }
          })
          this.slotDelIds = this.deleteIds.join(',')
          this.$set(this.addJsonForm, 'params', [])
          this.$set(this.addJsonForm, 'params', newArr)
          this.$refs.commonTable.tableclearSelection()
          this.$refs.formSlots.clearValidate()
        })
        .catch(() => {

        })
    }
  }
}
</script>
<style lang='scss' scoped>
/deep/ {
  .el-table tr td .cell .el-form-item--mini.el-form-item {
    margin-bottom: 0;
  }
}
.underline {
  text-decoration: underline;
  color: #008080;
}
.fz-24{
  font-size: 24px;
}
</style>
