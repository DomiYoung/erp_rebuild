<template>
  <el-dialog
    :title="`编辑合作—${celeb_nickname}`"
    :close-on-click-modal="true"
    :visible.sync="dialogFormVisible"
    :append-to-body="true"
    width="90%">
    <el-form ref="formData" :model="formData" style="position: relative;">
      <el-table
        :data="formData.record_input"
        :header-cell-style="{background:'#f6f7fa'}"
        class="advSystem newAddScheme"
        border
        style="width: 100%">
        <el-table-column prop="settlement_type" label="合作方式" align="left" width="150">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].settlement_type`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-select
                v-trim
                :disabled="scope.$index !== 0"
                v-model="scope.row.settlement_type"
                filterable
                style="width:100%"
                placeholder="合作方式"
                @change="handleSettlementTypeChange">
                <el-option v-for="item in celebSettlementTypeList" :key="item.value_int" :label="item.name" :value="item.value_int" />
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="cele_plateform_code" label="平台" align="left" width="100">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].cele_plateform_code`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-select
                v-trim
                v-model="scope.row.cele_plateform_code"
                filterable
                style="width:100%"
                placeholder="选择平台"
                @change="onChange($event,scope.row)">
                <el-option v-for="item in plateformList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="cele_work_type" label="形式" align="left" width="120">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].cele_work_type`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-select v-trim v-model="scope.row.cele_work_type" filterable style="width:100%" placeholder="选择形式">
                <el-option v-for="item in workTypeList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="promote_type" label="类型" align="left" width="80">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].promote_type`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-select
                v-trim
                v-model="scope.row.promote_type"
                filterable
                style="width:100%"
                placeholder="选择类型"
                @change="onChange($event,scope.row)">
                <el-option v-for="item in typeList" :key="item.value" :label="item.name" :value="item.value" />
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="has_link" label="是否挂链" align="left" width="100">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].has_link`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-select
                v-trim
                v-model="scope.row.has_link"
                filterable
                style="width:100%"
                placeholder="是否挂链"
                @change="handleHasLinkChange($event,scope.row)">
                <el-option
                  v-for="item in scope.row.promote_type? hasLinkMap[scope.row.cele_plateform_code]:[]"
                  :disabled="item.memo.includes(scope.row.promote_type)?false:true"
                  :key="+item.value_int"
                  :label="item.name"
                  :value="item.value_int" />
              </el-select>
              <div>
                <!-- 微信 微博 豆瓣 并且为硬广  显示团购类型设置 -->
                <span
                  v-if="+scope.row.promote_type === 2 && (scope.row.cele_plateform_code ==='wx' || scope.row.cele_plateform_code ==='wb' || scope.row.cele_plateform_code ==='db')"
                  :class="scope.row.group_purchase_type<=0?'red cp':'seleGood cp'"
                  @click="handleOpenSetGroupBuy(scope.row, scope.row.group_purchase_type)">{{ getGbTypeName(scope.row.group_purchase_type) }}
                </span>
              </div>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="publish_time" label="预计推广日期" align="left" width="140">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].publish_time`"
              :rules="[{ required: true, message: '', trigger: ['blur','change'] },]"
              :show-message="false"
              :label-width="'0'">
              <el-date-picker v-trim :picker-options="pickerOptions" :clearable="false" v-model="scope.row.publish_time" style="width:100%;" type="date" value-format="yyyy-MM-dd" placeholder="选择日期" />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="record_hasSelect_productId" label="推广商品" align="left" width="200">
          <template slot-scope="scope">
            <el-form-item :prop="`record_input[${scope.$index}].record_hasSelect_productId`" :rules="(scope.row.promote_type==='1'||scope.row.promote_type==='2')?[{ required: true, message: '', trigger: ['blur','change'] },]:[{required:false}]" :show-message="false" :label-width="'0'">
              <el-select v-trim v-model="scope.row.record_hasSelect_productId" multiple filterable style="width:100%" placeholder="推广商品" @change="handleProductChange($event,scope.row)">
                <el-option v-for="item in scope.row.project_hasSelect_product" :key="item.goods_id" :label="item.goods_name" :value="item.goods_id" />
              </el-select>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="daihuo_goods_no" label="带货商品" align="left" width="200">
          <template slot-scope="scope">
            <el-form-item v-if="scope.row.has_link>0" :prop="`record_input[${scope.$index}].daihuo_goods_no`" :rules="scope.row.has_link>0?[{ required: true, message: '', trigger: ['blur','change'] },]:[{required:false}]" :show-message="false" :label-width="'0'">
              <el-select v-trim v-model="scope.row.daihuo_goods_no" filterable style="width:100%" placeholder="带货商品">
                <el-option v-for="item in scope.row.daihuo_hasSelect_product" :key="item.wdt_spec_no" :label="item.goods_name" :value="item.wdt_spec_no" />
              </el-select>
            </el-form-item>
            <span v-else></span>
          </template>
        </el-table-column>
        <el-table-column prop="cost" label="推广金额" align="left" width="110">
          <template slot-scope="scope">
            <el-form-item :prop="`record_input[${scope.$index}].cost`" :rules="[{ required: true, message: '', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-input v-trim v-model="scope.row.cost" style="width:100%;" placeholder="预算" @blur="handleCostChange($event,scope.row)" @keyup.native="handleKeyUp($event)" @change="handleContractCostChange('cost',scope.row,$event)">
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="cost" label="广告公司金额" align="left" width="110">
          <template slot-scope="scope">
            <el-form-item v-if="scope.row.settlement_type==5" :prop="`record_input[${scope.$index}].contract_cost`" :rules="[{ required: true, message: '', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
              <el-input
                v-trim
                v-model="scope.row.contract_cost"
                style="width:100%;"
                placeholder="预算"
                @blur="handleCostChange($event,scope.row)"
                @keyup.native="handleKeyUp($event)"
                @change="handleContractCostChange('contract_cost',scope.row,$event)">
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="commission_rate" label="佣金" align="left" width="100">
          <template slot-scope="scope">
            <el-form-item
              :prop="`record_input[${scope.$index}].commission_rate`"
              :label-width="'0'">
              <el-input
                v-trim
                v-model="scope.row.commission_rate"
                style="width:100%;"
                placeholder="佣金比例"
                @keyup.native="handleKeyUpCommissRate($event)">
                <template slot="append">%</template>
              </el-input>
              <div v-if="scope.row.commission_rate>0">
                <el-checkbox
                  v-model.trim="scope.row.commission_is_invoice"
                  :true-label="1"
                  :false-label="0"
                  class="fz-s">佣金开票</el-checkbox>
              </div>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="rebate" label="返利" align="left" width="100">
          <template slot-scope="scope">
            <el-form-item :prop="`record_input[${scope.$index}].rebate`" :label-width="'0'">
              <el-input
                v-trim
                v-model="scope.row.rebate"
                style="width:100%;"
                placeholder="返利"
                @keyup.native="handleKeyUp($event)">
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
          </template>
        </el-table-column>
        <!-- <el-table-column
                prop="first_pay_rate"
                label="首款比例"
                align="left"
                width="120"
                >
                <template slot-scope="scope">
                    <el-input @keyup.native="handleKeyUpCommissRate($event)" @blur="handleBlurRate(scope.row.first_pay_rate)" :disabled="scope.$index !== 0" v-trim v-model="scope.row.first_pay_rate" style="width:100%;" placeholder="首款比例">
                        <template slot="append">%</template>
                    </el-input>
                </template>
            </el-table-column> -->
        <el-table-column prop="remark" label="推荐理由" align="left" min-width="200">
          <template slot-scope="scope">
            <el-input v-model="scope.row.remark" :disabled="scope.$index !== 0" :rows="3" type="textarea" maxlength="600" show-word-limit style="width:100%;" placeholder="最多600字" @blur="handleBlurRemarkCopy(scope.row.remark)" />
          </template>
        </el-table-column>
      </el-table>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <div class="footerDialog">
        <div class="red94 fz-s">
          <span v-if="isShowTip">实际推广金额、佣金比例增加，推广平台、合作形式、推广类型、是否挂链、推广商品、带货商品变更后，该条推广需要重新审批</span>
        </div>
        <div>
          <el-button @click="dialogFormVisible = false">取 消</el-button>
          <el-button :loading="saveLoading" type="primary" @click="handleSure">保 存</el-button>
        </div>
      </div>
    </span>
    <!-- 校验红人平台信息 -->
    <CelePlateformWarning ref="CelePlateformWarning" :cele-info="celeInfo" />
    <!-- 设置团购类型 -->
    <SetGroupBuy
      ref="SetGroupBuy"
      @handleSetGroupBuy="handleSetGroupBuy" />
  </el-dialog>
</template>

<script>
import '@/styles/mediaPromotion/index.css'
import Api from '@/api/mediaPromotion/promotionSchemeList'
import Apis from '@/api/mediaPromotion/newPromotionPlan'
import { GetBaseDataByCodetype } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import { parseTime } from '@/utils/index'
import CelePlateformWarning from '../CelePlateformWarning'
import SetGroupBuy from '../SetGroupBuy' // 设置团购
export default {
  name: 'GeneralEditCooper',
  directives: { waves },
  components: { CelePlateformWarning, SetGroupBuy },
  props: {
    celeb_nickname: {
      type: String,
      default: ''
    },
    package_id: {
      type: [String, Number]
    },
    isShowTip: {
      type: [String, Number],
      default: 0
    }
  },
  data() {
    return {
      saveLoading: false,
      dialogFormVisible: false,
      plateformList: [], // 平台
      workTypeList: [], // 形式
      typeList: [], // 类型,
      pickerOptions: {},
      celebSettlementTypeList: [], // 合作方式
      celeInfo: {}, // 红人平台信息
      hasLinkMap: {}, // 挂链data
      formData: {
        record_input: []
      },
      celebPersonalSettlementAmount: 0,
      yunSingleAmount: 0, // 合作方式为云账户推广限额
      celebPersonalSettlementList: [],
      indexSon: null, // 选择子级外层index
      aiIndex: null, // 记录内层index
      activeItem: {}
    }
  },
  watch: {
    dialogFormVisible(newValue, oldValue) {
      if (newValue) {
        Api.GetCommonPromote({
          package_id: this.package_id
        }).then((res) => {
          if (res.data.res_status_code == 0) {
            this.formData.record_input = res.data.res_content
            this.formData.record_input.forEach((item) => {
              if (!item.settlement_type) {
                this.$set(item, 'settlement_type', null)
              }
              this.$set(item, 'daihuo_hasSelect_product', [])
              this.$set(
                item,
                'daihuo_hasSelect_product',
                item.project_hasSelect_product.filter((p) =>
                  item.record_hasSelect_productId.includes(p.goods_id)
                )
              )
            })
            this.pickerOptions = {
              disabledDate: (time) => {
                return time.getTime() < Date.now() - 8.64e7 // 当天及未来可选
              }
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        })
      }
    }
  },
  created() {
    this.getInfo()
  },
  methods: {
    parseTime,
    // 打开团购类型设置弹框
    handleOpenSetGroupBuy(item, group_purchase_type) {
      this.activeItem = item
      this.$refs.SetGroupBuy.openDialog(item, group_purchase_type)
    },
    getGbTypeName(value) {
      // 团购类型 回显
      const gbTypeDataSource = JSON.parse(sessionStorage.getItem('celeb_promote_adunit_type'))
      const filterObj = gbTypeDataSource.filter(item => +item.value === value)[0]
      return filterObj && `${filterObj['name']}>` || '设置团购类型>'
    },
    handleSetGroupBuy(data) {
      this.$set(this.activeItem, 'group_purchase_type', data.group_purchase_type)
    },
    // 打开一般推广
    handleOpen() {
      this.dialogFormVisible = true
    },
    // 公用请求
    handleCommonReauest(str, strList) {
      GetBaseDataByCodetype({ codetype: str }).then((response) => {
        if (response.data.res_status_code == 0) {
          this[strList] = response.data.res_content
          if (strList === 'plateformList') {
            this.strPlateformList = response.data.res_content
              .map((item) => item.value)
              .join(',')

            this.getPromoteLinkByCode(this.strPlateformList)
          }
          if (strList === 'celebPersonalSettlementList') {
            this.getLimitAmount()
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    async getPromoteLinkByCode(strPlateformList) {
      Apis.GetPromoteLinkByCode({ plateform_code: strPlateformList }).then(
        (res) => {
          if (res.data.res_status_code === '0') {
            this.hasLinkMap = res.data.res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    getLimitAmount() {
      this.celebPersonalSettlementList.forEach((item) => {
        if (item.value == '1') {
          this.celebPersonalSettlementAmount = Number(item.name)
        }
        if (item.value == 'yunSingle') {
          this.yunSingleAmount = Number(item.name)
        }
      })
    },
    getInfo() {
      this.handleCommonReauest('cele_plateform_code', 'plateformList') // 平台list
      this.handleCommonReauest('cele_work_type', 'workTypeList') // 形式list
      this.handleCommonReauest('promote_type', 'typeList') // 类型list
      this.handleCommonReauest(
        'celeb_settlement_type',
        'celebSettlementTypeList'
      ) // 类型list
      this.handleCommonReauest(
        'celeb_personal_settlement',
        'celebPersonalSettlementList'
      )
    },
    // 确定
    handleSure() {
      this.$refs['formData'].validate((valid) => {
        if (valid) {
          const obj =
          this.formData.record_input.find(item => item.group_purchase_type <= 0 && +item.promote_type === 2 && ['wx', 'wb', 'db'].includes(item.cele_plateform_code))
          if (obj) {
            const { cele_plateform_code } = obj
            const { name } = this.plateformList.find((p) => p.value === cele_plateform_code)
            this.$message({
              type: 'error',
              message: `请设置团购类型（红人：${this.celeb_nickname}， 平台：${name})`,
              duration: 5000
            })
            return
          }
          this.saveLoading = true
          Api.CommonPromoteEdit({
            record_input: this.formData.record_input
          }).then((res) => {
            this.saveLoading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '保存成功'
              })
              this.dialogFormVisible = false
              this.$emit('handleUpdateList')
            } else if (+res.data.res_status_code === 50004) {
              this.celeInfo = res.data.res_content
              this.$refs.CelePlateformWarning.handleOpen()
              this.dialogFormVisible = false
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          })
        }
      })
    },
    handleKeyUp(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        e.target.value = e.target.value.replace(reg, '$2$3$4')
      } else {
        e.target.value = ''
      }
    },
    // 输入佣金比例
    handleKeyUpCommissRate(e) {
      const reg = /^(\.*)(\d+)(\.?)(\d{0,2}).*$/g
      if (reg.test(e.target.value)) {
        if (Number(e.target.value) <= 100) {
          e.target.value = e.target.value.replace(reg, '$2$3$4')
        } else {
          e.target.value = ''
        }
      } else {
        e.target.value = ''
      }
    },
    // 推荐理由赋值
    handleBlurRemarkCopy(remark) {
      this.formData.record_input.forEach((item, index) => {
        if (index != 0) {
          this.$set(item, 'remark', remark)
        }
      })
    },
    // 合作方式change
    handleSettlementTypeChange(settlement_type) {
      this.formData.record_input.forEach((item, index) => {
        if (index != 0) {
          this.$set(item, 'settlement_type', settlement_type)
        }
        if (item.cost > this.yunSingleAmount && settlement_type === 8) {
          this.$message.warning(
            `博主云账户月度合作金额累计大于${this.yunSingleAmount}，该月无法继续发起云账户推广审批`
          )
          this.$set(item, 'cost', null)
        }
      })
    },
    // 平台、类型change,清空是否挂链
    onChange(val, item) {
      this.$set(item, 'has_link', null)
      this.$set(item, 'group_purchase_type', 0)
    },
    // 推广花费change
    handleCostChange(e, row) {
      if (+e.target.value > this.yunSingleAmount && row.settlement_type == 8) {
        this.$message.warning(
          `博主云账户月度合作金额累计大于${this.yunSingleAmount}，该月无法继续发起云账户推广审批`
        )
        this.$set(row, 'cost', null)
      }
    },
    // 是否挂链change
    handleHasLinkChange(e, row) {
      this.$set(row, 'daihuo_goods_no', '')
    },
    // 推广商品change
    handleProductChange(e, row) {
      this.$set(row, 'daihuo_goods_no', '')
      this.$set(row, 'daihuo_hasSelect_product', [])
      const arr = row.project_hasSelect_product.filter((p) =>
        row.record_hasSelect_productId.includes(p.goods_id)
      )
      this.$set(row, 'daihuo_hasSelect_product', arr)
    },
    handleContractCostChange(prop, data, val) {
      // 输入广告公司金额时判断
      if (prop == 'contract_cost') {
        if (
          +data.cost < +val ||
          (!Number(data.cost) && Number(data.cost) != 0)
        ) {
          this.$set(data, 'contract_cost', null)
          return this.$message.warning(
            '广告公司费用金额不能超过推广总金额，录入有误请及时更正'
          )
        }
      }
      // 输入推广金额时判断
      if (prop == 'cost') {
        if (+data.contract_cost > +val) {
          this.$set(data, 'contract_cost', null)
          return this.$message.warning(
            '广告公司费用金额不能超过推广总金额，录入有误请及时更正'
          )
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.footerDialog {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.red94 {
  color: #f56c6c;
}

.seleGood {
  cursor: pointer;
  color: #67a0eb;
  display: inline-block;
}
</style>
