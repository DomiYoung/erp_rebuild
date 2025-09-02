<!--
 * @Author: etong
 * @Date: 2021-10-20 16:50:41
 * @LastEditTime: 2022-11-02 11:25:22
 * @LastEditors: liujiang liujiang@shjinjia.com.cn
 * @Description:
 * @FilePath: \oak\src\views\distribution\MultipleImportOrder.vue
 * Think first, Program later
-->
<template>
  <div class="fx-orderlist-wrapper">
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      module-prop="fx"
      doc-model-prop="ImportManualOrder"
      @getFormThisData="getFormThisData"
    >
      <template slot="formTopLeftBtnSlots">
        <el-button
          size="mini"
          class="hasIcon-btn color333"
          type="default"
          icon="el-icon-back"
          @click="closeCurrentPage">返回</el-button>
        <el-button
          v-preventReClick
          v-if="+flagType !== 3 && checkPermissionByMeta('submitReviePower',$route.meta.page_functions)=='9'"
          :loading="submitAndSaveLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSaveAndSubmitCheck">保存并提交审核</el-button>
        <el-button
          v-preventReClick
          v-if="+flagType !== 3"
          :loading="submitLoading"
          size="mini"
          class="hasIcon-btn primary-btn"
          type="primary"
          @click="onSubmit">保存</el-button>
      </template>
      <template slot="formItemsSlots">
        <el-form ref="formSlots" :rules="rules" :model="formdata" class="topSelectArea" label-width="80px">
          <el-row class="topSelectArea">
            <el-col :span="6">
              <el-form-item label="店铺名称" prop="shop_no">
                <el-select
                  v-trim
                  v-model="formdata.shop_no"
                  style="width:100%;"
                  placeholder="请选择店铺"
                >
                  <el-option
                    v-for="item in shopNoList"
                    :key="item.shop_no"
                    :label="item.shop_name"
                    :value="item.shop_no" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="订单类型" prop="trade_type">
                <el-select
                  v-trim
                  v-model="formdata.trade_type"
                  filterable
                  style="width:100%;"
                  placeholder="请选择订单类型">
                  <el-option
                    v-for="item in orderTypeList"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item
                label="客户网名"
                prop="customer_id">
                <CusNetName
                  :nc-id.sync="formdata.customer_id"
                  :nc-name.sync="formdata.buyer_nick"
                  @handleBackMain="handleBackMainCb" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <!-- company_code 传到后台 -->
              <el-form-item
                label="客户主体"
                prop="company_id"
              >
                <ChooseMain
                  :is-can-edit="false"
                  :nc-id.sync="formdata.company_id"
                  :nc-name.sync="formdata.company_name"
                  :nc-code.sync="formdata.company_code"
                  :is-check-link="false" />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="结算类型" prop="settlement_type">
                <el-select
                  v-trim
                  v-model="formdata.settlement_type"
                  placeholder="请选择结算条件"
                  style="width: 100%">
                  <el-option
                    v-for="item in settlement_type_list"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="业务员" prop="salesman_id">
                <el-select
                  v-trim
                  v-model="formdata.salesman_id"
                  filterable
                  placeholder="请选择业务员"
                  style="width: 100%">
                  <el-option
                    v-for="item in salesman_user_id_list"
                    :key="item.id"
                    :label="item.user_name"
                    :value="item.id" />
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
      <template slot="tableTopLeftBtnSlots">
        <el-button
          v-waves
          class="filter-item"
          round
          type="default"
          icon="el-icon-upload"
          @click="handleMultipleOrderImport"
        >
          批量导单
        </el-button>
      </template>
      <template slot="tableItemsSlots">
        <ux-grid
          ref="plTable"
          :data="tableData"
          :expand-config="{labelField: 'orderno', expandAll: false}"
          :summary-method="summaryMethod"
          cell-class-name="cell"
          stripe
          class="tableStyle2"
          show-summary
          border
          height="500"
        >
          <ux-table-column field="orderno" type="expand" width="140">
            <template slot="header" slot-scope="{column, columnIndex}" >
              <svg-icon v-if="isExpand" class="icon pointer" icon-class="isExpand" @click.native.stop="handleExpand" />
              <svg-icon v-if="!isExpand" class="icon pointer" icon-class="expand" @click.native.stop="handleExpand" />
              <span>客户订单号</span>
            </template>
            <template slot="content" slot-scope="{ row, rowIndex }">
              <template v-if="row&&row['sku']">
                <u-table
                  :data="row['sku']"
                  :border="false"
                  stripe
                  style="width: 100%">
                  <u-table-column
                    prop="product_name"
                    label="商品名称"
                  >
                    <template slot-scope="scope">
                      <span>【{{ scope.row.product_no }}】{{ scope.row.product_name }}</span>
                    </template>
                  </u-table-column>
                  <u-table-column
                    prop="product_num"
                    label="数量"
                    width="180"/>
                  <u-table-column
                    prop="product_sum"
                    label="金额">
                    <template slot-scope="scope">
                      <span>{{ amountFormat(scope.row.product_sum) }}</span>
                    </template>
                  </u-table-column>
                </u-table>
              </template>
            </template>
          </ux-table-column>
          <ux-table-column field="skunum" align="right" title="数量" width="100" />
          <ux-table-column field="product_sum" align="right" title="商品金额" width="100" >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.product_sum) }}</span>
            </template>
          </ux-table-column>
          <ux-table-column field="freight" align="right" title="运费" width="100" >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.freight) }}</span>
            </template>
          </ux-table-column>
          <ux-table-column field="receivable" align="right" title="应收金额" width="100" >
            <template slot-scope="scope">
              <span>{{ amountFormat(scope.row.receivable) }}</span>
            </template>
          </ux-table-column>
          <ux-table-column field="shipping_address" title="收货信息" />
          <ux-table-column field="remark" title="订单备注" width="300"/>
        </ux-grid>
        <div v-if="tableData.length>0" class="orderDetail-cost-paid" style="height:60px;text-align: right;padding:6px 2px;">
          <p style="margin: 0;padding: 4px;">
            <span class="fz-m color444">应收金额(¥)：</span>
            <span class="fz-s" style="color:red;">{{ recieveTotalAmount }}</span>
            <span class="fz-s">( 订单金额 {{ number_format(orderTotalAmount,2) }} + 运费 {{ number_format(freightTotalAmount,2) }} )</span>
          </p>
        </div>
      </template>
    </CommonPage>

    <UploadTemplate
      ref="uploadTemplate"
      :max-files="1"
      template-code="fxws_multiple_import"
      @submitFile="submitFile"
    />
    <!-- 导入成功后 提示 -->
    <el-dialog :visible.sync="dialogDetailVisible" :append-to-body="true" title="导入失败" width="40%" custom-class="errorMessageList">
      <!-- <div>
        <div>成功导入[X]单</div>
        <div v-show="failList.length>0" style="margin-top:10px">以下行订单寄样重复，导入失败:</div>
        <span v-for="(item,index) in failList" :key="index" class="detail">{{item}}</span>
      </div> -->
      <div v-for="(item,index) in failList" :key="index">
        <p>
          <span>{{ item['type_name'] }}</span>
        </p>
        <p class="rows-container">
          <span v-for="( temp, tempIndex ) in item.row_list" :key="tempIndex" class="detail">{{ temp }}；</span>
        </p>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button type="primary" @click="dialogDetailVisible = false">我知道了</el-button>
      </div>

    </el-dialog>
  </div>
</template>
<script>
import ChooseMain from '@/components/ChooseMain' // 客户主体
import CusNetName from '@/components/CusNetName' // 客户网名
import CommonPage from '@/views/commonPage/commonForm'
import UploadTemplate from '@/components/UploadTemplate'
// const jsDiff = require('diff')
import waves from '@/directive/waves' // Waves directive
import {
  GetBaseDataByCodetype,
  GetSalesmanUserList
} from '@/api/common'
import {
  GetFXShopList,
  DistributionUploadFile,
  SaveDocumentAndSubmitApprovalTow
} from '@/api/order'
import FormApis from '@/api/commonPage/commonForm.js'
import {
  amountFormat,
  number_format
} from '@/utils/index'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'MultipleImportOrder',
  components: {
    CommonPage,
    ChooseMain,
    CusNetName,
    UploadTemplate
  },
  directives: {
    waves
  },
  props: {
  },
  data() {
    return {
      tableData: [],
      formdata: {
        statusCode: ''
      }, // 表单数据
      rules: {
        shop_no: [{
          required: true,
          message: '请选择店铺',
          trigger: 'change'
        }],
        customer_id: [{
          required: true,
          message: '请选择客户网名',
          trigger: 'change'
        }],
        company_id: [{
          required: true,
          message: '请选择客户主体',
          trigger: 'change'
        }],
        settlement_type: [{
          required: true,
          message: '请选择结算类型',
          trigger: 'change'
        }],
        salesman_id: [{
          required: true,
          message: '请选择业务员',
          trigger: 'change'
        }]
      },
      addJsonForm: {
        params: [{
          name: '',
          value: ''
        }],
        addJsonRules: {
          name: [
            { required: true, message: '请输入成员名称', trigger: 'blur' }
          ],
          value: [
            { required: true, message: '成员值不能为空', trigger: 'blur' }
          ]
        }
      },
      shopNoList: [], // 店铺
      salesman_user_id_list: [], // 业务员
      settlement_type_list: [], // 结算类型
      orderTypeList: [], // 订单类型
      exampleFile:
        process.env.BASE_Download_API + 'Templates/精简模板微商专用.xls',
      exampleFileName: '点击下载导入模板', // 模板导入实例文件名称
      uploadFormdata: {},
      isExpand: false,
      dialogDetailVisible: false, // 黑名单弹窗
      failList: [],
      submitAndSaveLoading: false, //
      submitLoading: false, //
      flagType: this.$route.query.type,
      submitType: 1 // 保存 2 保存并提交
    }
  },
  computed: {
    // 订单金额
    orderTotalAmount: function(ctx) {
      return ctx.sumsField(ctx, 'product_sum')
    },
    // 运费
    freightTotalAmount: function(ctx) {
      return ctx.sumsField(ctx, 'freight')
    },
    // 应收金额
    recieveTotalAmount: function(ctx) {
      return number_format((Number(ctx.orderTotalAmount) + Number(ctx.freightTotalAmount)), 2)
    }

  },
  watch: {},
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {

  },
  methods: {
    checkPermissionByMeta,
    amountFormat,
    number_format,
    /**
     * @description: 初始化获取下拉框数据源
     * @param {*}
     * @return {*}
     */
    async getInfo() {
      // 获取业务员
      await GetSalesmanUserList().then(response => {
        if (response.data.res_status_code == 0) {
          this.salesman_user_id_list = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 查询店铺
      await GetFXShopList().then(response => {
        if (+response.data.res_status_code === 0) {
          this.shopNoList = response.data.res_content.filter(item => item.memo === '分销批量建单店铺')
          if (this.shopNoList.length > 0) {
            this.$set(this.formdata, 'shop_no', '750') // 默认线下转账
          }
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
      // 订单类型
      await GetBaseDataByCodetype({
        codetype: 'manual_trade_type'
      }).then(
        res => {
          if (res.data.res_status_code == 0) {
            const res_content = Object.assign({}, res.data.res_content)
            this.orderTypeList = res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
      // 结算类型
      await GetBaseDataByCodetype({
        codetype: 'fx_settlement_type'
      }).then(
        res => {
          if (res.data.res_status_code == 0) {
            const res_content = Object.assign({}, res.data.res_content)
            this.settlement_type_list = res_content
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
        }
      )
    },
    /**
     * @description: 获取子组件form对象
     * @param {*}
     * @return {*}
     */
    getFormThisData(data) {
      console.log('getFormThisData data', data)
    },
    /**
       * @description: 客户网名 子组件数据返还，（客户主体 地址等）
       * @param {type}
       * @return {type}
       */
    handleBackMainCb(cbData) {
      const cbDataAddress = cbData.receiver_address
      this.$set(this.formdata, 'company_id', '')
      this.$set(this.formdata, 'company_name', '')
      this.$set(this.formdata, 'company_id', +cbDataAddress.company_id)
      this.$set(this.formdata, 'company_name', cbDataAddress.company_name)
    },
    /**
     * @description: 确认导入
     * @param {*}
     * @return {*}
     */
    submitFile(path) {
      this.uploadFormdata.file_path = path
      this.uploadFormdata.shop_no = this.formdata.shop_no // 2022/11/02  导入增加店铺编号
      DistributionUploadFile(this.uploadFormdata)
        .then(res => {
          if (res.data.res_status_code == 0) {
            const { res_content } = res.data
            const { order_lists, batch_no } = res_content
            this.tableData = Object.freeze(order_lists)
            this.$set(this.formdata, 'batch_no', batch_no)
            this.$message({
              type: 'success',
              message: '导入成功'
            })
            this.$refs.uploadTemplate.handleClose()
          } else if (res.data.res_status_code == 50002) {
            const { res_content } = res.data
            if (Object.prototype.toString.call(res_content) === '[object Array]') {
              this.failList = res_content
              if (this.failList.length > 0) {
                this.dialogDetailVisible = true
              }
            } else {
              this.$message({
                type: 'error',
                message: res_content,
                duration: 0,
                showClose: true
              })
            }
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
        .catch(res => {
          this.$refs.uploadTemplate.handleChangeSubmitLoading()
        })
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    handleMultipleOrderImport() {
      this.uploadFormdata.file_path = ''
      this.$refs.uploadTemplate.handleOpen()
    },
    /**
     * @description: 关闭展开所有
     * @param {*}
     * @return {*}
     */
    handleExpand() {
      // 取反
      const isExpand = !this.isExpand
      this.isExpand = isExpand
      console.log('this.isExpand', isExpand)
      this.$refs.plTable.setAllRowExpand(isExpand)
    },
    /**
     * @description: 汇总列数据和
     * @param {*} ctx
     * @param {*} key
     * @return {*}
     */
    sumsField(ctx, key) {
      const { tableData } = ctx
      const values = tableData.map(item => Number(item[key]))
      return ctx.sumsMethod(values)
    },
    /**
     * @description: 汇总方法
     * @param {*} data
     * @return {*}
     */
    sumsMethod(data) {
      return data.reduce((prev, curr) => {
        const value = Number(curr)
        if (!isNaN(value)) {
          return prev + curr
        } else {
          return prev
        }
      }, 0)
    },
    /**
     * @description: 表格汇总行
     * @param {*}
     * @return {*}
     */
    summaryMethod({ columns, data }) {
      console.log('columns, data', columns, data)
      const sums = []
      columns.forEach((column, columnIndex) => {
        if (columnIndex === 0) {
          sums.push('合计')
        } else {
          if (column.property === 'remark') {
            return
          }
          const values = data.map(item => Number(item[column.property]))
          // 合计
          if (!values.every(value => isNaN(value))) {
            sums[columnIndex] = number_format(this.sumsMethod(values), 2)
          } else {
            sums[columnIndex] = ''
          }
        }
      })
      // 返回一个二维数组的表尾合计(不要平均值，你就不要在数组中添加)
      return data.length > 0 ? [sums] : []
    },
    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      if (!this.formdata.batch_no) {
        this.$message({
          type: 'warning',
          message: '请先导入数据'
        })
        return
      }
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate(valid => {
          if (valid) {
            const testFormDataCp = Object.assign({}, this.formdata)
            resolve({
              type: 'form',
              valid,
              formData: testFormDataCp
            })
          } else {
            reject({
              valid: false,
              message: '表单校验不通过'
            })
          }
        })
      })
    },
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      this.$router.push({
        name: 'distributionOrderList',
        query: {
          t: +new Date(), // 保证每次点击路由的query项都是不一样的，确保会重新刷新view
          backUrl: 'distributionOrderList'
        }
      })
    },
    /**
     * @description: 保存
     * @param {*}
     * @return {*}
     */
    onSubmit() {
      const formInstance = this.$refs['commonPage']
      this.submitType = 1
      formInstance.onSaveAndSubmitCheck({
        handleBeforeSubmit: this.beforeSubmit
      })
    },
    /**
     * @description: 保存并提交审核
     * @param {*}
     * @return {*}
     */
    onSaveAndSubmitCheck() {
      const formInstance = this.$refs['commonPage']
      this.submitType = 2
      formInstance.onSaveAndSubmitCheck({
        handleBeforeSubmit: this.beforeSubmit
      })
    },
    /**
     * @description: 保存并提交之前
     * @param {*} vm
     * @return {*}
     */
    beforeSubmit($vm, data) {
      const fn = this.submitType > 1 ? SaveDocumentAndSubmitApprovalTow : FormApis['SaveDocument']
      const isSubmit = this.submitType <= 1
      isSubmit && (this.submitLoading = true) // 开启提交loading
      !isSubmit && (this.submitAndSaveLoading = true) // 开启提交并保存loading
      fn({ ...data }).then(res => {
        isSubmit && (this.submitLoading = false) // 关闭提交loading
        !isSubmit && (this.submitAndSaveLoading = false) // 关闭提交并保存loading
        if (+res.data.res_status_code === 0) {
          this.$message({
            type: 'success',
            message: '操作成功！'
          })
          this.closeCurrentPage()
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      }).catch(err => {
        console.log('通用表单保存或保存并提交失败原因：', err)
        isSubmit && (this.submitLoading = false) // 关闭提交loading
        !isSubmit && (this.submitAndSaveLoading = false) // 关闭提交并保存loading
      })
    }
  } // 生命周期 - 销毁完成
}
</script>
<style lang='scss' scoped>
  /deep/ .hlDetail-card-class1.common-detail .flex-box .body {
    height: 100%;
  }

  .fx-orderlist-wrapper {
    /deep/ .el-form-item--mini.el-form-item {
      margin-bottom: 10px;
    }
  }

  .topSelectArea {
    padding-bottom: 10px;
    box-sizing: border-box;

    .el-form-item--mini.el-form-item {
      margin-bottom: 20px;
    }
    /deep/.el-form-item--mini .el-form-item__label{
      line-height: 28px
    }
  }
  /deep/.errorMessageList{
    .el-dialog__body{
      max-height: 100%!important;
      word-wrap: break-word;
      height: 440px;
      overflow: auto;
      .rows-container {

      }
    }
}
</style>
