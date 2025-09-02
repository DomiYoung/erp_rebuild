<template>
  <!-- 客户主数据组件 -->
  <el-form ref="ruleForm" :model="formData" :rules="rules" :disabled="operation_type === 'view' && (+type === 2 ||+type === 3)" label-width="100px">
    <el-row :gutter="10">
      <el-col :span="6">
        <el-form-item
          :class="calssCom('customer_code')"
          label="客户编号"
          prop="customer_code"
        >
          <div
            class="max-width"
            @mouseenter="mouseoverType('customer_code')"
            @mouseleave="mouseleaveType('customer_code')"
          >
            <div v-if="showFn('customer_code')" class="tips">
              {{ changeObj["customer_code"] }}
            </div>
            <el-input
              v-model="formData.customer_code"
              disabled
              placeholder="请输入"
              clearable
              filterable
              class="filter-item"
              @blur="handleShopNoBlur"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('status')" label="客户状态" prop="status">
          <div
            class="max-width"
            @mouseenter="mouseoverType('status')"
            @mouseleave="mouseleaveType('status')"
          >
            <div v-if="showFn('status')" class="tips">
              {{ changeObj["status"] }}
            </div>
            <el-select
              v-model="formData.status"
              disabled
              clearable
              filterable
              class="filter-item"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.BasicDataStatus"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('customer_type')" label="客户类型" prop="customer_type">
          <div
            class="max-width"
            @mouseenter="mouseoverType('customer_type')"
            @mouseleave="mouseleaveType('customer_type')"
          >
            <div v-if="showFn('customer_type')" class="tips">
              {{ changeObj["customer_type"] }}
            </div>
            <el-select
              v-model="formData.customer_type"
              :disabled="Object.keys(changeObj).includes('customer_type')"
              clearable
              filterable
              class="filter-item"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.customer_type"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('customer_name')" label="客户网名" prop="customer_name">
          <div
            class="max-width"
            @mouseenter="mouseoverType('customer_name')"
            @mouseleave="mouseleaveType('customer_name')"
          >
            <div v-if="showFn('customer_name')" class="tips">
              {{ changeObj["customer_name"] }}
            </div>
            <el-input
              v-model="formData.customer_name"
              v-trim
              :disabled="Object.keys(changeObj).includes('customer_name')"
              placeholder="请输入"
              clearable
              filterable
              class="filter-item"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item :class="calssCom('seller_nickname')" label="客户名称" prop="seller_nickname">
          <div
            class="max-width"
            @mouseenter="mouseoverType('seller_nickname')"
            @mouseleave="mouseleaveType('seller_nickname')"
          >
            <div v-if="showFn('seller_nickname')" class="tips">
              {{ changeObj["seller_nickname"] }}
            </div>
            <el-input
              v-model="formData.seller_nickname"
              v-trim
              :disabled="Object.keys(changeObj).includes('seller_nickname')"
              placeholder="请输入"
              clearable
              filterable
              class="filter-item"
            />
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('purchase_mode')" label="业务模式" prop="purchase_mode">
          <div
            class="max-width"
            @mouseenter="mouseoverType('purchase_mode')"
            @mouseleave="mouseleaveType('purchase_mode')"
          >
            <div v-if="showFn('purchase_mode')" class="tips">
              {{ changeObj["purchase_mode"] }}
            </div>
            <el-select
              v-model="formData.purchase_mode"
              :disabled="Object.keys(changeObj).includes('purchase_mode')"
              clearable
              multiple
              filterable
              class="filter-item"
              placeholder="请选择"
            >
              <el-option
                v-for="item in baseInfo.purchase_mode"
                :key="item.value"
                :label="item.name"
                :value="item.value"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="6">
        <el-form-item :class="calssCom('sales_channel')" label="销售渠道" prop="sales_channel">
          <div
            class="max-width"
            @mouseenter="mouseoverType('sales_channel')"
            @mouseleave="mouseleaveType('sales_channel')"
          >
            <div v-if="showFn('sales_channel')" class="tips">
              {{ changeObj["sales_channel"] }}
            </div>
            <el-select
              v-model="formData.sales_channel"
              :disabled="Object.keys(changeObj).includes('sales_channel')"
              clearable
              filterable
              class="filter-item"
              placeholder="请选择"
              @change="getChannelHandle"
            >
              <el-option
                v-for="item in salesChannelList"
                :key="item.sales_channel"
                :label="item.sales_channel_name"
                :value="item.sales_channel"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('customer_category_no')" label="客户分类" prop="customer_category_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('customer_category_no')"
            @mouseleave="mouseleaveType('customer_category_no')"
          >
            <div v-if="showFn('customer_category_no')" class="tips">
              {{ changeObj["customer_category_no"] }}
            </div>
            <el-select
              v-model="formData.customer_category_no"
              :disabled="Object.keys(changeObj).includes('customer_category_no')"
              clearable
              filterable
              class="filter-item"
              placeholder="请选择"
              @change="getCategoryHandle"
            >
              <el-option
                v-for="item in categoryList"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item :class="calssCom('customer_level_no')" label="客户等级" prop="customer_level_no">
          <div
            class="max-width"
            @mouseenter="mouseoverType('customer_level_no')"
            @mouseleave="mouseleaveType('customer_level_no')"
          >
            <div v-if="showFn('customer_level_no')" class="tips">
              {{ changeObj["customer_level_no"] }}
            </div>
            <el-select
              v-model="formData.customer_level_no"
              :disabled="Object.keys(changeObj).includes('customer_level_no')"
              clearable
              filterable
              class="filter-item"
              placeholder="请选择"
            >
              <el-option
                v-for="item in levelList"
                :key="item.strValue"
                :label="item.strKey"
                :value="item.strValue"
              />
            </el-select>
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="10">
      <el-col :span="12">
        <el-form-item :class="calssCom('remark')" label="备注" prop="remark">
          <div
            class="max-width"
            @mouseenter="mouseoverType('remark')"
            @mouseleave="mouseleaveType('remark')"
          >
            <div v-if="showFn('remark')" class="tips">
              {{ changeObj["remark"] }}
            </div>
            <el-input
              v-model="formData.remark"
              v-trim
              :disabled="Object.keys(changeObj).includes('remark')"
              placeholder="请输入"
              clearable
              filterable
              class="filter-item"
            />
          </div>
        </el-form-item>
      </el-col>
    </el-row>
    <el-row :gutter="20">
      <el-col :span="18">
        <el-form-item label="附件" prop="file_list">
          <UploadFile
            id="logo2"
            :is-allow="operation_type === 'edit'"
            :version="2"
            :files.sync="formData.file_list"
            :max-files="5"
            :disabled="operation_type === 'view' && (+type === 2 ||+type === 3)"
            class="uploadClas"
            @changeFileList="uploadFile"
          />
        </el-form-item>
      </el-col>
    </el-row>
    <el-row>
      <el-col><div class="pad10">客户主体</div></el-col>
      <SellerCompanyTable ref="SellerCompanyTable" :form-data="formData" :operation-type="operation_type" @contract="contractHandle" />
    </el-row>
    <el-row>
      <el-col><div class="pad10">店铺信息</div></el-col>
      <SellerShopTable ref="SellerShopTable" :form-data="formData" :operation-type="operation_type" />
    </el-row>
    <el-row>
      <el-col><div class="pad10">合同信息</div></el-col>
      <SellerContractTable ref="SellerContractTable" :form-data="formData" :operation-type="operation_type" :company-list="companyList" />
    </el-row>
    <el-row>
      <el-col><div class="pad10">收货地址</div></el-col>
      <SellerAddressTable ref="SellerAddressTable" :form-data="formData" :operation-type="operation_type" />
    </el-row>
    <el-row>
      <el-col><div class="pad10">联系人信息</div></el-col>
      <SellerContactTable ref="SellerContactTable" :form-data="formData" :operation-type="operation_type" />
    </el-row>
    <el-row :gutter="10" />
  </el-form>
</template>
<script>
import '@/styles/baseData/index.scss'
import { mouseoverType, mouseleaveType, filterObjKeys, getChangeApplyCurrentFiled, getLockInfo } from '@/components/CommonMasterData/goodsFile.js'
import {
  GetSalesChannelList // 销售渠道下拉数据源
} from '@/api/distributionStatement/distributionStatementTableList'
// 客户主体
import SellerCompanyTable from './SellerCompanyTable.vue'
import SellerShopTable from './SellerShopTable.vue'
import SellerContractTable from './SellerContractTable.vue'
import SellerAddressTable from './SellerAddressTable.vue'
import SellerContactTable from './SellerContactTable.vue'
import UploadFile from '@/components/UploadFile'
// min
import commonMixin from '@/utils/mixins/commonMixin.js'
import { deepClone } from '@/utils/index'
export default {
  name: 'ShopManagementMasterDataComponent',
  components: {
    SellerCompanyTable,
    SellerShopTable,
    SellerContractTable,
    SellerAddressTable,
    SellerContactTable,
    UploadFile
  },
  mixins: [commonMixin],
  props: {
    type: {
      type: [String, Number],
      default: ''
    },
    objData: {
      type: Object,
      default: () => {}
    },
    orderFlag: {
      type: [Number, String],
      default: 1 // 区分新增修改查看 3 查看
    },
    /* eslint-disable */
    operation_type: {
      type: String,
      default: 'view' // view, edit
    },
    applyId: {
      type: [String, Number],
      default: ''
    }
  },
  data() {
    return {
      redList: [], // 红色标识
      changeObj: {},
      changeObjRed: {},
      changeObjYellow: {},
      baseInfo: {},
      formData: {
        customer_code: '', // 客户编号
        shop_no: '', // 店铺编码
        nc_shop_no: '', // NC店铺编码
        status: 20, // 客户状态
        customer_type: null, // 客户类型
        seller_nickname: '', // 客户名称
        customer_name: '', // 客户网名
        sales_channel: '', // 销售渠道
        customer_category_no: '', // 客户分类
        customer_level_no: '', // 客户等级
        remark: null, // 备注
        purchase_mode: null // 业务模式

      },
      visible: {}, // 用于存储哪些字段应当显示
      subjectOrCustomersList: [],
      registeredCustomersList: [],
      brandList: [],
      categoryList: [],
      levelList: [],
      salesChannelList: [],
      companyList: [],
      rules: {
        seller_nickname: [
          { required: true, message: '请输入客户名称', trigger: 'blur' }
        ],
        customer_type: [
          { required: true, message: '请选择客户类型', trigger: 'change' }
        ],
        sales_channel: [
          { required: true, message: '请选择销售渠道', trigger: 'change' }
        ],
        customer_category_no: [
          { required: true, message: '请选择客户分类', trigger: 'change' }
        ],
        customer_level_no: [
          { required: true, message: '请选择客户等级', trigger: 'change' }
        ]
      },
      arrTransferInt: [
        'customer_type',
        'status'
      ],
      count:0

    }
  },
  computed: {
    calssCom() {
      return function(key) {
        const class1 = this.redList.includes(key) ? 'red' : ''
        const class2 = (this.operation_type !== 'view' && Object.keys(this.changeObj).includes(key)) ? 'yellow' : ''
        return [class1, class2]
      }
    }

  },

  watch: {
    operation_type: {
      handler: function(newVal, oldVal) {
        if (newVal === 'view' && (this.type === '2' || this.type === '3')) {
          this.changeObj = this.changeObjRed
        }
        if (newVal === 'edit') {
          this.changeObj = this.filterObjKeys(this.changeObjYellow, this.redList)
        }
      },
      immediate: true,
      deep: true
    },
    objData: {
      handler: function(newValue, oldValue) {
        if (newValue) {
          const { id } = newValue
          if (id) {
            const list = newValue
            this.formData = deepClone(list)
            // 客户分类
            this.categoryList = [
              {
                strKey: this.formData.customer_category_name,
                strValue: this.formData.customer_category_no
              }
            ]
            // 客户等级
            this.levelList = [
              {
                strKey: this.formData.customer_level_name,
                strValue: this.formData.customer_level_no
              }
            ]
          }
        }
      },
      deep: true,
      immediate: true
    }
  },

  created() {
    this.initInfo()
  },
  methods: {
    mouseoverType,
    mouseleaveType,
    filterObjKeys,
    getChangeApplyCurrentFiled,
    getLockInfo,
    showFn(type, status) {
      return this.visible[type] || false
    },
    /**
     * @description: 店铺编码输入事件
     * @return {*}
     */
    handleShopNoBlur() {
      // 当店铺编码输入完成，输入框失去焦点时，检查NC编码是否为空
      if (this.formData.nc_shop_no === '') {
        this.formData.nc_shop_no = this.formData.shop_no
      }
    },

    /**
     * @description: 初始化数据
     * @return {*}
     */
    initInfo() {
      this.GetBaseData()
      // 销售渠道下拉列表
      GetSalesChannelList().then(res => {
        if (+res.data.res_status_code === 0) {
          this.salesChannelList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      })
    },

    /**
     * @description: 初始化数据Int类型
     * @return {*}
     */
    async GetBaseData() {
      // 获取下拉数据元
      this.baseInfo = await this.fetchBaseInfo('sales_channel,purchase_mode')
      const list = await this.fetchBaseIntInfo('BasicDataStatus,customer_type,common_bool,biz_customer_type')
      this.baseInfo = {
        ...this.baseInfo,
        ...list
      }
    },

    uploadFile(fileList) {
      this.formData.file_list = fileList
    },

    // 获取客户分类
    async getCategoryList() {
      const params = {
        module: 'sales',
        docModel: 'SalesCustomerCategory',
        queryName: 'SalesCustomerCategoryList',
        query: {
          sales_channel: this.formData.sales_channel || ''
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        this.categoryList = res.map(item => {
          return {
            strKey: item.customer_category_name,
            strValue: item.customer_category_no
          }
        })
      }
    },

    // 获取客户等级
    async getLevelList(categoryName) {
      const params = {
        module: 'sales',
        docModel: 'SalesCustomerLevel',
        queryName: 'SalesCustomerLevelList',
        query: {
          customer_category_name: categoryName || ''
        },
        page_no: 1,
        page_size: 999
      }
      const res = await this.GetPageList(params)
      if (res) {
        this.levelList = res.map(item => {
          return {
            strKey: item.customer_level_name,
            strValue: item.customer_level_no
          }
        })
      }
    },

    async initFormData(formData) {
      const obj = {}
      getLockInfo(formData.id, 18).then(res => {
        const changeArr = res.data.res_content
        changeArr.forEach(item => {
          const key = item.value
          this.changeObjYellow[key] = item.title
        })
        if (this.applyId) {
        // 查询当前变更字段
          this.getChangeApplyCurrentFiled(this.applyId)
            .then(res => {
              this.redList = res.data.res_content.map(item => item.value)
              const changeArr = res.data.res_content
              changeArr.forEach(item => {
                const key = item.value
                obj[key] = item.current_value
                this.changeObjRed[key] = item.title
              })
              // 根据变更字段更新
              this.formData = { ...formData, ...obj }
              delete this.formData.is_blacklist
              this.formatData()
            }).catch(function(err) {
              console.log(err)
            })
        } else {
          this.formData = formData
          delete this.formData.is_blacklist
          this.formatData()
        }
      })
    },

    async formatData() {
      this.arrTransferInt.forEach((key) => {
        if (this.formData[key] && this.formData[key] !== null) {
          this.formData[key] = Number(this.formData[key])
        }
      })
       if (this.formData.sales_channel) {
          await this.getCategoryList()
        }
        if (this.formData.customer_category_no) {
        // 找到对应的分类名称
        const selectedCategory = this.categoryList.find(item => item.strValue === this.formData.customer_category_no)
        if (selectedCategory) {
          await this.getLevelList(selectedCategory.strKey)
        }
      }
      // 业务模式
      if (this.formData.purchase_mode && this.formData.purchase_mode !== null) {
        this.formData.purchase_mode = this.formData.purchase_mode.split(',')
      } else {
        this.formData.purchase_mode = []
      }
      // 开始调用列表数据
      this.$refs.SellerCompanyTable && this.$refs.SellerCompanyTable.getList(this.formData.id)
      this.$refs.SellerShopTable && this.$refs.SellerShopTable.getList(this.formData.id)
      this.$refs.SellerAddressTable && this.$refs.SellerAddressTable.getList(this.formData.id)
      this.$refs.SellerContactTable && this.$refs.SellerContactTable.getList(this.formData.id)
      // 格式化数据
      this.$emit('finish')
    },

    // 主体成功后获取合同
    contractHandle(){
      this.companyList = this.$refs.SellerCompanyTable ? this.$refs.SellerCompanyTable.formdata.detail_list : []
      const partyNumbers = this.companyList.map(item => item.nc_customer_no).filter(Boolean)
      this.$refs.SellerContractTable && this.$refs.SellerContractTable.getList(partyNumbers.join(','))
    },

    async getChannelHandle() {
      if (this.operation_type === 'view') return
        if (this.formData.sales_channel) {
          await this.getCategoryList()
        } else {
          this.categoryList = []
        }
        // 清空下级数据
        this.formData.customer_category_no = ''
        this.formData.customer_level_no = ''
        this.levelList = []
    },

    async getCategoryHandle() {
      if (this.operation_type === 'view') return
      if (this.formData.customer_category_no) {
        // 找到对应的分类名称
        const selectedCategory = this.categoryList.find(item => item.strValue === this.formData.customer_category_no)
        if (selectedCategory) {
          await this.getLevelList(selectedCategory.strKey)
        }
      } else {
        this.levelList = []
      }
      // 清空客户等级
      this.formData.customer_level_no = ''
    },
    /**
     * @description: 保存
     * @return {*}
     */
    submitForm(type) {
      this.$refs['ruleForm'].validate(valid => {
        if (valid) {
          // 调用公司主体
          const company_list = this.$refs.SellerCompanyTable ? this.$refs.SellerCompanyTable.handleDeleteList() : []
          if (company_list.length === 0) {
            return
          }
          company_list.forEach(item => {
            item.mapping_field_value = item.nc_customer_no
          })

          // 调用店铺主体
          const shop_list = this.$refs.SellerShopTable ? this.$refs.SellerShopTable.handleDeleteList() : []
          shop_list.forEach(item => {
            item.mapping_field_value = item.shop_code
          })

          // 调用地址
          const address_list = this.$refs.SellerAddressTable ? this.$refs.SellerAddressTable.formdata.detail_list : []
          // 调用联系人
          const contacts_list = this.$refs.SellerContactTable ? this.$refs.SellerContactTable.formdata.detail_list : []
          this.formData.company_list = company_list
          this.formData.shop_list = shop_list
          this.formData.address_list = address_list
          this.formData.contacts_list = contacts_list
          this.formData.delete_address_ids = this.$refs.SellerAddressTable && this.$refs.SellerAddressTable.formdata.delete_address_ids ? this.$refs.SellerAddressTable.formdata.delete_address_ids : []
          this.formData.delete_contacts_ids = this.$refs.SellerContactTable && this.$refs.SellerContactTable.formdata.delete_contacts_ids ? this.$refs.SellerContactTable.formdata.delete_contacts_ids : []
          this.formData.is_submit_approval = type ? 1 : 0
          // 业务模式处理
          const obj = deepClone(this.formData)
          obj.purchase_mode = obj.purchase_mode ? obj.purchase_mode.join(',') : ''
          this.$emit('saveCmtDetail', obj)
        } else {
          return false
        }
      })
    }

  }
}
</script>
<style lang="scss" scoped>
.yellow {
  ::v-deep .el-textarea.is-disabled .el-textarea__inner {
    border-color: #f59a23 !important;
    & .el-textarea.is-disabled .el-textarea__inner {
      border-color: #f59a23;
    }
  }
}
.max-width {
  width: 100%;
  /deep/ .el-select{
    width:100%
  }
    /deep/ .el-input-number{
       width:100%
    }
}
.tipsIcon{
   font-size:10px;
   color:#aaa
}
.pad10{
  margin-bottom: 10px;
  margin-top: 10px;
}
</style>
