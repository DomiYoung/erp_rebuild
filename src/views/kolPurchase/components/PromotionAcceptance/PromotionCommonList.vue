<!--
 * @Author: wangqi angelqiqiwang@shjinjia.com.cn
 * @Date: 2024-07-11 13:52:03
 * @LastEditors: wangqi angelqiqiwang@shjinjia.com.cn
 * @LastEditTime: 2024-08-29 13:35:50
 * @FilePath: \oak\src\views\kolPurchase\components\PromotionCommonList.vue
 * @Description: 表格通用组件
 -->
<template>
  <div>
    <el-form
      :ref="listUniqueKey"
      :model="acceptanceFormdata"
      :disabled="!isCanEdit"
    >
      <CommonTable
        ref="CommonTable"
        :list="acceptanceFormdata[listUniqueKey] || []"
        :total="0"
        :selection="selection"
        :field-conf="fieldConf"
        :is-show-index="isShowIndex"
        :table-key="listUniqueKey"
        @handleSelectionChangeAll="getSelectionData"
        @getSelectionData="getSelectionData"
      >
        <!-- 验收内容 -->
        <template slot="result_amount" slot-scope="scope">
          <el-form-item
            :prop="'result_detail_list.'+scope.index+'.result_amount'"
            :rules="[{ required: true, trigger: 'change' }]"
            :show-message="false"
            :label-width="'0'"
          >
            <el-input-number
              v-trim
              :precision="2"
              :min="0"
              v-model="scope.row.result_amount"
              :max="isCanEdit ? maxResultAmount(scope.row) : Infinity"
              :controls="false"
              class="inputNum w100 text-right"
              size="mini"
              @focus="focus($event)" />
          </el-form-item>
        </template>

        <!-- 备注 -->
        <template slot="remark" slot-scope="scope">
          <el-input v-trim v-model="scope.row.remark" clearable />
        </template>

        <!-- 优惠券名称 -->
        <template slot="coupon_name" slot-scope="scope">
          <span v-if="scope.row.coupon_name || !isCanEdit">{{ scope.row.coupon_name }}</span>
          <el-select
            v-else
            v-model="couponData.couponObj"
            :remote-method="(query)=>{remoteCoupon(query)}"
            :loading-coupon="loadingCoupon"
            class="w100"
            clearable
            remote
            filterable
            value-key="id"
            placeholder="请输入优惠券名称"
            @change="handleChangeCoupon">
            <el-option v-for="item in couponList" :key="item.id" :label="item.coupon_name" :value="item"/>
          </el-select>
        </template>
        <!-- 返佣订单净额和返佣金额在有优惠券名称时展示 -->
        <template slot="sale_money" slot-scope="scope">
          <span>{{ scope.row.coupon_name?number_format(scope.row.sale_money):'' }}</span>
        </template>
        <template slot="back_commission_money" slot-scope="scope">
          <span>{{ scope.row.coupon_name?number_format(scope.row.back_commission_money):'' }}</span>
        </template>
        <template slot="operation" slot-scope="scope">
          <span
            v-if="scope.row.coupon_name && isCanEdit"
            class="el-icon-delete red94 cp"
            @click="handleDelCoupon(scope.$index)"></span>
        </template>
      </CommonTable>
    </el-form>
  </div>
</template>
<script>
import CommonTable from '@/components/CommonTable'
import { debounce } from 'lodash'
import Api from '@/api/mediaPromotion/promoteImplementation'
import { number_format, deepClone } from '@/utils/index'
import commonMixin from '@/utils/mixins/commonMixin.js'

export default {
  name: 'PromotionCommonList',
  components: {
    CommonTable
  },
  mixins: [commonMixin],
  props: {
    // 列表字段
    listUniqueKey: {
      type: String,
      default: ''
    },
    // 表头名称
    fieldConfMethod: {
      type: String,
      default: ''
    }
  },
  inject: ['acceptancebaseInfo'],
  data() {
    return {
      loadingCoupon: false,
      couponList: [],
      couponData: {
        couponObj: {}
      },
      acceptanceFormdata: {},
      hearderInformationObj: {},
      fieldConf: {}
    }
  },
  computed: {
    isShowIndex() {
      return this.listUniqueKey === 'result_detail_list'
    },
    selection() {
      return this.listUniqueKey === 'launch_list' && this.hearderInformationObj && this.hearderInformationObj.promote_type === 'zb_kjzb'&&!this.isUnAcceptance
    },
    isCanEdit() {
      return this.hearderInformationObj && this.hearderInformationObj.isCanEdit
    },
    // 反向验收
    isUnAcceptance() {
      return this.acceptanceFormdata.doc_type === '2'
    }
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
  methods: {
    number_format,
    deepClone,
    /**
     * @description: 初始化表单数据
     * @param {Object} acceptanceFormdata - 验收表单数据
     * @param {Object} hearderInformationObj - 头部信息对象
     * @return {void}
     */
    async initFormData(acceptanceFormdata, hearderInformationObj) {
      this.$set(this, 'acceptanceFormdata', acceptanceFormdata)
      this.$set(this, 'hearderInformationObj', hearderInformationObj)
      const fieldList = await this.getUserFieldList(this.fieldConfMethod)
      this.formatFieldList(fieldList)
      this.selection && this.toggleRowSelection()
    },

    /**
     * @description: 远程搜索优惠券
     * @param {String} query - 搜索关键词
     * @return {*}
     */
    remoteCoupon(query) {
      if (query) {
        this.getCouponList(query)
      } else {
        this.couponList = []
      }
    },

    /**
     * @description: 获取优惠券列表
     * @param {String} query - 搜索关键词
     * @return {*}
     */
    getCouponList: debounce(async function(query) {
      try {
        this.loadingCoupon = true
        const work_id = this.acceptanceFormdata.work_id
        const res = await Api.GetCouponList({
          work_id,
          coupon_name: query
        })
        const { res_status_code, res_content, res_message } = res.data
        if (res_status_code === '0') {
          this.couponList = res_content
        } else {
          this.$message({
            type: 'error',
            message: res_message
          })
        }
      } catch (err) {
        this.$message.warning('请求发生错误')
      } finally {
        this.loadingCoupon = false
      }
    }, 500),

    /**
     * @description: 处理优惠券选择变化
     * @param {Object} item - 选中的优惠券对象
     * @return {*}
     */
    handleChangeCoupon(item) {
      if (!item.id) return false
      this.$set(this.couponData, 'couponObj', {})
      const couponId = item.id
      // 验证优惠券是否已被选择
      const flag = this.acceptanceFormdata.coupon_list.some(item => item.id === couponId)
      if (flag) {
        return this.$message({
          type: 'error',
          message: '此优惠券已经选择'
        })
      }
      const { celeb_promote_commission_status } = this.acceptancebaseInfo()

      const {
        id,
        celeb_id,
        coupon_name,
        commission_status: coupon_status,
        actual_money,
        refund_money,
        back_commission_money,
        coupon_validity_date,
        coupon_validity_date_end
      } = item

      const sale_money = (actual_money - refund_money).toFixed(2)
      const status_name = celeb_promote_commission_status.filter(el => +el.value === coupon_status)[0].name

      const data = {
        id,
        celeb_id,
        coupon_name,
        coupon_status,
        status_name,
        sale_money,
        back_commission_money,
        coupon_validity_date,
        coupon_validity_date_end
      }
      const { coupon_list } = this.acceptanceFormdata
      coupon_list.splice(-1, 0, data)
    },

    /**
     * @description: 删除优惠券
     * @param {Number} index - 优惠券在列表中的索引
     * @return {*}
     */
    handleDelCoupon(index) {
      this.$confirm(
        '确认删除优惠券后，将不使用这张优惠券计算本次推广的返佣或ROI？',
        '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
      )
        .then(() => {
          this.acceptanceFormdata.coupon_list.splice(index, 1)
        })
    },

    /**
     * @description: 获取选中的行数据
     * @param {Array} selectedList - 选中的行数据列表
     * @return {*}
     */
    getSelectionData(selectedList) {
      const sel_launch_no_list = selectedList.map(item => item.launch_no)
      this.$set(this.acceptanceFormdata, 'sel_launch_no_list', sel_launch_no_list)
    },

    /**
     * @description: 切换表格行的选中状态
     * @return {*}
     */
    toggleRowSelection() {
      this.$nextTick(() => {
        const { CommonTable } = this.$refs
        if (CommonTable) {
          this.acceptanceFormdata.launch_list.map(row => {
            CommonTable.$refs.table.toggleRowSelection(row, row.is_sel) // 切换表格行的选中状态
          })
        }
      })
    },

    /**
     * @description: 获取最大验收金额
     * @param {Object} row - 表格行数据
     * @return {Number} - 最大验收金额
     */
    maxResultAmount(row) {
      return this.isUnAcceptance ? row.storage_amount : row.unstorage_amount // 1.反向验收：0<=本次验收金额<=订单已入库金额 2.单次/阶段验收：0<=本次验收金额<=订单未入库金额
    },

    /**
     * @description: 选中输入框内容
     * @param {Event} event - 事件对象
     * @return {*}
     */
    focus(event) {
      event.currentTarget.select()
    },

    /**
     * @description: 格式化明细列表表头
     * @return {*}
     */
    formatFieldList(fieldList) {
      let foramtFieldList = [...fieldList]
      if (this.listUniqueKey === 'result_detail_list') {
        foramtFieldList = foramtFieldList.map(item => ({
          ...item,
          is_show: item.field_code === 'storage_amount' // 订单已入库金额在反向验收时展示，其他情况隐藏
            ? (this.isUnAcceptance ? 1 : 0)
            : item.field_code === 'unstorage_amount'
              ? (this.isUnAcceptance ? 0 : 1) // 订单未入库金额在反向验收时隐藏，其他情况展示
              : item.is_show
        }))
      }
      this.$set(this.fieldConf, 'field_list', foramtFieldList)
      this.$nextTick(() => {
        this.$refs.CommonTable.doLayout()
      })
    }
  }
}

</script>
