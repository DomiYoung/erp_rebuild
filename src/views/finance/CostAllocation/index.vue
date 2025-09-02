<template>
  <div
    v-loading="loading"
    class="padding-10-container app-container hlDetail-card-class1 common-detail"
  >
    <div class="flex-box">
      <div class="header">
        <el-row class="headInfo-container">
          <div class="opr-header-container">
            <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19">
              <el-row type="flex" align="middle">
                <el-col :span="8">
                  <el-button
                    v-waves
                    v-preventReClick
                    v-show="flag !== 3"
                    :loading="saveLoading"
                    size="mini"
                    class="primary-btn"
                    type="primary"
                    @click="createOrUpdatePromotion(0)"
                  >保存</el-button>
                  <el-button
                    v-waves
                    v-preventReClick
                    v-show="flag !== 3"
                    size="mini"
                    class="color333"
                    @click="closeCurrentPage"
                  >取消</el-button>
                  <el-button
                    v-waves
                    v-preventReClick
                    v-show="flag == 3 && checkPermissionByMeta('detailToEditPower',$route.meta.page_functions)=='9'"
                    class="hasIcon-btn primary-btn"
                    size="mini"
                    type="primary"
                    icon="el-icon-edit"
                    @click="toEdit(2)"
                  >去编辑</el-button>
                </el-col>
                <!-- <el-col :span="8" class="el-dropdown-container">
                  <div class="flex_center_center">
                  </div>
                </el-col> -->
                <el-col v-if="flag==3" :span="8">
                  <div class="flex_end_center pd0_5"></div>
                </el-col>
              </el-row>
            </el-col>
            <el-col
              v-if="flag>1"
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="right-align-center"
            />
          </div>
        </el-row>
      </div>
      <div class="body">
        <el-card>
          <el-row class="flex_between_stretch fw">
            <!-- <el-col :xs="24" :sm="24" :md="24" :lg="19" :xl="19"> -->
            <el-form
              ref="ruleForm"
              :model="formdata"
              :rules="rules"
              :disabled="flag==3"
              class="pd10"
              label-width="70px"
            >
              <el-row>
                <el-col :span="24">
                  <el-row class="form-main-body-class mg_bom_10">
                    <el-row :gutter="20">
                      <el-col :span="6">
                        <el-form-item label="钉钉/飞书单号" prop="business_id">
                          <el-input
                            v-trim v-model="formdata.business_id"
                            clearable
                            disabled
                            placeholder="钉钉/飞书单号"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="钉钉/飞书类型" prop="process_name">
                          <el-select
                            v-trim v-model="formdata.process_name"
                            clearable
                            disabled
                            placeholder="钉钉/飞书类型"
                            class="w100"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item
                          label="钉钉/飞书名称"
                          prop="title"
                        >
                          <el-input
                            v-trim v-model="formdata.title"
                            disabled
                            clearable
                            placeholder="钉钉/飞书名称"
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item
                          label="创建人"
                          prop="initiator"
                        >
                          <el-input
                            v-trim v-model="formdata.initiator"
                            disabled
                            clearable
                            placeholder="创建人"
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row :gutter="20">
                      <el-col :span="18">
                        <el-form-item label="解析内容" prop="form_component_values">
                          <el-input
                            v-trim v-model="formdata.form_component_values"
                            :rows="18"
                            type="textarea"
                            placeholder="解析内容"
                            disabled
                            clearable
                          />
                        </el-form-item>
                      </el-col>
                      <el-col :span="6">
                        <el-form-item label="总金额" prop="amount">
                          <el-input-number
                            :precision="2"
                            :controls="false"
                            :min="0"
                            v-trim v-model="formdata.amount"
                            style="width:100%;"
                            placeholder="总金额"
                            clearable
                          />
                        </el-form-item>
                      </el-col>
                    </el-row>
                    <el-row class="import-opr-container">
                      <!-- 查看状态 以及 完善状态时不可修改 -->
                      <el-row v-if="flag<3">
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
                        <el-col :span="10" class="right-opr-container flex_end">
                          <el-button
                            v-waves
                            class="filter-item hasIcon-btn"
                            round
                            type="default"
                            icon="el-icon-plus"
                            @click="handleAdd"
                          >新增</el-button
                          >
                        </el-col>
                      </el-row>
                    </el-row>
                  </el-row>
                  <el-table
                    v-loading="listLoading"
                    id="costDetail"
                    ref="multipleTable"
                    :key="999"
                    :data="formdata.detail_list"
                    :row-class-name="tableRowClassName"
                    :cell-class-name="cellClassName"
                    :header-cell-class-name="headerCellClass"
                    :class="flag==3?'tableStyle2':'tableStyle3'"
                    row-key="id"
                    border
                    fit
                    stripe
                    highlight-current-row
                    @header-click="handleBatchEdits"
                    @selection-change="handleSelectionChange">
                    <el-table-column v-if="flag < 3" type="selection" align="center" width="30"/>
                    <el-table-column label="  " align="center" width="40" type="index" prop="index"/>
                    <el-table-column label="分配店铺" prop="clearing_shop" align="left" width="180">
                      <template slot="header" slot-scope="scope">
                        <span v-if="flag < 3" class="addcolor">*</span>
                        <span>分配店铺</span>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" ref="clearing_shop" :prop="`detail_list[${scope.$index}].clearing_shop`" :rules="[{ required: true, message: '请选择', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-select v-trim v-model="scope.row.clearing_shop" filterable placeholder="请选择" style="width:100%">
                            <el-option v-for="item in shopList" :key="item.shop_no" :label="item.shop_name" :value="item.shop_no"/>
                          </el-select>
                        </el-form-item>
                        <span v-else>{{ scope.row.shop_name }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="垫付日期" prop="business_date" align="left" width="120">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_business_date" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="business_date" title-name="垫付日期" edit-code="business_date" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>垫付日期</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit pointer"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].business_date`" :rules="{ required: true, message: '请选择', trigger: ['blur','change'] }" :show-message="false" :label-width="'0'">
                          <el-date-picker v-trim v-model="scope.row.business_date" type="date" placeholder="请选择" value-format="yyyy-MM-dd" class="datePicker no-padding" style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ scope.row.business_date }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="费用类别" prop="cost_category" align="left" width="100">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_cost_category" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="cost_category" title-name="费用类别" edit-code="cost_category" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>费用类别</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].cost_category`" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input v-trim v-model="scope.row.cost_category" placeholder="请输入" style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ scope.row.cost_category }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="项目" prop="subject_description" align="left" width="200">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_subject_description" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="subject_description" title-name="项目" edit-code="subject_description" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>项目</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].subject_description`" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-input v-trim v-model="scope.row.subject_description" placeholder="请输入" style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ scope.row.subject_description }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="分配金额" prop="cost_amount" align="left" width="120">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_cost_amount" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="cost_amount" title-name="分配金额" edit-code="cost_amount" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>分配金额</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit pointer"></i>
                          </div>
                        </el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].cost_amount`" :rules="[{ required: true, message: '请输入', trigger: 'change' },{ validator: checkCostAmount, trigger: 'blur' }]" :show-message="false" :label-width="'0'">
                          <el-input-number
                            :controls="false"
                            :precision="2"
                            :min="0"
                            v-trim v-model="scope.row.cost_amount"
                            placeholder="请输入"
                            style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ number_format(scope.row.cost_amount,2) }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="支付方式" prop="paid_type" align="left" width="150">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_paid_type" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="paid_type" :base-info="baseInfo" title-name="支付方式" edit-code="paid_type" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>支付方式</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit pointer"></i>
                        </div></el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].paid_type`" :rules="[{ required: true, message: '请输入', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-select v-trim v-model="scope.row.paid_type" filterable placeholder="请输入" style="width:100%">
                            <el-option
                              v-for="item in baseInfo.cost_allocation_pay_type"
                              :key="item.value"
                              :label="item.name"
                              :value="item.value"/>
                          </el-select>
                        </el-form-item>
                        <span v-else>{{ scope.row.paid_type }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="计入账期" prop="clearing_month" align="left" width="100">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_clearing_month" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="clearing_month" title-name="计入账期" edit-code="clearing_month" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span v-if="flag < 3" class="addcolor">*</span>
                              <span>计入账期</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit pointer"></i>
                        </div></el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].clearing_month`" :rules="[{ required: true, message: '请选择', trigger: ['blur','change'] },]" :show-message="false" :label-width="'0'">
                          <el-date-picker v-trim v-model="scope.row.clearing_month" disabled type="month" placeholder="请选择" value-format="yyyy-MM" class="datePicker no-padding" style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ scope.row.clearing_month }}</span>
                      </template>
                    </el-table-column>
                    <el-table-column label="备注" prop="remark" align="left" width="300">
                      <template slot="header" slot-scope="scope">
                        <el-popover v-trim v-model="visible_remark" placement="top" width="300" trigger="manual">
                          <div>
                            <BatchModify ref="remark" title-name="备注" edit-code="remark" @handleBatchEdit="handleBatchEdit" @handleClose="handleClose" />
                          </div>
                          <div slot="reference" class="flex_between_center">
                            <div>
                              <span>备注</span>
                            </div>
                            <i v-if="flag < 3" class="el-icon-edit pointer"></i>
                        </div></el-popover>
                      </template>
                      <template slot-scope="scope">
                        <el-form-item v-if="flag < 3" :prop="`detail_list[${scope.$index}].remark`" :show-message="false" :label-width="'0'">
                          <el-input v-trim v-model="scope.row.remark" placeholder="请输入" style="width:100%"/>
                        </el-form-item>
                        <span v-else>{{ scope.row.remark }}</span>
                      </template>
                    </el-table-column>
                  </el-table>
                </el-col>
              </el-row>
            </el-form>
            <!-- </el-col> -->
            <!-- <el-col
              v-if="+flag === 3"
              :xs="24"
              :sm="24"
              :md="24"
              :lg="5"
              :xl="5"
              class="border-left"
            /> -->
          </el-row>

        </el-card>
      </div>
      <div class="footer"></div>
    </div>
  </div>
</template>

<script>
import { GetBaseData, GetShopByClearingShop } from '@/api/common'
import Apis from '@/api/commonPage/commonForm'
import ApisList from '@/api/commonPage/commonList.js'
import waves from '@/directive/waves' // Waves directive
import { parseTime, number_format, deepClone } from '@/utils/index'
import BatchModify from './components/BatchModify'
import checkPermissionByMeta from '@/utils/permissionByMeta' // 权限判断函数

export default {
  name: 'CostAllocation',
  components: {
    BatchModify
  },
  directives: {
    waves
  },
  props: {},
  data() {
    var validateAmount = (rule, value, callback) => {
      if (value > 0) {
        callback()
      } else if (value === 0) {
        callback(new Error('请输入正确的总金额'))
      }
    }
    return {
      loading: false,
      flag: +this.$route.query.type, // 1 新增 2 修改 3 查看 4 复制 5 续签
      baseInfo: {},
      formdata: {
        business_id: '',
        process_name: '',
        form_component_values: '',
        amount: undefined,
        initiator: '',
        title: '',
        detail_list: []
      },
      rules: {
        amount: [
          { required: true, message: '总金额必填', trigger: 'change' },
          { validator: validateAmount, trigger: 'change' }
        ]
      },
      saveLoading: false, // 保存
      listLoading: false,
      detailId: +this.$route.query.id,
      shopList: [], // 店铺
      backPath: this.$route.query.backPath,
      docModel: 'DingtalkCostList',
      multipleSelection: [],
      // 批量修改
      visible_cost_category: false, // 批量修改费用类别
      visible_business_date: false, // 垫付日期
      visible_subject_description: false, // 项目
      visible_cost_amount: false, // 金额
      visible_paid_type: false, // 支付方式
      visible_clearing_month: false, // 计入账期
      visible_remark: false, // 备注
      delArr: [] // 删除明细id
    }
  },
  provide() {
    return {
    }
  },
  computed: {
    visitedViews() {
      return this.$store.state.tagsView.visitedViews
    }
  },
  // 生命周期 - 创建完成（可以访问当前this实例）
  created() {
    // 新增时 重置数据源
    if (this.detailId) {
      this.getDetail(this.detailId, 0)
      this.getList()
    }
    this.resetOpr()
    this.getInfo()
  },
  // 生命周期 - 挂载完成（可以访问DOM元素）
  mounted() {
  },
  methods: {
    checkPermissionByMeta,
    deepClone,
    number_format,
    parseTime,
    /**
     * @description: 获取初始化基础拓展数据
     * @param {*}
     * @return {*}
     */
    getInfo() {
      // 支付方式
      GetBaseData({
        codetypes: 'cost_allocation_pay_type'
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
      // 分配店铺
      GetShopByClearingShop({ shop_type: 'Cshop, Tmall', realizable_method: -1, is_kol_clearing: 1 }).then(response => {
        if (+response.data.res_status_code === 0) {
          this.shopList = response.data.res_content
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 分配金额需大于0
    checkCostAmount(rule, value, callback) {
      if (value > 0) {
        callback()
      } else if (value === 0) {
        this.$message.error('请输入正确的分配金额')
        callback(new Error('请输入正确的分配金额'))
      }
    },
    // 分配金额合计不能大于总金额
    checkAmount() {
      return new Promise((resolve, reject) => {
        let arr = deepClone(this.formdata.detail_list)
        arr = arr.map(item => item.cost_amount)
        const sum = arr.reduce(function(prev, cur) {
          return prev + cur
        }, 0)
        if (this.formdata.amount < sum) {
          this.$message.error('分配金额合计不能大于总金额')
          reject()
        } else {
          resolve()
        }
      })
    },
    // 计入账期月份统一校验
    checkClearingMonth() {
      return new Promise((resolve, reject) => {
        const arr = deepClone(this.formdata.detail_list)
        const month = arr[0].clearing_month
        const result = arr.every(item => item.clearing_month === month)
        if (!result) {
          this.$message.error('计入账期月份不一致')
          reject()
        } else {
          resolve()
        }
      })
    },
    checkForm(formName) {
      return new Promise((resolve, reject) => {
        this.$refs[formName].validate(valid => {
          if (valid) {
            resolve()
          } else reject()
        })
      })
    },
    /**
     * @description: 新增
     * @param {*}
     * @return {*}
     */
    createOrUpdatePromotion(type) {
      const list = []
      list.push(this.checkForm('ruleForm'))
      if (this.formdata.detail_list && this.formdata.detail_list.length > 0) list.push(this.checkAmount(), this.checkClearingMonth())
      Promise.all(list).then(() => {
        const formData = {
          'DocModel': this.docModel,
          'FormData': JSON.stringify({ ...this.formdata })
        }
        this['saveLoading'] = true
        this['loading'] = true
        const params = {
          module: this.module,
          params: { ...formData }
        }
        Apis['SaveDocument']({ ...params }).then(res => {
          this['saveLoading'] = false
          this['loading'] = false
          if (+res.data.res_status_code === 0) {
            this.$message({
              type: 'success',
              message: '保存成功！'
            })
            this.$router.push({
              path: '/finance/costAllocation',
              query: {
                id: res.data.res_content,
                t: +new Date(),
                parent_t: this.$route.query.t,
                type: 3, // 1 新增 2 修改 3 查看 4 复制
                backPath: this.backPath
              }
            })
          } else {
            this.$message({
              type: 'error',
              message: res.data.res_message,
              duration: 5000
            })
          }
        })
      }
      ).catch(e => {
        return e
      })
    },
    /**
     * @description: 获取详情
     * @param {*}
     * @return {*}
     */
    getDetail(id, offset = 0) {
      this.loading = true
      const queryData = {
        DocModel: this.docModel,
        id
      }
      const params = {
        module: this.module,
        params: { ...queryData }
      }
      Apis.GetDocumentById({
        ...params
      }).then(response => {
        this.loading = false
        this.$nextTick(() => {
          if (+response.data.res_status_code === 0) {
            if (this.detailId !== response.data.res_content.info.id) {
              this.editRoute(response.data.res_content.info.id)
            }
            const res_content = Object.freeze(response.data.res_content)
            this.formdata = { ...this.formdata, ...res_content.info }
            if (this.formdata.form_component_values && this.formdata.form_component_values.includes('[{')) {
              const arr = JSON.parse(this.formdata.form_component_values)
              const obj = {}
              arr.forEach(item => {
                if (item.hasOwnProperty('Name') && item.hasOwnProperty('Value')) this.$set(obj, item.Name, item.Value)
                if (item.hasOwnProperty('name') && item.hasOwnProperty('value')) this.$set(obj, item.name, item.value)
              })
              this.$set(this.formdata, 'form_component_values', JSON.stringify(obj).replace(/[{\\}\[\]"]/g, '').replace(/,/g, '\r\n'))
            }
            this.$forceUpdate()
          } else {
            this.$message({
              type: 'error',
              message: response.data.res_message
            })
          }
        })
      })
    },
    getList() {
      this.listLoading = true
      const listQueryData = {
        DocModel: this.docModel,
        Query: {
          id: this.detailId
        }
      }
      this.listQueryData = listQueryData
      const params = {
        module: this.module,
        params: { ...listQueryData }
      }
      ApisList.GetDocumentPageList({
        ...params
      }).then(response => {
        this.listLoading = false
        if (+response.data.res_status_code === 0) {
          const { data_list, total_count, field_conf } = response.data.res_content
          Object.assign(this._data, {
            'list': data_list,
            'total': total_count,
            'fieldConf': field_conf
          })
          this.$set(this.formdata, 'detail_list', [])
          this.$set(this.formdata, 'detail_list', deepClone(data_list))
        } else {
          this.$message({
            type: 'error',
            message: response.data.res_message
          })
        }
      })
    },
    // 更新路由地址
    editRoute(Id) {
      const route = Object.assign({}, this.$route)
      const linkStr = 'id=' + route.query.id
      const link = this.$route.fullPath.replace(linkStr, 'id=' + Id)
      if (this.backPath) {
        route.query = {
          backPath: this.backPath,
          flag: this.flag,
          id: Id,
          parent_t: this.$route.query.parent_t,
          t: this.$route.query.t
        }
      } else {
        route.query = {
          flag: this.flag,
          id: Id,
          t: this.$route.query.t
        }
      }
      window.history.pushState({}, '', '/#' + link)
      route.fullPath = link
      this.$store.dispatch('editVisitedViews', route)
    },
    /**
     * @description:
     * @param {*}
     * @return {*}
     */
    toEdit(type) {
      this.$router.push({
        path: 'costAllocation',
        query: {
          id: this.detailId,
          t: +new Date(),
          parent_t: this.$route.query.t,
          type: type, // 1 新增 2 修改 3 查看 4 复制
          backPath: this.backPath
        }
      })
    },
    /**
     * @description: 重置
     * @param {*}
     * @return {*}
     */
    resetOpr() {
      if (this.$refs['ruleForm']) {
        this.$refs['ruleForm'].resetFields()
      }
    },
    /**
     * @description: 关闭当前页
     * @param {*}
     * @return {*}
     */
    closeCurrentPage() {
      this.$store.dispatch('delView', this.$route)
      const latestView = this.visitedViews.slice(-1)[0]
      if (this.backPath) {
        this.$router.push({
          path: this.backPath,
          query: {
            t: +new Date()
          }
        })
      } else {
        if (latestView) {
          this.$router.push(latestView)
        } else {
          this.$router.push('/')
        }
      }
    },
    tableRowClassName(row, index) {
      // 给每条数据添加一个索引
      row.row.index = row.rowIndex
      row.row.onlyId = row.rowIndex
    },
    handleRemove() {
      const _multipleSelection = this.multipleSelection.slice(0)
      const indexArr = _multipleSelection.map((item, index) => item.index)
      this.listRowDel(indexArr)
    },
    listRowDel(indexList) {
      const _list = deepClone(this.formdata.detail_list)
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
                this.delArr.push(item.id)
              }
            }
          })
          const ids = [...new Set(this.delArr)] // 去重
          const delete_ids = ids.join(',') // 拼接为字符串
          this.$set(this.formdata, 'detail_list', [])
          this.$set(this.formdata, 'detail_list', newArr)
          this.$set(this.formdata, 'delete_ids', '')
          this.$set(this.formdata, 'delete_ids', delete_ids)
          this.$refs.multipleTable.clearSelection()
          this.$refs.ruleForm.clearValidate()
        })
        .catch(err => {
          console.log(err)
          this.$message({
            type: 'info',
            message: '已取消'
          })
        })
    },
    handleAdd() {
      const myDate = new Date()
      const lastMonth = new Date(myDate.getFullYear(), myDate.getMonth() - 1, myDate.getDate())// 上个月
      if (!this.formdata.detail_list) this.$set(this.formdata, 'detail_list', [])
      this.formdata.detail_list.push({
        clearing_shop: '',
        business_date: null,
        cost_category: '',
        subject_description: '',
        cost_amount: undefined,
        paid_type: '',
        clearing_month: this.parseTime(lastMonth, '{y}-{m}'),
        remark: ''
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
    },
    cellClassName({ row, column, rowIndex, columnIndex }) {
      if (this.flag < 3) {
        return 'inputCell'
      }
    },
    headerCellClass({ row, column, rowIndex, columnIndex }) {
      if (
        this.flag < 3 && column.property && column.property !== 'index' && column.property !== 'clearing_shop'
      ) {
        return 'cp headerstyle2'
      } else {
        return 'headerstyle2'
      }
    },
    // 点击表头显示弹框
    handleBatchEdits(column) {
      // clearing_shop
      // business_date
      // cost_category
      // subject_description
      // cost_amount
      // paid_type
      // clearing_month
      // remark
      if (this.flag > 2) return
      const propertyList = ['clearing_month', 'business_date', 'cost_category', 'subject_description', 'cost_amount', 'paid_type', 'remark']
      if (
        column.property && column.property !== 'index' && column.property !== 'clearing_shop'
      ) {
        propertyList.forEach(item => {
          column.property !== item ? this['visible_' + item] = false : ''
        })
        this.$nextTick(() => {
          this['visible_' + column.property] = !this['visible_' + column.property]
          if (this.$refs[column.property]) this.$refs[column.property].reset()
        })
      }
    },
    handleClose(property) {
      this['visible_' + property] = !this['visible_' + property]
    },
    handleBatchEdit(val) {
      this.formdata.detail_list.forEach(el => {
        el = Object.assign(el, val)
      })
    }
  }
}
</script>

<style lang='scss' scoped>
.padding-10-container.app-container {
  & /deep/.tableStyle3 {
    max-height: 100% !important;
  }
}
/deep/ .text-align-left .el-input__inner {
  text-align: left;
}

/deep/.el-form-item .el-form-item__label {
  line-height: 28px !important;
}

>>> .el-tabs__content {
  overflow: visible;
}
.flex_end {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
}
/deep/ .el-input-number .el-input__inner{
  text-align: left;
}
</style>
