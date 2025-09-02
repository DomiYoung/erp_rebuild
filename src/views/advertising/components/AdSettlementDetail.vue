/* eslint-disable no-duplicate-case */
<!--
 * @Descripttion: 广告结算详情
 * @Author: etong
 * @Date: 2022-04-28 10:48:24
 * @LastEditors: WangQi
 * @LastEditTime: 2023-06-30 14:16:43
-->
<template>
  <div v-loading="loading">
    <!-- :slot-del-ids="[1,2]" -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :back-btn-disable="true"
      :is-custom-back-path="true"
      :detail_lists="detail_list"
      :slot-del-ids="slotDelIds"
      :module-prop="module"
      doc-model-prop="AdSettlementModule"
      custom-back-path="/hr/commonList/advertising/AdSettlementList"
      @getDocumentPageListData="getDocumentPageListData"
      @submitErrorCbData="submitErrorCbData"

    >
      <template slot="tableItemsSlots">
        <el-tabs v-model.trim="activeName" type="card" @tab-click="handleTabClick">
          <el-tab-pane name="1" label="结算单">
            <div>
              <el-row v-if="+flagType<3 " class="mg_bom_10">
                <el-col :span="14">
                  <el-button
                    v-waves
                    :disabled="!multipleSelection.length"
                    class="filter-item"
                    round
                    type="default"
                    icon="el-icon-close"
                    @click="handleRemove"
                  >删除
                    <span
                      v-if="multipleSelection.length"
                    >( {{ multipleSelection.length }} )</span
                    >
                  </el-button>
                </el-col>
                <el-col :span="10" class="text-right">
                  <el-button
                    v-waves
                    class="filter-item hasIcon-btn"
                    round
                    type="default"
                    icon="el-icon-plus"
                    @click="referenceDocuments()">引用单据</el-button>
                </el-col>
              </el-row>
              <el-form ref="tableSlots" :model="addJsonForm" :show-message="false" label-width="0px">
                <JJuxCommonTable
                  ref="JJuxCommonTable"
                  :table-key="1"
                  :list="addJsonForm.params"
                  :field-conf-method="fieldConfMethod"
                  :total="total"
                  :list-loading="detailsListLoading"
                  :is-form="true"
                  :is-edit-type-table="+flagType !== 3"
                  :selection="+flagType != 3"
                  :cell-class-name="cellClassName"
                  :table-class-name="+flagType==3?'tableStyle2':'tableStyle3'"
                  :summary-method="summaryMethod"
                  :is-show-summary="true"
                  :height="'50vh'"
                  @getSelectionData="getSelectionData"
                />
              </el-form>
            </div>
          </el-tab-pane>
          <el-tab-pane name="2" label="已发布暂不结算">
            <CommonTable
              ref="CommonTable2"
              :table-key="2"
              :list="detail_list2"
              :field-conf="fieldConf2"
              :total="total"
              :list-loading="detailsListLoading2"
              :summary-method="summaryMethod2"
              :height="'50vh'"
              @rightMenuOperation="rightMenuOperation"
            />
          </el-tab-pane>
          <el-tab-pane name="3" label="当月已发布">
            <CommonTable
              ref="CommonTable3"
              :table-key="3"
              :list="detail_list3"
              :field-conf="fieldConf3"
              :total="total"
              :list-loading="detailsListLoading3"
              :summary-method="summaryMethod2"
              :height="'50vh'"
              @rightMenuOperation="rightMenuOperation"
            />
          </el-tab-pane>
        </el-tabs>
      </template>

    </CommonPage>
    <Contextmenu ref="menu">
      <div slot="menuList">
        <el-dropdown-item size="mini" icon="el-icon-edit" @click.native="handleOpenDetail()">
          <span>修改备注</span>
        </el-dropdown-item>
      </div>
    </Contextmenu>
    <el-dialog :close-on-click-modal="false" :visible.sync="dialogVisible" :append-to-body="true" title="生成结算单" width="400px">
      <el-form :model="dialogFormdata" label-position="right" label-width="50px">
        <el-form-item label="备注">
          <el-input :rows="3" v-model.trim="dialogFormdata.remark" type="textarea" placeholder="请输入备注"/>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button :loading="btnLoading" type="primary" @click="submitForm">确认</el-button>
      </div>
    </el-dialog>
    <AddOrder ref="addOrder" :filter_query="filter_query" :order-type="'AdSettlementDetail'" @getOrderData="getOrderData" />
  </div>
</template>
<script>
import commonApi from '@/api/commonPage/commonList'
import CommonPage from '@/views/commonPage/commonForm'
import JJuxCommonTable from '@/components/JJuxCommonTable/JJuxCommonTable'
import AddOrder from './AddOrder'
import waves from '@/directive/waves' // Waves directive
import { number_format, deepClone, addClac } from '@/utils/index'
import CommonTable from '@/components/CommonTable'
import Contextmenu from '@/components/Contextmenu'
import Api from '@/api/advertising/adSettlement'
export default {
  name: 'AdSettlementDetail',
  components: {
    CommonPage,
    JJuxCommonTable,
    CommonTable,
    AddOrder,
    Contextmenu
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      id: this.$route.query.id,
      flagType: this.$route.query.type,
      module: 'hr',
      formdata: {},
      loading: false,
      submitLoading: false,
      cpformdata: {},
      detail_list: [],
      multipleSelection: [],
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除id
      filter_query: {},
      detailsListLoading: false,
      detailsListLoading2: false,
      detailsListLoading3: false,
      detail_list2: [],
      detail_list3: [],
      fieldConf2: {},
      fieldConf3: {},
      dialogDetailVisible: false,
      total: 0,
      customList: [],
      addJsonForm: {},
      fieldConfMethod: 'Jinjia.HR.API.Settlement.GetAdSettlementDetailList',
      activeName: '1',
      docModel: 'AdSettlementModule',
      queryName2: 'GetAdSettlementNotDetailList',
      queryName3: 'GetAdSettlementPublishDetailList',
      activeTableRow: {},
      dialogVisible: false,
      dialogFormdata: {},
      btnLoading: false
    }
  },
  methods: {
    number_format,
    addClac,
    deepClone,
    getDocumentPageListData(data) {
      if (data && this.flagType > 1) {
        this.detailsListLoading = true
        this.$set(this, 'formdata', deepClone(data.formValue))
        this.$set(this.addJsonForm, 'params', data.list)
        this.closeLoading()
      }
    },
    closeLoading() {
      this.$nextTick(() => {
        this.loading = !this.formdata.id && !this.addJsonForm.params
        this.detailsListLoading = !this.addJsonForm.params
      })
    },
    handleTabClick(tab, event) {
      if (tab.name !== '1') {
        this.id && this.getList(tab.name)
      }
    },
    getList(activeName) {
      const queryData = {
        DocModel: this.docModel,
        Query: {
          id: this.id
        },
        page_no: 1,
        page_size: 999999,
        queryName: this['queryName' + activeName]
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      this['detailsListLoading' + activeName] = true
      commonApi.GetDocumentPageList({
        ...params
      }).then(res => {
        this['detailsListLoading' + activeName] = false
        if (res.data.res_status_code === '0') {
          this['detail_list' + activeName] = res.data.res_content.data_list
          this['fieldConf' + activeName] = res.data.res_content.field_conf
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    referenceDocuments() {
      const filter_list = (this.addJsonForm.params && this.addJsonForm.params.map(item => item.finance_id)) || []
      const { hr_id, hr_name, hr_organ_id, hr_organ_name } = this.formdata
      this.filter_query = {
        not_id: filter_list && filter_list.join(',') || '-1',
        hr_id,
        ad_settlement_id: this.id,
        hr_name,
        hr_organ_id,
        hr_organ_name
      }
      this.$nextTick(() => {
        this.$refs.addOrder && this.$refs.addOrder.handleOpen()
      })
    },
    getOrderData(citeList) {
      if (citeList && citeList.length > 0) {
        citeList.forEach(element => {
          element.id = 0
        })
        this.addJsonForm.params = [...this.addJsonForm.params, ...citeList]
      }
    },
    // 明细列表
    getSelectionData(data) {
      this.multipleSelection = data
    },
    /**
     * @description: 页面假删除
     * @param {*}
     * @return {*}
     */
    handleRemove() {
      this.addJsonForm.params.forEach((item, index) => {
        this.$set(item, 'index', index)
      })
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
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
          this.addJsonForm.params = this.addJsonForm.params.splice(0, this.addJsonForm.params.length) // 更新数组
          this.$set(this.addJsonForm, 'params', newArr)
          this.$forceUpdate()
          this.$refs.JJuxCommonTable.tableclearSelection()
          this.$refs.tableSlots.clearValidate()
        })
        .catch(() => {

        })
    },
    // 表格校验
    slotsTableValidate() {
      return new Promise((resolve, reject) => {
        const tableSlots = this.$refs['tableSlots']
        tableSlots && tableSlots.validate(valid => {
          if (valid) {
            const tableList = [...this.addJsonForm['params']]
            const testTableDataCp = []
            if (tableList && tableList.length > 0) {
              tableList.forEach(element => {
                testTableDataCp.push({
                  id: element.id || 0,
                  finance_id: element.finance_id,
                  remark: element.remark
                })
              })
            } else {
              reject({
                valid: false,
                message: '请至少选择保存一条明细数据'
              })
              this.$message.error('请至少填写一条明细数据')
            }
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
            this.$message.error('表格校验不通过')
          }
        })
      })
    },

    handleOpenDetail() {
      this.dialogVisible = true
      this.$set(this.dialogFormdata, 'remark', this.activeTableRow.remark)
    },

    rightMenuOperation(childProps) {
      const { row, column, event } = childProps
      if (this.flagType < 3) this.$refs.menu.openMenu(row, column, event)
      this.activeTableRow = row
    },

    submitForm() {
      const list = []
      list.push({
        id: this.activeTableRow.id,
        remark: this.dialogFormdata.remark, // 备注
        queryName: this['queryName' + this.activeName]
      })
      this.btnLoading = true
      Api.EditFinanceRemark(
        list
      ).then(res => {
        if (res.data.res_status_code === '0') {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.dialogVisible = false
          this.getList(this.activeName)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).finally(() => {
        this.btnLoading = false
      })
    },
    // 合计
    summaryMethod(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['promote_amount'] = data.map(item => Number(item['promote_amount']))
      values['hr_offers_amount'] = data.map(item => Number(item['hr_offers_amount']))
      values['com_profit_amount'] = data.map(item => Number(item['com_profit_amount']))
      values['hr_profit_amount'] = data.map(item => Number(item['hr_profit_amount']))
      values['income_amount'] = data.map(item => Number(item['income_amount']))
      values['expend_amount'] = data.map(item => Number(item['expend_amount']))
      values['hr_service_amount'] = data.map(item => Number(item['hr_service_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'promote_amount':
            sums[index] = this.sum(values['promote_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'com_profit_amount':
            sums[index] = this.sum(values['com_profit_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_profit_amount':
            sums[index] = this.sum(values['hr_profit_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'income_amount':
            sums[index] = this.sum(values['income_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'expend_amount':
            sums[index] = this.sum(values['expend_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_service_amount':
            sums[index] = this.sum(values['hr_service_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            break
        }
      })
      return [sums]
    },
    summaryMethod2(param) {
      const { columns, data } = param
      const sums = []
      const values = {}
      values['hr_service_amount'] = data.map(item => Number(item['hr_service_amount']))
      values['hr_offers_amount'] = data.map(item => Number(item['hr_offers_amount']))
      columns.forEach((column, index) => {
        if (index === 0) {
          sums[index] = '合计'
          return
        }
        switch (column.property) {
          case 'hr_offers_amount':
            sums[index] = this.sum(values['hr_offers_amount'])
            sums[index] = this.number_format(sums[index])
            break
          case 'hr_service_amount':
            sums[index] = this.sum(values['hr_service_amount'])
            sums[index] = this.number_format(sums[index])
            break
          default:
            sums[index] = ''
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
    cellClassName({ column }) {
      if (
        +this.flagType < 3 &&
          column.property === 'remark'
      ) {
        return 'inputCell'
      }
    },
    submitErrorCbData(data, res) {
      this.submitLoading = false
      const { res_status_code } = res
      if (res_status_code === '30000') {
        this.$store.dispatch('delCachedView', {}).then(() => {
          const fullPath = location.hash.split('#')[1]
          this.$nextTick(() => {
            this.$router.replace({
              path: '/redirect' + fullPath,
              query: {
                t: +new Date() // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
              }
            })
          })
        })
      }
    }

  }
}
</script>
<style lang='scss' scoped>
/deep/.tableStyle3 {
  th:first-child .cell span{
    padding: 0;
  }
  .el-table__cell:first-child .cell{
    padding-left: 5px !important;
  }
}
</style>
