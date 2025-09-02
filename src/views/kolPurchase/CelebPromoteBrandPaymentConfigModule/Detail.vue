<template>
  <div>
    <!-- 头部按钮 -->
    <CommonPage
      ref="commonPage"
      :slots-form-data="formdata"
      :is-custom-back-path="true"
      :doc-model-prop="docModel"
      custom-back-path="/celeb/commonList/kolPurchase/CelebPromoteBrandPaymentConfigModule"
      @getDocumentByIdData="getDocumentByIdData"
    >
      <template slot="formItemsSlots">
        <el-form
          ref="formSlots"
          :rules="rules"
          :model="formdata"
          :disabled="flagType === 3"
          label-width="135px"
          class="form"
        >
          <el-row :gutter="10">
            <el-col :span="6">
              <el-form-item label="品牌" prop="brand_code">
                <el-select
                  v-model="formdata.brand_code"
                  v-trim
                  :remote-method="
                    (query) => {
                      remoteMethod(query, 'GetBrandListForRemote', 'brandList');
                    }
                  "
                  clearable
                  placeholder="请选择"
                  remote
                  filterable
                  class="filter-item"
                  style="width: 100%"
                  @change="changeBrand"
                >
                  <el-option
                    v-for="item in brandList"
                    :key="item.strValue"
                    :label="item.strKey"
                    :value="item.strValue"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="公司主体" prop="org_code">
                <el-select
                  v-model="formdata.org_code"
                  :remote-method="remoteCompany"
                  remote
                  class="filter-item"
                  style="width: 100%"
                  clearable
                  placeholder="请选择"
                  filterable
                  @change="changeCompany"
                >
                  <el-option
                    v-for="item in subjectOrCustomersList"
                    :key="item.nc_customer_no"
                    :label="item.name"
                    :value="item.nc_customer_no"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="状态" prop="status">
                <el-select
                  v-model="formdata.status"
                  filterable
                  clearable
                  placeholder="待生成"
                  style="width: 100%"
                  class="filter-item"
                >
                  <el-option
                    v-for="item in baseInfo.action_flag"
                    :key="item.value"
                    :label="item.name"
                    :value="+item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="服务内容" prop="goods_no">
                <el-select
                  v-model="formdata.goods_no"
                  filterable
                  clearable
                  placeholder="请选择"
                  class="filter-item"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in goodsNoList"
                    :key="item.value"
                    :label="item.name"
                    :value="item.value"
                  />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="供应商" prop="provider_id">
                <ChooseMain
                  :nc-id.sync="formdata.provider_id"
                  :is-need-filter="true"
                  :is-check-link="false"
                  :nc-name.sync="formdata.provider_name"
                />
              </el-form-item>
            </el-col>
            <el-col :span="6">
              <el-form-item label="排序" prop="sort">
                <el-input v-model="formdata.sort" v-trim placeholder="请输入" onkeyup="this.value=this.value.replace(/\D/g,'')" clearable filterable class="filter-item" />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item label="备注" prop="remark">
                <el-input
                  v-model.trim="formdata.remark"
                  clearable
                  placeholder="备注"
                />
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </template>
    </CommonPage>
  </div>
</template>
<script>
import CommonPage from '@/views/commonPage/commonForm'
import waves from '@/directive/waves' // Waves directive
import ChooseMain from '@/components/ChooseMain' // 客商
import { EexcuteDataSource, getPageList } from '@/api/system'
import Api from '@/api/platformRecharge/index'
import { debounce } from 'lodash'
import commonMixin from '@/utils/mixins/commonMixin.js'
export default {
  name: 'Detail',
  components: {
    CommonPage,
    ChooseMain
  },
  directives: {
    waves
  },
  mixins: [commonMixin],
  data() {
    return {
      formdata: {
        brand_code: '', // 品牌
        status: 1, // 状态
        provider_name: '', // 供应商名称
        provider_id: '', // 供应商id
        goods_no: '', // 服务内容名称
        org_code: '' // 公司主体名称
      },
      goodsNoList: [], // 服务内容列表
      rules: {
        brand_code: [
          { required: true, message: '请选择品牌', trigger: 'change' }
        ],
        org_code: [
          { required: true, message: '请选择公司主体', trigger: 'change' }
        ],
        provider_id: [
          { required: true, message: '请选择供应商', trigger: 'change' }
        ],
        currency: [{ required: true, message: '请选择币种', trigger: 'change' }],
        goods_no: [{ required: true, message: '请选择服务内容', trigger: 'change' }],
        sort: [
          { required: true, message: '请输入排序', trigger: 'blur' },
          { pattern: /^[1-9]\d*$/, message: '请输入正整数', trigger: 'blur' }
        ]
      },
      docModel: 'CelebPromoteBrandPaymentConfigModule',
      flagType: +this.$route.query.type,
      baseInfo: {},
      brandList: [],
      subjectOrCustomersList: [],
      list: [],
      listLoading: false,
      accountList: [],
      detailObj: {
        list: [],
        total: 0,
        field_conf: {}
      },
      isDisabled: false
    }
  },
  watch: {
    // 监听formdata.provider_id变化，当供应商存在并且变化时，调用this.getAccountList()
    'formdata.provider_id': {
      handler: function(val) {
        if (val) {
          this.getAccountList()
        } else {
          this.accountList = []
          this.formdata.company_fund_account_id = ''
        }
      },
      immediate: true
    }
  },
  created() {
    this.getInfo()
    if (this.flagType > 1) {
      this.isDisabled = true
    } else {
      this.isDisabled = false
    }
  },
  methods: {
    /**
     * 该组件使用以下混入:
     *
     * 混入方法:
     * commonMixin:
     * - GetPageTurnList() 获取title数据
     * - fetchBaseInfo() 查询base数据源
     *
     * 请不要删除或覆盖这些方法和数据，它们是混入提供的核心功能。
     */
    /**
     * @description: 下拉数据
     * @param {type}
     * @return {type}
     */
    async getInfo() {
      this.baseInfo = await this.fetchBaseInfo('currency,action_flag') || {} // 使用混入方法并处理返回结果

      // 获取服务内容
      const params = {
        module: 'celeb',
        docModel: 'CelebPromoteServiceContentConfigModule',
        queryName: 'CelebPromoteServiceContentConfigPageList',
        Query: {
          status: '0'
        },
        page_no: 1,
        page_size: 50
      }
      const res_content = await this.GetPageTurnList(params)
      const { data_list } = res_content
      if (data_list && data_list.length) {
        const uniqueRows = data_list.filter(
          (item, index, self) =>
            index === self.findIndex((t) => t.goods_no === item.goods_no)
        )
        this.goodsNoList = uniqueRows.map((item) => {
          return {
            value: item.goods_no,
            name: item.service_content_name
          }
        })
      } else {
        this.goodsNoList = []
      }
    },

    /**
     * @description: 列表
     * @param {type}
     * @return {type}
     */
    getList(data = {}) {
      this.listLoading = true
      const query = {
        system_account_no: this.formdata.system_account_no,
        page_size: 50,
        page_no: 1
      }
      let listQuery = {}
      if (data.tableListQuery) {
        listQuery = Object.assign(query, data.tableListQuery) // data.tableListQuery是翻页后commonTable组件带回参数
      } else {
        listQuery = Object.assign({}, query)
      }
      const { page_size, page_no } = listQuery
      const PageInfo = {
        page_size,
        page_no
      }
      const params = {
        docModel: 'SystemAccountPlatformAccountModule',
        queryName: 'GetSystemAccountPlatformAccountList',
        ...PageInfo,
        query: listQuery
      }
      getPageList(params).then((res) => {
        this.listLoading = false
        if (res.data.res_status_code === '0') {
          const { data_list, field_conf, total_count } = res.data.res_content
          this.detailObj.list = data_list
          this.detailObj.field_conf = field_conf
          this.detailObj.total = total_count > 10 ? total_count : 0
        } else {
          this.$message.error(res.data.res_message)
        }
      })
    },

    /**
     * @description: 远程搜索下拉数据源回显
     * @param {type}
     * @return {type}
     */
    remoteEchoMethod() {
      const {
        brand_name,
        brand_code,
        org_name,
        org_code
      } = this.formdata
      this.brandList = [
        this.createListItem(brand_name, brand_code, 'strKey', 'strValue')
      ]

      this.subjectOrCustomersList = [
        this.createListItem(org_name, org_code, 'name', 'nc_customer_no')
      ]
    },
    createListItem(key, value, keyField = 'strKey', valueField = 'strValue') {
      const item = {}
      item[keyField] = key
      item[valueField] = value
      return item
    },

    /**
     * @description: 品牌远程搜索
     * @param {*} query
     * @return {*}
     */
    remoteMethod(query, codeName, list) {
      if (query) {
        this.GetGoodsList(query, codeName, list)
      } else {
        this[list] = []
      }
    },

    GetGoodsList: debounce(async function(query, codeName, list) {
      try {
        const res = await EexcuteDataSource({
          data_source_code: codeName,
          keyword_value: query || ''
        })
        if (+res.data.res_status_code === 0) {
          this[list] = res.data.res_content
        } else {
          this.$message.error(res.data.res_message)
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 公司主体搜索
     * @param {*} query
     * @return {*}
     */
    remoteCompany(query) {
      if (query) {
        this.GetCompanyCode(query)
      } else {
        this.subjectOrCustomersList = []
      }
    },

    GetCompanyCode: debounce(async function(query) {
      try {
        const res = await Api.GetCompanyListByUser({ name: query })
        if (+res.data.res_status_code === 0) {
          this.subjectOrCustomersList = res.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: res.data.res_message
          })
        }
      } catch (err) {
        console.log(err)
      }
    }, 500),

    /**
     * @description: 详情接口数据
     * @param {type}
     * @return {type}
     */
    getDocumentByIdData(data) {
      if (data && +this.flagType > 1) {
        this.$set(this, 'formdata', Object.assign({}, data.formValue))
        this.getList()
        this.remoteEchoMethod()
      }
    },

    /**
     * @description: 表格验证
     * @param {*}
     * @return {*}
     */
    slotsFormValidate() {
      return new Promise((resolve, reject) => {
        this.$refs['formSlots'].validate((valid) => {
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

    /**
     * @description: 品牌下拉
     * @param {*}
     * @return {*}
     */
    changeBrand(val) {
      this.changeField(this.brandList, val, 'brand_name', 'strValue')
    },

    /**
     * @description: 公司主体
     * @param {*}
     * @return {*}
     */
    changeCompany(val) {
      this.changeField(this.subjectOrCustomersList, val, 'company_name', 'id')
    },

    /**
     * @description: 远程搜索下拉获取code对应那么name
     * @param {*}
     * @return {*}
     */
    changeField(list, value, fieldKey, fieldValue) {
      const findItem = list.find((item) => item[fieldValue] === value)
      if (findItem) {
        this.formdata[fieldKey] = findItem.strKey || findItem.name
      }
    },

    async getAccountList() {
      // 获取服务内容
      const params = {
        module: 'celeb',
        docModel: 'SystemAccountModule',
        queryName: 'GetCompanyFundAccountList',
        Query: {
          biz_customer_id: this.formdata.provider_id
        }
      }
      this.accountList = await this.GetPageList(params)
      if (!this.accountList.length) {
        this.formdata.company_fund_account_id = ''
      }
    }
  }
}
</script>
<style lang='scss' scoped>
</style>
