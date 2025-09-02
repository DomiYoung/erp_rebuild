<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      :slot-del-ids="slotDelIds"
      custom-back-path="/sales/commonList/priceSystem/SalesCanSellerGood"
      @getFilesListData="getFilesListData"
      @handleInitCb="handleInitCb"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formDropdownItemnSlots">
        <el-dropdown-item
          v-if="formdata.status === 20 && formdata.business_type === 3"
          icon="el-icon-delete"
          @click.native="CloseApply()"
        >关闭</el-dropdown-item>
      </template>
      <!-- 表单插槽：因为存在级联搜索 -->
      <template slot="formItemsSlots">
        <FormItemCom
          ref="formItemCom"
          action-type="SalesCanSellerGood"
          :detail-list-length="(formdata.customer_list.length || 0) + (formdata.goods_list.length || 0)"
          :form-data="transferObject"
          @changeBusinessType="changeBusinessType"
          @confirmClearDetail="handleClearDetail"
        />
        <div v-if="formdata.business_type !== 2" style="margin-bottom: 8px; font-weight: bold;">客户明细</div>
        <AddCustomerTable
          v-show="formdata.business_type !== 2"
          ref="AddCustomerTable"
          @update:detailList="val => $set(formdata, 'customer_list', val)"
        />
        <!-- 商品明细 -->
        <div style="margin: 16px 0 8px; font-weight: bold;">商品明细</div>
        <AddShopTable
          ref="AddShopTable"
          @update:detailList="val => $set(formdata, 'goods_list', val)"
        />
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import FormItemCom from '@/views/priceSystem/components/FormItemCom.vue'
// 客户、客户分类表格组件
import AddCustomerTable from '@/views/priceSystem/SalesCanSellerGood/components/AddCustomerTable.vue'
import AddShopTable from '@/views/priceSystem/SalesCanSellerGood/components/AddShopTable.vue'
import { CloseApply } from '@/api/priceSystem'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    FormItemCom,
    AddCustomerTable,
    AddShopTable
  },
  directives: {
    waves
  },
  data() {
    return {
      formdata: {
        'customer_list': [],
        'goods_list': [],
        'status': '',
        'delete_ids': ''
      },
      slotDelIds: '', // 明细列表删除id
      deleteIds: [], // 明细列表删除i
      module: 'sales',
      docModel: 'SalesCanSellerGood',
      flagType: +this.$route.query.type,
      type: '',
      transferObject: {}
    }
  },
  created() {
  },
  methods: {
    /**
     * @description: 上传文件处理
     * @param {type}
     * @return {type}
     */
    uploadFile(val) {
      this.$set(this.formdata, 'file_list', val)
      this.$refs.formSlots.validateField('file_list')
    },
    /**
     * @description: 附件出来
     * @param {type}
     * @return {type}
     */
    getFilesListData(data) {
      this.$set(this.formdata, 'file_list', data.formValue.file_list)
    },

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        // 处理详情数据
        const formValue = data.formValue || {}
        this.formdata.business_type = formValue.business_type
        this.formdata.status = formValue.status
        this.formdata.id = formValue.id
        this.$refs.AddShopTable.businessTypeHandle(formValue.business_type)
        // 其他表单数据赋值
        this.transferObject = Object.assign({}, formValue)
      }
    },
    /**
     * @description: form表单必填校验
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
      // 先校验明细表格
        this.slotsTableValidateHandle()
          .then(() => {
          // 明细校验通过后再校验表单
            this.$refs.formItemCom.checkRequired()
              .then((childResult) => {
                if (childResult.valid) {
                // 合并数据，确保 customer_list 和 goods_list 是最新的
                  const testFormDataCp = {
                    ...this.formdata,
                    ...childResult.formData,
                    customer_list: this.formdata.customer_list,
                    goods_list: this.formdata.goods_list
                  }
                  resolve({
                    type: 'form',
                    valid: true,
                    formData: testFormDataCp
                  })
                } else {
                  reject(childResult.message)
                }
              })
              .catch(reject)
          })
          .catch(reject)
      })
    },

    /**
     * @description: 明细表格必填校验
     */
    slotsTableValidateHandle() {
      return new Promise((resolve, reject) => {
        // 业务类型为客户型时，跳过客户明细校验
        if (this.formdata.business_type === 2) {
          // 确保组件已经准备好
          this.$nextTick(() => {
            if (!this.$refs.AddShopTable) {
              reject({
                valid: false,
                message: '商品明细组件未初始化'
              })
              return
            }

            this.$refs.AddShopTable.slotsTableValidate().then((shopResult) => {
              this.$set(this.formdata, 'goods_list', shopResult.tableData)
              resolve({
                type: 'table',
                valid: true,
                tableData: shopResult.tableData // 修正这里，返回正确的数据
              })
            }).catch((error) => {
              reject({
                valid: false,
                message: error.message || '明细校验不通过'
              })
            })
          })
          return
        }

        // 分别调用客户明细和商品明细的校验方法
        this.$nextTick(() => {
          if (!this.$refs.AddCustomerTable || !this.$refs.AddShopTable) {
            reject({
              valid: false,
              message: '明细组件未初始化'
            })
            return
          }

          Promise.all([
            this.$refs.AddCustomerTable.slotsTableValidate(),
            this.$refs.AddShopTable.slotsTableValidate()
          ]).then(([customerResult, shopResult]) => {
            // 合并两个组件的明细数据
            this.$set(this.formdata, 'customer_list', customerResult.tableData)
            this.$set(this.formdata, 'goods_list', shopResult.tableData)

            resolve({
              type: 'table',
              valid: true,
              tableData: [...customerResult.tableData, ...shopResult.tableData]
            })
          }).catch((error) => {
            reject({
              valid: false,
              message: error.message || '明细校验不通过'
            })
          })
        })
      })
    },

    /**
     * @description: 详情页面初始化
     * @param {*}
     * @return {*}
     */
    handleInitCb(data) {
      if (+this.flagType === 1) {
        this.$set(this.formdata, 'status', 0)
        data.formValue = this.formdata
      }
    },
    // 业务分类
    changeBusinessType(data) {
      this.formdata.business_type = data
      // 确保在下一个 tick 执行，等待 DOM 更新
      this.$nextTick(() => {
        if (this.$refs.AddShopTable) {
          this.$refs.AddShopTable.businessTypeHandle(data)
          // 重置表格数据
          this.$refs.AddShopTable.clearTable && this.$refs.AddShopTable.clearTable()
        }
        // 清空明细数据
        this.handleClearDetail()
      })
    },

    handleClearDetail() {
      // 清空明细数据
      this.formdata.customer_list = []
      this.formdata.goods_list = []
      // 通知子组件清空
      this.$nextTick(() => {
        if (this.$refs.AddCustomerTable && this.$refs.AddCustomerTable.clearTable) {
          this.$refs.AddCustomerTable.clearTable()
        }
        if (this.$refs.AddShopTable && this.$refs.AddShopTable.clearTable) {
          this.$refs.AddShopTable.clearTable()
        }
      })
    },

    // 关闭
    CloseApply() {
      this.$confirm('是否关闭该申请？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      })
        .then(() => {
          CloseApply({ id: this.formdata.id })
            .then(() => {
              this.$message.success('操作成功')
              const formInstance = this.$refs['commonPage']
              formInstance.closeCurrentPage()
            })
            .catch((error) => {
              this.$message.error(error.message || '操作失败')
            })
        })
        .catch(() => {
          // 用户取消操作
        })
    }
  }
}
</script>
<style lang='scss' scoped>
 /deep/.el-input-group__append, .el-input-group__prepend{
    padding: 0 2px !important;
  }
</style>
