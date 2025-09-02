<template>
  <el-dialog
    :visible.sync="dialogTableVisible"
    :append-to-body="true"
    :close-on-click-modal="false"
    :title="dialogTitle"
    width="70%"
  >
    <el-form ref="tableSlots" :model="promotionData">
      <CommonTable
        ref="table"
        :height="'50vh'"
        :list="promotionData.settlementList"
        :total="0"
        :is-show-index="true"
        :list-loading="listLoading"
        :field-conf="fieldConf"
      >
        <!-- 供应商 -->
        <template slot="provider_name" slot-scope="scope">
          <el-form-item
            :prop="'settlementList.'+scope.index+'.provider_id'"
            :rules="[{ required: true, trigger: 'change' },]"
            :show-message="false"
            :label-width="'0'"
          >
            <el-select
              v-if="scope.row.order_type===3"
              v-model="scope.row.provider_id"
              :remote-method="(query)=>{remoteMethodProviderList(query,scope.row)}"
              :disabled="isFormDisable"
              filterable
              remote
              clearable
              placeholder="请选择"
              class="w100"
              @change="changeProvider($event,scope.row)"
            >
              <el-option
                v-for="item in scope.row.provider_list"
                :key="item.id"
                :label="item.name"
                :value="item.id"
              />
            </el-select>

            <span v-else>{{ scope.row.provider_name }}</span>
          </el-form-item>
        </template>

        <!-- 红人收款信息 -->
        <template slot="pay_business_info" slot-scope="scope">
          <RedPersonPaymentInformation
            ref="RedPersonPaymentInformation"
            :celebrity-id="promotionData.celebrity_id"
            :disabled="scope.row.goods_no !== 'JCWL24002709' && scope.row.goods_no !== 'JCWL25000051'"
            :nc-id.sync="scope.row.celebrity_receivables_id"
            :nc-name.sync="scope.row.pay_business_info"
            :row="scope.row"
          />
        </template>

        <!-- 平台订单号 -->
        <template slot="demandId" slot-scope="scope">
          <!-- 平台型 抖音  -->
          <el-form-item
            :prop="'settlementList.'+scope.index+'.demandId'"
            :rules=" isShowDemandId(scope.row) ? [{ required: true, trigger: ['blur', 'change'] }] : [{ required: false}] "
            :show-message="false"
            :label-width="'0'"
          >
            <!-- 限制只输入数字 -->
            <el-input
              v-if="isShowDemandId(scope.row) "
              v-model="scope.row.demandId"
              placeholder="请输入"
              clearable
              class="w100"
              @input="handleInput(scope.row)"
            />
            <span v-else>{{ scope.row.demand_id }}</span>
          </el-form-item>
        </template>
        <!-- 币种转化中文 -->
        <template slot="standard_currency" slot-scope="scope">
          <span>{{ currencyName(scope.row.standard_currency) }} </span>
        </template>

        <!-- 备注 -->
        <template slot="remark" slot-scope="scope">
          <el-input
            v-model="scope.row.remark"
            :disabled="isFormDisable"
            placeholder="请输入备注"
            clearable
            class="w100"
          />
        </template>
      </CommonTable>
    </el-form>
    <div slot="footer" class="mt_20 text-right">
      <el-button @click="dialogTableVisible = false">取消</el-button>
      <el-button
        :loading="saveLoading"
        type="primary"
        class="primary-btn hasIcon-btn"
        @click="verifiedHandle()"
      >确定</el-button>
    </div>

  </el-dialog>
</template>

<script>

import CommonTable from '@/components/CommonTable'
import RedPersonPaymentInformation from '@/views/kolPurchase/components/RedPersonPaymentInformation'
import { GetWorkSettlementList, ConfirmSettlementInfoList, CheckDemandId } from '@/api/kolPurchase/PromotionplanDetail'
import commonMixin from '@/utils/mixins/commonMixin.js'
import { GetMerchantList } from '@/api/stockcontrol'
import { debounce } from 'lodash'
import { getNameByValue } from '@/utils/index'
import { GetBaseData } from '@/api/common'
export default {
  name: 'SettlementConfirmDialog',
  components: {
    CommonTable,
    RedPersonPaymentInformation
  },
  mixins: [commonMixin],
  data() {
    return {
      dialogTableVisible: false,
      tableLoading: false,
      promotionData: {},
      listLoading: false,
      fieldConf: {},
      saveLoading: false,
      currencyList: []
    }
  },
  computed: {
    actionDetails() {
      const details = {
        'settlementDetail': {
          dialogTitle: '结算明细详情',
          message: '结算确认成功',
          isDisable: true
        },
        'settlementConfirm': {
          dialogTitle: '结算明细确认',
          message: '结算确认成功',
          isDisable: false
        },
        'batchSettlementConfirmation': {
          dialogTitle: '批量结算明细确认',
          message: '批量结算确认成功',
          isDisable: false
        }
      }
      return details[this.promotionData.actionType] || {}
    },
    // 弹框标题
    dialogTitle() {
      return `${this.actionDetails.dialogTitle}`
    },
    // 表单是否禁用
    isFormDisable() {
      return this.actionDetails.isDisable
    },
    // 提示表头
    isMessage() {
      return this.actionDetails.message
    },
    isShowDemandId() {
      return function(row) {
        return row.goods_no === 'JCWL24002703' && row.celebrity_platform_code === 'dy'
      }
    },

    // 币种转化中文
    currencyName() {
      return function(value) {
        return getNameByValue(
          this.currencyList,
          value,
          'value',
          'name'
        )
      }
    }
  },
  created() {
    this.formatFieldList()
    this.getInfo()
  },
  methods: {
    getNameByValue,

    getInfo() {
      GetBaseData({
        codetypes: 'currency'
      }).then((response) => {
        if (response.data.res_status_code === '0') {
          this.currencyList = response.data.res_content.currency
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - getUserFieldList() 根据表头名称查询动态表头列表
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    openDialog(paramData) {
      this.dialogTableVisible = true
      this.$set(this, 'promotionData', paramData)
      this.GetWorkSettlementListFn()
    },

    // 失去焦点事件
    verifiedHandle() {
      // 将数组中的demandId处理数组,去除空值
      const { settlementList } = this.promotionData
      const list = settlementList.map(item => item.demandId).filter(item => item)
      if (list.length && list.length > 0) {
        this.saveLoading = true
        const params = {
          demandId: list
        }
        CheckDemandId(params).then(res => {
          const { res_status_code, res_content } = res.data
          if (res_status_code === '0') {
            if (res_content.length > 0) {
              //  res_content  返回的是不符合的demandId数组，和settlementList数组对比，将不符合的demandId的行中的demandId置空
              settlementList.forEach(item => {
                if (res_content.includes(item.demandId)) {
                  item.demandId = null
                }
              })
              this.$set(this.promotionData, 'settlementList', settlementList)
              this.$message.error('请确认平台订单号填写正确')
              this.saveLoading = false
              return false
            } else {
              this.saveLoading = false
              this.submitApply()
              return true
            }
          } else {
            // 接口报错，直接全部清空
            settlementList.forEach(item => {
              item.demandId = null
            })
            this.saveLoading = false
            this.$message.error('请确认平台订单号填写正确')
            return false
          }
        })
      } else {
        this.submitApply()
      }
    },

    // 提交结算
    submitApply() {
      this.$refs['tableSlots'].validate((valid) => {
        if (valid) {
          this.saveLoading = true
          const { settlementList } = this.promotionData
          const { isDisable } = this.actionDetails
          const IsConfirm = !isDisable // true：保存收款信息并确认结算 false：只保存收款信息
          const list = this.dataProcessingHandler(settlementList, IsConfirm)
          ConfirmSettlementInfoList(list).then(res => {
            const { res_status_code, res_message } = res.data
            if (res_status_code === '0') {
              this.$message.success(this.isMessage)
              this.dialogTableVisible = false
              this.$emit('settlementSuccessCb')
            } else {
              this.$message.error(res_message)
            }
          }).finally(() => {
            this.saveLoading = false
          })
        } else {
          this.$message.error('请填写平台订单号(星图任务ID)')
        }
      })
    },

    // 获取表单详情数据
    GetWorkSettlementListFn() {
      this.listLoading = true
      const { multipleSelection } = this.promotionData
      const params = {
        workId: multipleSelection || this.promotionData.id
      }
      GetWorkSettlementList(params)
        .then((res) => {
          const { res_status_code, res_content, res_message } = res.data
          if (res_status_code === '0') {
            res_content.forEach(Element => {
              Element['provider_list'] = []
              Element['provider_list'].push({
                id: Element.provider_id,
                name: Element.provider_name
              })
              // 如果存在demand_id，将demand_id赋值给demandId
              if (Element.demand_id) {
                Element['demandId'] = Element.demand_id
              }
            })
            this.$set(this.promotionData, 'settlementList', res_content)
          } else {
            this.$message.error(res_message)
          }
        })
        .finally(() => {
          this.listLoading = false
        })
    },
    /**
     * @description: 格式化明细列表表头
     * @return {*}
     */
    async formatFieldList() {
      // 获取初始明细列表动态表头数据
      let fieldList = await this.getUserFieldList('Jinjia.CELEB.API.CelebPromoteRecord.SettlementList')

      fieldList = fieldList.map(item => {
        if (['provider_name', 'pay_business_info', 'remark', 'demandId', 'standard_currency'].includes(item.field_code)) {
          return { ...item, is_slot: 1 }
        } else {
          return { ...item, is_slot: 0 }
        }
      })

      this.$set(this.fieldConf, 'field_list', fieldList)
    },

    changeProvider(val, currentRow) {
      if (val && currentRow.provider_list) {
        const provider_name = currentRow.provider_list.filter(el => el.id === val)[0].provider_name
        this.$set(currentRow, 'provider_name', provider_name)
      }
    },

    remoteMethodProviderList(query, item) {
      if (query) {
        this.getProvidersList(query, item)
      } else {
        item.provider_list = []
      }
    },

    getProvidersList: debounce(async function(name, item) {
      try {
        const res = await GetMerchantList({
          name,
          category_list: 'YXSC',
          page_size: 20,
          page_no: 1
        })
        if (+res.data.res_status_code === 0) {
          this.$set(item, 'provider_list', res.data.res_content.data_list)
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        this.$message.error('请求发生错误')
      }
    }, 500),

    remoteMethod(query, row) {
      if (query) {
        const baseParams = {
          name: query,
          category_list: 'YXSC',
          page_size: 20,
          page_no: 1
        }

        GetMerchantList(baseParams).then((response) => {
          if (response.data.res_status_code === '0') {
            this.$set(
              this.supplierSelectObj,
              row.uuid,
              response.data.res_content.data_list
            )
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      } else {
        this.$set(this.supplierSelectObj, row.uuid, [])
      }
    },

    handleInput(row) {
      // 只允许输入数字
      row.demandId = row.demandId.replace(/[^\d]/g, '')
    },

    // 报错入参处理
    dataProcessingHandler(list, IsConfirm) {
      const obj = list.reduce((acc, item) => {
        let workItem = acc.find(work => work.workId === item.work_id)

        if (!workItem) {
          workItem = {
            workId: item.work_id,
            IsConfirm: IsConfirm,
            receivablesList: []
          }
          acc.push(workItem)
        }

        workItem.receivablesList.push({
          id: item.id,
          providerId: item.provider_id,
          demandId: item.demandId,
          celebrityReceivablesId: item.celebrity_receivables_id,
          payBusinessInfo: item.pay_business_info,
          Remark: item.remark
        })

        return acc
      }, [])

      return obj
    }
  }
}
</script>
