<template>
  <div class="">
    <div v-loading="pageLoading">
      <CommonList
        ref="commonList"
        :table-height="visible?'calc(100vh - '+(bottomPopoverHeight+200)+'px)':'72vh'"
        module-prop="erp"
        doc-model-prop="NCRefundError"
        @listRowClick="listRowClick"
      >
        <template slot="listTopRightOprSlots">
          <el-button
            v-waves
            round
            class="filter-item hasIcon-btn"
            @click="asyncRefresh">刷新</el-button>
        </template>
        <template slot-scope="slotProps" slot="contextMenuListSlots">
          <el-dropdown-item
            v-if="slotProps.scopeRow.nc_refund_error_status < 2"
            size="mini"
            icon="el-icon-document"
            @click.native="handleAbNormal(slotProps.scopeRow)">
            <span>异常处理</span>
          </el-dropdown-item>
          <el-dropdown-item size="mini" icon="el-icon-document">
            <Log
              :in-dialog="true"
              :is-custom="true"
              :custom-data="customData"
              :is-low-code-type="true"
              :id="slotProps.scopeRow.id"
              title="操作日志"
              show-type="text" />
          </el-dropdown-item>
        </template>
      </CommonList>
    </div>
    <div slot="listCustomeSlot">
      <BottomPopover
        v-if="visible"
        ref="BottomPopover"
        :visible.sync="visible"
        :height.sync="bottomPopoverHeight"
        :client-height.sync="clientHeight">
        <div
          slot="body"
          class="table-wrapper">
          <CommonTable
            ref="commonTable"
            :list="detailsList"
            :offset-y="clientHeight-80"
            :height="bottomPopoverHeight-30"
            :total="total"
            :field-conf="detailsFieldConf"
            :list-loading="detailsListLoading"
            :selection="false"
          >
            <template slot-scope="scope" slot="actual_num">
              <span >{{ scope.row.actual_num }}</span>
            </template>
            <template slot-scope="scope" slot="price">
              <span >{{ number_format(scope.row.price,6) }}</span>
            </template>
            <template slot-scope="scope" slot="totoal_amount">
              <span >{{ amountFormat(scope.row.totoal_amount) }}</span>
            </template>
            <template slot-scope="scope" slot="remark">
              <span>{{ scope.row.remark }}</span>
            </template>
          </CommonTable>
        </div>
      </BottomPopover>
    </div>
    <!-- 异常处理 -->
    <el-dialog
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :append-to-body="true"
      title="异常处理"
      width="450px"
    >
      <el-alert
        :closable="false"
        :description="orderInfo"
        class="mg_bom_10"
        title="修改前信息："
        type="success"/>
      <el-form
        ref="ruleForm"
        :model="formdata"
        :rules="rules"
        label-position="right"
        label-width="120px"
      >
        <el-form-item
          label="异常类型"
          prop="error_type"
        >
          <el-select
            v-trim
            v-model="formdata.error_type"
            class="w100"
            clearable
            placeholder="异常类型"
          >
            <el-option
              v-for="item in baseInfo.error_type"
              :key="item.value"
              :label="item.name"
              :value="item.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          prop="remark"
          label="备注"
        >
          <el-input
            v-trim
            v-model="formdata.remark"
            :rows="5"
            type="textarea"
          />
        </el-form-item>
        <el-form-item
          v-if="+formdata.error_type === 2"
          prop="modified_refund_no"
          label="修正后TK单号"
        >
          <el-input v-trim v-model="formdata.modified_refund_no" />
        </el-form-item>
        <el-form-item
          v-if="[1,2].includes(+formdata.error_type)"
          prop="modified_trade_no"
          label="修正后JY单号"
        >
          <el-input v-trim v-model="formdata.modified_trade_no" />
        </el-form-item>
        <el-form-item
          v-if="+formdata.error_type === 3"
          label="修正后金额"
          prop="amount_rules"
        >
          <el-select
            v-trim
            v-model="formdata.amount_rules"
            class="w100"
            clearable
            filterable
            placeholder="请选择"
          ><el-option
            v-for="item in baseInfo.amount_rules"
            :key="item.value"
            :label="item.name"
            :value="item.value"
          />
          </el-select>
        </el-form-item>
        <el-form-item
          v-if="+formdata.error_type === 3 && +formdata.amount_rules === 3"
          prop="modified_totalmny"
          label="指定金额"
        >
          <el-input
            v-trim
            v-model="formdata.modified_totalmny"
          />
        </el-form-item>
        <el-form-item
          v-if="+formdata.error_type === 4"
          prop="modified_stockout_no"
          label="修正后出库单号"
        >
          <el-input v-trim v-model="formdata.modified_stockout_no" />
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消</el-button>
        <el-button
          :loading="subLoading"
          :disabled="!formdata.error_type"
          type="primary"
          @click="submitApply"
        >保存</el-button
        >
      </div>
    </el-dialog>
  </div>
</template>
<script>
import CommonList from '@/views/commonPage/commonList'
import BottomPopover from '@/components/BottomPopover'
import CommonTable from '@/components/CommonTable'
import { GetUserListField } from '@/api/erpCommon'
import { GetBaseDataInt } from '@/api/common'
import waves from '@/directive/waves' // Waves directive
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { deepClone, amountFormat } from '@/utils/index'
import Log from '@/components/Log'
import { SaveNCRefunndErrorInfo, RefreshNCRefunndErrorInfo, GetRefoundAndStockoutDetail } from '@/api/sqAffairs'
import { cloneDeep } from 'lodash'

export default {
  name: 'TkabnormalOrder',
  components: {
    CommonList,
    BottomPopover,
    CommonTable,
    Log
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      docModel: 'NCRefundError',
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: '',
        delete_ids: ''
      },
      baseInfo: {},
      visible: false,
      activeTabName: 'details',
      total: 0,
      detailsFieldConf: {},
      detailsList: [],
      detailsListLoading: false,
      detailFiledConf: {
        'details': 'Jinjia.ERP.API.Controllers.NCRefundError.NCRefunndController GetRefoundAndStockoutDetail'
      },
      bottomPopoverHeight: 200,
      clientHeight: 680,
      detailApiList: {
        'details': GetRefoundAndStockoutDetail
      },
      module: 'erp',
      customData: {
        serviceCode: 'erp',
        table: 'nc_refund_error_tbl'
      }, // 日志查询参数
      formdata: {
      }, // 异常处理参数
      dialogFormVisible: false, // 异常处理弹框显示隐藏
      subLoading: false,
      rules: {
        error_type: [{
          required: true,
          message: '请选择',
          trigger: 'change'
        }],
        amount_rules: [{
          required: true,
          message: '请选择',
          trigger: 'change'
        }],
        remark: [{
          required: true,
          message: '请输入',
          trigger: 'blur'
        }],
        modified_totalmny: [{
          required: true,
          message: '请输入',
          trigger: 'blur'
        }],
        modified_trade_no: [{
          required: true,
          message: '请输入',
          trigger: 'blur'
        }],
        modified_refund_no: [{
          required: true,
          message: '请输入',
          trigger: 'blur'
        }],
        modified_stockout_no: [{
          required: true,
          message: '请输入',
          trigger: 'blur'
        }]
      },
      pageLoading: false // 页面刷新laoding
    }
  },
  computed: {
    orderInfo: function() {
      const formData = this.formdata
      return `${formData.order_no} | ${formData.refund_no} | ${formData.trade_no}`
    }
  },
  watch: {

  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  destroyed() {},
  methods: {
    checkPermissionByMeta,
    deepClone,
    amountFormat,
    getInfo() {
      GetBaseDataInt({
        codetypes: 'amount_rules,error_type'
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.baseInfo = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    listRowClick(data) {
      this.visible = true
      this.activeTabName = 'details'
      console.log('data', data)
      this.activeTabRow = cloneDeep(data.row)
      this.getFieldList()
      this.getDetailList()
    },
    getFieldList() {
      GetUserListField({
        function_method: this.detailFiledConf[this.activeTabName]
      }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.detailsFieldConf = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 主表对应的明细数据
     * @return {*}
     */
    getDetailList() {
      let params = {}
      if (this.activeTabName == 'details') {
        const { refund_no, trade_no } = this.activeTabRow
        params = {
          refund_no,
          trade_no
        }
      }
      this.detailsListLoading = true
      this.detailApiList[this.activeTabName] && this.detailApiList[this.activeTabName](params).then(response => {
        this.detailsListLoading = false
        if (+response.data.res_status_code === 0) {
          if (this.activeTabName == 'details') {
            this.detailsFieldConf = response.data.res_content.field_conf
            this.detailsList = response.data.res_content.data_list
          }
          if (this.$refs.commonTable) this.$refs.commonTable.doLayout()
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
     * @description: 重载列表数据
     * @return {*}
     */
    handleFilter() {
      this.$refs['commonList'] && this.$refs['commonList'].handleFilter()
    },
    /**
     * @description: 异常处理
     * @param {*} row 当前行数据
     * @return {*}
     */
    handleAbNormal(row) {
      this.dialogFormVisible = true
      this.formdata = Object.assign({}, row)
    },
    /**
     * @description: 同步刷新功能
     * @return {*}
     */
    asyncRefresh() {
      this.pageLoading = true
      RefreshNCRefunndErrorInfo({
        ...this.formdata
      }
      ).then(res => {
        this.pageLoading = false
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.handleFilter()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch((err) => {
        this.pageLoading = false
        console.log('刷新处理失败，原因：' + err)
      })
    },
    /**
     * @description: 异常处理修改
     * @return {*}
     */
    submitApply() {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          this.subLoading = true
          SaveNCRefunndErrorInfo({
            ...this.formdata
          }
          ).then(res => {
            this.subLoading = false
            if (+res.data.res_status_code === 0) {
              this.$message({
                type: 'success',
                message: '操作成功！'
              })
              this.dialogFormVisible = false
              this.formdata = Object.assign({}, {})
              this.handleFilter()
            } else {
              this.$message({
                type: 'error',
                message: res.data.res_message
              })
            }
          }).catch((err) => {
            this.subLoading = false
            console.log('异常处理失败，原因：' + err)
          })
        }
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>

</style>
