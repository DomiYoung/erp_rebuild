<!--
 * @Descripttion:
 * @version:
 * @Author: etong
 * @Date: 2020-09-22 16:30:56
 * @LastEditors: your name
 * @LastEditTime: 2021-06-16 10:16:06
-->
<template>
  <div class="maintainCustomer-container">
    <el-form ref="ruleForm" :model="formdata" :rules="rules" label-width="100px" class="demo-ruleForm">
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="客户网名" prop="client_username">
            <span v-if="+flag === 3">{{ ruleForm.client_username }}</span>
            <el-input v-trim v-else v-model="formdata.client_username" placeholder="请输入客户网名" clearable/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <!-- company_code 传到后台 -->
          <el-form-item label="客户主体" prop="biz_customer_id" style="margin-bottom:0">
            <span v-if="+flag === 3">{{ ruleForm.biz_customer_name }}</span>
            <ChooseMain v-else :nc-id.sync="formdata.biz_customer_id" :nc-name.sync="formdata.biz_customer_name" :is-check-link="false"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="店铺名称" prop="shop_name">
            <span v-if="+flag === 3">{{ ruleForm.shop_name }}</span>
            <el-row v-else>
              <el-select v-trim v-if="sellerShopList&&sellerShopList.length>0" v-model="formdata.shop_name" placeholder="店铺名称">
                <el-option v-for="item in sellerShopList" :key="item.shop_name" :label="item.shop_name" :value="item.shop_name"/>
              </el-select>
              <el-input v-trim v-else v-model="formdata.shop_name" placeholder="请输入店铺名称" clearable/>
            </el-row>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="客户电话" prop="client_phone">
            <span v-if="+flag === 3">{{ ruleForm.client_phone }}</span>
            <el-input v-trim v-else v-model="formdata.client_phone" placeholder="请输入客户电话" clearable/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结算账户" prop="settle_method" class="settle-method-container">
            <span v-if="+flag === 3">{{ ruleForm.settle_method_name }}</span>
            <el-select v-trim v-else v-model="formdata.settle_method" clearable filterable placeholder="结算账户">
              <el-option v-for="item in tfx_settle_methodList" :key="item.value" :label="item.name" :value="item.value"/>
            </el-select>
            <el-button v-if="+flag !== 3" icon="el-icon-more" @click="addSettleMethod"/>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="结算账号" prop="settle_account">
            <span v-if="+flag === 3">{{ ruleForm.settle_account }}</span>
            <el-input v-trim v-else v-model="formdata.settle_account" placeholder="请输入结算账号" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <el-col :span="8">
          <el-form-item label="客户分组" prop="group_id">
            <span v-if="+flag === 3">{{ ruleForm.group_id }}</span>
            <el-select v-trim v-else v-model="formdata.group_id" clearable filterable placeholder="客户分组">
              <el-option v-for="item in group_idList" :key="item.id" :label="item.group_name" :value="item.id"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="业务员" prop="salesman_id">
            <span v-if="+flag === 3">{{ ruleForm.salesman_name }}</span>
            <el-select v-trim v-else v-model="formdata.salesman_id" clearable filterable placeholder="业务员">
              <el-option v-for="item in salesman_user_id_list" :key="item.id" :label="item.user_name" :value="item.id"/>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="店铺链接" prop="shop_link">
            <span v-if="+flag === 3">{{ ruleForm.shop_link }}</span>
            <el-input v-trim v-else v-model="formdata.shop_link" placeholder="请输入" clearable/>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row :gutter="20">
        <!-- 字段 -->
        <el-col :span="8">
          <el-form-item label="账户凭证" prop="account_credentials">
            <UploadFile id="logo" :files="formdata.account_credentials" :is-allow="flag !== 3" :accepted-files="'.jpg,.png'" :max-files="1" @changeFile="changeFile"/>
            <!-- <span class="minuscolor fz-s">请将营业执照放正，会自动识别主体信息</span> -->
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="协议" prop="protocol">
            <UploadFile :files="formdata.protocol" :is-allow="flag !== 3" :max-files="1" @changeFile="changeProtocolFile"/>
            <!-- <span class="minuscolor fz-s">请将营业执照放正，会自动识别主体信息</span> -->
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <!-- <el-button type="text" v-if="flag !== 3" @click="clearForm('ruleForm')">清 空</el-button> -->
      <el-button icon="el-icon-circle-close" @click="handlerClose">取 消</el-button>
      <el-button
        v-if="checkPermissionByMeta(
          'taoDistributionOpr',
          this.$route.meta.page_functions
        ) == '9' && flag !== 3"
        :loading="saveDraftLoading"
        icon="el-icon-edit"
        type="primary"
        @click="handlerSaveDraft">保存草稿</el-button>
      <el-button
        v-if="(checkPermissionByMeta(
          'taoDistributionOpr',
          this.$route.meta.page_functions
        ) == '9' && (activeTableRow.review_status == '01' || activeTableRow.review_status == '15'))"
        :loading="submitApproveLoading"
        icon="el-icon-position"
        type="primary"
        @click="handleAdopt(activeTableRow)"
      >提交审核</el-button>
      <el-button
        v-if="
          checkPermissionByMeta(
            'taoDistributionCustomCheck',
            this.$route.meta.page_functions
          ) == '9' &&
            +flag === 3 &&
            ruleForm.review_status+'' === '05'
        "
        :loading="approveLoading"
        icon="el-icon-check"
        type="primary"
        @click="handleReviewCustomerInfo(ruleForm)"
      >审核通过</el-button>
      <el-button
        v-if="
          checkPermissionByMeta(
            'taoDistributionCustomCheck',
            this.$route.meta.page_functions
          ) == '9' &&
            +flag === 3 &&
            ruleForm.review_status+'' === '05'
        "
        :loading="refuseLoading"
        icon="el-icon-remove"
        type="primary"
        @click="handleRefuseCustomerInfo(ruleForm)"
      >审核驳回</el-button>
    </span>
    <el-dialog v-if="settleMethodVisible" :visible.sync="settleMethodVisible" :close-on-click-modal="false" :append-to-body="true" title="添加结算账户" width="600px">
      <el-form ref="settleMethodData" :model="settleMethodData" :rules="settleMethodDataRules" label-width="100px" class="demo-ruleForm">
        <el-form-item label="结算账户" prop="name">
          <el-input v-trim v-model="settleMethodData.name" placeholder="请输入打款账户开户行" style="width:60%" clearable/>
        </el-form-item>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button @click="settleMethodVisible = false">关 闭</el-button>
        <el-button icon="el-icon-edit" type="primary" @click="saveSettleMethod">保 存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import ChooseMain from '@/components/ChooseMain' // 客户主体
import {
  SetCustomerInfo, // 新增编辑客商分组
  ReviewCustomerInfo, // 审核通过
  RefuseCustomerInfo, // 审核驳回
  AddBase, // 新增结算账户
  SubmitCustomerInfo, // 提交审核
  GetSellerShop // 获取客户主体对应的店铺
} from '@/api/taoDistribution/TaoDistributionCustomerManagement'
import {
  GetTfxCustomerGroupList // 客商分组列表
} from '@/api/taoDistribution/CustomBusinessGroup'
import { GetBankAccountListByApplicationType, GetSalesmanUserList, GetBaseDataByCodetype, GetWarehouseList, GetLogisticsInfoList } from '@/api/common'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数
import { parseTime, amountFormat, deepClone } from '@/utils/index'
import UploadFile from '@/components/UploadFile'

export default {
  name: 'MaintainCustomeInfo',
  components: {
    ChooseMain,
    UploadFile
  },
  directives: {

  },
  props: {
    objData: {
      type: Object,
      default: () => {}
    },
    flag: {
      type: Number,
      default: 1 // 区分新增修改查看 3 查看
    }
  },
  data() {
    return {
      formdata: {},
      settleMethodData: {}, // 新增结算账户开户行
      activeTableRow: {}, //
      ruleForm: {},
      enterprises_type_option: [],
      submitApproveLoading: false, // 提交审核loading
      saveDraftLoading: false, // 保存loading
      settle_methodList: [], // 结算账户下拉
      group_idList: [], // 分组下拉
      salesman_user_id_list: [], // 业务员下拉
      listQuery: {
        page_size: 50,
        page_no: 1,
        order_by: '',
        direction: ''
      }, // 搜索条件
      rules: {
        client_username: [
          { required: true, message: '请输入客户网名', trigger: 'blur' }
        ],
        biz_customer_id: [
          { required: true, message: '请选择客户主体', trigger: 'change' }
        ],
        settle_method: [
          { required: true, message: '请选择结算账户', trigger: 'change' }
        ],
        settle_account: [
          { required: true, message: '请输入结算账号', trigger: 'blur' }
        ],
        client_phone: [
          {
            message: '请填写正确的手机号或者电话', pattern: /^(([04]\d{2,5}-\d{7,10})|(1[3567849]\d{9})|(\d{5,8}))$/
          }
        ],
        shop_name: [
          {
            required: true, message: '请输入店铺名称', trigger: 'blur'
          }
        ]
      },
      settleMethodDataRules: {
        name: [
          { required: true, message: '请输入打款账户开户行', trigger: 'blur' }
        ]
      },
      tfx_settle_methodList: [], // 结算账户下拉接口
      approveLoading: false, // 审核通过loading
      refuseLoading: false, // 审核驳回loading
      settleMethodVisible: false, // 结算账户弹框
      sellerShopList: [] // 主体对应的店铺
    }
  },
  computed: {},
  watch: {
    objData: {
      handler: function(newValue, oldValue) {
        const { id } = newValue
        // this.$refs.ruleForm && this.$refs.ruleForm.clearValidate();
        if (id) {
          const {
            ...data
          } = newValue
          const cpData = deepClone(data)
          this.getInitInfo(id)
          this.formdata = data
          this.activeTableRow = cpData
          this.ruleForm = cpData
          this.$set(this.formdata, 'settle_method', data.settle_method + '')
          this.$set(this.formdata, 'shop_name', this.ruleForm.shop_name)
          data.salesman_id <= 0 && (this.$set(this.formdata, 'salesman_id', ''))
          data.group_id <= 0 && (this.$set(this.formdata, 'group_id', ''))
        }
      },
      deep: true,
      immediate: true
    },
    flag: {
      handler: function(newVal, oldVal) {
        // init data when it is not added
        // 不是新增的情况 执行初始化
        if (+newVal === 1) {
          this.$nextTick(() => {
            if (!this.objData.id) {
              this.getInitInfo()
            }
            // this.clearForm("ruleForm");
            // this.$refs.ruleForm && this.$refs.ruleForm.resetFields();
            this.$refs.ruleForm.clearValidate()
            // this.$refs.ruleForm.resetFields();
          })
          return
        } else {
          this.$refs.ruleForm && this.$refs.ruleForm.resetFields()
        }
      },
      deep: true,
      immediate: true
    },
    'formdata.biz_customer_id': {
      handler: function(newVal, oldVal) {
        this.$nextTick(() => {
          this.$refs.ruleForm.clearValidate()
        })
        if (!newVal) {
          this.sellerShopList = []
          this.$set(this.formdata, 'shop_name', '')
        }
        if (newVal && newVal !== oldVal) {
          this.getSellerShop(newVal)
        }
      },
      deep: true,
      immediate: true
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {

  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
    // this.$refs.ruleForm.clearValidate();
    // this.$refs.ruleForm.resetFields();
  },
  // beforeCreate() {}, //生命周期 - 创建之前
  // beforeMount() {}, //生命周期 - 挂载之前
  // beforeUpdate() {}, //生命周期 - 更新之前
  // updated() {}, //生命周期 - 更新之后
  // beforeDestroy() {}, //生命周期 - 销毁之前
  destroyed() {},
  methods: {
    deepClone,
    checkPermissionByMeta,
    /**
         * @description: get init data
         * @param {type}
         * @return:
         */
    async getInitInfo(type) {
      // 结算账户
      await this.getSettleMethod()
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
      await GetTfxCustomerGroupList(this.listQuery).then(res => {
        this.listLoading = false
        if (res.data.res_status_code == 0) {
          this.group_idList = res.data.res_content
        } else {
          return this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },
    /**
         * @description: 获取结算账户
         * @param {type}
         * @return {type}
         */
    getSettleMethod() {
      GetBaseDataByCodetype({ codetype: 'tfx_settle_method' }).then(response => {
        if (response.data.res_status_code == 0) {
          this.tfx_settle_methodList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 获取主体对应的店铺
         * @param {type}
         * @return {type}
         */
    getSellerShop(id) {
      GetSellerShop({ biz_customer_id: id }).then(response => {
        if (response.data.res_status_code == 0) {
          this.sellerShopList = response.data.res_content
          this.sellerShopList.length > 0 ? this.ruleForm.biz_customer_id === id
            ? (this.$set(this.formdata, 'shop_name', this.ruleForm.shop_name || this.sellerShopList[0].shop_name))
            : this.$set(this.formdata, 'shop_name', this.sellerShopList[0].shop_name)
            : (this.ruleForm.shop_name && this.ruleForm.biz_customer_id === id ? this.$set(this.formdata, 'shop_name', this.ruleForm.shop_name) : this.$set(this.formdata, 'shop_name', ''))
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    /**
         * @description: 新增结算账户
         * @param {type}
         * @return {type}
         */
    addSettleMethod() {
      this.settleMethodVisible = true
      this.settleMethodData = {}
    },
    /**
         * @description: 保存结算账户
         * @param {type}
         * @return {type}
         */
    saveSettleMethod() {
      this.$refs['settleMethodData'].validate((valid) => {
        if (!valid) return
        AddBase({ name: this.settleMethodData.name }).then((response) => {
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.settleMethodVisible = false
            this.getSettleMethod()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
         * @description: 提交客审
         * @param {type}
         * @return {type}
         */
    handleAdopt(row) {
      this.$confirm('是否提交审核?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        beforeClose: (action, instance, done) => {
          if (action === 'confirm') {
            instance.confirmButtonLoading = true
            SubmitCustomerInfo({
              id: row.id
            }).then(res => {
              done()
              if (res.data.res_status_code == 0) {
                this.$message({
                  type: 'success',
                  message: '提交成功！'
                })
                this.handlerClose()
                this.getList()
              } else {
                this.$message({
                  type: 'error',
                  message: res.data.res_message
                })
              }
              instance.confirmButtonLoading = false
            })
          } else {
            done()
          }
        }
      }).catch(() => {
        // this.$message({
        //     type: "info",
        //     message: "已取消操作"
        // });
      })
    },
    /**
         * @description: clear form
         * @param formRef {type}
         * @param excludeFields
         * @return:
         */
    clearForm: function(formRef, ...excludeFields) {
      this.$refs[formRef].resetFields()
      const obj1 = this.$data
      const obj2 = this.$options.data.call(this)
      if (!excludeFields || excludeFields.length === 0) {
        excludeFields = ['rules']
      }
      for (const attrName in obj1) {
        if (excludeFields && excludeFields.includes(attrName)) {
          continue
        }
        obj1[attrName] = obj2[attrName]
      }
    },
    /**
         * @description: 提交草稿 save draft
         * @param type {String} 1 审批
         * @return:
         */
    handlerSaveDraft: function(type = 0) {
      this.$refs['ruleForm'].validate((valid) => {
        if (!valid) return
        const formdata = JSON.parse(JSON.stringify(this.formdata))
        const params = {
          ...formdata
        }
        params['save_type'] = type
        this[`${type > 0 ? 'submitApproveLoading' : 'saveDraftLoading'}`] = true
        SetCustomerInfo(params).then((response) => {
          this.saveDraftLoading = false
          this.submitApproveLoading = false
          if (response.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '操作成功！'
            })
            this.handlerClose()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    /**
         * @description: close the modal 关闭窗口
         * @param {type}
         * @return:
         */
    handlerClose() {
      this.$emit('handleCloseThat', true)
    },
    /**
         * @description: 修改文件
         * @param {type}
         * @return {type}
         */
    changeFile(i) {
      this.$set(this.formdata, 'account_credentials', i)
    },
    /**
         * @description: 协议文件
         * @param {type}
         * @return {type}
         */
    changeProtocolFile(i) {
      this.$set(this.formdata, 'protocol', i)
    },
    goToFreshThat() {
      this.$emit('handleFreshThat', this.activeTableRow)
    },
    /**
         * @description: 审核通过
         * @param {type}
         * @return {type}
         */
    handleReviewCustomerInfo() {
      this.$confirm(`确定通过?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.approveLoading = true
        ReviewCustomerInfo({ id: this.activeTableRow.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '通过成功！'
            })
            this.goToFreshThat()
            this.handlerClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.approveLoading = false
        })
      }).catch(() => {
        // this.$message({
        //     type: 'info',
        //     message: `已取消操作`
        // });
        this.approveLoading = false
      })
    },
    /**
         * @description: 审核驳回
         * @param {type}
         * @return {type}
         */
    handleRefuseCustomerInfo() {
      this.$confirm(`确定驳回?`, '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.refuseLoading = false
        RefuseCustomerInfo({ id: this.activeTableRow.id }).then(res => {
          if (res.data.res_status_code == 0) {
            this.$message({
              type: 'success',
              message: '驳回成功！'
            })
            this.goToFreshThat()
            this.handlerClose()
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message
            })
          }
          this.refuseLoading = false
        })
      }).catch(() => {
        this.$message({
          type: 'info',
          message: `已取消驳回`
        })
        this.refuseLoading = false
      })
    }

  } // 生命周期 - 销毁完成
  // activated() {}, //如果页面有keep-alive缓存功能，这个函数会触发
}
</script>
<style lang='scss' scoped>
    .dialog-footer {
        // 解决高度塌陷
        float: right;
        margin-top: 10px;
    }

    /deep/ .el-form-item--mini .el-form-item__label, /deep/ .el-form-item--mini .el-form-item__content {
        line-height: 28px;
    }

    /deep/ .el-dialog__footer {
        overflow: hidden;
    }
    .maintainCustomer-container {
        /deep/ .selectgroup .el-select {
            width: 89%;
        }
        .settle-method-container {
            .el-select {
                width: 88%;
            }
            .el-button {
                padding: 6px;
            }
        }
        .el-select {
            width: 100%;
        }
    }

</style>
